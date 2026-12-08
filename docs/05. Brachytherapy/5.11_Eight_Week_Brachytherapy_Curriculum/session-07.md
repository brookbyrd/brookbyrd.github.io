# 5.7 Radiopharmaceutical therapy, licensing, medical use, patient release and shipping

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

## Content Outline { #content-outline }

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#radiopharmaceutical-therapy"><strong>1. Radiopharmaceutical therapy and localization</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-r5-slide-121">1.1 Effective half-life</a></li>
<li><a href="#fig-tg181-fig1">1.2 Radionuclide calibrator response</a></li>
</ol></li>
<li><a href="#licensing-and-radiation-safety"><strong>2. Licensing and radiation safety</strong></a><ol role="list" style="list-style:none">
<li><a href="#licensing-and-radiation-safety-overview">2.1 License conditions, authorized roles and records</a></li>
</ol></li>
<li><a href="#medical-use-of-byproduct-material"><strong>3. Medical use of byproduct material</strong></a><ol role="list" style="list-style:none">
<li><a href="#medical-use-of-byproduct-material-topic-1">3.1 Requirements for daily, source change QA</a></li>
<li><a href="#medical-use-of-byproduct-material-topic-2">3.2 Requirements for written directives</a></li>
<li><a href="#medical-use-of-byproduct-material-topic-3">3.3 Definition of medical event</a></li>
</ol></li>
<li><a href="#patient-release-and-nureg-appendix-u"><strong>4. Patient release</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-underwood-lu177-f1">4.1 Lu-177 DOTATATE retention</a></li>
</ol></li>
<li><a href="#shipping-regulation-labels-etc"><strong>5. Shipping radioactive materials</strong></a><ol role="list" style="list-style:none">
<li><a href="#shipping-regulation-labels-etc-overview">5.1 Package markings, labels and documentation</a></li>
</ol></li>
</ol>

## Required Readings { #essential-readings }

