# LAW-SPEC: Mexico Real Estate Acquisition Tax (ISAI — CDMX Art. 113 & State Presets) (`mx-isai-buy`)

## 1. Metadata & Effective Window
- **App Slug**: `mx-isai-buy`
- **Jurisdiction**: Mexico (MX — Ciudad de México / Secretaría de Administración y Finanzas CDMX, plus state presets for Nuevo León, Jalisco, Quintana Roo, and Yucatán)
- **Statute / Scheme**: Código Fiscal de la Ciudad de México Arts. 113 & 116 — 2026 Progressive ISAI Schedule (Rangos A–K, 1.446% to 9.018% Marginal Factor) on `max(purchasePrice, cadastralValue, appraisalValue)`, co-ownership proportion, state flat-rate presets, and Escrituración (Notary + 16% IVA + RPP + Certificates)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: MXN ($); exact integer centavos (`1 MXN = 100 centavos`), rounded `HALF_UP` to 2 decimal places.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Secretaría de Administración y Finanzas (CDMX) / Gaceta Oficial CDMX | Código Fiscal de la Ciudad de México Art. 113 — Tarifa Progresiva del Impuesto Sobre Adquisición de Inmuebles (ISAI) 2026 (Rangos A–K) | https://www.finanzas.cdmx.gob.mx/ |
| S2 | Consejería Jurídica y de Servicios Legales (CDMX) | Código Fiscal CDMX Art. 116 — Base Gravable (Valor Mayor entre Contraprestación, Valor Catastral y Avalúo Comercial) | https://data.consejeria.cdmx.gob.mx/ |
| S3 | Congreso del Estado de Nuevo León / Leyes de Hacienda Estatales | Ley de Hacienda del Estado de Nuevo León Art. 28 bis (3.0% ISAI) & Municipal Reference Schedules (Jalisco 2.0%, Quintana Roo 3.0%, Yucatán 2.0%) | https://www.hcnl.gob.mx/trabajo_legislativo/leyes/leyes/ley_de_hacienda_del_estado_de_nuevo_leon/ |
| S4 | Servicio de Administración Tributaria (SAT) | Ley del Impuesto al Valor Agregado (LIVA) Art. 1 — 16% IVA on Notary Honoraria | https://www.sat.gob.mx/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `stateId` | enum | `cdmx`, `nl`, `jal`, `qroo`, `yuc` | `cdmx` | Jurisdiction selector (CDMX progressive Art. 113 vs. state flat-rate presets). |
| `purchasePriceMxn` | money | `1.00` – `500000000.00` | `3500000.00` | Contractual purchase price in MXN (ungrouped, ≤ 2 decimal places, strictly positive). |
| `cadastralValueMxn` | money | `0.00` – `500000000.00` | `0.00` | Municipal cadastral value (*valor catastral / boleta predial*). |
| `appraisalValueMxn` | money | `0.00` – `500000000.00` | `0.00` | Commercial appraisal value (*avalúo*); `taxBaseFull = max(purchasePrice, cadastralValue, appraisalValue)`. |
| `ownershipSharePct` | integer | `1` – `100` | `100` | Acquired ownership share (%) for co-ownership (*copropiedad*); ISAI and closing base scale proportionally. |
| `notaryTier` | enum | `standard`, `reduced`, `none` | `standard` | Escrituración fee tier (`standard` state typical, `reduced` Jornada Notarial / negotiated, `none` ISAI-only). |

### 3.2 Core Statutory Constants (2026 CDMX Art. 113 Progressive Table, S1, S2)
Every bracket boundary is mathematically continuous (`cuotaFija_n + (limiteSuperior_n - limiteInferior_n) * factor_n = cuotaFija_{n+1}` within $0.01):

| Rango | Límite Inferior (MXN) | Límite Superior (MXN) | Cuota Fija (MXN) | Factor sobre Excedente |
|---|---|---|---|---|
| **A** | `$0.12` | `$123,988.81` | `$327.29` | `0.01446` (1.446%) |
| **B** | `$123,988.82` | `$198,382.03` | `$2,120.18` | `0.03083` (3.083%) |
| **C** | `$198,382.04` | `$297,572.76` | `$4,413.73` | `0.04028` (4.028%) |
| **D** | `$297,572.77` | `$595,145.67` | `$8,409.14` | `0.04699` (4.699%) |
| **E** | `$595,145.68` | `$1,487,864.15` | `$22,392.10` | `0.05219` (5.219%) |
| **F** | `$1,487,864.16` | `$2,975,728.34` | `$68,983.09` | `0.05702` (5.702%) |
| **G** | `$2,975,728.35` | `$5,732,476.11` | `$153,821.12` | `0.06185` (6.185%) |
| **H** | `$5,732,476.12` | `$14,928,323.92` | `$324,325.98` | `0.06425` (6.425%) |
| **I** | `$14,928,323.93` | `$27,529,938.63` | `$915,159.21` | `0.06495` (6.495%) |
| **J** | `$27,529,938.64` | `$55,059,877.21` | `$1,733,634.09` | `0.06546` (6.546%) |
| **K** | `$55,059,877.22` | En adelante | `$3,535,743.88` | `0.09018` (9.018%) |

