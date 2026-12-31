# HANDOFF — mx-isai-buy

- **Status**: `PUBLISHED_UPGRADED` (2026 CDMX Art. 113 reconciled + upgraded to `calculator-kit v1.2`)
- **Updated**: `2026-12-31`
- **Shell**: `calculator-kit v1.1.0` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: [tools/test-profile.json](../tools/test-profile.json) (`R219 confirmed v002`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs mx-isai-buy`
- **Independent Jury 2.2 Audit**: Round 1 `97/100 PASS` (0 P0 / 0 P1) — verified 2026 CDMX Art. 113 11-band continuity, 34/34 Oracles, trilingual parity, WCAG-AA contrast (`#15803d`), and Desktop/Mobile/Print CDP captures.

## Notes for GH Publisher
- Run standard single-line repo creation, push to `main`, enable GitHub Pages, and enqueue `directory-queue` using `tools/directory-names.json`.
