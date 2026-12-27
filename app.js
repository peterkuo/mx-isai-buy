'use strict';

const el = id => document.getElementById(id);
const storageKey = 'mx-isai-buy.language';
const stateStorageKey = 'mx-isai-buy.state.v1';

const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

let toastTimer = 0;
let undoHandler = null;

function hideToast() {
  clearTimeout(toastTimer);
  undoHandler = null;
  if (toast) {
    toast.classList.remove('show', 'has-action');
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }
  if (undoBtn) undoBtn.hidden = true;
}

function showToast(message, options = {}) {
  if (!toast) return;
  clearTimeout(toastTimer);
  const durationMs = options.durationMs || 2000;
  undoHandler = typeof options.onUndo === 'function' ? options.onUndo : null;
  if (toastText) toastText.textContent = String(message ?? '');
  if (undoBtn) undoBtn.hidden = !undoHandler;
  toast.classList.toggle('has-action', Boolean(undoHandler));
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, durationMs);
}

if (undoBtn) {
  undoBtn.onclick = () => {
    const fn = undoHandler;
    hideToast();
    if (fn) fn();
  };
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

const DEFAULT_STATE = Object.freeze({
  stateId: 'cdmx',
  priceMxn: 3_500_000,
  cadastralMxn: 0,
  appraisalMxn: 0,
  sharePct: 100,
  useCustomRate: false,
  customIsaiPct: 2.5,
  notaryPct: STATE_PRESETS.cdmx.notaryPct,
  rppPct: STATE_PRESETS.cdmx.rppPct,
  certsMxn: STATE_PRESETS.cdmx.certsMxn
});

let appState = { ...DEFAULT_STATE };
let userCustomIsaiPct = DEFAULT_STATE.customIsaiPct;
let mobileTab = 'estimate';
let isDirty = false;

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatMxnBare(centavos, decimals = 2) {
  const mxn = centavos / 100;
  const formatted = new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(mxn);
  return '$' + formatted;
}

function formatMxnFromCentavos(centavos, decimals = 2) {
  return formatMxnBare(centavos, decimals) + ' MXN';
}

function formatMxnCompact(centavos) {
  return formatMxnFromCentavos(centavos, centavos % 100 === 0 ? 0 : 2);
}

function formatMxnCompactBare(centavos) {
  return formatMxnBare(centavos, centavos % 100 === 0 ? 0 : 2);
}

function formatPct(value, digits = 2) {
  return Number(value || 0).toFixed(digits);
}

function stateLabel(stateId, t) {
  const map = {
    cdmx: t.stateCdmx,
    nl: t.stateNl,
    jal: t.stateJal,
    qroo: t.stateQroo,
    yuc: t.stateYuc,
    custom: t.stateCustom
  };
  return map[stateId] || stateId.toUpperCase();
}

function syncInputsFromState() {
  el('priceInput').value = String(appState.priceMxn);
  el('cadastralInput').value = String(appState.cadastralMxn);
  el('appraisalInput').value = String(appState.appraisalMxn);
  el('shareInput').value = String(appState.sharePct);
  el('customIsaiInput').value = String(appState.customIsaiPct);
  el('notaryPctInput').value = String(appState.notaryPct);
  el('rppPctInput').value = String(appState.rppPct);
  el('certsInput').value = String(appState.certsMxn);
}

function saveState() {
  try { localStorage.setItem(stateStorageKey, JSON.stringify(appState)); } catch {}
}

function loadInitialState() {
  const hash = location.hash || '';
  if (hash.startsWith('#s=')) {
    const params = new URLSearchParams(hash.slice(3));
    const parsed = {
      stateId: params.get('st') || DEFAULT_STATE.stateId,
      priceMxn: Number(params.get('p')),
      cadastralMxn: Number(params.get('c')),
      appraisalMxn: Number(params.get('a')),
      sharePct: Number(params.get('sh')),
      useCustomRate: params.get('uc') === '1',
      customIsaiPct: Number(params.get('ir')),
      notaryPct: Number(params.get('np')),
      rppPct: Number(params.get('rp')),
      certsMxn: Number(params.get('ct'))
    };
    appState = normalizeConfig(parsed);
    if (appState.stateId === 'custom' || appState.useCustomRate) {
      userCustomIsaiPct = appState.customIsaiPct;
      const adv = el('advancedOptions');
      if (adv) adv.open = true;
    }
    isDirty = true;
    return;
  }
  try {
    const raw = localStorage.getItem(stateStorageKey);
    if (raw) {
      appState = normalizeConfig(JSON.parse(raw));
      if (appState.stateId === 'custom' || appState.useCustomRate) {
        userCustomIsaiPct = appState.customIsaiPct;
        const adv = el('advancedOptions');
        if (adv) adv.open = true;
      }
      return;
    }
  } catch {}
  appState = { ...DEFAULT_STATE };
}

function encodeShareHash() {
  const c = normalizeConfig(appState);
  const p = new URLSearchParams({
    st: c.stateId,
    p: String(c.priceMxn),
    c: String(c.cadastralMxn),
    a: String(c.appraisalMxn),
    sh: String(c.sharePct),
    uc: c.useCustomRate ? '1' : '0',
    ir: String(c.customIsaiPct),
    np: String(c.notaryPct),
    rp: String(c.rppPct),
    ct: String(c.certsMxn)
  });
  return '#s=' + p.toString();
}

function renderLawBanner(t) {
  const banner = el('lawReviewBanner');
  const txt = el('lawReviewText');
  if (!banner || !txt) return;
  const expired = isReviewDueExpired(Date.now());
  banner.hidden = !expired;
  if (expired) {
    txt.textContent = t.lawReviewWarning.replaceAll('{due}', LAW_META.reviewDue);
  }
}

function render() {
  const t = messages[currentLang()];
  const res = calculateStateClosing(appState);
  const cmp = compareStates(appState);

  renderLawBanner(t);

  for (const btn of document.querySelectorAll('[data-state]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.state === res.config.stateId));
  }
  for (const btn of document.querySelectorAll('[data-preset]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.preset) === res.config.priceMxn));
  }

  const baseNoteKey = res.baseSource === 'appraisal'
    ? 'baseNoteAppraisal'
    : res.baseSource === 'cadastral'
      ? 'baseNoteCadastral'
      : 'baseNotePrice';
  el('baseNote').textContent = t[baseNoteKey] + ' (' + formatMxnCompact(res.effectiveBaseC) + ')';
  el('advancedMeta').textContent = formatPct(res.config.sharePct, 0) + '% · ' + formatPct(res.config.notaryPct, 1) + '%';

  const sName = stateLabel(res.config.stateId, t);
  el('statusPill').textContent = res.band
    ? t.pillProg.replaceAll('{state}', sName).replaceAll('{band}', res.band)
    : t.pillFlat.replaceAll('{state}', sName).replaceAll('{rate}', formatPct(res.marginalPct, 2));

  el('heroOutput').textContent = formatMxnFromCentavos(res.totalClosingC, 2);
  el('heroSub').textContent = t.heroSub
    .replaceAll('{pct}', formatPct(res.closingPctOfBase, 2))
    .replaceAll('{total}', formatMxnCompact(res.totalCashNeededC));

  el('bdIsaiVal').textContent = formatMxnCompact(res.isaiC);
  el('bdIsaiSub').textContent = t.bdIsaiSub.replaceAll('{rate}', formatPct(res.isaiEffectivePct, 2));

  el('bdNotaryVal').textContent = formatMxnCompact(res.notaryTotalC);
  el('bdNotarySub').textContent = t.bdNotarySub
    .replaceAll('{fee}', formatMxnCompact(res.notaryFeeC))
    .replaceAll('{iva}', formatMxnCompact(res.notaryIvaC));

  el('bdRppVal').textContent = formatMxnCompact(res.registryAndCertsC);
  el('bdRppSub').textContent = t.bdRppSub
    .replaceAll('{rpp}', formatMxnCompact(res.rppFeeC))
    .replaceAll('{certs}', formatMxnCompact(res.certsC));

  el('bdTotalVal').textContent = formatMxnCompact(res.totalCashNeededC);
  el('bdTotalSub').textContent = t.bdTotalSub.replaceAll('{share}', formatPct(res.config.sharePct, 0));

  const body = el('compareBody');
  if (body) {
    const frag = document.createDocumentFragment();
    for (const row of cmp) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmp-row' + (row.config.stateId === res.config.stateId ? ' is-active' : '');
      btn.dataset.compareState = row.config.stateId;
      btn.setAttribute('aria-pressed', String(row.config.stateId === res.config.stateId));

      const s1 = document.createElement('span');
      s1.className = 'cmp-name';
      s1.textContent = stateLabel(row.config.stateId, t);

      const s2 = document.createElement('span');
      s2.className = 'cmp-val cmp-isai';
      s2.dir = 'ltr';
      const k2 = document.createElement('small');
      k2.className = 'cmp-k';
      k2.textContent = t.colIsai;
      s2.append(k2, document.createTextNode(formatMxnCompactBare(row.isaiC)));

      const s3 = document.createElement('span');
      s3.className = 'cmp-val cmp-total';
      s3.dir = 'ltr';
      const k3 = document.createElement('small');
      k3.className = 'cmp-k';
      k3.textContent = t.colTotal;
      s3.append(k3, document.createTextNode(formatMxnCompactBare(row.totalClosingC)));

      const s4 = document.createElement('span');
      s4.className = 'cmp-pct';
      s4.dir = 'ltr';
      s4.textContent = formatPct(row.isaiEffectivePct, 2) + '%';

      btn.append(s1, s2, s3, s4);
      btn.onclick = () => selectStatePreset(row.config.stateId);
      frag.append(btn);
    }
    body.replaceChildren(frag);
  }
}

function selectStatePreset(stateId) {
  const preset = STATE_PRESETS[stateId] || STATE_PRESETS.cdmx;
  const isCustom = preset.id === 'custom';
  appState = normalizeConfig({
    ...appState,
    stateId: preset.id,
    useCustomRate: isCustom,
    customIsaiPct: isCustom ? userCustomIsaiPct : preset.defaultIsaiPct,
    notaryPct: preset.notaryPct,
    rppPct: preset.rppPct,
    certsMxn: preset.certsMxn
  });
  isDirty = true;
  if (isCustom) {
    const adv = el('advancedOptions');
    if (adv) adv.open = true;
  }
  syncInputsFromState();
  saveState();
  render();
}

function setMobileTab(tab) {
  mobileTab = tab === 'compare' ? 'compare' : 'estimate';
  el('workspace').dataset.mobileTab = mobileTab;
  el('tabEstimate').setAttribute('aria-selected', String(mobileTab === 'estimate'));
  el('tabCompare').setAttribute('aria-selected', String(mobileTab === 'compare'));
}

function buildSummaryText() {
  const t = messages[currentLang()];
  const res = calculateStateClosing(appState);
  const sName = stateLabel(res.config.stateId, t);
  const lines = [
    t.appTitle + ' (' + LAW_META.region + ' · ' + LAW_META.taxYear + ')',
    sName + ' · ' + formatMxnCompact(res.effectiveBaseC) + ' (' + formatPct(res.config.sharePct, 0) + '%)',
    t.bdIsaiLabel + ': ' + formatMxnCompact(res.isaiC) + ' (' + formatPct(res.isaiEffectivePct, 2) + '%)',
    t.bdNotaryLabel + ': ' + formatMxnCompact(res.notaryTotalC),
    t.bdRppLabel + ': ' + formatMxnCompact(res.registryAndCertsC),
    t.heroLabel + ': ' + formatMxnFromCentavos(res.totalClosingC, 2) + ' (' + formatPct(res.closingPctOfBase, 2) + '%)',
    t.bdTotalLabel + ': ' + formatMxnCompact(res.totalCashNeededC)
  ];
  return lines.join('\n');
}

async function copyText(text, okMsg, failMsg) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
      return true;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? okMsg : failMsg);
    return ok;
  } catch {
    showToast(failMsg);
    return false;
  }
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  el('priceDown').setAttribute('aria-label', t.priceDownLabel);
  el('priceUp').setAttribute('aria-label', t.priceUpLabel);
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t[node.dataset.text];
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'mx-isai-buy', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

