# 6.2 Proton treatment planning

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">How much does each field contribute?</a></li>
<li><a href="#comparison">Evaluating a nominal plan</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-6-2.ris">Download reference library (.ris)</a>

- [AAPM TG-224 — Proton machine QA](https://doi.org/10.1002/mp.13622)

## Recommended Readings { #3-additional-readings }

- [ESTRO-EPTN · proton robustness evaluation](https://doi.org/10.1016/j.phro.2025.100900)

## Suggested Practicum { #practicum }

Display each field and the composite. Identify an area dependent on a single field and predict which anatomical change would affect it most.

## How much does each field contribute? { #1-topic }

In single-field uniform dose planning each field approximately covers the target uniformly. In multifield optimization complementary, individually nonuniform fields sum to the intended dose. Display each contribution before inspecting the sum.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Consider a two-field plan in which a voxel gets 90% of its dose from one field. A range shift in that direction matters much more than equal geometric coverage by the two ports suggests. Inspect each entry path for variable gas, hardware and positioning devices.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Nominal proton range and energy-layer placement</strong><br><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-274.webp"><img src="/assets/chapter-figures/figure-274.webp" loading="lazy" alt="Nominal proton range and energy-layer placement"></a></figure>

## Evaluating a nominal plan { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Per-field distribution</th><td>Look for dependence on one beam, distal-edge placement, range-shifter use and sensitivity to changing material.</td></tr><tr><th scope="row">Composite distribution</th><td>Check target and organ endpoints across consistent scenarios. Complementary field gradients can separate under error.</td></tr></tbody></table>

## Key concepts { #concepts }

### Pencil beam scanning { #concept-1 }

Spots have energy, lateral position, and weight. Energy controls nominal depth and position controls lateral placement.

### Field arrangement { #concept-2 }

Review water-equivalent beam paths, anatomical variability, and sensitive structures near the distal falloff. Evaluate coverage across uncertainty scenarios.

### Motion { #concept-3 }

Breathing can change both geometry and beam path. Scanned delivery timing can interact with moving anatomy across spots and layers.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>Why might the plan with a slightly worse nominal DVH be preferred?</summary><p>Compare matched uncertainty scenarios and locate the dose differences. More stable coverage across plausible anatomy changes with less distal dose to a critical structure may outweigh a nominal improvement.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 231](/12.%20ABR%20Part%203%20Question%20Bank/#slide-231) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R6 Proton Reading Notes · hardware, planning, uncertainty, motion and QA

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>What matters in proton planning near the posterior fossa?</summary><p>Use reproducible immobilization and accurate CT–MR registration. Evaluate range and setup scenarios near the brainstem and cochleae, including uncertainty at bone and air interfaces.</p></details>
