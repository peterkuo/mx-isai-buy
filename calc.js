'use strict';

// Mexico Property Transfer Tax (ISAI / ISABI) & Escrituración / Notaría Estimator.
// All monetary amounts are stored and calculated in integer centavos (1 MXN = 100 centavos)
// to guarantee zero floating-point rounding drift and strict breakdown conservation.

const LAW_META = Object.freeze({
  region: 'MX',
  taxYear: '2025-2026',
  effectiveFrom: '2025-01-01',
  reviewDue: '2027-01-01',
  authority: 'Código Fiscal de la CDMX Art. 113 & Leyes de Hacienda Estatales (NL / JAL / QROO / YUC)',
  officialUrl: 'https://data.finanzas.cdmx.gob.mx/'
});

const MAX_MXN = 500_000_000; // 500M MXN cap -> 50B centavos (well within MAX_SAFE_INTEGER)
const IVA_PCT = 16;

// Artículo 113 del Código Fiscal de la CDMX (Tarifa 2025-2026).
// Limits & fixed fees in integer centavos; factorPer100k = factor * 100,000.
const CDMX_BRACKETS = Object.freeze([
  Object.freeze({ band: 'A', minC: 12,            maxC: 12_398_881,    fixedC: 32_729,      factorPer100k: 1446 }),
  Object.freeze({ band: 'B', minC: 12_398_882,    maxC: 19_838_203,    fixedC: 212_018,     factorPer100k: 3083 }),
  Object.freeze({ band: 'C', minC: 19_838_204,    maxC: 29_757_276,    fixedC: 441_373,     factorPer100k: 4028 }),
  Object.freeze({ band: 'D', minC: 29_757_277,    maxC: 59_514_567,    fixedC: 840_914,     factorPer100k: 4699 }),
  Object.freeze({ band: 'E', minC: 59_514_568,    maxC: 148_786_415,   fixedC: 2_239_210,   factorPer100k: 5219 }),
  Object.freeze({ band: 'F', minC: 148_786_416,   maxC: 297_572_834,   fixedC: 6_898_309,   factorPer100k: 5702 }),
  Object.freeze({ band: 'G', minC: 297_572_835,   maxC: 573_247_611,   fixedC: 15_382_112,  factorPer100k: 6185 }),
  Object.freeze({ band: 'H', minC: 573_247_612,   maxC: 1_492_832_392, fixedC: 32_432_598,  factorPer100k: 6425 }),
  Object.freeze({ band: 'I', minC: 1_492_832_393, maxC: 2_752_993_863, fixedC: 91_515_921,  factorPer100k: 6495 }),
  Object.freeze({ band: 'J', minC: 2_752_993_864, maxC: 5_505_987_721, fixedC: 173_363_409, factorPer100k: 6546 }),
  Object.freeze({ band: 'K', minC: 5_505_987_722, maxC: Infinity,      fixedC: 353_574_388, factorPer100k: 9018 })
]);

// State presets: mode 'progressive' (CDMX Art. 113) or 'flat' (basis points, 100 bps = 1.00%).
const STATE_PRESETS = Object.freeze({
  cdmx: Object.freeze({
    id: 'cdmx',
    mode: 'progressive',
    defaultIsaiPct: 6.185,
    notaryPct: 1.2,
    rppPct: 0.2,
    certsMxn: 12000,
    ruleCode: 'Art. 113 CF CDMX'
  }),
  nl: Object.freeze({
    id: 'nl',
    mode: 'flat',
    defaultIsaiPct: 3.0,
    notaryPct: 1.0,
    rppPct: 0.2,
    certsMxn: 10000,
    ruleCode: 'Art. 28 bis Ley Hac. NL'
  }),
  jal: Object.freeze({
    id: 'jal',
    mode: 'flat',
    defaultIsaiPct: 2.0,
    notaryPct: 1.0,
    rppPct: 0.25,
    certsMxn: 10000,
    ruleCode: 'Ley Ingresos Mun. JAL'
  }),
  qroo: Object.freeze({
    id: 'qroo',
    mode: 'flat',
    defaultIsaiPct: 3.0,
    notaryPct: 1.2,
    rppPct: 0.3,
    certsMxn: 12000,
    ruleCode: 'Ley Hacienda Mun. QROO'
  }),
  yuc: Object.freeze({
    id: 'yuc',
    mode: 'flat',
    defaultIsaiPct: 2.0,
    notaryPct: 1.0,
    rppPct: 0.2,
    certsMxn: 9500,
    ruleCode: 'Ley Hacienda Mun. YUC'
  }),
  custom: Object.freeze({
    id: 'custom',
    mode: 'flat',
    defaultIsaiPct: 2.5,
    notaryPct: 1.1,
    rppPct: 0.2,
    certsMxn: 10000,
    ruleCode: 'Custom MX'
  })
});