for (const btn of document.querySelectorAll('[data-state]')) {
  btn.onclick = () => selectStatePreset(btn.dataset.state);
}

for (const btn of document.querySelectorAll('[data-preset]')) {
  btn.onclick = () => {
    appState = normalizeConfig({ ...appState, priceMxn: Number(btn.dataset.preset) });
    isDirty = true;
    syncInputsFromState();
    saveState();
    render();
  };
}

el('priceDown').onclick = () => {
  appState = normalizeConfig({ ...appState, priceMxn: Math.max(0, appState.priceMxn - 250_000) });
  isDirty = true;
  syncInputsFromState();
  saveState();
  render();
};

el('priceUp').onclick = () => {
  appState = normalizeConfig({ ...appState, priceMxn: appState.priceMxn + 250_000 });
  isDirty = true;
  syncInputsFromState();
  saveState();
  render();
};

const wireNumericInput = (id, key, extra = () => ({})) => {
  el(id).oninput = () => {
    const raw = el(id).value;
    if (raw === '') return;
    appState = normalizeConfig({ ...appState, [key]: Number(raw), ...extra() });
    isDirty = true;
    saveState();
    render();
  };
  el(id).onchange = () => {
    const raw = el(id).value;
    appState = normalizeConfig({ ...appState, [key]: raw === '' ? 0 : Number(raw), ...extra() });
    syncInputsFromState();
    saveState();
    render();
  };
};

