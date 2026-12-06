# CRC-WEB-001 / GFX permanent commissioning candidate
Status: engineering candidate only. Public accessibility, engineering checks, independent acceptance and commercial commissioning are different states.

## Implemented candidate scope
- Centauri primary master logo: nine original vector paths, original fills, white field and clear-space canvas, extracted from page 2 of Centauri Brand Manual. Source SHA-256: 5531e3cfd5f26026f4165f0bb31e57fa8f8300cf069a4eab1030115d8968fa1e. SVG SHA-256: 7d83fab386a97470dd78afe31c3371245e909ec9ed2d7b07d8bc4aba9df9c00d. No new lockup or third-party logos.
- Corporate palette, white header/footer and static-first split hero. System-font fallback remains until licensed typography is available.
- Nine public division pages plus four registered governance/shared-service labels; no private endpoint is exposed. Earth-to-stars narrative is prospective.
- Regression and smoke tests; existing 15-minute read-only worker extended to compare live asset bytes against the default branch and detect missing portfolio labels/GFX revision. No second schedule.
- Existing source/domain, customer intake, indexing, email/CRM and release boundaries remain closed.

## Requirement-to-evidence bindings
| Requirement | Implementation / evidence | Acceptance |
| --- | --- | --- |
| CRC-WEB-001/GFX-01 original master | SVG, GFX contract, logo hash regression, live SVG hash | Independent visual/provenance acceptance |
| CRC-WEB-001/GFX-02 visual system | corporate-gfx.css, header/footer, journey | Desktop/mobile, keyboard, contrast, motion, image rights and performance tests |
| CRC-WEB-001/GFX-03 enterprise coverage | enterprise-public-coverage.mjs, divisions, tests | Canonical CRC governance confirms registered scope and publication rights |
| CRC-WEB-001/OPS-01 recurring evidence | existing readiness workflow, no duplicate cadence | Latest schedule run and exact-commit production evidence |
| CRC-WEB-001/OPS-02 operational delivery | existing fail-closed inquiry and CRM contracts | Authenticated executor, provider provisioning, isolation and independently verified synthetic customer delivery required |
| CRC-WEB-001/RELEASE | exact Git commit, Vercel preview, tests | F60 independent acceptance, F70 single CEO exact-candidate release, F80 live domain verification |

## Release sequence
Keep the active production build and rollback available. Build and test candidate; record independent evidence in the governing CRC system. Promote only after required release controls and exact-candidate authorization. Verify domain, all public routes and logo bytes after release; keep protected systems segregated. Do not infer service activation or an independent commissioning pass from CI, deployment readiness or this document.

No secrets, customer data, internal control-plane configuration or proprietary fonts are committed here. A standalone read-only monitor does not implement autonomous remediation; the governed authenticated execution and independent receipt mechanism remain separate dependencies.
