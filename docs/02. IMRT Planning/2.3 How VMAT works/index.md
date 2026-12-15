# 2.3 VMAT delivery

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">Can the machine deliver the planned fluence?</a></li>
<li><a href="#comparison">What limits arc speed?</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-2-3.ris">Download reference library (.ris)</a>

- [AAPM TG-50 — Multileaf collimation](https://www.aapm.org/pubs/reports/RPT_72.pdf)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-119 — IMRT commissioning](https://doi.org/10.1118/1.3238104)

## Suggested Practicum { #practicum }

Select two consecutive control points. Calculate interval MU, minimum time and maximum leaf travel, then compare with the delivery record.

## Can the machine deliver the planned fluence? { #1-topic }

A VMAT control point specifies a gantry angle, aperture and cumulative meterset weight. The delivery system coordinates leaf motion, gantry speed and dose rate between points. Check the cumulative weights before interpreting an individual interval.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>For a 500 MU arc, a weight change from 0.20 to 0.24 delivers 20 MU. At 600 MU/min this takes at least 2 seconds. A 5 cm excursion over those 2 seconds needs an average 2.5 cm/s. Compare both requirements to the commissioned limits.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Arc geometry and isodose distribution</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=292">IAEA, Radiation Oncology Physics, FIG. 7.23, PDF p. 292</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-121.webp"><img src="/assets/chapter-figures/figure-121.webp" loading="lazy" alt="Arc geometry and isodose distribution"></a></figure>

## What limits arc speed? { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Dose-rate limited</th><td>A large MU interval requires more time at the maximum dose rate. The gantry can slow to compensate.</td></tr><tr><th scope="row">Leaf-speed limited</th><td>A wide leaf excursion over a small angle can limit gantry speed even with modest MU.</td></tr></tbody></table>

## Key concepts { #concepts }

### Control points { #concept-1 }

An arc is represented by a sequence of gantry angles with planned apertures and cumulative monitor units.

### Delivery limits { #concept-2 }

Leaf motion, dose rate, and gantry speed constrain how quickly fluence can change. The system coordinates the variables within its available delivery range.

### Plan review { #concept-3 }

Compare final dose, aperture size, modulation, and delivery QA results. Extra modulation can improve a calculated objective while increasing sensitivity to modeling or delivery errors.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>Why might two arcs outperform one?</summary><p>A second pass permits different leaf positions at similar angles, especially around concave targets. Compare dose improvement with extra modulation and delivery time. Verify the resulting motion with dynamic tests and patient-specific QA.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 113](/12.%20ABR%20Part%203%20Question%20Bank/#slide-113) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R2 Advanced Planning Notes · inverse planning, heterogeneity corrections and IMRT commissioning

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=292">IAEA, Radiation Oncology Physics, FIG. 7.23, PDF p. 292</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>How does replacing a physical wedge with a moving jaw affect MU verification?</summary><p>A physical wedge attenuates and hardens the beam. A dynamic wedge shapes fluence by jaw motion versus cumulative MU. Use its commissioned field- and orientation-dependent factors and verify the jaw trajectory.</p></details>
