# Roadmap

- [x] Add sourced ARR withdrawal strategies, medication effects and three substitute starting doses; 13 related tests and signed-in desktop/phone checks passed.
- [x] Add confirmed moxonidine as the fourth ARR substitute with a sourced 200-microgram daily starting dose, dosing-time distinction and product-label safety cautions; 13 related tests and signed-in desktop/phone checks passed.

- [x] Add PPGL naming (pheochromocytomas PCC / paragangliomas PGL) plus the supplied diagnostic algorithm to secondary hypertension: one shared module and panel rendered by both hypertension surfaces, glossary entries for PPGL/PCC/PGL, and searchable keywords; 13 new tests plus the full 648-test suite passed and a signed-in check confirmed the panel, the glossary popup, and the wording on Workup, Causes and Tips.

- [x] Add EasyAnat, Gait Metrics and MedGemma Online to the Clinical Apps directory (24 apps, alphabetical); the supplied gait-and-falls link was already listed as Gait & Falls, the list test now covers the path-bearing Hugging Face URL, and 7 tests plus a signed-in check confirmed the home tab and the standalone page.

- [x] Add structured ultrasound plaque measurements and individual threshold assessments; 13 focused tests passed, and signed-in checks verified live boundary results, invalid inputs, both reset controls, and phone layout without horizontal overflow.

- [x] Add Karnofsky Performance Status (KPS) under the frailty score: the supplied 100→20 states as selectable rows plus the Treatment & Trial Eligibility note (KPS ≥ 70 common trial threshold), rendered by the shared frailty scale surface so the calculator page and geriatrics frailty tab match; 3 new tests plus the full 579-test suite passed and a signed-in check confirmed the rows, selection, clear, and eligibility box.

- [x] Add "Standard Ultrasound Criteria for Plaque in the Carotid or Femoral Artery" as a bordered box in the Carotid & femoral plaque ultrasound section (IMT bands <0.8 / 0.8–1.4 mm, ≥1.0 mm or >75th percentile risk flag, and the three plaque-definition cutoffs ≥1.5 mm, ≥0.5 mm encroachment, ≥50% relative thickening); 2 new tests plus the full 576-test suite passed and a signed-in check confirmed the box renders with its border.

- [x] Add a Clinical Apps directory: home-page sunburst tab, standalone page, sidebar entry and quick-access tile, all fed by one alphabetical data file; 5 new tests plus the full 426-test suite passed and signed-in desktop/mobile checks confirmed the 11 links, tab keyboard navigation, and no mobile overlap.

- [x] Embed MCV/RDW within iron calculators instead of a separate tab; explicit if/else interpretations and diagnostic limitations added. All 18 focused tests passed; signed-in checks verified shared Hb, pattern changes, integrated copy, reset, and no runtime errors.

- [x] Add MCV/RDW iron-deficiency screening with normocytic interpretation, references, reset/export support, and tests; 18 tests and signed-in desktop/mobile checks passed.

- [x] Add shared Copy results and Download TXT controls to all clinical tabs and standalone tools; test current values, tab isolation, and downloads.
- [x] Complete signed-in browser export verification: developer account copied and downloaded the MCV/RDW result with current values and no inactive iron-study content.

- [x] Fix the nullable subscription-expiry compilation error; 18 regression tests passed, signed-in subscription rendered without runtime errors, and the automatic build reported build OK.

- [x] Adult Vaccinations: keep existing 6-vaccine co-administration schedule; add a second 8-vaccine schedule (Influenza, COVID-19, Shingrix, Tdap/Td, Hep A, PCV20, Hep B, RSV) with the user-provided 4-site layout, Visit 2 (Month 1–2) and Visit 3 (Month 6), important notes, and practical caveats.
- [x] Store supplied Razorpay test credentials securely and complete account-based checkout.
- [x] Consolidate installability and offline caching into one preview-safe PWA flow.
- [x] Enforce account access after the three-day trial and offer monthly/yearly subscriptions.
- [x] Resume unfinished account-owned Razorpay checkout without duplicate subscriptions; verify recovery and error states.
- [x] Stabilize React dependency URLs across lazy navigation and hot updates; verify signed-in subscription rendering, protected-route redirects, and three live updates without hook crashes.
- [x] Prevent mixed-generation preview modules with coordinated full reloads; signed-in subscription navigation and three live updates passed without crashes, and the automatic build reported build OK.
- [x] Replace the DKA pictures with the supplied ADA/EASD images: new diagnostic-criteria card and a combined DKA/HHS management flowchart in the gallery and on both hyperglycemic-emergency surfaces; old DKA flowchart removed.
