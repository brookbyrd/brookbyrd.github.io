# 2.6 Dose constraints

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">What does each DVH number mean?</a></li>
<li><a href="#comparison">Reading a DVH</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-2-6.ris">Download reference library (.ris)</a>

- [AAPM TG-166 — Biologically related treatment-planning models](https://doi.org/10.1118/1.3685447)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-263 — Standardized radiation oncology nomenclature](https://www.aapm.org/pubs/reports/RPT_263.pdf)
- [AAPM TG-101 — Stereotactic body radiation therapy](https://doi.org/10.1118/1.3438081)

## Suggested Practicum { #practicum }

Read D95 and V20 from a training DVH. Recalculate the relative volume from the absolute volume and confirm the denominator.

## What does each DVH number mean? { #1-topic }

D95% is the dose received by at least 95% of a structure. V20 Gy describes volume receiving at least 20 Gy. Specify whether V is reported as percent or cubic centimeters. D0.03 cc is a near-maximum metric whose value depends on contour and grid resolution.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>For a lung volume of 2,000 cc with 400 cc receiving at least 20 Gy, V20 is 20%. If a protocol excludes a target, recompute both numerator and denominator from the prescribed structure. Rescaling the denominator alone can reverse a decision.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Reading dose and volume on a cumulative DVH</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=298">IAEA, Radiation Oncology Physics, FIG. 7.27, PDF p. 298</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-125.webp"><img src="/assets/chapter-figures/figure-125.webp" loading="lazy" alt="Reading dose and volume on a cumulative DVH"></a></figure>

## Reading a DVH { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">D2%</th><td>Move from 2% on the volume axis to the cumulative curve, then read dose. This describes the high-dose end.</td></tr><tr><th scope="row">V2 Gy</th><td>Move from 2 Gy on the dose axis to the curve, then read the volume. It may include most of the organ.</td></tr></tbody></table>

## Key concepts { #concepts }

### Know the metric { #concept-1 }

Distinguish a near-maximum dose, mean dose, volume receiving a specified dose, and dose received by a specified volume. Read metric units before comparing plans.

### Match context { #concept-2 }

Check fractionation, structure definition, and protocol version before applying a constraint. Record whether a metric is a hard limit, an ideal goal, or a reporting requirement.

### Review competing goals { #concept-3 }

Inspect where target and organ overlap. Report trade-offs and use the applicable plan-review process for exceptions.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>Can a conventional constraint be used for five fractions?</summary><p>Check the actual fractionation, organ definition, endpoint and prior treatment. Use the applicable protocol. A biologic conversion requires assumptions about tissue response and cannot establish a new clinical limit by itself.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 196](/12.%20ABR%20Part%203%20Question%20Bank/#slide-196) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R2 Advanced Planning Notes · inverse planning, heterogeneity corrections and IMRT commissioning

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=298">IAEA, Radiation Oncology Physics, FIG. 7.27, PDF p. 298</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>Why might two organs need different DVH endpoints?</summary><p>A small high-dose region can compromise a serial pathway such as cord. In a parallel organ such as lung, mean dose and irradiated volume can better represent loss of function. Match endpoint and fractionation.</p></details>
