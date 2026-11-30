# 5.7 Prostate Brachy

<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## 1. Topic { #topic }

- Compare temporary HDR implants and permanent LDR seeds by delivery method and dose evaluation.

## 2. Readings { #readings }

1. [ABS prostate brachytherapy guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/prostate/)
1. [ABS HDR prostate consensus](https://cancer.ucsf.edu/node/64981)
1. [ABS TRUS-guided permanent prostate implants](https://doi.org/10.1016/j.brachy.2011.07.005)
1. [AAPM TG-64 — Permanent prostate seed implant physics](https://www.aapm.org/pubs/reports/detail.asp?docid=67)
1. [AAPM TG-137 — Postimplant dose prescription and reporting](https://www.aapm.org/pubs/reports/detail.asp?docid=122)
1. [AAPM TG-128 — Prostate ultrasound QA](https://www.aapm.org/pubs/reports/detail.asp?docid=117)
1. [AAPM TG-192 — Image-guided robotic brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=139)

## 3. Practicum { #practice }

1. Observe or plan two to four supervised HDR prostate cases or use de-identified library cases.
1. Copy one training plan, re-optimize it, and compare the original and revised target and OAR DVHs. Record what changed in the dwell weighting and why.

## 4. Study Summary { #study-summary }

![TRUS probe and template grid support prostate implant geometry.](../../assets/brachy-study/week-03.png)

- **Figure source** Original TRUS and grid diagram. Compare [TG-128, Figures 1–3 for probe and test setup](https://www.aapm.org/pubs/reports/detail.asp?docid=117) and [TG-137 for permanent implant reporting](https://www.aapm.org/pubs/reports/detail.asp?docid=122).

### 4.1 HDR and permanent seed pathways { #hdr-and-permanent-seed-pathways }
- HDR prostate brachytherapy uses temporary catheters or needles connected to a remote afterloader.
- The patient is positioned, the prostate and nearby structures are imaged, catheters are inserted through a template or freehand approach, and the applicator geometry is reconstructed for planning.
- The physicist checks catheter identity, tip locations, dwell positions, channel assignments, target/OAR contours, optimization, and delivery parameters.
- Each insertion and image set creates a geometry-specific plan; if the applicators are repositioned, the prior plan cannot simply be reused without verifying the geometry.
- Permanent seed implants use many low-activity sources left in the prostate.
- Isotope choice affects half-life, photon energy, dose-rate history, implant workflow, and follow-up.
- Common sources include I-125, Pd-103, and Cs-131.
- Source strength and dosimetry parameters must match the seed model and calibration convention.
- Post-implant imaging and dosimetry assess the delivered implant; ultrasound-based intraoperative planning and CT-based post-implant analysis answer different questions.
- HDR and LDR prescriptions, margins, and constraints are guideline- and protocol-specific.
- Avoid transplanting a numeric constraint from one regimen to another.
- Review the physician’s written prescription, risk group, prior treatment, target definition, urethra, rectum, bladder, and any relevant treatment history.

- **Read alongside** [ABS prostate consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/prostate/) · [AAPM TG-64, Permanent Prostate Seed Implant Brachytherapy](https://www.aapm.org/pubs/reports/default.asp?s=Prostate+Seed) · [AAPM TG-137, Dose Prescription and Reporting for Permanent Prostate Implants](https://aapm.org/pubs/reports/default.asp?s=Dose+Prescription)

### 4.2 Postimplant evaluation and reporting { #postimplant-evaluation-and-reporting }

| Metric | Meaning in a named structure |
| --- | --- |
| D90 | Dose received by 90% of the volume |
| V100 | Volume or percentage receiving at least the prescription dose |
| V150 | Volume or percentage receiving at least 150% of prescription |

- **HDR:** Review catheter and dwell reconstruction, estimate how geometry changes would affect the plan, and compare dose-volume measures after re-optimization.
- **Permanent seeds:** Use TG-137 to understand imaging modality, timing, contouring, seed localization and reporting. Edema and seed localization can change apparent coverage between studies.
- **Reporting discipline:** State the structure, dose units, whether volume is relative or absolute, and the imaging time point when comparing plans.

---

## 5. Study Resources { #study-resources }

- <a href="/01.%20Therapy%20Physics%20Basics/Flashcards/">Flashcards</a>
- <a href="/01.%20Therapy%20Physics%20Basics/Question%20Bank/">ABR Part 2 Question Bank</a>