wireNumericInput('priceInput', 'priceMxn');
wireNumericInput('cadastralInput', 'cadastralMxn');
wireNumericInput('appraisalInput', 'appraisalMxn');
wireNumericInput('shareInput', 'sharePct');
wireNumericInput('customIsaiInput', 'customIsaiPct', () => {
  const v = Number(el('customIsaiInput').value);
  if (Number.isFinite(v)) userCustomIsaiPct = Math.min(15, Math.max(0, v));
  return { useCustomRate: true };
});
wireNumericInput('notaryPctInput', 'notaryPct');
wireNumericInput('rppPctInput', 'rppPct');
wireNumericInput('certsInput', 'certsMxn');

el('tabEstimate').onclick = () => setMobileTab('estimate');
el('tabCompare').onclick = () => setMobileTab('compare');

el('copySummary').onclick = () => {
  const t = messages[currentLang()];
  copyText(buildSummaryText(), t.copiedSummary, t.shareFailed);
};

el('printSheet').onclick = () => {
  if (typeof window.print === 'function') window.print();
};

el('resetBtn').onclick = () => {
  const t = messages[currentLang()];
  const prev = { ...appState };
  appState = { ...DEFAULT_STATE };
  userCustomIsaiPct = DEFAULT_STATE.customIsaiPct;
  isDirty = false;
  syncInputsFromState();
  saveState();
  render();
  showToast(t.resetDone, {
    durationMs: 4200,
    onUndo: () => {
      appState = normalizeConfig(prev);
      isDirty = true;
      syncInputsFromState();
      saveState();
      render();
    }
  });
};

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const baseUrl = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const url = baseUrl ? baseUrl + encodeShareHash() : '';
    const text = buildSummaryText();
    const payload = url ? text + '\n' + url : text;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title: t.appTitle, text, url } : { title: t.appTitle, text });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    await copyText(payload, t.shareCopied, t.shareFailed);
  };
}

loadInitialState();
syncInputsFromState();
translate();
