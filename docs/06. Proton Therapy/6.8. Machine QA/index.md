# 6.8 Proton machine QA

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">Which detector answers which question?</a></li>
<li><a href="#comparison">Reading QA trends</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-6-8.ris">Download reference library (.ris)</a>

- [AAPM TG-224 — Proton machine QA](https://doi.org/10.1002/mp.13622)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-290 — Respiratory motion management for particle therapy · literature search](https://pubmed.ncbi.nlm.nih.gov/?term=AAPM+task+group+290)

## Suggested Practicum { #practicum }

Create separate trend plots for range, spot width, spot position and dose. Mark which checks would detect an energy-specific drift.

## Which detector answers which question? { #1-topic }

A chamber monitors dose under defined reference conditions. A multilayer chamber samples depth and range. A high-resolution screen measures spot position and width. Matching total dose cannot exclude displaced spots or an energy error.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Compare a stable plateau reading with the distal range metric for several energies. If a single energy shifts, repeat with an independent device and check water-equivalent setup. Look separately at X and Y centroids and widths for position and optics changes.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Depth–dose measurements for range constancy</strong><br><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-274.webp"><img src="/assets/chapter-figures/figure-274.webp" loading="lazy" alt="Depth–dose measurements for range constancy"></a></figure>

## Reading QA trends { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Stable centroid, wider spot</th><td>Investigate focus, scattering material, detector saturation and distance from the reference plane.</td></tr><tr><th scope="row">Stable width, shifted centroid</th><td>Investigate detector alignment and scanning position. Compare independent landmarks and both axes.</td></tr></tbody></table>

## Key concepts { #concepts }

### Range and output { #concept-1 }

Check beam energy or range constancy and dose output against established baselines across representative energies.

### Spot and coordinate checks { #concept-2 }

Evaluate spot position and size, imaging-to-treatment alignment, and the accuracy of the configured delivery modes.

### Instrumentation { #concept-3 }

An ion chamber supports absolute dose checks, a multilayer ion chamber measures depth-related behavior, and suitable planar detectors support spot or field comparisons.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>Daily output is stable but a range test fails. What is the response?</summary><p>Apply the site’s hold and escalation process to affected modes. Check detector setup and energy selection, confirm with independent range measurements and document restoration against baseline before authorized release.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 101](/12.%20ABR%20Part%203%20Question%20Bank/#slide-101) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R6 Proton Reading Notes · hardware, planning, uncertainty, motion and QA

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>A daily output array reports a shift. What do you do?</summary><p>Follow the local hold criteria. Check setup and device stability, repeat under controlled conditions and confirm independently before considering machine adjustment.</p></details>
