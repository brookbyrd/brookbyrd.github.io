# 3.5 Patient-specific QA

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">What does a passing gamma test establish?</a></li>
<li><a href="#comparison">Gamma normalization</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-3-5.ris">Download reference library (.ris)</a>

- [AAPM TG-218 — Patient-specific IMRT QA](https://doi.org/10.1002/mp.12810)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-119 — IMRT commissioning](https://doi.org/10.1118/1.3238104)

## Suggested Practicum { #practicum }

Reanalyze the same QA dataset with two thresholds. Count the included points, locate failures and explain why the percentage changed.

## What does a passing gamma test establish? { #1-topic }

Gamma combines dose difference and distance to agreement. Under common TG-218 global 3%/2 mm analysis, report the normalization dose, 10% threshold and absolute-dose approach. A passing point can have a local dose difference above 3% in a gradient.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>If 940 of 1,000 evaluated points pass, the result is 94%. That is below the common 95% tolerance but above the 90% action benchmark. Review the local procedure and failed region. These benchmarks apply only with the specified analysis conditions.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Film response and planar dose measurements</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=121">IAEA, Radiation Oncology Physics, FIG. 3.7, PDF p. 121</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-34.webp"><img src="/assets/chapter-figures/figure-34.webp" loading="lazy" alt="Film response and planar dose measurements"></a></figure>

## Gamma normalization { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Global</th><td>With a 200 cGy reference, 3% gives a 6 cGy dose criterion throughout the evaluated region.</td></tr><tr><th scope="row">Local</th><td>At a 40 cGy reference pixel, 3% gives a 1.2 cGy criterion. The same measurement can produce a different pass rate.</td></tr></tbody></table>

## Key concepts { #concepts }

### Measurement design { #concept-1 }

Choose a device and geometry with adequate sampling for the plan. Review the planned and measured distributions and document the comparison settings.

### Gamma analysis { #concept-2 }

Dose-difference and distance criteria, normalization, and low-dose exclusion affect the result. Inspect the location and pattern of disagreement as well as the aggregate pass rate.

### Investigation { #concept-3 }

Check setup, calibration, detector sampling, delivery records, and model limitations. Record the likely cause and supporting evidence.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>How can a high pass rate hide an important error?</summary><p>A cluster near cord may be a small fraction of all pixels. Check absolute dose, array alignment and clinical anatomy. Compare an independent calculation and high-resolution measurement before closing the investigation.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 63](/12.%20ABR%20Part%203%20Question%20Bank/#slide-63) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R3 Beam Data Rotation Discussion Guide · chamber response, commissioning and measurement systems

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=121">IAEA, Radiation Oncology Physics, FIG. 3.7, PDF p. 121</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>How would you report a gamma result under TG-218?</summary><p>Specify global normalization, absolute dose, 3%/2 mm and 10% dose threshold for the common universal benchmark. Distinguish the 95% tolerance and 90% action levels. Review failure location and local limits.</p></details>