#### State Flat-Rate & Escrituración Reference Presets (S3, S4)
- **CDMX (`cdmx`)**: Progressive Art. 113; Standard notary `1.20%` (+16% IVA), RPP `0.20%`, certificates `MXN 12,000.00`.
- **Nuevo León (`nl`)**: Flat `3.00%` ISAI; Standard notary `1.00%` (+16% IVA), RPP `0.20%`, certificates `MXN 10,000.00`.
- **Jalisco (`jal`)**: Flat `2.00%` ISAI; Standard notary `1.00%` (+16% IVA), RPP `0.25%`, certificates `MXN 10,000.00`.
- **Quintana Roo (`qroo`)**: Flat `3.00%` ISAI; Standard notary `1.20%` (+16% IVA), RPP `0.30%`, certificates `MXN 12,000.00`.
- **Yucatán (`yuc`)**: Flat `2.00%` ISAI; Standard notary `1.00%` (+16% IVA), RPP `0.20%`, certificates `MXN 9,500.00`.
- **Reduced Notary Tier (`reduced`)**: Notary `0.80%` (+16% IVA), RPP `0.20%`, certificates `MXN 8,000.00`.
- **ISAI Only (`none`)**: Notary `0%`, IVA `0`, RPP `0%`, certificates `0`.

### 3.3 Exact Calculation Algorithm
```text
taxBaseFullC = max(purchasePriceC, cadastralValueC, appraisalValueC)
effectiveBaseC = round_half_up(taxBaseFullC * ownershipSharePct / 100)
purchaseShareC = round_half_up(purchasePriceC * ownershipSharePct / 100)

if stateId == 'cdmx':
  row = findBracket(taxBaseFullC)   # Rangos A–K
  isaiFullC = row.fixedC + round_half_up((taxBaseFullC - row.minC) * row.factorPer100k / 100000)
else:
  isaiFullC = round_half_up(taxBaseFullC * state.flatRateBps / 10000)

isaiC = round_half_up(isaiFullC * ownershipSharePct / 100)
notaryFeeC = round_half_up(effectiveBaseC * notaryBps / 10000)
notaryIvaC = round_half_up(notaryFeeC * 16 / 100)
notaryTotalC = notaryFeeC + notaryIvaC
rppFeeC = round_half_up(effectiveBaseC * rppBps / 10000)
registryAndCertsC = rppFeeC + certsC
totalClosingCostsC = isaiC + notaryTotalC + registryAndCertsC
totalCashNeededC = purchaseShareC + totalClosingCostsC
```

## 4. Independent Ground-Truth Spot Checks (6 Cases)
1. **Case 1 (CDMX Rango A, MXN 100,000)**: `327.29 + (100,000.00 - 0.12) * 0.01446 = 327.29 + 1,446.00 = MXN 1,773.29` (`177329` centavos) (S1).
2. **Case 2 (CDMX Rango D, MXN 500,000)**: `8,409.14 + (500,000.00 - 297,572.77) * 0.04699 = 8,409.14 + 9,512.06 = MXN 17,921.20` (`1792120` centavos) (S1).
3. **Case 3 (CDMX Rango E, MXN 1,000,000)**: `22,392.10 + (1,000,000.00 - 595,145.68) * 0.05219 = 22,392.10 + 21,129.35 = MXN 43,521.45` (`4352145` centavos) (S1).
4. **Case 4 (CDMX Rango G, MXN 3,000,000)**: `153,821.12 + (3,000,000.00 - 2,975,728.35) * 0.06185 = 153,821.12 + 1,501.20 = MXN 155,322.32` (`15532232` centavos) (S1).
5. **Case 5 (CDMX Art. 116 Max Base — Appraisal MXN 1,000,000 > Purchase MXN 800,000)**: `taxBaseFull = MXN 1,000,000.00`, `baseSource = "appraisal"`, `isai = MXN 43,521.45` (`4352145` centavos) (S1, S2).
6. **Case 6 (Nuevo León 3.0% Flat, MXN 3,500,000, Standard Notary)**: `isai = 105,000.00`, `notaryFee = 35,000.00`, `notaryIva = 5,600.00`, `rpp = 7,000.00`, `certs = 10,000.00`, `totalClosing = 162,600.00` (S3, S4).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Initial draft of Mexico CDMX ISAI Art. 113 & Art. 116 before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | Flagged mismatch between DRAFT table (`$300.60`/`$1,803.36`) and `calc.js` (`$327.29`/`$2,120.18`); requested 2026 Gaceta Oficial CDMX reconciliation. | S1, S2 |
| 2026-12-31 | calculator-kit-v1.2-upgrade | `verified-enacted-in-force` | Reconciled against 2026 Código Fiscal CDMX Art. 113 official 11-band table (A–K, continuous to $0.01 at every boundary); corrected broken DRAFT Rango F gap/overlap (`$1,402,586.88–$2,805,173.77`), added state flat-rate & Escrituración specs, and migrated to single-engine `calculator-kit v1.2` with 34 independent Oracles. | S1, S2, S3, S4 |
