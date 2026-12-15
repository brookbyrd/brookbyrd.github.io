# 3.4 Beam commissioning

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">How do acceptance data become a clinical model?</a></li>
<li><a href="#comparison">Commissioning evidence</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-3-4.ris">Download reference library (.ris)</a>

- [AAPM TG-106 — Accelerator beam data commissioning](https://doi.org/10.1118/1.2969070)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-119 — IMRT commissioning](https://doi.org/10.1118/1.3238104)
- [AAPM TG-53 — Treatment planning system QA · literature search](https://pubmed.ncbi.nlm.nih.gov/?term=AAPM+Task+Group+53+treatment+planning)

## Suggested Practicum { #practicum }

Review an acceptance dataset and choose three independent commissioning cases absent from the beam-model fit. State what each might expose.

## How do acceptance data become a clinical model? { #1-topic }

Acceptance demonstrates contract performance. Commissioning defines valid treatment conditions. Record detector, orientation, water level, scan direction, sampling, field definition and corrections for every dataset so a future team can reproduce it.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Separate fitting data from validation cases. Test depth doses, profiles, small and asymmetric fields, oblique incidence and heterogeneities. Then send a known case through simulation, planning, export, delivery and independent measurement.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Beam profiles across field sizes</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=233">IAEA, Radiation Oncology Physics, FIG. 6.17, PDF p. 233</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-84.webp"><img src="/assets/chapter-figures/figure-84.webp" loading="lazy" alt="Beam profiles across field sizes"></a></figure>

## Commissioning evidence { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Beam model test</th><td>Compare against withheld profiles and depth data. Include off-axis, asymmetric and small fields.</td></tr><tr><th scope="row">Process test</th><td>Move a known geometry from imaging to delivery and independently verify the result. Include coordinate transforms and accessory transfer.</td></tr></tbody></table>

## Key concepts { #concepts }

### Acceptance and commissioning { #concept-1 }

Acceptance checks contractual performance. Commissioning characterizes the system and demonstrates that its clinical workflows perform as intended.

### Measurement set { #concept-2 }

Sample representative depths, field sizes, off-axis locations, and clinically challenging geometries. Track detector choice and uncertainty.

### End-to-end validation { #concept-3 }

Test imaging, setup, planning, transfer, delivery, and measurement together. Document the limits of the validated clinical scope.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>A profile is shifted after scanning in only one direction. What distinguishes alignment from lag?</summary><p>Reverse scan direction at lower speed and compare stationary points. Lag reverses sign with travel. A persistent displacement points toward origin, centering or tank orientation. Resolve it before smoothing or symmetrizing the data.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 91](/12.%20ABR%20Part%203%20Question%20Bank/#slide-91) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R3 Beam Data Rotation Discussion Guide · chamber response, commissioning and measurement systems

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=233">IAEA, Radiation Oncology Physics, FIG. 6.17, PDF p. 233</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>What should a scanning water tank demonstrate before beam acquisition?</summary><p>Verify coordinate signs, travel, leveling, origin, repeatability and synchronized acquisition. Compare forward and reverse scans to expose lag or backlash.</p></details>
