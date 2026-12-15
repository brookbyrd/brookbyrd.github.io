# 6.3 Range uncertainty

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">How much material does the beam see?</a></li>
<li><a href="#comparison">Two types of uncertainty</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-6-3.ris">Download reference library (.ris)</a>

- [AAPM TG-224 — Proton machine QA](https://doi.org/10.1002/mp.13622)

## Recommended Readings { #3-additional-readings }

- [ESTRO-EPTN · proton robustness evaluation](https://doi.org/10.1016/j.phro.2025.100900)

## Suggested Practicum { #practicum }

Draw two rays through a sinus and substitute water for air on a teaching copy. Estimate the range change before reviewing the recalculation.

## How much material does the beam see? { #1-topic }

Water-equivalent thickness is the integral of relative stopping power along the beam path. Ten centimeters of tissue with a relative stopping power of 1.05 represents 10.5 cm of water. A path through lung can have a much shorter water-equivalent length.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>If 2 cm of water-like tissue becomes gas with negligible stopping power, the path loses about 2 cm water equivalent. The same energy now penetrates farther distally. A range scaling scenario cannot reproduce every localized anatomical change.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Distal falloff and range displacement</strong><br><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-274.webp"><img src="/assets/chapter-figures/figure-274.webp" loading="lazy" alt="Distal falloff and range displacement"></a></figure>

## Two types of uncertainty { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Setup translation</th><td>Shifts anatomy relative to the beam and may change the materials traversed. Compare all relevant directions.</td></tr><tr><th scope="row">Stopping-power scaling</th><td>Changes the computed depth along the path. It may not reproduce a new localized cavity or an external contour change.</td></tr></tbody></table>

## Key concepts { #concepts }

### Sources { #concept-1 }

CT-to-stopping-power calibration, anatomy changes, and setup changes can shift where protons stop.

### Robust optimization { #concept-2 }

Include selected uncertainty scenarios in the objective calculation. Document how the optimizer combines them.

### Robust evaluation { #concept-3 }

Recompute complete scenario doses. Distinguish a voxelwise worst-case map from the dose distribution of any one physically coherent scenario.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>What do you examine when a sinus clears during treatment?</summary><p>Identify fields crossing the sinus and the anatomy beyond the distal edge. Obtain an appropriate verification dataset, recalculate with validated densities and compare coverage and critical-structure endpoints before deciding on adaptation.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 207](/12.%20ABR%20Part%203%20Question%20Bank/#slide-207) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R6 Proton Reading Notes · hardware, planning, uncertainty, motion and QA

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>A ray crosses 4 cm of water and 6 cm of lung at relative electron density 0.3. What is its radiological depth?</summary><p>The line integral is 4 + 6 × 0.3 = 5.8 cm of water equivalent for this approximation. It does not predict lateral scatter or interface dose.</p></details>
