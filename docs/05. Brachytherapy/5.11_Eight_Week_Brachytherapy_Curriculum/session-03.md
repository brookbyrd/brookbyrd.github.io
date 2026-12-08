# 5.3 Cervical brachytherapy, MRI, applicator commissioning, endometrial cancer and EQD2

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

## Content Outline { #content-outline }

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#cervical-brachytherapy-tr-to-vienna-hybrid-icis"><strong>1. Cervical anatomy, applicators and dose reporting</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-r5-slide-40">1.1 Hybrid ring applicator</a></li>
<li><a href="#figure-r5-31">1.2 Cervical anatomy and reference geometry</a></li>
<li><a href="#fig-r5-slide35-manchester-points-ab">1.3 Manchester points A and B</a></li>
<li><a href="#fig-mppg13b-t2">1.4 GYN implant techniques</a></li>
</ol></li>
<li><a href="#mri-in-gyn-brachy"><strong>2. MRI for GYN brachytherapy</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-tg303-fig1">2.1 Tandem and ring on CT and MRI</a></li>
<li><a href="#fig-mppg13a-t6">2.2 Imaging and planning tool validation</a></li>
</ol></li>
<li><a href="#applicator-commissioning"><strong>3. Applicator commissioning</strong></a><ol role="list" style="list-style:none">
<li><a href="#figure-r5-39">3.1 Kelowna interstitial template</a></li>
<li><a href="#fig-mppg13a-t5">3.2 Applicator and transfer guide tube tests</a></li>
</ol></li>
<li><a href="#medically-inoperable-endometrial-cancer"><strong>4. Medically inoperable endometrial cancer</strong></a><ol role="list" style="list-style:none">
<li><a href="#medically-inoperable-endometrial-cancer-overview">4.1 Disease extent, uterine anatomy and applicator selection</a></li>
</ol></li>
<li><a href="#abs-eqd2-spreadsheet-and-how-we-use-it"><strong>5. Combining doses with EQD2</strong></a><ol role="list" style="list-style:none">
<li><a href="#abs-eqd2-spreadsheet-and-how-we-use-it-overview">5.1 Combining external-beam and brachytherapy doses</a></li>
</ol></li>
</ol>

## Required Readings { #essential-readings }

