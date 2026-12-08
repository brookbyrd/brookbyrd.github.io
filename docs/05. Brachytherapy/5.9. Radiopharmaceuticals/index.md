# 5.9 Radiopharmaceuticals

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#topic">1 Topic</a></li>
<li><a href="#source-figure">1.1 Effective half-life</a></li>
<li><a href="#readings">2 Readings</a></li>
<li><a href="#practice">3 Suggested Practicum:</a></li>
<li><a href="#study-summary">4 Study Summary</a></li>
<li><a href="#petct-image-formation-and-quantitation">4.1 PET/CT image formation and quantitation</a></li>
<li><a href="#activity-measurement-and-dose-calibrators">4.2 Activity measurement and dose calibrators</a></li>
<li><a href="#iodine-131">4.3 I-131 Sodium Iodide</a></li>
<li><a href="#lutetium-177">4.4 Lu-177 DOTATATE</a></li>
<li><a href="#radium-223">4.5 Ra-223 Dichloride</a></li>
<li><a href="#yttrium-90">4.6 Y-90 Microsphere Radioembolization</a></li>
<li><a href="#compare-the-therapy-and-assay-workflows">4.7 Compare the therapy and assay workflows</a></li>
<li><a href="#patient-release">4.8 Patient release and documentation</a></li>
<li><a href="#cfr-source-excerpts">5 10 CFR source excerpts</a></li>
<li><a href="#cfr-35-75">5.1 §35.75 Patient release and written instructions</a></li>
<li><a href="#study-resources">6 Study Resources</a></li>
<li><a href="#chapter-practice">7 ABR-style practice questions</a></li>
</ol>



<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


## 1 Topic { #topic }
- Distinguish PET/CT image QA, radionuclide activity assay, and therapy verification.




<figure class="chapter-figure" id="source-figure"><figcaption><strong>1.1 Effective half-life</strong> Physical decay and biological clearance both shorten the time that activity remains in the body. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">R5 Reading Notes, slide 121.</a></small></figcaption><a aria-label="Enlarge Effective half-life" href="/assets/brachy-study/r5-slide-121.png"><img alt="Effective half-life" loading="lazy" src="/assets/brachy-study/r5-slide-121.png"/></a></figure>

