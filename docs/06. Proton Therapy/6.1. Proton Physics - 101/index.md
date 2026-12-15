# 6.1 Proton physics

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">How does a narrow peak cover a thick target?</a></li>
<li><a href="#comparison">Describing a proton spot</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-6-1.ris">Download reference library (.ris)</a>

- [AAPM TG-224 — Proton machine QA](https://doi.org/10.1002/mp.13622)

## Recommended Readings { #3-additional-readings }

- [ESTRO-EPTN · proton robustness evaluation](https://doi.org/10.1016/j.phro.2025.100900)

## Suggested Practicum { #practicum }

Overlay two pristine peaks in water. Mark the distal 80% depths and compare the widths with the in-air spot data for the same energies.

## How does a narrow peak cover a thick target? { #1-topic }

As a proton slows, its stopping power generally increases toward the end of its path. A monoenergetic beam has a finite peak width from energy spread and range straggling. A spread-out Bragg peak combines contributions from different incident energies.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Deep layers contribute entrance dose to shallower layers. Simply assigning equal weight to every energy therefore does not guarantee uniform dose. In a scanning system the optimizer selects the weight of each lateral spot as well as the contribution from each energy.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Depth–dose curves for photons and charged particles</strong><br><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-274.webp"><img src="/assets/chapter-figures/figure-274.webp" loading="lazy" alt="Depth–dose curves for photons and charged particles"></a></figure>

## Describing a proton spot { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Longitudinal</th><td>Use the integrated depth-dose peak to characterize range and distal falloff. State the selected depth metric.</td></tr><tr><th scope="row">Transverse</th><td>Use lateral profiles in both axes. For an ideal Gaussian, full width at half maximum is about 2.355 times sigma.</td></tr></tbody></table>

## Key concepts { #concepts }

### Depth dose { #concept-1 }

A proton beam deposits an entrance dose and more energy near the end of its range. A scanned plan combines spots across energy layers to cover a volume.

### Spot size { #concept-2 }

Multiple Coulomb scattering broadens spots in tissue. Distinguish the in-air spot size at a stated measurement plane from the spot width at depth.

### Range { #concept-3 }

Compare water-equivalent thickness with geometric thickness. Two paths of equal length can produce different ranges when the intervening materials differ.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>A range measurement agrees but lateral dose is broader than expected. Why?</summary><p>Longitudinal range and lateral scattering are different observables. Review in-air spot size, divergence, range shifter, air gap, phantom depth and the detector response. Compare orthogonal profiles at several planes.</p></details>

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