- [ABS consensus guidelines for locally advanced carcinoma of the cervix. Part 1: General principles](https://drive.google.com/file/d/1hz02eypb2pRM1T8qmIM0W-bf48n2iT55/view?usp=drivesdk)
- [ABS consensus guidelines for locally advanced carcinoma of the cervix. Part 2: HDR](https://drive.google.com/file/d/1IRLykK1HJ2nMfWmtZdoS9q2CDtNCNbv2/view?usp=drivesdk)
- Khan Chapter 15.6-15.7
- [AAPM TG 303: MRI implementation in HDR brachy](https://drive.google.com/file/d/1NA6b9pxJJDQgUFXGAF0wJL3KTnMLOzr5/view?usp=drivesdk)
- [ABS Consensus guidelines for interstitial vaginal cancer](https://drive.google.com/file/d/112TW8XtpKIr1bbUTqpjJBkbt5yUoei5r/view?usp=drivesdk)
- [Recommendations for GEC-ESTRO working group: Considerations and pitfalls in commissioning and applicator reconstruction in 3D image-based treatment planning of cervix cancer brachy](https://drive.google.com/file/d/14vJi3UtGT9kU5RxuXSY3k815EXd6DuwD/view?usp=drivesdk)

## Recommended Readings { #additional-readings }

- [ICRU Report 38](https://drive.google.com/file/d/1ga6kPx8B1u-PZAKKiCn4uzWLo474Xr7G/view?usp=drivesdk) and [ICRU Report 89](https://drive.google.com/file/d/1e_smJ0OSLreSs7MkInD3j-ZDxOTnDbv4/view?usp=drivesdk)
- Perez&Brady, Chapter 22, “Intracavitary Brachytherapy” section (pg452-460)
- Applicator-specific planning manuals
- [A simple method of obtaining equivalent doses for use in HDR brachytherapy (Nag et al).](https://drive.google.com/file/d/1-sPVyCm5EaLGeHaBA3uwtVWeU3xsQcJJ/view?usp=drivesdk)
- [ABS Consensus for medically inoperable endometrial.](https://drive.google.com/file/d/1IN2lzOU9iEVwwdajgU7fOdkCq8RFbnJm/view?usp=drivesdk)
- [The EMBRACE II study: The outcome and prospect of two decades of evolution within the GEC-ESTRO GYN working group and the EMBRACE studies.](https://drive.google.com/file/d/1CK4jTmzs6DnVWg2Fvx6GJZpa0DuumMIj/view?usp=drivesdk)

## Practicum

- Plan 2 Syed or Kelowna library cases

<span id="study-notes"></span>

## 1. Cervical anatomy, applicators and dose reporting { #cervical-brachytherapy-tr-to-vienna-hybrid-icis }

- Anatomy and clinical background
- Manchester system (points A, B, bladder, rectum points) and dose reporting.
- Image-based (CT, MRI) treatment planning.
- Prescriptions and OAR dose limits.
- Benefit and types of hybrid applicators

Identify Point A and B on a reconstruction, then compare what the point doses and volume metrics describe. Record the prescription and organ-at-risk limits used for the case.

<section class="rotation-notes"><h3>GYN applicators</h3><div class="notes-spread"><table><thead><tr><th scope="col">Geometry</th><th scope="col">Where the source can dwell</th></tr></thead><tbody><tr><th scope="row">Intracavitary</th><td>In the tandem and ring or ovoids. The applicator defines the available source paths.</td></tr><tr><th scope="row">Hybrid</th><td>In the intracavitary applicator and supplementary needles extending into tissue.</td></tr><tr><th scope="row">Interstitial</th><td>In implanted needles or catheters arranged around the target.</td></tr></tbody></table><figure id="fig-r5-slide-40" class="chapter-figure"><a href="/assets/brachy-study/r5-slide-40.png" aria-label="Enlarge Hybrid ring applicator"><img loading="lazy" src="/assets/brachy-study/r5-slide-40.png" alt="Hybrid ring applicator"></a><figcaption><strong>1.1 Hybrid ring applicator.</strong> The ring guides the intracavitary source path. Additional channels guide interstitial needles. <small>Brook Byrd, R5 Reading Notes, slide 40.</small></figcaption></figure></div></section>

<figure class="chapter-figure" id="figure-r5-31"><a href="/assets/brachy-study/slide-figures/r5-031.png" aria-label="Enlarge Cervical anatomy and reference geometry"><img src="/assets/brachy-study/slide-figures/r5-031.png" loading="lazy" alt="Cervical anatomy and reference geometry"></a><figcaption><strong>1.2 Cervical anatomy and reference geometry.</strong> Compare the frontal and lateral views to orient the applicator relative to the cervix, bladder and rectum. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 31</a>. </small></figcaption></figure>

<figure id="fig-r5-slide35-manchester-points-ab" class="chapter-figure atlas-figure"><a href="/assets/brachy-study/r5-slide35-manchester-points-ab.png" aria-label="Enlarge Manchester points A and B"><img loading="lazy" src="/assets/brachy-study/r5-slide35-manchester-points-ab.png" alt="Manchester points A and B"></a><figcaption><strong>1.3 Manchester points A and B.</strong> In the symmetric geometry shown, Point A lies 2 cm lateral to the tandem at the illustrated level 2 cm above the reference plane. Point B is 3 cm farther lateral, or 5 cm from midline. Relate these reporting points to the anatomy on the patient’s images. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 35, “Point A and Point B”</a></small></figcaption></figure>


<details markdown="1">
<summary>Detailed study notes</summary>

- For locally advanced cervical cancer treated with curative intent, brachytherapy is an essential component of the external-beam and concurrent-chemotherapy course.

- Its steep dose gradient allows high dose to the residual primary target while limiting dose to bladder, rectum, sigmoid, bowel, and other tissues.

- Applicator placement and image-guided adaptation determine whether that advantage is realized.

- The planning goal is not simply to reproduce a standard pear-shaped distribution; it is to cover the target at the time of brachytherapy while respecting cumulative target and OAR goals.

- Tandem-and-ring (T&R) and tandem-and-ovoid (T&O) applicators provide an intracavitary source geometry.

- Selection depends on anatomy, vaginal fornices, uterine axis, tumor extent, and the ability to seat the applicator safely and reproducibly.

- A Vienna-style hybrid applicator adds interstitial needle channels to an intracavitary applicator.

- Needles can extend dose laterally or asymmetrically when the residual target extends beyond the coverage achievable with intracavitary channels alone.

- Before planning, verify the patient, procedure, applicator type and size, tandem angle and insertion depth, ring/ovoid orientation, packing or retraction devices, needle identity, and channel labels.

- Review the post-insertion image set to confirm position and anatomy.

- When the patient is moved or imaging is repeated, reassess applicator stability and reconstruction rather than assuming that the prior geometry persists.

- The Manchester system and ICRU 38 provide a historical two-dimensional framework.

- Point A, Point B, and bladder/rectal reference points remain useful for communication and comparison with older records, but they do not describe an irregular residual tumor or the full volume of an organ at risk.

- Modern image-guided planning uses target volumes such as GTVres, HR-CTV, and IR-CTV and reports dose-volume metrics.

- D90 describes the dose received by 90% of a target volume; D2cc describes the dose to the most exposed 2 cm³ of an OAR.

- Dose to small volumes such as D0.1cc can help characterize a hotspot, but it should be interpreted alongside the full plan, contour quality, and the applicable protocol.

- MRI is often favored for soft-tissue delineation; CT may be used with careful interpretation of tissue boundaries and applicator geometry.

- ICRU 89 provides a modern reporting framework while Point A may still be reported for continuity.

- Consider hybrid or interstitial geometry when the target is bulky, asymmetric, lateral, parametrial, or otherwise inadequately covered by standard intracavitary loading.

- Needles can improve conformality, but they add risks: incorrect channel mapping, needle displacement, reconstruction error, and sharp dose gradients near OARs.

- Optimization should follow verified reconstruction and should maintain a clinically sensible dwell pattern.

- Review the dose to the target, OARs, and surrounding tissues, and inspect the 3D isodose distribution rather than relying on a single DVH number.

- Interstitial brachytherapy places source channels or needles within tissue rather than relying only on a cavity applicator.

- It can be useful for vaginal tumors, recurrent disease, bulky or asymmetric targets, and anatomy that cannot be adequately covered with a cylinder or intracavitary applicator.

- Template-based systems such as Syed or Kelowna help organize needle spacing and orientation; hybrid devices combine intracavitary and interstitial channels.

- Applicator choice is clinical and should reflect target depth, length, geometry, prior irradiation, and OAR location.

- The image set must support reliable localization of every catheter and needle.

- Reconstruction errors directly change dwell coordinates and dose.

- Confirm applicator model, template orientation, needle labels, channel mapping, proximal/distal positions, dwell step size, and any displacement between imaging and treatment.

- Check plan geometry against the operative or simulation record and review the 3D dose distribution.

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [ICRU online publications](https://www.icru.org/)

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

</details>

<figure id="fig-mppg13b-t2" class="chapter-figure atlas-figure"><a href="/assets/brachy-study/mppg13b-t2.png" aria-label="Enlarge GYN implant techniques"><img loading="lazy" src="/assets/brachy-study/mppg13b-t2.png" alt="GYN implant techniques"></a><figcaption><strong>1.4 GYN implant techniques.</strong> Compare the intracavitary, interstitial and hybrid entries. Identify where the applicator or needles must be localized before the source paths can be reconstructed. <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 2, p. 10</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption></figure>

## 2. MRI for GYN brachytherapy { #mri-in-gyn-brachy }

Assess artifact and distortion near each source channel and identify how reconstruction is tied to the commissioned applicator geometry.

<details markdown="1">
<summary>Detailed study notes</summary>

- MRI offers strong soft-tissue contrast for GYN target and OAR delineation.

- A safe MRI workflow includes an MR safety screen, confirmation that applicators and accessories are MR Safe or MR Conditional under the stated conditions, selection of appropriate coils and sequences, geometric-accuracy QA, distortion review, and a validated reconstruction method.

- T2-weighted sequences are commonly used for target definition.

- Susceptibility artifacts can obscure metallic needles or distort local anatomy; the sequence and applicator model determine whether model-based, marker-based, CT/MR fusion, or another validated reconstruction method is appropriate.

- The MRI image is not an infallible coordinate system.

- Geometric distortion, gradient nonlinearity, patient motion, applicator susceptibility, and image registration can all shift a reconstructed source path.

- Check that the distortion QA volume covers the relevant anatomy and that the planning geometry stays within a commissioned range.

- Record the sequence, coil, applicator, reconstruction method, and any limitations.

</details>

<figure id="fig-tg303-fig1" class="chapter-figure"><a href="/assets/brachy-study/tg303-fig1.png" aria-label="Enlarge Tandem and ring on CT and MRI"><img loading="lazy" src="/assets/brachy-study/tg303-fig1.png" alt="Tandem and ring on CT and MRI"></a><figcaption><strong>2.1 Tandem and ring on CT and MRI.</strong> Compare the same implant in sagittal views. Look for the tandem, ring and rectal retractor. <small><a href="https://doi.org/10.1002/mp.15713">AAPM TG-303, Figure 1, PDF p. 10</a>.</small></figcaption></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

</details>

<figure id="fig-mppg13a-t6" class="source-table"><figcaption><strong>2.2 Imaging and planning tool validation</strong><br>Locate the imaging or registration test that applies to the reconstruction workflow.</figcaption><a href="/assets/brachy-study/mppg13a-t6.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 6"><img loading="lazy" src="/assets/brachy-study/mppg13a-t6.png" alt="Imaging and planning tool validation, Table 6 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 6, p. 13. <a href="/assets/brachy-study/mppg13a-t6.png">View full size</a></p></figure>

## 3. Applicator commissioning { #applicator-commissioning }

Compare physical measurements, images and the planning-system library. Verify channel numbering, source-path length, offsets and usable dwell positions before accepting the model.

<figure class="chapter-figure" id="figure-r5-39"><a href="/assets/brachy-study/slide-figures/r5-039.png" aria-label="Enlarge Kelowna interstitial template"><img src="/assets/brachy-study/slide-figures/r5-039.png" loading="lazy" alt="Kelowna interstitial template"></a><figcaption><strong>3.1 Kelowna interstitial template.</strong> Use the labeled photograph to locate the needle-locking collets and the cylinder attachment. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 39</a>. </small></figcaption></figure>

<figure id="fig-mppg13a-t5" class="source-table"><figcaption><strong>3.2 Applicator and transfer guide tube tests</strong><br>Follow one applicator check across the test, frequency and tolerance columns.</figcaption><a href="/assets/brachy-study/mppg13a-t5.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 5"><img loading="lazy" src="/assets/brachy-study/mppg13a-t5.png" alt="Applicator and transfer guide tube tests, Table 5 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 5, p. 11. <a href="/assets/brachy-study/mppg13a-t5.png">View full size</a></p></figure>

## 4. Medically inoperable endometrial cancer { #medically-inoperable-endometrial-cancer }

### 4.1 Disease extent, uterine anatomy and applicator selection { #medically-inoperable-endometrial-cancer-overview }

For a medically inoperable patient, disease extent and uterine anatomy guide applicator selection. Review target coverage and the relationship to bladder, rectum and bowel with the treating physician.

## 5. Combining doses with EQD2 { #abs-eqd2-spreadsheet-and-how-we-use-it }

### 5.1 Combining external-beam and brachytherapy doses { #abs-eqd2-spreadsheet-and-how-we-use-it-overview }

In the ABS worksheet, enter each external-beam and brachytherapy component separately using its fraction size, fraction count and the appropriate tissue α/β. Check target and organ-at-risk totals independently.

<details markdown="1">
<summary>Detailed study notes</summary>

- The linear-quadratic model expresses biologically effective dose as BED = n × d × \[1 + d/(α/β)\], where n is the number of fractions and d is dose per fraction.

- Equivalent dose in 2-Gy fractions is EQD2 = D × (d + α/β)/(2 + α/β), where D = n × d.

- For a mixed course, calculate each component with the stated α/β assumption and sum the component EQD2 values for the same tissue or target.

- The common teaching assumptions are α/β = 10 Gy for tumor and α/β = 3 Gy for late-responding OAR tissue, but the selected clinical protocol may specify otherwise.

- Cumulative EQD2 depends on accurate fraction records, organ/target mapping, prior treatment, and consistent assumptions.

- It is a biological comparison tool, not a substitute for contour review, DVH assessment, clinical judgment, or protocol constraints.

- The LQ model has limits at very large dose per fraction, and simple summation may not represent organ motion, dose heterogeneity, repair, or spatial overlap perfectly.

- Document the data source, formula, assumptions, and uncertainty.

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

</details>

## Clinical discussion

### Radiation safety summary

- Match reconstructed source paths to the applicator and insertion record. Verify MRI conditions and the channel map.

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th><th scope="col">Check your understanding</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=226">TG-303</a></th><td>Assess an MR-based applicator reconstruction using the commissioned sequence, applicator geometry and known source path.</td><td><details><summary>Practice task</summary>On a tandem or ring image, identify the landmarks used to establish channel direction and first dwell. Compare them with the reference reconstruction and describe how distortion or a signal void could bias a dwell position.</details></td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.13829">MPPG 13.a A</a></th><td>Relate transfer-tube length and applicator reconstruction to the physical source path.</td><td><details><summary>Practice task</summary>Identify which measurements verify the applicator and which verify imaging or registration. See Table 5–6.</details></td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Assigned to this chapter**

<ul>
<li><a href="https://drive.google.com/file/d/1hz02eypb2pRM1T8qmIM0W-bf48n2iT55/view?usp=drivesdk" title="Week 3 - ABS Guidelines_Carcinoma_Cervix_Part1_GeneralPrinciples.pdf">ABS cervix guidelines, Part I · General principles</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1IRLykK1HJ2nMfWmtZdoS9q2CDtNCNbv2/view?usp=drivesdk" title="Week 3 - ABS Guidelines_Carcinoma_Cervix_PartII_HDR.pdf">ABS cervix guidelines, Part II · HDR</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1gbu_nAnzH-SwLiIwfnUZFPkudbgbj7VM/view?usp=drivesdk" title="Week 3 - ABS Guidelines_Carcinoma_Cervix_PartIII_LDR.pdf">ABS cervix guidelines, Part III · LDR</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/112TW8XtpKIr1bbUTqpjJBkbt5yUoei5r/view?usp=drivesdk" title="Week 3 - ABS Consensus guidelines for interstitial vaginal cancer.pdf">ABS · Interstitial brachytherapy for vaginal cancer</a> <small>(PDF)</small></li>
<li><a href="https://docs.google.com/spreadsheets/d/1ilxYr7_7q8rMfN566CZuUywbFXmOBeaB/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="Week 3 -  EMBRACE-II ESTRO EQD2.xls">EMBRACE-II / ESTRO EQD2 worksheet</a> <small>(XLS)</small></li>
<li><a href="https://drive.google.com/file/d/1CK4jTmzs6DnVWg2Fvx6GJZpa0DuumMIj/view?usp=drivesdk" title="Week 3 - The Embrace-II Study.pdf">EMBRACE-II study</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1-sPVyCm5EaLGeHaBA3uwtVWeU3xsQcJJ/view?usp=drivesdk" title="Week 3 - A Simple method of obtaining equivalent doses for use in HDR Brachy.pdf">Equivalent doses in HDR brachytherapy</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/14vJi3UtGT9kU5RxuXSY3k815EXd6DuwD/view?usp=drivesdk" title="Week 3 - Recommendations for GEC-ESTRO working group.pdf">GEC-ESTRO working group recommendations</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1ga6kPx8B1u-PZAKKiCn4uzWLo474Xr7G/view?usp=drivesdk" title="Week 3 - ICRU_Report_38_Dose_and_Volume_Specification_for_Reportng_Intracavitary_Therapy_in_Gynecology_AAPM.pdf">ICRU Report 38 · Intracavitary therapy reporting</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1e_smJ0OSLreSs7MkInD3j-ZDxOTnDbv4/view?usp=drivesdk" title="Week 3 - ICRU_Report_89.pdf">ICRU Report 89 · Cervix brachytherapy reporting</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1NA6b9pxJJDQgUFXGAF0wJL3KTnMLOzr5/view?usp=drivesdk" title="Week 3 - TG 303_MRI implementation in HDR brachy.pdf">TG-303 · MRI implementation in HDR brachytherapy</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1IN2lzOU9iEVwwdajgU7fOdkCq8RFbnJm/view?usp=drivesdk" title="Week 3 - Treatment_of_Medically_Inoperable_Endometrial_Cancer.pdf">Treatment of medically inoperable endometrial cancer</a> <small>(PDF)</small></li>
</ul>

**Supporting files**

<ul>
<li><a href="https://docs.google.com/spreadsheets/d/1DlmcEM4RU3mKu8XE-cBXV53xXickzpFc/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - HDR Library cases.xlsx">HDR library cases</a> <small>(XLSX)</small></li>
<li><a href="https://drive.google.com/file/d/1zyw57cSP3ftecWgt8FeE3z2ZlmFatck6/view?usp=drivesdk" title="_Khan - Tx Planning.pdf">Khan · Treatment planning</a> <small>(PDF)</small></li>
<li><a href="https://docs.google.com/spreadsheets/d/1ZbJJvUe8jeGVYnJS2CHQJBOujWWyNaik/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - Sample brachy cases log.xlsx">Sample brachytherapy case log</a> <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplied course files (9)</summary><p>These links open the supplied copies in Google Drive with their existing access settings.</p><ul><li><a href="https://drive.google.com/file/d/1h59x03zFRE6cFYYCJlaXpR10ecuKySdV/view?usp=drivesdk">ABS · Cervical cancer brachytherapy, Part I</a><small>ABS Guidelines_Carcinoma_Cervix_Part1.pdf</small></li><li><a href="https://drive.google.com/file/d/1DXKtq7ymSVWhVndvPb3m6u2oF6BOmEpV/view?usp=drivesdk">ABS · Cervical cancer brachytherapy, Part II</a><small>ABS Guidelines_Carcinoma_Cervix_PartII.pdf</small></li><li><a href="https://drive.google.com/file/d/1yvOoWhopBpwq2PIFNRmVDro3Gx78NZZE/view?usp=drivesdk">ABS · Cervical cancer brachytherapy, Part III</a><small>ABS Guidelines_Carcinoma_Cervix_PartIII.pdf</small></li><li><a href="https://drive.google.com/file/d/19gAtBnoy5SmHZPzonJTPsCvmn9_6JdP_/view?usp=drivesdk">ABS · Interstitial brachytherapy for vaginal cancer</a><small>ABS Consensus guidelines for interstitial vaginal cancer.pdf</small></li><li><a href="https://drive.google.com/file/d/1wiYnGahYgD4oSDA_OLMUnBh1b-MGqCh1/view?usp=drivesdk">Equivalent doses in HDR brachytherapy</a><small>A Simple method of obtaining equivalent doses for use in HDR Brachy.pdf</small></li><li><a href="https://drive.google.com/file/d/1IYbZaSCYfPFbQQWVb5WkM98UHJ-XU-ZU/view?usp=drivesdk">Instructions for GYN radiobiology worksheets</a><small>instructions_radiobiology_spreadsheets.pdf</small></li><li><a href="https://drive.google.com/file/d/1gtc9xOZq53grWW4cPeSknX31BfsV9gjf/view?usp=drivesdk">Varian · Ring and tandem treatment planning</a><small>Treatment Planning for the Varian Ring &amp; Tandem Applicators using a GammaMed Afterloader &amp; the BrachyVison Treatment.pdf</small></li><li><a href="https://drive.google.com/file/d/1lWhtki_nvWY5N1h5QDFjcQivPhoaxxsr/view?usp=drivesdk">Megan’s notes · Guidelines</a><small>Guidelines.pdf</small></li><li><a href="https://drive.google.com/file/d/12h9ZwZJ6IFy5ru4nOb1e6xo_qGrpUufK/view?usp=drivesdk">Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 2</a><small>MPHY606_class9_2022_brachydosecalc2_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Compare PORTEC-4a vaginal cylinder points](session-01.md#fig-portec4a-cylinder-reference-points-fig1) · [Figure and table index](../index.md#figure-index) · [5.1 Cylinder prescription and reporting points](session-01.md#study-notes)

- [Gyn Brachy](../5.5.%20Gyn%20Brachy/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.3-cards)
- [❓ ABR Part 2 Question Bank](/05.%20Brachytherapy/Flashcards/#5.3-questions)

## ABR-style practice questions { #questions-for-understanding }

<div data-prompt><p><strong>1. How do the geometric references for Manchester points A and B differ in the supplied diagram?</strong></p><details><summary>Show answer and source</summary><p>Point A is defined relative to the applicator, 2 cm lateral at the indicated level. Point B is 5 cm lateral to the patient midline at that level.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-3-1.png"><img loading="lazy" src="/assets/brachy-study/review/5-3-1.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 35"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 35</a> · <a href="/assets/brachy-study/review/5-3-1.png">Enlarge excerpt</a></figcaption></figure></details></div>

<div data-prompt><p><strong>2. What modification makes the illustrated tandem-and-ring applicator a hybrid implant?</strong></p><details><summary>Show answer and source</summary><p>A ring cap with needle channels allows interstitial needles to supplement the intracavitary applicator.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-3-2.png"><img loading="lazy" src="/assets/brachy-study/review/5-3-2.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 40"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 40</a> · <a href="/assets/brachy-study/review/5-3-2.png">Enlarge excerpt</a></figcaption></figure></details></div>

<div data-prompt><p><strong>3. Which target geometry motivates adding interstitial needles to the ring in the supplied example?</strong></p><details><summary>Show answer and source</summary><p>A wider or asymmetric target. The needles extend the available source paths while retaining the intracavitary component.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-3-3.png"><img loading="lazy" src="/assets/brachy-study/review/5-3-3.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 40"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 40</a> · <a href="/assets/brachy-study/review/5-3-3.png">Enlarge excerpt</a></figcaption></figure></details></div>