const COMPARE_STATE_IDS = Object.freeze(['cdmx', 'nl', 'jal', 'qroo', 'yuc']);

function parseUtcDateMs(isoDate) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || ''));
  if (!m) return NaN;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function isReviewDueExpired(nowMs = Date.now()) {
  const dueMs = parseUtcDateMs(LAW_META.reviewDue);
  return Number.isFinite(dueMs) && nowMs >= dueMs;
}

function clampMxn(val, fallback = 3_500_000) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(MAX_MXN, Math.max(0, Math.round(n * 100) / 100));
}

function toCentavos(mxn) {
  return Math.round(clampMxn(mxn, 0) * 100);
}

function clampPct(val, minPct, maxPct, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(maxPct, Math.max(minPct, Math.round(n * 1000) / 1000));
}

function normalizeConfig(input = {}) {
  const stateId = Object.hasOwn(STATE_PRESETS, input.stateId) ? input.stateId : 'cdmx';
  const preset = STATE_PRESETS[stateId];
  const priceMxn = clampMxn(input.priceMxn, 3_500_000);
  const cadastralMxn = clampMxn(input.cadastralMxn, 0);
  const appraisalMxn = clampMxn(input.appraisalMxn, 0);
  const sharePct = clampPct(input.sharePct, 1, 100, 100);

  const useCustomRate = stateId === 'custom' || Boolean(input.useCustomRate);
  const customIsaiPct = clampPct(input.customIsaiPct, 0, 15, preset.defaultIsaiPct);
  const notaryPct = clampPct(input.notaryPct, 0, 5, preset.notaryPct);
  const rppPct = clampPct(input.rppPct, 0, 3, preset.rppPct);
  const certsMxn = Math.min(500_000, clampMxn(input.certsMxn, preset.certsMxn));

  return {
    stateId,
    priceMxn,
    cadastralMxn,
    appraisalMxn,
    sharePct,
    useCustomRate,
    customIsaiPct,
    notaryPct,
    rppPct,
    certsMxn
  };
}

function calculateCdmxIsaiCentavos(baseC) {
  if (baseC < 12) return { isaiFullC: 0, band: '—', marginalPct: 0 };
  for (const row of CDMX_BRACKETS) {
    if (baseC <= row.maxC) {
      const excessC = baseC - row.minC;
      const marginalC = Math.round((excessC * row.factorPer100k) / 100_000);
      return {
        isaiFullC: row.fixedC + marginalC,
        band: row.band,
        marginalPct: row.factorPer100k / 1000
      };
    }
  }
  const last = CDMX_BRACKETS[CDMX_BRACKETS.length - 1];
  const excessC = baseC - last.minC;
  return {
    isaiFullC: last.fixedC + Math.round((excessC * last.factorPer100k) / 100_000),
    band: last.band,
    marginalPct: last.factorPer100k / 1000
  };
}

