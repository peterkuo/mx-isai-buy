'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "mx-isai-buy",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "MX",
    "jurisdiction": "Mexico — Ciudad de México (CDMX Art. 113) & State Presets (NL / JAL / QROO / YUC)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Secretaría de Administración y Finanzas CDMX (Código Fiscal CDMX Arts. 113 & 116) & Leyes de Hacienda Estatales",
    "officialUrl": "https://www.finanzas.cdmx.gob.mx/",
    "checkedAt": "2026-12-31",
    "timeZone": "America/Mexico_City",
    "sources": [
      "Código Fiscal de la Ciudad de México Art. 113 (2026): 11-band progressive ISAI schedule (Rangos A–K, 1.446%–9.018% marginal factor).",
      "Código Fiscal de la Ciudad de México Art. 116: Taxable base is max(purchase price, cadastral value, commercial appraisal).",
      "State reference presets: Nuevo León Art. 28 bis (3.0%), Jalisco municipal (2.0%), Quintana Roo municipal (3.0%), Yucatán municipal (2.0%), plus LIVA Art. 1 (16% IVA on notary fees)."
    ],
    "exclusions": [
      "Does not include seller ISR (Impuesto Sobre la Renta) or Jornada Notarial tiered ISAI subsidy percentages.",
      "Does not include mortgage bank origination fees, fideicomiso (restricted-zone coastal bank trust) setup fees, or state-specific sub-municipal surcharges."
    ],
    "assumptions": [
      "All MXN monetary amounts are computed in exact integer centavos (1 MXN = 100 centavos) with HALF_UP rounding to 2 decimal places.",
      "Notary honoraria, RPP registry fees, and certificates represent standard 2026 market estimates; select 'ISAI Only' to isolate pure statutory transfer tax."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "mx-isai-buy-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "mx2026"
    }
  ],
  "format": {
    "currency": "MXN",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "stateId",
      "type": "enum",
      "options": [
        "cdmx",
        "nl",
        "jal",
        "qroo",
        "yuc"
      ],
      "default": "cdmx",
      "privacy": "private",
      "required": true
    },
    {
      "id": "purchasePriceMxn",
      "type": "money",
      "min": "100",
      "max": "50000000000",
      "default": "3500000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "cadastralValueMxn",
      "type": "money",
      "min": "0",
      "max": "50000000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "appraisalValueMxn",
      "type": "money",
      "min": "0",
      "max": "50000000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "ownershipSharePct",
      "type": "integer",
      "min": "1",
      "max": "100",
      "default": "100",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "notaryTier",
      "type": "enum",
      "options": [
        "standard",
        "reduced",
        "none"
      ],
      "default": "standard",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "mx2026": {
      "ivaPct": "16",
      "reducedNotaryBps": "80",
      "reducedRppBps": "20",
      "reducedCertsC": "800000",
      "cdmxBrackets": [
        {
          "min": "12",
          "max": "12398881",
          "fixedC": "32729",
          "factorPer100k": "1446",
          "band": "A"
        },
        {
          "min": "12398882",
          "max": "19838203",
          "fixedC": "212018",
          "factorPer100k": "3083",
          "band": "B"
        },
        {
          "min": "19838204",
          "max": "29757276",
          "fixedC": "441373",
          "factorPer100k": "4028",
          "band": "C"
        },
        {
          "min": "29757277",
          "max": "59514567",
          "fixedC": "840914",
          "factorPer100k": "4699",
          "band": "D"
        },
        {
          "min": "59514568",
          "max": "148786415",
          "fixedC": "2239210",
          "factorPer100k": "5219",
          "band": "E"
        },
        {
          "min": "148786416",
          "max": "297572834",
          "fixedC": "6898309",
          "factorPer100k": "5702",
          "band": "F"
        },
        {
          "min": "297572835",
          "max": "573247611",
          "fixedC": "15382112",
          "factorPer100k": "6185",
          "band": "G"
        },
        {
          "min": "573247612",
          "max": "1492832392",
          "fixedC": "32432598",
          "factorPer100k": "6425",
          "band": "H"
        },
        {
          "min": "1492832393",
          "max": "2752993863",
          "fixedC": "91515921",
          "factorPer100k": "6495",
          "band": "I"
        },
        {
          "min": "2752993864",
          "max": "5505987721",
          "fixedC": "173363409",
          "factorPer100k": "6546",
          "band": "J"
        },
        {
          "min": "5505987722",
          "max": null,
          "fixedC": "353574388",
          "factorPer100k": "9018",
          "band": "K"
        }
      ],
      "stateTable": {
        "cdmx": {
          "flatRateBps": "0",
          "notaryBps": "120",
          "rppBps": "20",
          "certsC": "1200000"
        },
        "nl": {
          "flatRateBps": "300",
          "notaryBps": "100",
          "rppBps": "20",
          "certsC": "1000000"
        },
        "jal": {
          "flatRateBps": "200",
          "notaryBps": "100",
          "rppBps": "25",
          "certsC": "1000000"
        },
        "qroo": {
          "flatRateBps": "300",
          "notaryBps": "120",
          "rppBps": "30",
          "certsC": "1200000"
        },
        "yuc": {
          "flatRateBps": "200",
          "notaryBps": "100",
          "rppBps": "20",
          "certsC": "950000"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "zero",
      "op": "const",
      "value": {
        "int": "0"
      }
    },
    {
      "id": "ten",
      "op": "const",
      "value": {
        "int": "10"
      }
    },
    {
      "id": "hundred",
      "op": "const",
      "value": {
        "int": "100"
      }
    },
    {
      "id": "tenThousand",
      "op": "const",
      "value": {
        "int": "10000"
      }
    },
    {
      "id": "hundredThousand",
      "op": "const",
      "value": {
        "int": "100000"
      }
    },
    {
      "id": "strPrice",
      "op": "const",
      "value": {
        "literal": "price"
      }
    },
    {
      "id": "strCadastral",
      "op": "const",
      "value": {
        "literal": "cadastral"
      }
    },
    {
      "id": "strAppraisal",
      "op": "const",
      "value": {
        "literal": "appraisal"
      }
    },
    {
      "id": "strFlat",
      "op": "const",
      "value": {
        "literal": "FLAT"
      }
    },
    {
      "id": "maxPriceCadastral",
      "op": "math.max",
      "args": [
        "$in.purchasePriceMxn",
        "$in.cadastralValueMxn"
      ]
    },
    {
      "id": "taxBaseFullMxn",
      "op": "math.max",
      "args": [
        "$n.maxPriceCadastral",
        "$in.appraisalValueMxn"
      ]
    },
    {
      "id": "appraisalGtPrice",
      "op": "logic.gt",
      "args": [
        "$in.appraisalValueMxn",
        "$in.purchasePriceMxn"
      ]
    },
    {
      "id": "appraisalGteCadastral",
      "op": "logic.gte",
      "args": [
        "$in.appraisalValueMxn",
        "$in.cadastralValueMxn"
      ]
    },
    {
      "id": "isAppraisalBase",
      "op": "logic.and",
      "args": [
        "$n.appraisalGtPrice",
        "$n.appraisalGteCadastral"
      ]
    },
    {
      "id": "isCadastralBase",
      "op": "logic.gt",
      "args": [
        "$in.cadastralValueMxn",
        "$in.purchasePriceMxn"
      ]
    },
    {
      "id": "baseSourceNonAppraisal",
      "op": "logic.if",
      "args": [
        "$n.isCadastralBase",
        "$n.strCadastral",
        "$n.strPrice"
      ]
    },
    {
      "id": "baseSource",
      "op": "logic.if",
      "args": [
        "$n.isAppraisalBase",
        "$n.strAppraisal",
        "$n.baseSourceNonAppraisal"
      ]
    },
    {
      "id": "effectiveBaseMxn",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxBaseFullMxn",
        "$in.ownershipSharePct",
        "$n.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "purchaseShareMxn",
      "op": "math.mulDivRound",
      "args": [
        "$in.purchasePriceMxn",
        "$in.ownershipSharePct",
        "$n.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "isCdmx",
      "op": "logic.eq",
      "args": [
        "$in.stateId",
        "cdmx"
      ]
    },
    {
      "id": "cdmxRowMin",
      "op": "lookup.range",
      "args": [
        "$p.cdmxBrackets",
        "$n.taxBaseFullMxn"
      ],
      "field": "min"
    },
    {
      "id": "cdmxRowFixed",
      "op": "lookup.range",
      "args": [
        "$p.cdmxBrackets",
        "$n.taxBaseFullMxn"
      ],
      "field": "fixedC"
    },
    {
      "id": "cdmxRowFactor",
      "op": "lookup.range",
      "args": [
        "$p.cdmxBrackets",
        "$n.taxBaseFullMxn"
      ],
      "field": "factorPer100k"
    },
    {
      "id": "cdmxRowBand",
      "op": "lookup.range",
      "args": [
        "$p.cdmxBrackets",
        "$n.taxBaseFullMxn"
      ],
      "field": "band"
    },
    {
      "id": "cdmxExcessC",
      "op": "math.sub",
      "args": [
        "$n.taxBaseFullMxn",
        "$n.cdmxRowMin"
      ]
    },
    {
      "id": "cdmxMarginalC",
      "op": "math.mulDivRound",
      "args": [
        "$n.cdmxExcessC",
        "$n.cdmxRowFactor",
        "$n.hundredThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cdmxIsaiFullC",
      "op": "math.add",
      "args": [
        "$n.cdmxRowFixed",
        "$n.cdmxMarginalC"
      ]
    },
    {
      "id": "stateFlatRateBps",
      "op": "lookup.exact",
      "args": [
        "$p.stateTable",
        "$in.stateId"
      ],
      "field": "flatRateBps"
    },
    {
      "id": "flatIsaiFullC",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxBaseFullMxn",
        "$n.stateFlatRateBps",
        "$n.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "flatFactorPer100k",
      "op": "math.mul",
      "args": [
        "$n.stateFlatRateBps",
        "$n.ten"
      ]
    },
    {
      "id": "isaiFullMxn",
      "op": "logic.if",
      "args": [
        "$n.isCdmx",
        "$n.cdmxIsaiFullC",
        "$n.flatIsaiFullC"
      ]
    },
    {
      "id": "cdmxBand",
      "op": "logic.if",
      "args": [
        "$n.isCdmx",
        "$n.cdmxRowBand",
        "$n.strFlat"
      ]
    },
    {
      "id": "cdmxRowFactorInt",
      "op": "math.add",
      "args": [
        "$n.cdmxRowFactor",
        "$n.zero"
      ]
    },
    {
      "id": "marginalFactorPer100k",
      "op": "logic.if",
      "args": [
        "$n.isCdmx",
        "$n.cdmxRowFactorInt",
        "$n.flatFactorPer100k"
      ]
    },
    {
      "id": "isaiMxn",
      "op": "math.mulDivRound",
      "args": [
        "$n.isaiFullMxn",
        "$in.ownershipSharePct",
        "$n.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "isaiEffectiveBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.isaiMxn",
        "$n.tenThousand",
        "$n.effectiveBaseMxn"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "stateNotaryBps",
      "op": "lookup.exact",
      "args": [
        "$p.stateTable",
        "$in.stateId"
      ],
      "field": "notaryBps"
    },
    {
      "id": "stateRppBps",
      "op": "lookup.exact",
      "args": [
        "$p.stateTable",
        "$in.stateId"
      ],
      "field": "rppBps"
    },
    {
      "id": "stateCertsC",
      "op": "lookup.exact",
      "args": [
        "$p.stateTable",
        "$in.stateId"
      ],
      "field": "certsC"
    },
    {
      "id": "isTierNone",
      "op": "logic.eq",
      "args": [
        "$in.notaryTier",
        "none"
      ]
    },
    {
      "id": "isTierReduced",
      "op": "logic.eq",
      "args": [
        "$in.notaryTier",
        "reduced"
      ]
    },
    {
      "id": "notaryBpsNonNone",
      "op": "logic.if",
      "args": [
        "$n.isTierReduced",
        "$p.reducedNotaryBps",
        "$n.stateNotaryBps"
      ]
    },
    {
      "id": "effectiveNotaryBps",
      "op": "logic.if",
      "args": [
        "$n.isTierNone",
        "$n.zero",
        "$n.notaryBpsNonNone"
      ]
    },
    {
      "id": "rppBpsNonNone",
      "op": "logic.if",
      "args": [
        "$n.isTierReduced",
        "$p.reducedRppBps",
        "$n.stateRppBps"
      ]
    },
    {
      "id": "effectiveRppBps",
      "op": "logic.if",
      "args": [
        "$n.isTierNone",
        "$n.zero",
        "$n.rppBpsNonNone"
      ]
    },
    {
      "id": "certsNonNone",
      "op": "logic.if",
      "args": [
        "$n.isTierReduced",
        "$p.reducedCertsC",
        "$n.stateCertsC"
      ]
    },
    {
      "id": "certsFeeRaw",
      "op": "logic.if",
      "args": [
        "$n.isTierNone",
        "$n.zero",
        "$n.certsNonNone"
      ]
    },
    {
      "id": "certsFeeMxn",
      "op": "math.add",
      "args": [
        "$n.certsFeeRaw",
        "$n.zero"
      ]
    },
    {
      "id": "notaryFeeMxn",
      "op": "math.mulDivRound",
      "args": [
        "$n.effectiveBaseMxn",
        "$n.effectiveNotaryBps",
        "$n.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "notaryIvaMxn",
      "op": "math.mulDivRound",
      "args": [
        "$n.notaryFeeMxn",
        "$p.ivaPct",
        "$n.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "notaryTotalMxn",
      "op": "math.add",
      "args": [
        "$n.notaryFeeMxn",
        "$n.notaryIvaMxn"
      ]
    },
    {
      "id": "rppFeeMxn",
      "op": "math.mulDivRound",
      "args": [
        "$n.effectiveBaseMxn",
        "$n.effectiveRppBps",
        "$n.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "registryAndCertsMxn",
      "op": "math.add",
      "args": [
        "$n.rppFeeMxn",
        "$n.certsFeeMxn"
      ]
    },
    {
      "id": "isaiPlusNotary",
      "op": "math.add",
      "args": [
        "$n.isaiMxn",
        "$n.notaryTotalMxn"
      ]
    },
    {
      "id": "totalClosingCostsMxn",
      "op": "math.add",
      "args": [
        "$n.isaiPlusNotary",
        "$n.registryAndCertsMxn"
      ]
    },
    {
      "id": "closingPctBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalClosingCostsMxn",
        "$n.tenThousand",
        "$n.effectiveBaseMxn"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "totalCashNeededMxn",
      "op": "math.add",
      "args": [
        "$n.purchaseShareMxn",
        "$n.totalClosingCostsMxn"
      ]
    }
  ],
  "outputs": [
    {
      "id": "taxBaseFullMxn",
      "ref": "$n.taxBaseFullMxn",
      "type": "money",
      "primary": false
    },
    {
      "id": "effectiveBaseMxn",
      "ref": "$n.effectiveBaseMxn",
      "type": "money",
      "primary": false
    },
    {
      "id": "purchaseShareMxn",
      "ref": "$n.purchaseShareMxn",
      "type": "money",
      "primary": false
    },
    {
      "id": "baseSource",
      "ref": "$n.baseSource",
      "type": "text",
      "primary": false
    },
    {
      "id": "cdmxBand",
      "ref": "$n.cdmxBand",
      "type": "text",
      "primary": false
    },
    {
      "id": "marginalFactorPer100k",
      "ref": "$n.marginalFactorPer100k",
      "type": "integer",
      "primary": false
    },
    {
      "id": "isaiFullMxn",
      "ref": "$n.isaiFullMxn",
      "type": "money",
      "primary": false
    },
    {
      "id": "isaiMxn",
      "ref": "$n.isaiMxn",
      "type": "money",
      "primary": false
    },
    {
      "id": "isaiEffectiveBps",
      "ref": "$n.isaiEffectiveBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "notaryFeeMxn",
      "ref": "$n.notaryFeeMxn",
      "type": "money",
      "primary": false
    },
    {
      "id": "notaryIvaMxn",
      "ref": "$n.notaryIvaMxn",
      "type": "money",
      "primary": false
    },
    {
      "id": "notaryTotalMxn",
      "ref": "$n.notaryTotalMxn",
      "type": "money",
      "primary": false
    },
    {
      "id": "rppFeeMxn",
      "ref": "$n.rppFeeMxn",
      "type": "money",
      "primary": false
    },
    {
      "id": "certsFeeMxn",
      "ref": "$n.certsFeeMxn",
      "type": "money",
      "primary": false
    },
    {
      "id": "registryAndCertsMxn",
      "ref": "$n.registryAndCertsMxn",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalClosingCostsMxn",
      "ref": "$n.totalClosingCostsMxn",
      "type": "money",
      "primary": true
    },
    {
      "id": "closingPctBps",
      "ref": "$n.closingPctBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "totalCashNeededMxn",
      "ref": "$n.totalCashNeededMxn",
      "type": "money",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