- [AAPM Report 144 (Y-90)](https://drive.google.com/file/d/1Ruub_B0KSJeycPvMeoGxhyO6g-ObINrj/view?usp=drivesdk) or [MPPG 14.a](https://drive.google.com/file/d/13ig3qTHKpGsUfk815A3pWgjMUYkUw8fx/view?usp=drivesdk)
- [NRC 10 CFR 20](https://docs.google.com/document/d/1vAdjXjfYXcFMR-2bkGiFBIezkRVlK5MK/edit?usp=drivesdk&ouid=100627622470360684241&rtpof=true&sd=true)
- [NRC 10 CFR 35](https://drive.google.com/file/d/1xvT5v8XNhtiltY9t4yowOnrg025VnFOo/view?usp=drivesdk)
- [DOT 49 CFR 173, Subpart I](https://drive.google.com/file/d/1tgkX7vtSXm-yzwpEtt-vmUXpVSi1Vrxz/view?usp=drivesdk)
- [NUREG appendix U, V9, revision 2](https://drive.google.com/file/d/1KlWPga185YnpLcufpzBBKD4mrT7JVC-2/view?usp=drivesdk)

## Recommended Readings { #additional-readings }

- [TG 160 (RSO qualifications)](https://drive.google.com/file/d/1AX_P0XJrnBC1aEu2wGfGmiAjljRNc70O/view?usp=drivesdk)
- Khan Ch 25 (IVBT – focus on beta emitters)
- [Basic of Physics and Radiobiology of Radiopharmaceutial Therapies (English et al)](https://drive.google.com/file/d/12SuFohD-iXctXPXs2AH9Pq8b7wT8ZFF8/view?usp=drivesdk)
- [Sisson et al. Radiation safety in the treatment of patient with thyroid disease by radioiodine 131: practice recommendations from the American thyroid association.](https://drive.google.com/file/d/13xsbZiotXqYjhoJbVh27lKRYA0B-w3Zw/view?usp=drivesdk)
- [Ra223 Xofigo Training Slide Deck](https://drive.google.com/file/d/1JMohitDfolRDxhUobzkzL2nHkyETZ7s5/view?usp=drivesdk)

## Suggested Practicum: { #practicum }

- Observe PET or nuclear medicine workflow if available

- Review a sample written directive, and licensee conditions.

- Create a logic diagram for determining a medical event.

<span id="study-notes"></span>

## 1. Radiopharmaceutical therapy and localization { #radiopharmaceutical-therapy }

- I131, Ra223, Lu177, Y-90 liver radioembolization
- Clinical indication, workflow, dose calc equation, rad safety considerations, assay

For each agent, connect localization and emissions to indication, assay geometry, dosimetry and contamination precautions. Measured activity alone does not specify absorbed dose; uptake, retention, target mass and emitted energy also matter.

<section class="rotation-notes"><h3>Radiopharmaceutical localization</h3><div class="notes-spread"><table><thead><tr><th scope="col">Agent</th><th scope="col">Where it localizes</th></tr></thead><tbody><tr><th scope="row">Iodine-131 iodide</th><td>Iodide-avid thyroid tissue.</td></tr><tr><th scope="row">Lutetium-177 DOTATATE</th><td>Somatostatin receptor–positive tissue.</td></tr><tr><th scope="row">Radium-223 dichloride</th><td>Sites of increased bone turnover.</td></tr><tr><th scope="row">Yttrium-90 microspheres</th><td>Hepatic arterial delivery carries microspheres to the liver microvasculature.</td></tr></tbody></table><figure id="fig-r5-slide-121" class="chapter-figure"><figcaption><strong>1.1 Effective half-life.</strong> Physical decay and biological clearance both shorten the time that activity remains in the body. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">R5 Reading Notes, slide 121.</a></small></figcaption><a href="/assets/brachy-study/r5-slide-121.png" aria-label="Enlarge Effective half-life"><img loading="lazy" src="/assets/brachy-study/r5-slide-121.png" alt="Effective half-life"></a></figure></div></section>

<details markdown="1">
<summary>Detailed study notes</summary>

- A radionuclide calibrator, often called a dose calibrator, measures activity in a geometry-dependent ionization chamber.

- Correct radionuclide setting, container type, volume, position, and calibration factors matter.

- Constancy, accuracy, linearity, and geometry dependence are core QA concepts.

- Record the measured activity and assay time, apply decay correction only with the correct reference time and radionuclide half-life, and reconcile the assay with the prescribed activity and written directive.

- AAPM TG-181 concerns radionuclide calibrators used in nuclear medicine.

- It is not the same device or calibration procedure as a brachytherapy source well chamber used to measure source strength.

- This distinction matters because the instruments, geometries, source models, and calibration conventions differ.

**Iodine-131**

- **Targeting.** Thyroid tissue takes up iodide. Beta radiation contributes most of the local absorbed dose.

- **Photon emissions.** Escaping photons support imaging and contribute to external exposure to others.

- **Physics record.** Verify the radionuclide, dosage form, prescribed and measured activity, assay time, and applicable written directive.

- **Release considerations.** Consider the likely contact pattern, effective clearance, breastfeeding when applicable, and contamination pathways. Use the release rule and current NRC guidance.

**References**

- [ATA practice recommendations for I-131 radiation safety](https://doi.org/10.1089/thy.2010.0403)

- [10 CFR §35.75 — Release and instructions](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.75)

- [NRC Regulatory Guide 8.39](https://www.nrc.gov/regulations-legislation/regulatory-guides-by-division/division-8---occupational-health/regulatory-guides-821---840)

**Lutetium-177 DOTATATE**

- **Targeting.** DOTATATE binds somatostatin receptors on appropriate tumors. Lu-177 beta radiation deposits energy in tissue.

- **Photon emissions.** Photons permit post-therapy imaging under an appropriate acquisition and calibration method.

- **Physics record.** Verify the product and activity, record assay and administration times, and account for residual activity as required by the local procedure.

- **Radiation protection.** Evaluate both external exposure and contamination. Account for excretion and expected contacts in patient-specific instructions.

**References**

- [ACR–ACNM–ASTRO–SNMMI joint practice parameter](https://doi.org/10.1097/COC.0000000000000903)

- [SNMMI–EANM procedure standard for Lu-177 DOTATATE](https://snmmi.org/common/Uploaded%20files/Web/Clinical%20Practice/Procedure%20Standards/2024/Somatostatin%20Receptor-Based%20Peptide%20Receptor%20Radionuclide%20Therapy%20with%20177LU%20DOTATATE.pdf)

- [NUREG-1556 Volume 9 Revision 3](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)

**Radium-223**

- **Targeting.** Ra-223 behaves as a calcium analogue and localizes to areas of increased bone turnover.

- Emissions: Alpha particles have a short range and high linear energy transfer. The decay chain is relevant to detection and handling.

- **Physics record.** Verify the authorized product, computed and assayed activity, administration time and applicable documentation.

- **Radiation protection.** Pay particular attention to excretion and contamination. Use the facility’s procedures for spills, waste and handling.

**References**

- [Practical recommendations for Ra-223 therapy](https://doi.org/10.1007/s00259-017-3756-7)

- [Physics and radiobiology of radiopharmaceutical therapies](https://doi.org/10.1016/j.prro.2022.04.004)

- [10 CFR Part 35 — Medical use](https://www.ecfr.gov/current/title-10/chapter-I/part-35)

- Delivery: Glass and resin microspheres both deliver Y-90 beta radiation through hepatic arterial territories. Their product and assay conventions differ.

- Planning and mapping: Evaluate the vascular treatment territory, mapping distribution, possible extrahepatic deposition, and lung-shunt estimate.

- Dosimetry: Compare the tissue compartments and distribution assumptions in the selected dosimetry method. Stated activity without distribution information cannot establish an absorbed dose.

- Verification: Check the intended activity and product, account for residual activity, and review appropriate post-treatment imaging or other verification.

**References**

- [AAPM MPPG 14.a — Y-90 microsphere radioembolization](https://aapm.org/pubs/reports/detail.asp?docid=275)

- [NRC Medical Uses Licensee Toolkit](https://www.nrc.gov/materials/miau/med-use-toolkit)

- [NUREG-1556 Volume 9 Revision 3](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)

</details>

<figure id="fig-tg181-fig1" class="chapter-figure"><figcaption><strong>1.2 Radionuclide calibrator response.</strong> Follow the change in relative chamber response with photon energy. <small><a href="https://www.aapm.org/pubs/reports/RPT_181.pdf">AAPM TG-181, Figure 1, PDF p. 18</a>.</small></figcaption><a href="/assets/brachy-study/tg181-fig1.png" aria-label="Enlarge Radionuclide calibrator response"><img loading="lazy" src="/assets/brachy-study/tg181-fig1.png" alt="Radionuclide calibrator response"></a></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-181, Radionuclide Calibrators in Nuclear Medicine](https://www.aapm.org/pubs/reports/RPT_181.pdf)

</details>

## 2. Licensing and radiation safety { #licensing-and-radiation-safety }

### 2.1 License conditions, authorized roles and records { #licensing-and-radiation-safety-overview }

Identify the license conditions, authorized roles, surveys and records relevant to the observed service.

## 3. Medical use of byproduct material { #medical-use-of-byproduct-material }

- <span id="medical-use-of-byproduct-material-topic-1">3.1 Requirements for daily, source change QA</span>
- <span id="medical-use-of-byproduct-material-topic-2">3.2 Requirements for written directives</span>
- <span id="medical-use-of-byproduct-material-topic-3">3.3 Definition of medical event</span>

Build the medical-event diagram by identifying the type of administration first. Check the applicable branch of §35.3045, its conditions and exceptions; permanent implants have separate criteria. Review the completed diagram against the rule with the mentor.

<details markdown="1">
<summary>Detailed study notes</summary>

- 10 CFR Part 35 establishes requirements for medical use of byproduct material.

- For HDR remote afterloading, the written directive includes the radionuclide, treatment site, dose per fraction, number of fractions, and total dose.

- Required written procedures address patient identity, agreement with the treatment plan and directive, dose calculation checks, transfer of computer-generated calculations to the treatment unit, and evaluation of whether a medical event occurred.

- Permanent implants have additional pre- and post-implant documentation requirements.

- The medical-event definition is detailed and conditional.

- It is not accurately summarized as “more than 20% total or 50% per fraction” alone: dose thresholds and specific wrong-drug, wrong-patient, wrong-mode, leakage, and unintended-organ criteria also apply.

- Use the current text of 10 CFR 35.3045, consult the RSO and authorized user promptly, and preserve the records needed for evaluation.

- Internal near-miss review, patient notification, and NRC reporting are related but distinct processes.

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[10 CFR Part 35](https://www.ecfr.gov/current/title-10/chapter-I/part-35) · [NRC NUREG-1556 Volume 9 medical-use guidance](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)

</details>

## 4. Patient release { #patient-release-and-nureg-appendix-u }

- Release criteria

[Review the effective half-life figure from slide 121](#fig-r5-slide-121).

Distinguish the dose-based release decision from the threshold for giving instructions. Record the assumptions and patient-specific precautions used in the example.

<figure id="fig-underwood-lu177-f1" class="chapter-figure atlas-figure"><figcaption><strong>4.1 Lu-177 DOTATATE retention.</strong> At 24 hours the physical-decay curve retains about 90% of initial activity. The authors’ clearance model retains about 30%. Compare the areas under the curves to see how clearance changes time-integrated activity. <small><a href="https://doi.org/10.1097/HP.0000000000001425">Underwood et al., Health Physics 121 (2021), Figure 1, p. 162</a>.</small></figcaption><a href="/assets/brachy-study/underwood-lu177-f1.png" aria-label="Enlarge lutetium-177 retention curves"><img src="/assets/brachy-study/underwood-lu177-f1.png" loading="lazy" alt="Lutetium-177 activity retained versus time for physical decay alone and for the authors’ clearance model"></a></figure>


<details markdown="1">
<summary>Detailed study notes</summary>


- Under 10 CFR 35.75, release is based on whether the projected dose to another individual is likely to exceed the regulatory threshold; when the applicable instruction threshold is reached, the licensee provides written instructions to maintain doses ALARA.

- Patient release is a patient-specific regulatory determination, not a universal activity cutoff or a simple “wait ten half-lives” rule.

- Consider the radionuclide, administered or retained activity, physical half-life, exposure geometry, likely contact and occupancy, caregiver circumstances, breastfeeding, and contamination pathways.

- Use current NRC guidance and the facility’s approved procedure.

- The authorized user and RSO retain their defined roles.

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[NRC patient-release guidance and Part 35 FAQs](https://www.nrc.gov/materials/miau/med-use-toolkit/faqs-part35)

</details>

## 5. Shipping radioactive materials { #shipping-regulation-labels-etc }

### 5.1 Package markings, labels and documentation { #shipping-regulation-labels-etc-overview }

Compare package markings, labels, measured radiation levels and transport documentation against the assigned DOT provisions.

<details markdown="1">
<summary>Detailed study notes</summary>

- Radiation safety controls include inventory and accountability, access control, leak testing where required, trained personnel, calibrated survey instruments, contamination controls, and written emergency response.

- Shipping and transport requirements apply to radioactive material packages and are governed by the relevant DOT and NRC rules.

- The resident should know where to find the license, procedures, emergency contact list, package paperwork, and source inventory, but should not perform source handling or regulatory actions without authorization.

- After each HDR treatment, follow the institutional survey procedure for the treatment area, patient, transfer tubes, applicator, and afterloader as applicable.

- Survey meters must be appropriate for the radiation field and checked according to procedure.

- An abnormal reading is treated as a safety event: stop, secure, notify, and follow the emergency plan.

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[10 CFR Part 35](https://www.ecfr.gov/current/title-10/chapter-I/part-35) · [NRC NUREG-1556 Volume 9 medical-use guidance](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)

</details>

## Clinical discussion

### Radiation safety summary

- Review the written directive, activity assay, license conditions, release assessment and transport documentation for the selected agent.

### Comparing microspheres and radioligands

Trace the path to the treatment site for each therapy. Arterial perfusion and microsphere deposition shape the distribution of hepatic Y-90 microspheres. For a circulating radioligand, consider molecular target binding and biological clearance when explaining the activity distribution over time.

Rotation reading: Megan’s *Hepatic Brachytherapy (Y90 Microspheres)* and *Radiopharmaceuticals*, opening discussions.

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th><th scope="col">Check your understanding</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=137">TG-181</a></th><td>Explain why radionuclide selection, container geometry, fill volume and activity range matter when measuring activity in a radionuclide calibrator.</td><td><details><summary>Practice task</summary>An unchanged sample gives different readings in a vial and syringe. Identify a geometry-dependent test that could explain this observation and distinguish it from the daily constancy check.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=133">TG-160</a></th><td>Match a medical radiation safety officer’s training, practical experience, authority and resources to the facility’s radioactive-materials program.</td><td><details><summary>Practice task</summary>For a service adding radiopharmaceutical therapy, name an experience or staffing gap to evaluate and identify who can authorize corrective action. Distinguish the report’s professional guidance from the applicable license conditions.</details></td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Assigned to this chapter**

<ul>
<li><a href="https://docs.google.com/document/d/1vAdjXjfYXcFMR-2bkGiFBIezkRVlK5MK/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="Week 7 - 10 CFR PART 20 STANDARDS FOR PROTECTION AGAINST RADIATION.docx">10 CFR Part 20 · Standards for protection against radiation</a> <small>(DOCX)</small></li>
<li><a href="https://docs.google.com/document/d/1RDNrboOtN2k6ELjFMR2vDWQtA2QywQWt/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="Week 7 - 10 CFR PART 35 MEDICAL USE OF BYPRODUCT MATERIAL.docx">10 CFR Part 35 · Medical use of byproduct material</a> <small>(DOCX)</small></li>
<li><a href="https://drive.google.com/file/d/1tgkX7vtSXm-yzwpEtt-vmUXpVSi1Vrxz/view?usp=drivesdk" title="Week 7 - 49 CFR Part 173 Subpart I (up to date as of 12-07-2023).pdf">49 CFR Part 173, Subpart I · Class 7 radioactive materials (2023 copy)</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/16XB01vix0ht8qbSHJNQfC5tUChxVkzsF/view?usp=drivesdk" title="Week 7 - Practical recommendations for Ra223 treatment of metastatic castration-resistant prostate cancer Du et al.pdf">Du et al. · Practical recommendations for Ra-223 treatment</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/12SuFohD-iXctXPXs2AH9Pq8b7wT8ZFF8/view?usp=drivesdk" title="Week 7 - Basic of Physics and Radiobiology of Radiopharmaceutial Therapies (English et al).pdf">English et al. · Physics and radiobiology of radiopharmaceutical therapies</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1ma8tbF42OmpYu1brh102YdCufUlQfpzY/view?usp=drivesdk" title="Week 7 - Love et al ACR_ACNM_ASTRO_SNMMI_practice parameter for Lu-177.pdf">Love et al. · Lu-177 practice parameter</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/13ig3qTHKpGsUfk815A3pWgjMUYkUw8fx/view?usp=drivesdk" title="Week 7 - MPPG 14a.pdf">MPPG 14.a · Y-90 microsphere therapy</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1KlWPga185YnpLcufpzBBKD4mrT7JVC-2/view?usp=drivesdk" title="Week 7 - NUREG-1556, Appendix U.pdf">NUREG-1556 · Appendix U</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1gxzQer5OkeSGvJ-DKxnoGdt9LQafBK2p/view?usp=drivesdk" title="Week 7 - Patient_release_and_instructions_for_lutetium.10.pdf">Patient release and instructions for lutetium therapies</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/13xsbZiotXqYjhoJbVh27lKRYA0B-w3Zw/view?usp=drivesdk" title="Week 7 - sisson-et-al-2011-radiation-safety-in-the-treatment-of-patients-with-thyroid-diseases-by-radioiodine-131i-practice.pdf">Sisson et al. · Radiation safety in I-131 therapy for thyroid disease</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1Ruub_B0KSJeycPvMeoGxhyO6g-ObINrj/view?usp=drivesdk" title="Week 7 - TG 144 (Y90).pdf">TG-144 · Y-90 microsphere brachytherapy</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1we341VqdIcEAfwuMoW2CpBgbXd5ikDO4/view?usp=drivesdk" title="Week 7 - TG 149 (IVBT dose calc).pdf">TG-149 · Intravascular brachytherapy dose calculations</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1AX_P0XJrnBC1aEu2wGfGmiAjljRNc70O/view?usp=drivesdk" title="Week 7 - TG 160 - RSO Qualifications.pdf">TG-160 · Radiation safety officer qualifications</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1P7n3lzyuF_hGRmDWbH31uW0eBjs14B4N/view?usp=drivesdk" title="Week 7 - TG 60_intravascular brachytherapy.pdf">TG-60 · Intravascular brachytherapy</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1JMohitDfolRDxhUobzkzL2nHkyETZ7s5/view?usp=drivesdk" title="Week 7 - Ra223 Xofigo Training Slide Deck USA Final _V1.1_2_PDF.pdf">Xofigo · Ra-223 training slides</a> <small>(PDF)</small></li>
</ul>

**Supporting files**

<ul>
<li><a href="https://drive.google.com/file/d/1WW8vb3U5yWPR4izO6QDKzIRyY6ioCi2b/view?usp=drivesdk" title="10 CFR Part 19 (up to date as of 6-14-2024).pdf">10 CFR Part 19 · Notices, instructions and reports to workers (2024 copy)</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1xvT5v8XNhtiltY9t4yowOnrg025VnFOo/view?usp=drivesdk" title="10 CFR Part 35 (up to date as of 6-14-2024).pdf">10 CFR Part 35 · Medical use of byproduct material (2024 copy)</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1OVJ79oBFvxOGAP2Z8PKv6C0s6LKi5I4T/view?usp=drivesdk" title="10 CFR Part 71 (up to date as of 6-14-2024).pdf">10 CFR Part 71 · Packaging and transportation (2024 copy)</a> <small>(PDF)</small></li>
<li><a href="https://docs.google.com/spreadsheets/d/1DlmcEM4RU3mKu8XE-cBXV53xXickzpFc/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - HDR Library cases.xlsx">HDR library cases</a> <small>(XLSX)</small></li>
<li><a href="https://drive.google.com/file/d/1zyw57cSP3ftecWgt8FeE3z2ZlmFatck6/view?usp=drivesdk" title="_Khan - Tx Planning.pdf">Khan · Treatment planning</a> <small>(PDF)</small></li>
<li><a href="https://docs.google.com/spreadsheets/d/1ZbJJvUe8jeGVYnJS2CHQJBOujWWyNaik/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - Sample brachy cases log.xlsx">Sample brachytherapy case log</a> <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplied course files (16)</summary><p>These links open the supplied copies in Google Drive with their existing access settings.</p><ul><li><a href="https://drive.google.com/file/d/1I81oNfiy0QAOToGO6MGb6iCPvHayuuWh/view?usp=drivesdk">English et al. · Physics and radiobiology of radiopharmaceutical therapies</a><small>Basic of Physics and Radiobiology of Radiopharmaceutial Therapies (English et al).pdf</small></li><li><a href="https://drive.google.com/file/d/14NnD1B1ZElCfQF5Z2WDJKWhUfJbvJBCQ/view?usp=drivesdk">ACR–ACNM–ASTRO–SNMMI · Lu-177 practice parameter</a><small>Love et al ACR_ACNM_ASTRO_SNMMI_practice parameter for Lu-177.pdf</small></li><li><a href="https://drive.google.com/file/d/1Qxv2mQWCp7W0KyMMYdsDyGCT956y5BAw/view?usp=drivesdk">Patient release and instructions for lutetium therapies</a><small>patient_release_and_instructions_for_lutetium.10.pdf</small></li><li><a href="https://drive.google.com/file/d/1rAsfB_Vh65VbGy_6FSzzrMroVXwncD_B/view?usp=drivesdk">Sisson et al. · Radioiodine-131 radiation safety</a><small>sisson-et-al-2011-radiation-safety-in-the-treatment-of-patients-with-thyroid-diseases-by-radioiodine-131i-practice.pdf</small></li><li><a href="https://drive.google.com/file/d/1i4W_mFgmd2PAjuTRaiXRdhG58K-9eKrJ/view?usp=drivesdk">Du et al. · Clinical recommendations for radium-223</a><small>Practical recommendations for Ra223 treatment of metastatic castration-resistant prostate cancer Du et al.pdf</small></li><li><a href="https://drive.google.com/file/d/1OwNtOIySzlkYloOC_ui9yp6hbWeaDmP5/view?usp=drivesdk">AAPM TG-181 · Radionuclide calibrators</a><small>TG 181 dose calibrators.pdf</small></li><li><a href="https://drive.google.com/file/d/14DmtFxnvZuP0nUmRfXJr_Fjj84dpYpSR/view?usp=drivesdk">10 CFR Part 35 · 2024 course copy</a><small>10 CFR Part 35 (up to date as of 6-14-2024).pdf</small></li><li><a href="https://drive.google.com/file/d/1p_fLMMg3GdQFC6QwZn4e5u8Qih3KYvFW/view?usp=drivesdk">10 CFR Part 71 · 2024 course copy</a><small>10 CFR Part 71 (up to date as of 6-14-2024).pdf</small></li><li><a href="https://drive.google.com/file/d/19v49btMImd0gKNzJWqdopPrylIQoQ0bS/view?usp=drivesdk">49 CFR Part 173 Subpart I · 2023 course copy</a><small>49 CFR Part 173 Subpart I (up to date as of 12-07-2023).pdf</small></li><li><a href="https://drive.google.com/file/d/1T-d25W5yLUrQu_vBteF7VFmAOl6iB6Q9/view?usp=drivesdk">10 CFR Part 19 · 2024 course copy</a><small>10 CFR Part 19 (up to date as of 6-14-2024).pdf</small></li><li><a href="https://docs.google.com/document/d/18K8sVAJgG7pR8RAAxLOyo1i8BxcAfTfj/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true">10 CFR Part 20 · Course copy</a><small>10 CFR PART 20 STANDARDS FOR PROTECTION AGAINST RADIATION.docx</small></li><li><a href="https://drive.google.com/file/d/1TpYWB6yFX9PTY1RsyWXgZjaSkwkPQPFx/view?usp=drivesdk">AAPM TG-160 · Radiation safety officer qualifications</a><small>TG 160 - RSO qualifications.pdf</small></li><li><a href="https://drive.google.com/file/d/1J7w2V6bIp-pIdyudkYvRT4kdSjHEemYw/view?usp=drivesdk">Megan’s notes · Radiopharmaceuticals</a><small>Radiopharmaceuticals.pdf</small></li><li><a href="https://drive.google.com/file/d/1GK8MfMtAzQMIFv5MWI5Cxd-MS04LU-H7/view?usp=drivesdk">Megan’s notes · Iodine-131 for Thyroid Disease</a><small>Iodine-131 for Thyroid Disease.pdf</small></li><li><a href="https://drive.google.com/file/d/1brhPbeAo6UpAsDbhxKCvCi6C0TXYragQ/view?usp=drivesdk">Megan’s notes · Hepatic Brachytherapy (Y90 Microspheres)</a><small>Hepatic Brachytherapy (Y90 Microspheres).pdf</small></li><li><a href="https://drive.google.com/file/d/1Bl73hLpzIhuQ3LrGe1BzpiYnmObPklak/view?usp=drivesdk">Megan’s notes · NRC Regulations</a><small>NRC Regulations.pdf</small></li></ul></details>



### Detailed topic resources

[Read a scored risk analysis](session-08.md#fig-liu-jones-hdr-fmea-t4) · [Figure and table index](../index.md#figure-index) · [5.8 Program safeguards and independent checks](session-08.md#study-notes)

- [Radiopharmaceuticals](../5.9.%20Radiopharmaceuticals/index.md)
- [Radiation Safety](../5.10.%20Radiation%20Safety/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.7-cards)
- [❓ ABR Part 2 Question Bank](/05.%20Brachytherapy/Flashcards/#5.7-questions)

## ABR-style practice questions { #questions-for-understanding }

<div data-prompt><p><strong>1. Under §35.75(a) in the supplied CFR, whose dose determines whether a treated individual may be released, and what is the criterion?</strong></p><details><summary>Show answer and source</summary><p>The total effective dose equivalent to any other individual from exposure to the released individual must be unlikely to exceed 5 mSv (0.5 rem).</p><figure class="chapter-figure"><figcaption><a href="https://drive.google.com/file/d/14DmtFxnvZuP0nUmRfXJr_Fjj84dpYpSR/view?usp=drivesdk">10 CFR Part 35 · 2024 course copy, PDF p. 30</a> · <a href="/assets/brachy-study/review/5-7-1.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-7-1.png"><img loading="lazy" src="/assets/brachy-study/review/5-7-1.png" alt="Source excerpt from 10 CFR Part 35 · 2024 course copy, PDF p. 30"></a></figure></details></div>

<div data-prompt><p><strong>2. Under §35.75(b), when must the licensee give instructions, including written instructions, to keep doses to others as low as reasonably achievable?</strong></p><details><summary>Show answer and source</summary><p>When the total effective dose equivalent to any other individual is likely to exceed 1 mSv (0.1 rem).</p><figure class="chapter-figure"><figcaption><a href="https://drive.google.com/file/d/14DmtFxnvZuP0nUmRfXJr_Fjj84dpYpSR/view?usp=drivesdk">10 CFR Part 35 · 2024 course copy, PDF p. 30</a> · <a href="/assets/brachy-study/review/5-7-2.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-7-2.png"><img loading="lazy" src="/assets/brachy-study/review/5-7-2.png" alt="Source excerpt from 10 CFR Part 35 · 2024 course copy, PDF p. 30"></a></figure></details></div>

<div data-prompt><p><strong>3. Why can activity in the body decline faster than the radionuclide’s physical half-life would predict?</strong></p><details><summary>Show answer and source</summary><p>Biological clearance removes activity while radioactive decay proceeds. Effective half-life reflects both processes.</p><figure class="chapter-figure"><figcaption><a href="https://drive.google.com/file/d/1J7w2V6bIp-pIdyudkYvRT4kdSjHEemYw/view?usp=drivesdk">Megan’s Radiopharmaceuticals notes, PDF p. 1</a> · <a href="/assets/brachy-study/review/5-7-3.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-7-3.png"><img loading="lazy" src="/assets/brachy-study/review/5-7-3.png" alt="Source excerpt from Megan’s Radiopharmaceuticals notes, PDF p. 1"></a></figure></details></div>
