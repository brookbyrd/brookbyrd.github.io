# 2.4 Dose calculation algorithms

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">What does a density correction miss?</a></li>
<li><a href="#comparison">Why two calculations disagree</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-2-4.ris">Download reference library (.ris)</a>

- [AAPM TG-65 — Tissue inhomogeneity corrections](https://www.aapm.org/pubs/reports/RPT_85.pdf)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-119 — IMRT commissioning](https://doi.org/10.1118/1.3238104)

## Suggested Practicum { #practicum }

Plot a profile across the same lung insert with two algorithms. Annotate the entrance interface, distal interface and first point of renewed equilibrium.

## What does a density correction miss? { #1-topic }

Radiological depth corrects attenuation along a ray. It cannot describe the distance secondary electrons travel across neighboring rays. This distinction matters at lung, bone and air interfaces, particularly when the field narrows.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Convolution/superposition distributes released energy with kernels. Deterministic transport solves discretized particle transport, while Monte Carlo samples particle histories. Check whether the reported quantity is dose to medium or dose to water before comparing material-dependent differences.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Dose calculation in heterogeneous media</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=287">IAEA, Radiation Oncology Physics, FIG. 7.20, PDF p. 287</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-118.webp"><img src="/assets/chapter-figures/figure-118.webp" loading="lazy" alt="Dose calculation in heterogeneous media"></a></figure>

## Why two calculations disagree { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Numerical sampling</th><td>A difference that shrinks as the grid is refined suggests sampling near a sharp boundary.</td></tr><tr><th scope="row">Transport model</th><td>A difference that persists at the interface despite converged grids warrants comparison with measurement.</td></tr></tbody></table>

## Key concepts { #concepts }

### Convolution and superposition { #concept-1 }

Estimate energy released by photon interactions and distribute the deposited energy using kernels. Lung and interfaces challenge models that simplify transport.

### Transport methods { #concept-2 }

Monte Carlo samples particle histories. Deterministic transport solves a discretized transport equation. Both depend on the beam model and material assignment.

### Reporting { #concept-3 }

Record calculation grid, statistical uncertainty where applicable, and dose reporting medium. Dose-to-water and dose-to-medium conventions affect comparisons.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>A small target sits just beyond lung. How would you test the calculation?</summary><p>Measure a uniform reference field and repeat with a lung-equivalent slab. Compare central depth dose and lateral profiles near both boundaries. Repeat on a finer grid to separate numerical sampling from the underlying transport model.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 32](/12.%20ABR%20Part%203%20Question%20Bank/#slide-32) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R2 Advanced Planning Notes · inverse planning, heterogeneity corrections and IMRT commissioning

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=287">IAEA, Radiation Oncology Physics, FIG. 7.20, PDF p. 287</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>Why is a small lung field particularly challenging for a dose algorithm?</summary><p>Low density increases electron range while a narrow field limits replenishment from adjacent tissue. Check a transport-capable calculation against small-field heterogeneity measurements.</p></details>
