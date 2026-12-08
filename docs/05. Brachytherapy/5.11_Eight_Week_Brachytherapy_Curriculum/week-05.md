# Interstitial GYN, MRI, and EQD2

<span id="content-outline"></span>

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#topic">1 Topic</a></li>
<li><a href="#source-figure">1.1 Manchester points A and B</a></li>
<li><a href="#readings">2 Essential Readings</a></li>
<li><a href="#additional-readings">3 Additional Readings</a></li>
<li><a href="#3-1-further-reading-from-the-study-notes">3.1 Further reading from the study notes</a></li>
<li><a href="#study-summary">5 Study Summary</a></li>
<li><a href="#5-1-when-interstitial-geometry-is-useful">5.1 When interstitial geometry is useful</a></li>
<li><a href="#5-2-mri-implementation-and-geometric-accuracy">5.2 MRI implementation and geometric accuracy</a></li>
<li><a href="#5-3-eqd2-and-cumulative-dose">5.3 EQD2 and cumulative dose</a></li>
<li><a href="#detailed-references">5.4 Detailed references and practicum</a></li>
<li><a href="#radiation-safety-summary">6 Radiation Safety Summary</a></li>
<li><a href="#study-resources">7 Study Resources</a></li>
</ol>



<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


## 1 Topic { #topic }

<figure class="chapter-figure atlas-figure" id="source-figure"><figcaption><strong>1.1 Manchester points A and B</strong> In the symmetric geometry shown, Point A lies 2 cm lateral to the tandem at the illustrated level 2 cm above the reference plane. Point B is 3 cm farther lateral, or 5 cm from midline. Relate these reporting points to the anatomy on the patient’s images. <small>R5 Reading Notes, slide 35, “Point A and Point B”</small> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a aria-label="Enlarge Manchester points A and B" href="/assets/brachy-study/r5-slide35-manchester-points-ab.png"><img alt="Manchester points A and B" loading="lazy" src="/assets/brachy-study/r5-slide35-manchester-points-ab.png"/></a></figure>

## 2 Essential Readings { #readings }

<a download href="/assets/chapter-references/interstitial-gyn-mri-and-eqd2-86aac5.ris">Download reference library (.ris)</a>
- [AAPM TG-303 — MRI implementation in HDR brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)
- [ABS interstitial brachytherapy for vaginal cancer](https://pubmed.ncbi.nlm.nih.gov/22265440/)
- [GEC-ESTRO considerations and pitfalls in applicator commissioning and reconstruction](https://doi.org/10.1016/j.radonc.2010.06.004)


## 3 Additional Readings { #additional-readings }
- [Nag and Gupta — Equivalent doses for HDR brachytherapy](https://doi.org/10.1016/S0360-3016%2899%2900330-2)
- GYN HDR documentation worksheet and radiobiology worksheet instructions — local training files
- [ABS gynecologic guidelines including medically inoperable endometrial cancer](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)


### 3.1 Further reading from the study notes { #3-1-further-reading-from-the-study-notes }
- [AAPM TG-186, Model-Based Dose Calculation in Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=138)
- [AAPM/ESTRO/ABG/ABS Report 372, MBDCA Commissioning](https://aapm.org/pubs/reports/detail.asp?docid=272)
- [ICRU publications, including Report 89](https://www.icru.org/)
- [ABS cervical consensus Part I — General principles](https://pubmed.ncbi.nlm.nih.gov/22265436/)
- [ABS cervical consensus Part II — HDR](https://pubmed.ncbi.nlm.nih.gov/22265437/)
- [ABS cervical consensus Part III — LDR and PDR](https://pubmed.ncbi.nlm.nih.gov/22265438/)
- [ABS hybrid intracavitary/interstitial guidance (2025)](https://pubmed.ncbi.nlm.nih.gov/40447530/)
- ABS Consensus Guidelines for Interstitial Vaginal Cancer Brachytherapy.
- AAPM TG-303, MRI Implementation in HDR Brachytherapy: Considerations from Simulation to Treatment; AAPM TG-284 for MRI simulation QA context.
- ICRU Report 89; GEC-ESTRO/EMBRACE target and OAR contouring/reporting resources.


## 5 Study Summary { #study-summary }

### 5.1 When interstitial geometry is useful { #5-1-when-interstitial-geometry-is-useful }

Combined intracavitary and interstitial brachytherapy adds needle positions beyond the intracavitary applicator. EMBRACE II discusses this approach particularly for larger targets. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup>

**Read alongside** [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

### 5.2 MRI implementation and geometric accuracy { #5-2-mri-implementation-and-geometric-accuracy }

MRI offers soft-tissue contrast for target delineation. Field inhomogeneity and gradient nonlinearity can distort geometry, and motion can introduce artifacts during acquisition. <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>

An applicator can introduce local image artifacts. MR compatibility and heating are safety considerations distinct from how accurately the applicator can be localized on the image. <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup>

**Read alongside** [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

### 5.3 EQD2 and cumulative dose { #5-3-eqd2-and-cumulative-dose }

The linear-quadratic model converts a fractionation schedule into a biologically equivalent dose. EQD2 expresses that effect on a 2 Gy-per-fraction scale. The result depends on the α/β ratio used for the tissue. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup>

EMBRACE II reports target coverage using measures such as high-risk clinical target volume D90. For organs at risk, the protocol reports D2cm³ for bladder, rectum, sigmoid and bowel. These measures describe different parts of their respective dose–volume distributions. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup>

**Read alongside** [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

[← Source Exchange, QA, Risk Analysis, and Shielding](week-04.md) · [All study topics](../5.11_Eight_Week_Brachytherapy_Curriculum.md) · [Breast APBI, IORT, and Surface Brachytherapy →](week-06.md)

### 5.4 Detailed references and practicum { #detailed-references }
- [5.5 Gyn Brachy](../5.5.%20Gyn%20Brachy/index.md)


## 6 Radiation Safety Summary { #radiation-safety-summary }

The licensee’s written procedures address two separate checks before administration: verifying the individual’s identity and establishing that the administration agrees with the written directive. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup>

## 7 Study Resources { #study-resources }
- <a href="/05.%20Brachytherapy/Flashcards/">🧠 Brachytherapy Flashcards</a>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1">R5 Reading Notes, slide 35,</li>
<li id="source-2"><a href="/assets/brachy-readings/week-3-the-embrace-ii-study.pdf#page=3">Pötter et al., EMBRACE II, PDF p. 3</a></li>
<li id="source-3"><a href="/assets/brachy-readings/week-3-tg-303-mri-implementation-in-hdr-brachy.pdf#page=4">AAPM TG-303, MRI implementation in HDR brachytherapy, PDF p. 4</a></li>
<li id="source-4"><a href="/assets/brachy-readings/week-3-tg-303-mri-implementation-in-hdr-brachy.pdf#page=10">AAPM TG-303, MRI implementation in HDR brachytherapy, PDF p. 10</a></li>
<li id="source-5"><a href="/assets/brachy-readings/week-3-a-simple-method-of-obtaining-equivalent-doses-for-use-in-hdr-brachy.pdf#page=1">Nag and Gupta, equivalent doses in HDR brachytherapy, PDF pp. 1–2</a></li>
<li id="source-6"><a href="/assets/brachy-readings/week-3-the-embrace-ii-study.pdf#page=9">EMBRACE II, Table 4, PDF p. 9</a></li>
<li id="source-7"><a href="https://www.ecfr.gov/current/title-10/section-35.41">10 CFR § 35.41</a> · 10 CFR Part 35 (up to date as of 6-14-2024).pdf · PDF page 19</li>
</ol>
