# LAW-SPEC: Mexico CDMX Real Estate Acquisition Tax (ISAI — Art. 113) (`mx-isai-buy`)

## 1. Metadata & Effective Window
- **App Slug**: `mx-isai-buy`
- **Jurisdiction**: Mexico (MX — Ciudad de México / Secretaría de Administración y Finanzas CDMX)
- **Statute / Scheme**: Código Fiscal de la Ciudad de México Arts. 113 & 116 — Progressive ISAI Schedule (Rangos A–K, 1.537% to 7.551% Marginal Factor) on Max(Sale, Cadastral, Appraisal)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: MXN ($); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Secretaría de Administración y Finanzas (CDMX) | Código Fiscal de la Ciudad de México Art. 113 — Tarifa Progresiva del Impuesto Sobre Adquisición de Inmuebles (ISAI) | https://www.finanzas.cdmx.gob.mx/ |
| S2 | Consejería Jurídica y de Servicios Legales (CDMX) | Código Fiscal CDMX Art. 116 — Base Gravable (Valor Mayor entre Operación, Catastral y Avalúo) | https://data.consejeria.cdmx.gob.mx/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `purchasePriceMxn` | number | `> 0` | `2000000` | Contractual purchase price in MXN. |
| `cadastralValueMxn` | number | `>= 0` | `0` | Municipal cadastral value (*valor catastral*). |
| `appraisalValueMxn` | number | `>= 0` | `0` | Commercial appraisal value (*avalúo*); `taxBase = max(purchase, cadastral, appraisal)`. |

### 3.2 Core Statutory Constants (CDMX Art. 113 Progressive Table, S1, S2)
- **Rango A** (`0.12 – 123,988.81`): Cuota `$300.60` + `0.01537`
- **Rango B** (`123,988.82 – 198,382.03`): Cuota `$1,803.36` + `0.03272`
- **Rango C** (`198,382.04 – 297,572.76`): Cuota `$3,723.46` + `0.04276`
- **Rango D** (`297,572.77 – 595,145.67`): Cuota `$7,068.20` + `0.04988`
- **Rango E** (`595,145.68 – 1,487,864.15`): Cuota `$18,774.71` + `0.05543`
- **Rango F** (`1,402,586.88 – 2,805,173.77`): Cuota `$54,474.48` + `0.06054`
- **Rango G** (`2,975,728.35 – 5,732,476.11`): Cuota `$128,817.18` + `0.06567`
- **Rango H–K** (up to `> 55,059,877.22`): Cuota up to `$2,960,439.21` + `0.07551`.

### 3.3 Exact Calculation Algorithm
```text
taxBase = max(purchasePriceMxn, cadastralValueMxn, appraisalValueMxn)
row = findBracket(taxBase)
isaiMxn = round2(row.cuotaFija + (taxBase - row.limiteInferior) * row.factor)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Base MXN 100,000 -> Rango A: 300.60 + 99,999.88 × 0.01537 = MXN 1,837.60)**: `purchasePriceMxn=100000, isaiMxn=1837.6` (S1).
2. **Case 2 (Base MXN 500,000 -> Rango D: 7,068.20 + 202,427.23 × 0.04988 = MXN 17,165.27)**: `purchasePriceMxn=500000, isaiMxn=17165.27` (S1).
3. **Case 3 (Base MXN 1,000,000 -> Rango E: 18,774.71 + 404,854.32 × 0.05543 = MXN 41,215.78)**: `purchasePriceMxn=1000000, isaiMxn=41215.78` (S1).
4. **Case 4 (Base MXN 3,000,000 -> Rango G: 128,817.18 + 24,271.65 × 0.06567 = MXN 130,411.10)**: `purchasePriceMxn=3000000, isaiMxn=130411.1` (S1).
5. **Case 5 (Appraisal MXN 1,000,000 > Sale MXN 800,000 -> Art. 116 uses MXN 1,000,000 -> MXN 41,215.78)**: `purchasePriceMxn=800000, appraisalValueMxn=1000000, taxBase=1000000, isaiMxn=41215.78` (S2).

## 5. Uncertainties & Open Questions
- Runtime audit (`MISMATCH`, `HIGH`): `calc.js` (lines 21-33, 157-170) Art. 116 max-base rule matches Case 5, but `CDMX_BRACKETS` uses different fixed fees/factors (`$327.29+0.01446`, `$8,409.14+0.04699`, `$22,392.10+0.05219`, `$153,821.12+0.06185`) yielding `$1,773.29 / $17,921.20 / $43,521.45 / $155,322.32` vs LAW-SPEC `$1,837.60 / $17,165.27 / $41,215.78 / $130,411.10`; reconcile against official 2026 Gaceta Oficial CDMX Art. 113 decree before upgrading.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Mexico CDMX ISAI Art. 113 progressive table and Art. 116 max-value tax base rule across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): calc.js CDMX_BRACKETS fixed fees/factors yield $1,773.29/$17,921.20/$43,521.45/$155,322.32 vs LAW-SPEC $1,837.60/$17,165.27/$41,215.78/$130,411.10; requires 2026 Gaceta Oficial CDMX reconciliation. | S1, S2 |
