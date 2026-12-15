# 6.4 Proton dosimetry and algorithms

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">What physics is included in a proton beam model?</a></li>
<li><a href="#comparison">Model validation</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-6-4.ris">Download reference library (.ris)</a>

- [Characterizing a scanned proton beam for Monte Carlo dose calculation](https://pubmed.ncbi.nlm.nih.gov/25549079/)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-224 — Proton machine QA](https://doi.org/10.1002/mp.13622)

## Suggested Practicum { #practicum }

Compare calculated and measured profiles on both sides of a heterogeneous insert. Repeat with finer statistical precision or spatial resolution.

## What physics is included in a proton beam model? { #1-topic }

Commission the depth-integrated dose, lateral spot profiles and absolute output versus energy. A pencil-beam model typically represents transport through simplified paths. Monte Carlo samples scattering and nuclear interactions, with performance dependent on the underlying data.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>At a lateral bone–lung boundary, central-axis water-equivalent depth can agree while off-axis dose differs. Compare profiles parallel and perpendicular to the interface. Test spot spacing, grid size, material mapping and statistical uncertainty separately.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Depth-dose behavior to test in a proton beam model</strong><br><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-274.webp"><img src="/assets/chapter-figures/figure-274.webp" loading="lazy" alt="Depth-dose behavior to test in a proton beam model"></a></figure>

## Model validation { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Integral depth dose</th><td>Check collection radius, water-equivalent entrance thickness and range at representative energies.</td></tr><tr><th scope="row">Spot profiles</th><td>Check width, tails and absolute dose. A narrow detector scan alone may not constrain the low-dose halo.</td></tr></tbody></table>

## Key concepts { #concepts }

### Analytical pencil-beam models { #concept-1 }

Combine parameterized depth-dose and lateral-spread contributions from modeled spots. Abrupt lateral heterogeneities can challenge their scattering approximations.

### Monte Carlo { #concept-2 }

Sample proton transport and interactions in the assigned materials. Assess statistical uncertainty separately from uncertainty in the nozzle model and CT-to-material conversion.

### Commissioning { #concept-3 }

Compare measured range, spot profiles, and output across energies. Include range shifters and heterogeneous geometries in model validation.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>Why might a small chamber disagree with calculation near a distal edge?</summary><p>A shallow positioning error becomes a large dose error in a steep gradient. Compare range landmarks and high-dose plateaus separately. Account for volume averaging and the experimental water-equivalent depth before attributing a discrepancy to normalization.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 59](/12.%20ABR%20Part%203%20Question%20Bank/#slide-59) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R6 Proton Reading Notes · hardware, planning, uncertainty, motion and QA

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>How does convolution/superposition differ from a deterministic transport solver?</summary><p>Superposition spreads released energy through density-scaled deposition kernels. A deterministic solver discretizes the transport equation in space, energy and direction. Compare both at interfaces using the same dose-reporting convention.</p></details>