function calculateStateClosing(input = {}) {
  const cfg = normalizeConfig(input);
  const preset = STATE_PRESETS[cfg.stateId];

  const priceC = toCentavos(cfg.priceMxn);
  const cadastralC = toCentavos(cfg.cadastralMxn);
  const appraisalC = toCentavos(cfg.appraisalMxn);
  const baseFullC = Math.max(priceC, cadastralC, appraisalC);

  let baseSource = 'price';
  if (baseFullC > 0) {
    if (appraisalC === baseFullC && appraisalC > priceC && appraisalC >= cadastralC) baseSource = 'appraisal';
    else if (cadastralC === baseFullC && cadastralC > priceC) baseSource = 'cadastral';
  }

  const shareBps = Math.round(cfg.sharePct * 100);
  const effectiveBaseC = Math.round((baseFullC * shareBps) / 10_000);
  const purchaseShareC = Math.round((priceC * shareBps) / 10_000);

  if (effectiveBaseC <= 0) {
    return {
      config: cfg,
      preset,
      baseSource,
      baseFullC: 0,
      effectiveBaseC: 0,
      purchaseShareC: 0,
      band: preset.mode === 'progressive' && !cfg.useCustomRate ? '—' : null,
      marginalPct: 0,
      isaiC: 0,
      isaiEffectivePct: 0,
      notaryFeeC: 0,
      notaryIvaC: 0,
      notaryTotalC: 0,
      rppFeeC: 0,
      certsC: 0,
      registryAndCertsC: 0,
      totalClosingC: 0,
      closingPctOfBase: 0,
      totalCashNeededC: 0
    };
  }

  let isaiFullC = 0;
  let band = null;
  let marginalPct = cfg.useCustomRate ? cfg.customIsaiPct : preset.defaultIsaiPct;

  if (preset.mode === 'progressive' && !cfg.useCustomRate) {
    const res = calculateCdmxIsaiCentavos(baseFullC);
    isaiFullC = res.isaiFullC;
    band = res.band;
    marginalPct = res.marginalPct;
  } else {
    const rateBps = Math.round(marginalPct * 100);
    isaiFullC = Math.round((baseFullC * rateBps) / 10_000);
  }

  const isaiC = Math.round((isaiFullC * shareBps) / 10_000);
  const notaryBps = Math.round(cfg.notaryPct * 100);
  const rppBps = Math.round(cfg.rppPct * 100);

  const notaryFeeC = Math.round((effectiveBaseC * notaryBps) / 10_000);
  const notaryIvaC = Math.round((notaryFeeC * IVA_PCT) / 100);
  const notaryTotalC = notaryFeeC + notaryIvaC;

  const rppFeeC = Math.round((effectiveBaseC * rppBps) / 10_000);
  const certsC = toCentavos(cfg.certsMxn);
  const registryAndCertsC = rppFeeC + certsC;

  const totalClosingC = isaiC + notaryTotalC + registryAndCertsC;
  const totalCashNeededC = purchaseShareC + totalClosingC;

  return {
    config: cfg,
    preset,
    baseSource,
    baseFullC,
    effectiveBaseC,
    purchaseShareC,
    band,
    marginalPct,
    isaiC,
    isaiEffectivePct: effectiveBaseC > 0 ? (isaiC / effectiveBaseC) * 100 : 0,
    notaryFeeC,
    notaryIvaC,
    notaryTotalC,
    rppFeeC,
    certsC,
    registryAndCertsC,
    totalClosingC,
    closingPctOfBase: effectiveBaseC > 0 ? (totalClosingC / effectiveBaseC) * 100 : 0,
    totalCashNeededC
  };
}

function compareStates(input = {}) {
  const base = normalizeConfig(input);
  return COMPARE_STATE_IDS.map(id => {
    const preset = STATE_PRESETS[id];
    const rowInput = {
      stateId: id,
      priceMxn: base.priceMxn,
      cadastralMxn: base.cadastralMxn,
      appraisalMxn: base.appraisalMxn,
      sharePct: base.sharePct,
      useCustomRate: false,
      notaryPct: preset.notaryPct,
      rppPct: preset.rppPct,
      certsMxn: preset.certsMxn
    };
    return calculateStateClosing(rowInput);
  });
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
    MAX_MXN,
    IVA_PCT,
    CDMX_BRACKETS,
    STATE_PRESETS,
    COMPARE_STATE_IDS,
    parseUtcDateMs,
    isReviewDueExpired,
    clampMxn,
    toCentavos,
    normalizeConfig,
    calculateCdmxIsaiCentavos,
    calculateStateClosing,
    compareStates
  };
}
