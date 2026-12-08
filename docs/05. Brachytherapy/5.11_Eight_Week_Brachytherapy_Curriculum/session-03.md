# 5.3 Cervical brachytherapy, MRI, applicator commissioning, endometrial cancer and EQD2

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

<span id="content-outline"></span>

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

<a download href="/assets/chapter-references/5-3-cervical-brachytherapy-mri-applicator-commissioning-endometrial-cancer-and-eqd2-47e666.ris">Download reference library (.ris)</a>

- [ABS consensus guidelines for locally advanced carcinoma of the cervix. Part 1: General principles](/assets/brachy-readings/week-3-abs-guidelines-carcinoma-cervix-part1-generalprinciples.pdf)
- [ABS consensus guidelines for locally advanced carcinoma of the cervix. Part 2: HDR](/assets/brachy-readings/week-3-abs-guidelines-carcinoma-cervix-partii-hdr.pdf)
- [Khan Chapter 15.6-15.7](https://search.worldcat.org/isbn/9781451182453)
- [AAPM TG-303 — MRI implementation in HDR brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)
- [ABS Consensus guidelines for interstitial vaginal cancer](/assets/brachy-readings/week-3-abs-consensus-guidelines-for-interstitial-vaginal-cancer.pdf)
- [Recommendations for GEC-ESTRO working group: Considerations and pitfalls in commissioning and applicator reconstruction in 3D image-based treatment planning of cervix cancer brachy](/assets/brachy-readings/week-3-recommendations-for-gec-estro-working-group.pdf)

## Recommended Readings { #additional-readings }

- [ICRU Report 38](/assets/brachy-readings/week-3-icru-report-38-dose-and-volume-specification-for-reportng-intracavitary-therapy-in-gynecology-aapm.pdf) and [ICRU Report 89](/assets/brachy-readings/week-3-icru-report-89.pdf)
- [Perez&Brady, Chapter 22, “Intracavitary Brachytherapy” section (pg452-460)](https://www.ncbi.nlm.nih.gov/nlmcatalog/101311092)
- [Applicator-specific planning manual — Varian ring and tandem with GammaMed and BrachyVision](/assets/brachy-readings/ring-and-tandem-planning.pdf)
- [A simple method of obtaining equivalent doses for use in HDR brachytherapy (Nag et al).](/assets/brachy-readings/week-3-a-simple-method-of-obtaining-equivalent-doses-for-use-in-hdr-brachy.pdf)
- [ABS Consensus for medically inoperable endometrial.](https://doi.org/10.1016/j.brachy.2015.06.002)
- [The EMBRACE II study: The outcome and prospect of two decades of evolution within the GEC-ESTRO GYN working group and the EMBRACE studies.](https://doi.org/10.1016/j.ctro.2018.01.001)

<span id="study-notes"></span>

## 1. Cervical anatomy, applicators and dose reporting { #cervical-brachytherapy-tr-to-vienna-hybrid-icis }


Point A and Point B are geometric reference points in historical cervix brachytherapy dosimetry. Volume-based reporting describes dose across a contoured structure. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup>

<section class="rotation-notes"><h3>GYN applicators</h3><div class="notes-spread"><table><thead><tr><th scope="col">Geometry</th><th scope="col">Where the source can dwell</th></tr></thead><tbody><tr><th scope="row">Intracavitary</th><td>In the tandem and ring or ovoids. The applicator defines the available source paths. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup></td></tr><tr><th scope="row">Hybrid</th><td>In the intracavitary applicator and supplementary needles extending into tissue. <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup></td></tr><tr><th scope="row">Interstitial</th><td>Needles or catheters implanted in tissue. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup></td></tr></tbody></table><figure class="chapter-figure" id="fig-r5-slide-40"><figcaption><strong>1.1 Hybrid ring applicator.</strong> The ring guides the intracavitary source path. Additional channels guide interstitial needles. <small>R5 Reading Notes, slide 40.</small> <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup></figcaption><a aria-label="Enlarge Hybrid ring applicator" href="/assets/brachy-study/r5-slide-40.png"><img alt="Hybrid ring applicator" loading="lazy" src="/assets/brachy-study/r5-slide-40.png"/></a></figure></div></section>

<figure class="chapter-figure" id="figure-r5-31"><figcaption><strong>1.2 Cervical anatomy and reference geometry.</strong> <small>R5 Reading Notes, slide 31. </small> <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-031.png" aria-label="Enlarge Cervical anatomy and reference geometry"><img src="/assets/brachy-study/slide-figures/r5-031.png" loading="lazy" alt="Cervical anatomy and reference geometry"></a></figure>

<figure id="fig-r5-slide35-manchester-points-ab" class="chapter-figure atlas-figure"><figcaption><strong>1.3 Manchester points A and B.</strong> In the symmetric geometry shown, Point A lies 2 cm lateral to the tandem at the illustrated level 2 cm above the reference plane. Point B is 3 cm farther lateral, or 5 cm from midline. <small>R5 Reading Notes, slide 35, “Point A and Point B”</small> <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup></figcaption><a href="/assets/brachy-study/r5-slide35-manchester-points-ab.png" aria-label="Enlarge Manchester points A and B"><img loading="lazy" src="/assets/brachy-study/r5-slide35-manchester-points-ab.png" alt="Manchester points A and B"></a></figure>


<details markdown="1">
<summary>Detailed study notes</summary>

For cervical brachytherapy the ABS describes tandem-and-ring, tandem-and-ovoid, cylinder and interstitial applicators. The choice of applicator determines the source paths available for treatment. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup>

Combined intracavitary and interstitial brachytherapy adds needle positions beyond the intracavitary applicator. EMBRACE II discusses this approach particularly for larger targets. <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>

EMBRACE II reports target coverage using measures such as high-risk clinical target volume D90. For organs at risk, the protocol reports D2cm³ for bladder, rectum, sigmoid and bowel. These measures describe different parts of their respective dose–volume distributions. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup>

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

<figure id="fig-mppg13b-t2" class="chapter-figure atlas-figure"><figcaption><strong>1.4 GYN implant techniques.</strong> <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 2, p. 10</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small> <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup></figcaption><a href="/assets/brachy-study/mppg13b-t2.png" aria-label="Enlarge GYN implant techniques"><img loading="lazy" src="/assets/brachy-study/mppg13b-t2.png" alt="GYN implant techniques"></a></figure>

## 2. MRI for GYN brachytherapy { #mri-in-gyn-brachy }

Image distortion and applicator-related artifacts can affect localization of the source path on MRI. <sup><a href="#source-9" aria-label="Reference 9">[9]</a></sup>

<details markdown="1">
<summary>Detailed study notes</summary>

MRI offers soft-tissue contrast for target delineation. Field inhomogeneity and gradient nonlinearity can distort geometry, and motion can introduce artifacts during acquisition. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup>

An applicator can introduce local image artifacts. MR compatibility and heating are safety considerations distinct from how accurately the applicator can be localized on the image. <sup><a href="#source-11" aria-label="Reference 11">[11]</a></sup>

</details>

<figure id="fig-tg303-fig1" class="chapter-figure"><figcaption><strong>2.1 Tandem and ring on CT and MRI.</strong> <small><a href="https://doi.org/10.1002/mp.15713">AAPM TG-303, Figure 1, PDF p. 10</a>.</small> <sup><a href="#source-12" aria-label="Reference 12">[12]</a></sup></figcaption><a href="/assets/brachy-study/tg303-fig1.png" aria-label="Enlarge Tandem and ring on CT and MRI"><img loading="lazy" src="/assets/brachy-study/tg303-fig1.png" alt="Tandem and ring on CT and MRI"></a></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

</details>

<figure id="fig-mppg13a-t6" class="source-table"><figcaption><strong>2.2 Imaging and planning tool validation</strong> <sup><a href="#source-13" aria-label="Reference 13">[13]</a></sup></figcaption><a href="/assets/brachy-study/mppg13a-t6.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 6"><img loading="lazy" src="/assets/brachy-study/mppg13a-t6.png" alt="Imaging and planning tool validation, Table 6 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 6, p. 13. <a href="/assets/brachy-study/mppg13a-t6.png">View full size</a></p></figure>

## 3. Applicator commissioning { #applicator-commissioning }

Applicator reconstruction establishes the relationship between the imaged applicator and the planned source path. <sup><a href="#source-14" aria-label="Reference 14">[14]</a></sup>

<figure class="chapter-figure" id="figure-r5-39"><figcaption><strong>3.1 Kelowna interstitial template.</strong> <small>R5 Reading Notes, slide 39. </small> <sup><a href="#source-15" aria-label="Reference 15">[15]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-039.png" aria-label="Enlarge Kelowna interstitial template"><img src="/assets/brachy-study/slide-figures/r5-039.png" loading="lazy" alt="Kelowna interstitial template"></a></figure>

<figure id="fig-mppg13a-t5" class="source-table"><figcaption><strong>3.2 Applicator and transfer guide tube tests</strong> <sup><a href="#source-16" aria-label="Reference 16">[16]</a></sup></figcaption><a href="/assets/brachy-study/mppg13a-t5.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 5"><img loading="lazy" src="/assets/brachy-study/mppg13a-t5.png" alt="Applicator and transfer guide tube tests, Table 5 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 5, p. 11. <a href="/assets/brachy-study/mppg13a-t5.png">View full size</a></p></figure>

## 4. Medically inoperable endometrial cancer { #medically-inoperable-endometrial-cancer }

### 4.1 Disease extent, uterine anatomy and applicator selection { #medically-inoperable-endometrial-cancer-overview }

In medically inoperable endometrial cancer, MRI can help define the extent of disease and depth of myometrial invasion. <sup><a href="#source-17" aria-label="Reference 17">[17]</a></sup>

## 5. Combining doses with EQD2 { #abs-eqd2-spreadsheet-and-how-we-use-it }

### 5.1 Combining external-beam and brachytherapy doses { #abs-eqd2-spreadsheet-and-how-we-use-it-overview }

EQD2 expresses a fractionated course as the dose in 2 Gy fractions that gives the same modeled biological effect for the stated α/β. <sup><a href="#source-18" aria-label="Reference 18">[18]</a></sup>

<details markdown="1">
<summary>Detailed study notes</summary>

The linear-quadratic model converts a fractionation schedule into a biologically equivalent dose. EQD2 expresses that effect on a 2 Gy-per-fraction scale. The result depends on the α/β ratio used for the tissue. <sup><a href="#source-19" aria-label="Reference 19">[19]</a></sup>

EMBRACE II reports target coverage using measures such as high-risk clinical target volume D90. For organs at risk, the protocol reports D2cm³ for bladder, rectum, sigmoid and bowel. These measures describe different parts of their respective dose–volume distributions. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup>

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

</details>

## Clinical discussion

### Radiation safety summary

The licensee’s written procedures address two separate checks before administration: verifying the individual’s identity and establishing that the administration agrees with the written directive. <sup><a href="#source-20" aria-label="Reference 20">[20]</a></sup>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=226">TG-303</a></th><td>MRI offers soft-tissue contrast for target delineation. Field inhomogeneity and gradient nonlinearity can distort geometry, and motion can introduce artifacts during acquisition. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup></td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.13829">MPPG 13.a A</a></th><td>Table 4 distinguishes treatment-day tests from tests at source exchange and after service. Source positioning and timer accuracy are checked on treatment days and at source exchange. Timer linearity is listed after service. <sup><a href="#source-21" aria-label="Reference 21">[21]</a></sup></td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Supplied course files · Week 3**

<ul>
<li><a href="/assets/brachy-readings/week-3-embrace-ii-estro-eqd2.xls">Week 3 -  EMBRACE-II ESTRO EQD2.xls</a></li>
<li><a href="/assets/brachy-readings/week-3-a-simple-method-of-obtaining-equivalent-doses-for-use-in-hdr-brachy.pdf">Week 3 - A Simple method of obtaining equivalent doses for use in HDR Brachy.pdf</a></li>
<li><a href="/assets/brachy-readings/week-3-abs-consensus-guidelines-for-interstitial-vaginal-cancer.pdf">Week 3 - ABS Consensus guidelines for interstitial vaginal cancer.pdf</a></li>
<li><a href="/assets/brachy-readings/week-3-abs-guidelines-carcinoma-cervix-part1-generalprinciples.pdf">Week 3 - ABS Guidelines_Carcinoma_Cervix_Part1_GeneralPrinciples.pdf</a></li>
<li><a href="/assets/brachy-readings/week-3-abs-guidelines-carcinoma-cervix-partii-hdr.pdf">Week 3 - ABS Guidelines_Carcinoma_Cervix_PartII_HDR.pdf</a></li>
<li><a href="/assets/brachy-readings/week-3-abs-guidelines-carcinoma-cervix-partiii-ldr.pdf">Week 3 - ABS Guidelines_Carcinoma_Cervix_PartIII_LDR.pdf</a></li>
<li><a href="/assets/brachy-readings/week-3-icru-report-38-dose-and-volume-specification-for-reportng-intracavitary-therapy-in-gynecology-aapm.pdf">Week 3 - ICRU_Report_38_Dose_and_Volume_Specification_for_Reportng_Intracavitary_Therapy_in_Gynecology_AAPM.pdf</a></li>
<li><a href="/assets/brachy-readings/week-3-icru-report-89.pdf">Week 3 - ICRU_Report_89.pdf</a></li>
<li><a href="/assets/brachy-readings/week-3-recommendations-for-gec-estro-working-group.pdf">Week 3 - Recommendations for GEC-ESTRO working group.pdf</a></li>
<li><a href="/assets/brachy-readings/week-3-tg-303-mri-implementation-in-hdr-brachy.pdf">Week 3 - TG 303_MRI implementation in HDR brachy.pdf</a></li>
<li><a href="/assets/brachy-readings/week-3-the-embrace-ii-study.pdf">Week 3 - The Embrace-II Study.pdf</a></li>
<li><a href="/assets/brachy-readings/week-3-treatment-of-medically-inoperable-endometrial-cancer.pdf">Week 3 - Treatment_of_Medically_Inoperable_Endometrial_Cancer.pdf</a></li>
</ul>

**Supporting files**

<ul>
<li>HDR library cases <small>(XLSX)</small></li>
<li>Khan · Treatment planning <small>(PDF)</small></li>
<li>Sample brachytherapy case log <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplemental teaching materials (9)</summary><p></p><ul><li>ABS · Cervical cancer brachytherapy, Part I<small>ABS Guidelines_Carcinoma_Cervix_Part1.pdf</small></li><li>ABS · Cervical cancer brachytherapy, Part II<small>ABS Guidelines_Carcinoma_Cervix_PartII.pdf</small></li><li>ABS · Cervical cancer brachytherapy, Part III<small>ABS Guidelines_Carcinoma_Cervix_PartIII.pdf</small></li><li>ABS · Interstitial brachytherapy for vaginal cancer<small>ABS Consensus guidelines for interstitial vaginal cancer.pdf</small></li><li>Equivalent doses in HDR brachytherapy<small>A Simple method of obtaining equivalent doses for use in HDR Brachy.pdf</small></li><li>Instructions for GYN radiobiology worksheets<small>instructions_radiobiology_spreadsheets.pdf</small></li><li>Varian · Ring and tandem treatment planning<small>Treatment Planning for the Varian Ring &amp; Tandem Applicators using a GammaMed Afterloader &amp; the BrachyVison Treatment.pdf</small></li><li>Megan’s notes · Guidelines<small>Guidelines.pdf</small></li><li>Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 2<small>MPHY606_class9_2022_brachydosecalc2_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Compare PORTEC-4a vaginal cylinder points](session-01.md#fig-portec4a-cylinder-reference-points-fig1) · [Figure and table index](../index.md#figure-index) · [5.1 Cylinder prescription and reporting points](session-01.md#study-notes)

- [Gyn Brachy](../5.5.%20Gyn%20Brachy/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.3-cards)

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1">R5 Reading Notes, slides 29 and 35</li>
<li id="source-2"><a href="/assets/brachy-readings/week-3-abs-guidelines-carcinoma-cervix-partii-hdr.pdf#page=1">ABS, locally advanced cervical cancer, Part II, PDF p. 1</a></li>
<li id="source-3"><a href="/assets/brachy-readings/week-3-the-embrace-ii-study.pdf#page=3">Pötter et al., EMBRACE II, PDF p. 3</a></li>
<li id="source-4">R5 Reading Notes, slide 40</li>
<li id="source-5">R5 Reading Notes, slide 31</li>
<li id="source-6">R5 Reading Notes, slide 35,</li>
<li id="source-7"><a href="/assets/brachy-readings/week-3-the-embrace-ii-study.pdf#page=9">EMBRACE II, Table 4, PDF p. 9</a></li>
<li id="source-8"><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 2, p. 10</a></li>
<li id="source-9"><a href="/assets/brachy-readings/week-3-tg-303-mri-implementation-in-hdr-brachy.pdf#page=10">AAPM TG-303, MRI implementation in HDR brachytherapy</a></li>
<li id="source-10"><a href="/assets/brachy-readings/week-3-tg-303-mri-implementation-in-hdr-brachy.pdf#page=4">AAPM TG-303, MRI implementation in HDR brachytherapy, PDF p. 4</a></li>
<li id="source-11"><a href="/assets/brachy-readings/week-3-tg-303-mri-implementation-in-hdr-brachy.pdf#page=10">AAPM TG-303, MRI implementation in HDR brachytherapy, PDF p. 10</a></li>
<li id="source-12"><a href="https://doi.org/10.1002/mp.15713">AAPM TG-303, Figure 1, PDF p. 10</a></li>
<li id="source-13"><a href="https://doi.org/10.1002/acm2.13829">Richardson et al. AAPM MPPG 13.a, HDR brachytherapy, Part A (2023) , Table 6, p. 13.</a></li>
<li id="source-14"><a href="/assets/brachy-readings/week-3-tg-303-mri-implementation-in-hdr-brachy.pdf#page=10">AAPM TG-303, applicator reconstruction on MRI</a></li>
<li id="source-15">R5 Reading Notes, slide 39</li>
<li id="source-16"><a href="https://doi.org/10.1002/acm2.13829">Richardson et al. AAPM MPPG 13.a, HDR brachytherapy, Part A (2023) , Table 5, p. 11.</a></li>
<li id="source-17"><a href="/assets/brachy-readings/week-3-treatment-of-medically-inoperable-endometrial-cancer.pdf#page=4">Treatment of Medically Inoperable Endometrial Cancer</a></li>
<li id="source-18"><a href="/assets/brachy-readings/week-3-a-simple-method-of-obtaining-equivalent-doses-for-use-in-hdr-brachy.pdf">A simple method of obtaining equivalent doses for use in HDR brachytherapy</a></li>
<li id="source-19"><a href="/assets/brachy-readings/week-3-a-simple-method-of-obtaining-equivalent-doses-for-use-in-hdr-brachy.pdf#page=1">Nag and Gupta, equivalent doses in HDR brachytherapy, PDF pp. 1–2</a></li>
<li id="source-20"><a href="https://www.ecfr.gov/current/title-10/section-35.41">10 CFR § 35.41</a> · 10 CFR Part 35 (up to date as of 6-14-2024).pdf · PDF page 19</li>
<li id="source-21"><a href="/assets/brachy-readings/week-1-mppg13-a-hdr-brachytherapy-part-a.pdf#page=11">AAPM MPPG 13.a Part A, Table 4, PDF p. 11</a></li>
</ol>