## 2 Readings { #readings }
1. [AAPM TG-126 PET/CT QA](https://www.aapm.org/pubs/reports/detail.asp?docid=193)
1. [AAPM TG-181 radionuclide calibrator QA](https://www.aapm.org/pubs/reports/RPT_181.pdf)
1. [AAPM MPPG 14.a Y-90 radioembolization](https://aapm.org/pubs/reports/detail.asp?docid=275)
1. [Physics and radiobiology of radiopharmaceutical therapies](https://doi.org/10.1016/j.prro.2022.04.004)
1. [Joint practice parameter for Lu-177 DOTATATE therapy](https://doi.org/10.1097/COC.0000000000000903)
1. [Practical recommendations for Ra-223 therapy](https://doi.org/10.1007/s00259-017-3756-7)
1. [American Thyroid Association — I-131 radiation safety](https://doi.org/10.1089/thy.2010.0403)
1. [10 CFR §35.75 — Patient release](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.75)

1. [NUREG-1556 Volume 9 Revision 3 — Medical-use licensing](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)
1. [NRC Regulatory Guide 8.39 — Patient-release methods and instructions](https://www.nrc.gov/regulations-legislation/regulatory-guides-by-division/division-8---occupational-health/regulatory-guides-821---840)


## 3 Suggested Practicum: { #practice }
1. Build a four-row comparison for I-131, Ra-223, Lu-177 DOTATATE, and Y-90 microspheres.
1. For each, record isotope and emissions, indication, workflow, dosimetry method, activity assay, and radiation safety considerations.
1. Use an anonymized teaching example to trace a treatment from activity verification through applicable surveys and release documentation.


## 4 Study Summary { #study-summary }
- **Related references** See [TG-126 for PET/CT testing](https://www.aapm.org/pubs/reports/detail.asp?docid=193) and [TG-181 for activity assays](https://www.aapm.org/pubs/reports/detail.asp?docid=137).


### 4.1 PET/CT image formation and quantitation { #petct-image-formation-and-quantitation }
- A positron-emitting radionuclide emits a positron that travels a short distance before annihilating with an electron, producing two photons of approximately 511 keV traveling in nearly opposite directions.
- PET detectors record coincidence events.
- The scanner uses timing and geometry to estimate the line of response; time-of-flight information narrows the likely location along that line.
- Image reconstruction must account for attenuation, scatter, random coincidences, detector normalization, dead time, and patient motion.
- CT data are commonly used for attenuation correction and anatomical localization; registration error between CT and PET can create misleading uptake localization or quantification.
- SUV is a normalized measure of tracer uptake, not a direct measurement of absorbed dose or tumor biology.
- It depends on acquisition timing, injected activity, body-size normalization, uptake conditions, reconstruction, scanner calibration, and region-of-interest definition.
- Quantitative comparison requires a standardized protocol and harmonized scanner performance.
- AAPM TG-126 recommends a PET/CT QA program with acceptance testing to establish baseline performance and periodic tests of resolution, alignment, sensitivity, count-rate behavior, correction accuracy, contrast, and uniformity.
- PET and CT subsystems each need suitable QA, and the registration between them must be assessed.

- **Read alongside** [AAPM TG-126, PET/CT Acceptance Testing and QA](https://aapm.org/pubs/reports/detail.asp?docid=193) · [EANM FDG PET/CT Tumour Imaging Guideline, Version 3.0](https://doi.org/10.1016/J.EANMJ.2025.100006)


### 4.2 Activity measurement and dose calibrators { #activity-measurement-and-dose-calibrators }
- A radionuclide calibrator, often called a dose calibrator, measures activity in a geometry-dependent ionization chamber.
- Correct radionuclide setting, container type, volume, position, and calibration factors matter.
- Constancy, accuracy, linearity, and geometry dependence are core QA concepts.
- Record the measured activity and assay time, apply decay correction only with the correct reference time and radionuclide half-life, and reconcile the assay with the prescribed activity and written directive.
- AAPM TG-181 concerns radionuclide calibrators used in nuclear medicine.
- It is not the same device or calibration procedure as a brachytherapy source well chamber used to measure source strength.
- This distinction matters because the instruments, geometries, source models, and calibration conventions differ.

- **Read alongside** [AAPM TG-181, Radionuclide Calibrators in Nuclear Medicine](https://www.aapm.org/pubs/reports/RPT_181.pdf)


### 4.3 I-131 Sodium Iodide { #iodine-131 }
- **Targeting:** Thyroid tissue takes up iodide. Beta radiation contributes most of the local absorbed dose.
- **Photon emissions:** Escaping photons support imaging and contribute to external exposure to others.
- **Physics record:** Verify the radionuclide, dosage form, prescribed and measured activity, assay time, and applicable written directive.
- **Release considerations:** Consider the likely contact pattern, effective clearance, breastfeeding when applicable, and contamination pathways. Use the release rule and current NRC guidance.
- **Resources**
    1. [ATA practice recommendations for I-131 radiation safety](https://doi.org/10.1089/thy.2010.0403)
    1. [10 CFR §35.75 — Release and instructions](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.75)
    1. [NRC Regulatory Guide 8.39](https://www.nrc.gov/regulations-legislation/regulatory-guides-by-division/division-8---occupational-health/regulatory-guides-821---840)


### 4.4 Lu-177 DOTATATE { #lutetium-177 }
- **Targeting:** DOTATATE binds somatostatin receptors on appropriate tumors. Lu-177 beta radiation deposits energy in tissue.
- **Photon emissions:** Photons permit post-therapy imaging under an appropriate acquisition and calibration method.
- **Physics record:** Verify the product and activity, record assay and administration times, and account for residual activity as required by the local procedure.
- **Radiation protection:** Evaluate both external exposure and contamination. Account for excretion and expected contacts in patient-specific instructions.
- **Resources**
    1. [ACR–ACNM–ASTRO–SNMMI joint practice parameter](https://doi.org/10.1097/COC.0000000000000903)
    1. [SNMMI–EANM procedure standard for Lu-177 DOTATATE](https://snmmi.org/common/Uploaded%20files/Web/Clinical%20Practice/Procedure%20Standards/2024/Somatostatin%20Receptor-Based%20Peptide%20Receptor%20Radionuclide%20Therapy%20with%20177LU%20DOTATATE.pdf)
    1. [NUREG-1556 Volume 9 Revision 3](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)


### 4.5 Ra-223 Dichloride { #radium-223 }
- **Targeting:** Ra-223 behaves as a calcium analogue and localizes to areas of increased bone turnover.
- **Emissions:** Alpha particles have a short range and high linear energy transfer. The decay chain is relevant to detection and handling.
- **Physics record:** Verify the authorized product, computed and assayed activity, administration time and applicable documentation.
- **Radiation protection:** Pay particular attention to excretion and contamination. Use the facility’s procedures for spills, waste and handling.
- **Resources**
    1. [Practical recommendations for Ra-223 therapy](https://doi.org/10.1007/s00259-017-3756-7)
    1. [Physics and radiobiology of radiopharmaceutical therapies](https://doi.org/10.1016/j.prro.2022.04.004)
    1. [10 CFR Part 35 — Medical use](https://www.ecfr.gov/current/title-10/chapter-I/part-35)


### 4.6 Y-90 Microsphere Radioembolization { #yttrium-90 }
- **Delivery:** Glass and resin microspheres both deliver Y-90 beta radiation through hepatic arterial territories. Their product and assay conventions differ.
- **Planning and mapping:** Evaluate the vascular treatment territory, mapping distribution, possible extrahepatic deposition, and lung-shunt estimate.
- **Dosimetry:** Compare the tissue compartments and distribution assumptions in the selected dosimetry method. Stated activity without distribution information cannot establish an absorbed dose.
- **Verification:** Check the intended activity and product, account for residual activity, and review appropriate post-treatment imaging or other verification.
- **Resources**
    1. [AAPM MPPG 14.a — Y-90 microsphere radioembolization](https://aapm.org/pubs/reports/detail.asp?docid=275)
    1. [NRC Medical Uses Licensee Toolkit](https://www.nrc.gov/materials/miau/med-use-toolkit)
    1. [NUREG-1556 Volume 9 Revision 3](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)


### 4.7 Compare the therapy and assay workflows { #compare-the-therapy-and-assay-workflows }
| Example | Study emphasis |
| --- | --- |
| I-131 sodium iodide | Uptake, beta and photon emissions, contamination pathways and release instructions |
| Lu-177 DOTATATE | Product and activity verification, accompanying photons and radiation protection |
| Ra-223 dichloride | Alpha emissions, excretion pathways and handling controls |
| Y-90 microspheres | Mapping, lung-shunt evaluation, product-specific dosimetry, activity verification and post-treatment assessment |

- **Megan’s Y-90 notes:** Resin and glass products have different source and assay conventions. Use the applicable product documentation and MPPG 14.a when comparing dosimetry.
- **Activity versus dose:** Record radionuclide, product, assay geometry, assay time, measured activity and the reference time. Absorbed-dose estimation uses additional distribution and tissue information.
- **Release:** Under §35.75, the general federal release criterion concerns projected dose to another person. Consult the current rule and applicable instructions and documentation requirements.




### 4.8 Patient release and documentation { #patient-release }
- **Binding rule:** [10 CFR §35.75](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.75) sets the federal third-party dose criterion and the trigger for instructions, including written instructions.
- **Implementation guidance:** [NRC Regulatory Guide 8.39](https://www.nrc.gov/regulations-legislation/regulatory-guides-by-division/division-8---occupational-health/regulatory-guides-821---840) discusses release assessments and instructions. [NUREG-1556 Volume 9 Revision 3](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9) covers medical-use licensing and procedures.
- **Historical note:** Your rotation reading identified Appendix U of Revision 2. The [historical Revision 2 text](https://scp.nrc.gov/narmtoolbox/nureg1556vol9_rev2_012408.pdf) can be useful for comparison alongside current NRC guidance.


## 5 10 CFR source excerpts { #cfr-source-excerpts }

### 5.1 §35.75 Patient release and written instructions { #cfr-35-75 }
[![Screenshot excerpts from 10 CFR §35.75, Patient release and written instructions.](../../assets/brachy-study/cfr-35-75.png)](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.75)

- **Screenshot source** [GovInfo 2026 annual CFR edition](https://www.govinfo.gov/content/pkg/CFR-2026-title10-vol1/pdf/CFR-2026-title10-vol1-sec35-75.pdf). [Read the full current eCFR section](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.75).

---


## 6 Study Resources { #study-resources }
- <a href="/05.%20Brachytherapy/Flashcards/">🧠 Brachytherapy Flashcards</a>
- <a href="#chapter-practice">ABR Part 2 Question Bank</a>

## 7 ABR-style practice questions { #chapter-practice }

<div data-prompt><p><strong>1. Under §35.75(a) in the supplied CFR, whose dose determines whether a treated individual may be released, and what is the criterion?</strong></p><details><summary>Show answer and source</summary><p>The total effective dose equivalent to any other individual from exposure to the released individual must be unlikely to exceed 5 mSv (0.5 rem).</p><figure class="chapter-figure"><figcaption><a href="https://drive.google.com/file/d/14DmtFxnvZuP0nUmRfXJr_Fjj84dpYpSR/view?usp=drivesdk">10 CFR Part 35 · 2024 course copy, PDF p. 30</a> · <a href="/assets/brachy-study/review/5-7-1.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-7-1.png"><img loading="lazy" src="/assets/brachy-study/review/5-7-1.png" alt="Source excerpt from 10 CFR Part 35 · 2024 course copy, PDF p. 30"></a></figure></details></div>

<div data-prompt><p><strong>2. Under §35.75(b), when must the licensee give instructions, including written instructions, to keep doses to others as low as reasonably achievable?</strong></p><details><summary>Show answer and source</summary><p>When the total effective dose equivalent to any other individual is likely to exceed 1 mSv (0.1 rem).</p><figure class="chapter-figure"><figcaption><a href="https://drive.google.com/file/d/14DmtFxnvZuP0nUmRfXJr_Fjj84dpYpSR/view?usp=drivesdk">10 CFR Part 35 · 2024 course copy, PDF p. 30</a> · <a href="/assets/brachy-study/review/5-7-2.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-7-2.png"><img loading="lazy" src="/assets/brachy-study/review/5-7-2.png" alt="Source excerpt from 10 CFR Part 35 · 2024 course copy, PDF p. 30"></a></figure></details></div>

<div data-prompt><p><strong>3. Why can activity in the body decline faster than the radionuclide’s physical half-life would predict?</strong></p><details><summary>Show answer and source</summary><p>Biological clearance removes activity while radioactive decay proceeds. Effective half-life reflects both processes.</p><figure class="chapter-figure"><figcaption><a href="https://drive.google.com/file/d/1J7w2V6bIp-pIdyudkYvRT4kdSjHEemYw/view?usp=drivesdk">Megan’s Radiopharmaceuticals notes, PDF p. 1</a> · <a href="/assets/brachy-study/review/5-7-3.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-7-3.png"><img loading="lazy" src="/assets/brachy-study/review/5-7-3.png" alt="Source excerpt from Megan’s Radiopharmaceuticals notes, PDF p. 1"></a></figure></details></div>
