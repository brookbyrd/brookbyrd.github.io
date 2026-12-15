# 6.5 Imaging for proton therapy

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">Why does the CT calibration matter twice?</a></li>
<li><a href="#comparison">Two imaging questions</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-6-5.ris">Download reference library (.ris)</a>

- [Calibrating CT scanners for proton therapy](https://doi.org/10.1120/jacmp.v15i3.4721)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-132 — Image registration](https://doi.org/10.1002/mp.12256)

## Suggested Practicum { #practicum }

Plot HU versus stopping power for two scan protocols and estimate the range impact along a selected ray.

## Why does the CT calibration matter twice? { #1-topic }

CT numbers describe diagnostic X-ray attenuation. Proton planning requires stopping power. Scanner spectrum, reconstruction and material composition influence that conversion. Verify the protocol and the calibration associated with the imported dataset.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Scan known materials in representative phantom sizes. Measure mean HU away from edges, compare assigned stopping power with independent data and evaluate a clinically relevant path length. A small systematic error over a long path can dominate a large error over a thin insert.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Planning CT and tissue assignment</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=270">IAEA, Radiation Oncology Physics, FIG. 7.7, PDF p. 270</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-99.webp"><img src="/assets/chapter-figures/figure-99.webp" loading="lazy" alt="Planning CT and tissue assignment"></a></figure>

## Two imaging questions { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Geometric match</th><td>Do structures align near the target and along the entry path? Check rotation and deformation.</td></tr><tr><th scope="row">Quantitative suitability</th><td>Can image values be converted reliably to stopping power? Look for artifacts, truncation and acquisition changes.</td></tr></tbody></table>

## Key concepts { #concepts }

### Stopping-power calibration { #concept-1 }

The planning CT provides the inputs for estimating stopping power relative to water. Validate the calibration for the scanner and protocols in use.

### Artifacts and overrides { #concept-2 }

Metal, truncation, and motion can change apparent densities. Examine whether the affected region lies along relevant beam paths and document any justified override.

### Setup and adaptive review { #concept-3 }

Distinguish a position error that registration can correct from a change in anatomy that persists after alignment.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>Should a well-registered daily CBCT always be used for range calculation?</summary><p>Geometric accuracy alone does not validate HU. Scatter, truncation and artifacts can bias the path. Use a commissioned quantitative workflow or obtain a suitable repeat CT when a change could affect range.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 17](/12.%20ABR%20Part%203%20Question%20Bank/#slide-17) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R6 Proton Reading Notes · hardware, planning, uncertainty, motion and QA

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=270">IAEA, Radiation Oncology Physics, FIG. 7.7, PDF p. 270</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>Why can two CT calibration curves agree near water but diverge in bone?</summary><p>Bone attenuation depends strongly on spectrum. Check kVp, reconstruction, insert composition and the scanner-specific density or stopping-power conversion.</p></details>
