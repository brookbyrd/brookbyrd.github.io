# 2.5 Multileaf collimators

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">How does a leaf become a dosimetric edge?</a></li>
<li><a href="#comparison">Separating leaf errors</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-2-5.ris">Download reference library (.ris)</a>

- [AAPM TG-50 — Multileaf collimation](https://www.aapm.org/pubs/reports/RPT_72.pdf)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-119 — IMRT commissioning](https://doi.org/10.1118/1.3238104)

## Suggested Practicum { #practicum }

Graph corrected sliding-gap reading versus programmed width. Inspect the intercept and repeat with a different leaf speed.

## How does a leaf become a dosimetric edge? { #1-topic }

A rounded leaf transmits through its tip. A radiation edge can therefore differ from the nominal position. Adjacent tongue-and-groove features reduce leakage but can shadow neighboring strips when leaves move asynchronously.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>In a simplified sliding gap, an effective 0.2 mm width error is 4% of a 5 mm opening and 1% of a 20 mm opening. Those are relative geometric changes. Transmission, scatter and sequencing determine the actual dose error.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Leaf bank and projected field geometry</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=571">IAEA, Radiation Oncology Physics, FIG. 15.9, PDF p. 571</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-200.webp"><img src="/assets/chapter-figures/figure-200.webp" loading="lazy" alt="Leaf bank and projected field geometry"></a></figure>

## Separating leaf errors { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Leaf offset</th><td>One stripe is displaced relative to neighboring leaves. Compare repeated pickets at several positions.</td></tr><tr><th scope="row">Transmission or tip model</th><td>Individual positions look correct but integrated dose varies systematically with gap width.</td></tr></tbody></table>

## Key concepts { #concepts }

### Geometry { #concept-1 }

Leaf width and projected position affect field shaping. Rounded leaf tips complicate the relationship between the geometric opening and the measured dose edge.

### Transmission { #concept-2 }

Separate leakage between leaves from transmission through leaves. Tongue-and-groove geometry reduces some interleaf leakage and can change dose where neighboring leaves move differently.

### Model checks { #concept-3 }

Include abutting edges, dynamic gaps, and small apertures in beam-model validation. A static open field can agree even when a modulated plan exposes modeling errors.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>A picket fence passes while narrow sliding gaps disagree with calculation. Why?</summary><p>Static alignment and dynamic dosimetry test different behavior. Compare integrated readings across several gap widths, directions and speeds. Verify closed-leaf transmission and tip modeling before adjusting any model parameter.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 102](/12.%20ABR%20Part%203%20Question%20Bank/#slide-102) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R2 Advanced Planning Notes · inverse planning, heterogeneity corrections and IMRT commissioning

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=571">IAEA, Radiation Oncology Physics, FIG. 15.9, PDF p. 571</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>What does an irregular picket fence line suggest?</summary><p>A local discontinuity suggests a leaf positioning issue. A systematic shift can arise from setup, calibration or panel registration. Quantify the error and repeat at relevant gantry angles.</p></details>
