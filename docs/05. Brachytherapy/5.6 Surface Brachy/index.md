# 5.6 Surface Brachy

<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## 1. Topic { #topic }

- Explain how applicator contact, curvature, and target depth affect superficial dose.

## 2. Readings { #readings }

1. [AAPM and GEC-ESTRO TG-253 Surface Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=205)
1. [AAPM TG-186 model-based dose calculation](https://www.aapm.org/pubs/reports/detail.asp?docid=138)
1. [AAPM TG-167 — Evaluation of innovative brachytherapy devices](https://www.aapm.org/pubs/reports/detail.asp?docid=158)
1. [AAPM MPPG 13.a Part B — Skin applicator comparison in Table 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC12256571/)
1. [ABS updated partial breast irradiation consensus](https://doi.org/10.1016/j.brachy.2022.07.004)
1. [ABS consensus on intraoperative radiation therapy](https://doi.org/10.1016/j.brachy.2019.01.015)
1. [AAPM TG-72 — Mobile electron IORT](https://www.aapm.org/pubs/reports/detail.asp?docid=93)

## 3. Practicum { #practice }

1. Plan one or two surface brachytherapy library cases using de-identified training data.
1. Compare a cone-type applicator with a flap or custom mold. Document contact, target depth and channel geometry before reviewing the dose.
1. For related APBI practice, contour and plan one intracavitary breast training case. The supplemental breast and IORT notes cover this exercise.

## 4. Study Summary { #study-summary }

![Conceptual comparison of APBI, IORT, and surface applicator contact.](../../assets/brachy-study/week-06.png)

- **Figure source** Original geometry comparison. See [TG-253 for surface applicators and commissioning](https://www.aapm.org/pubs/reports/detail.asp?docid=205) and [MPPG 13.a Part B, Table 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC12256571/).

### 4.1 Surface brachytherapy { #surface-brachytherapy }
- Surface applicators bring a source close to a superficial lesion.
- A reliable plan depends on the applicator’s commissioned geometry and dose distribution, lesion depth and lateral extent, applicator contact, air gaps, dwell positions, source path, and any bolus or shielding.
- Small applicator geometry can produce steep gradients, so a minor shift or gap may change surface and depth dose substantially.
- Verify the selected applicator, orientation, source-to-surface distance or reference geometry, active dwell area, treatment length, and dose at the prescribed reference depth.
- Document applicator-specific commissioning and QA rather than assuming the treatment planning system’s generic source model captures every applicator effect.

- **Read alongside** [AAPM/GEC-ESTRO TG-253, Surface Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=205)

### 4.2 Comparing superficial and related techniques { #comparing-superficial-and-related-techniques }

| Technique | Geometry to inspect |
| --- | --- |
| Shielded cone | Applicator diameter, source-to-surface geometry, cap and contact |
| Flap or custom mold | Curvature, conformity, catheter spacing, reconstruction and air gaps |
| Breast APBI | Cavity geometry, target coverage and nearby skin, ribs or chest wall |
| Electron IORT | Applicator orientation, output and the depth-dose characteristics of the system |

- **TG-253 context:** Compare how dose calculation and commissioning differ among radionuclide applicators and electronic sources. Treat manufacturer data as part of a locally validated workflow.
- **TG-72 scope:** The report covers mobile electron IORT. Electronic surface brachytherapy and low-energy x-ray IORT require their own commissioning context.
- **Technique choice:** Start with the anatomy, depth and geometry. Compare the applicable report and local commissioning data before interpreting a dose distribution.


## 5. Breast Brachytherapy { #breast-brachytherapy }

### 5.1 APBI planning and applicators { #breast-apbi }

| Technique | What to compare in a teaching case |
| --- | --- |
| Intracavitary balloon or strut device | Cavity conformance, device orientation, active channels and proximity to skin or chest wall |
| Multicatheter interstitial implant | Catheter layout, tumor-bed coverage, intercatheter spacing and high-dose regions |
| Breast IORT | Applicator geometry, tissue contact, depth-dose shape and commissioning for the specific system |

- **Imaging and contours:** Identify the lumpectomy cavity, target definition, skin, ribs and chest wall as relevant to the study protocol.
- **Plan review:** Record how applicator geometry affects the target DVH, skin and chest-wall dose, and dose homogeneity.
- **Study comparison:** Match clinical selection, technique and reporting to the study you are reading. Keep electron IORT and low-energy x-ray systems distinct.

### 5.2 Breast Practicum { #breast-practicum }

1. Contour and plan one intracavitary breast brachytherapy library case using de-identified training images.
1. Record the cavity, applicator, target and organs at risk. Review the dose distribution and compare the results with the selected study protocol.
1. Compare the applicator contact, dose falloff and verification steps with a conceptual IORT setup.

### 5.3 Breast readings { #breast-readings }

1. [ABS 2022 consensus update — Partial breast irradiation](https://doi.org/10.1016/j.brachy.2022.07.004)
1. [NSABP B-39/RTOG 0413 trial — Published results](https://pmc.ncbi.nlm.nih.gov/articles/PMC7199428/)
1. [ABS consensus on intraoperative radiation therapy](https://doi.org/10.1016/j.brachy.2019.01.015)
1. [AAPM TG-72 — Mobile electron IORT](https://www.aapm.org/pubs/reports/detail.asp?docid=93)
1. [AAPM MPPG 13.a Part B — Breast imaging and verification](https://pmc.ncbi.nlm.nih.gov/articles/PMC12256571/)

## 6. Related study pages { #related-study-pages }

- <a href="../5.11_Eight_Week_Brachytherapy_Curriculum/week-06/">Breast APBI and IORT study notes</a>

---

## 7. Study Resources { #study-resources }

- <a href="/01.%20Therapy%20Physics%20Basics/Flashcards/">Flashcards</a>
- <a href="/01.%20Therapy%20Physics%20Basics/Question%20Bank/">ABR Part 2 Question Bank</a>
