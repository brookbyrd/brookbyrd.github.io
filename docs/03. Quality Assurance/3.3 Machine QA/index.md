# 3.3 Machine QA

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">How do you connect a test to clinical use?</a></li>
<li><a href="#comparison">Investigating constancy</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-3-3.ris">Download reference library (.ris)</a>

- [AAPM TG-142 — Medical accelerator QA](https://doi.org/10.1118/1.3190392)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-198 — Implementation of TG-142](https://doi.org/10.1002/mp.14992)
- [AAPM MPPG 8.b · accelerator performance tests](https://doi.org/10.1002/acm2.14160)

## Suggested Practicum { #practicum }

Plot a month of constancy data with maintenance dates. Distinguish a step change from gradual drift and document who would investigate.

## How do you connect a test to clinical use? { #1-topic }

Define the failure the test should catch, the baseline and who responds to a deviation. Output, mechanical accuracy, imaging geometry and safety functions require different tests. A single daily pass cannot validate every treatment mode.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Plot readings before applying any renormalization. A gradual trend across two detectors supports machine drift. A sudden change on one instrument after a software update suggests a measurement problem. Record the original value and investigation.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Beam profiles used to evaluate constancy</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=233">IAEA, Radiation Oncology Physics, FIG. 6.17, PDF p. 233</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-84.webp"><img src="/assets/chapter-figures/figure-84.webp" loading="lazy" alt="Beam profiles used to evaluate constancy"></a></figure>

## Investigating constancy { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">One channel moves</th><td>Inspect detector orientation, cable, setup and independent readings before attributing a change to the beam.</td></tr><tr><th scope="row">Multiple systems move</th><td>Review common setup assumptions, service history and reference data. Confirm the affected energy or mode independently.</td></tr></tbody></table>

## Key concepts { #concepts }

### Constancy { #concept-1 }

Review output, beam quality indicators, geometry, positioning, and safety functions against established baselines using validated measurement methods.

### Trending { #concept-2 }

Plot results over time. A repeated directional shift can justify investigating setup, instrument drift, or machine change before a result exceeds an action criterion.

### Follow-up { #concept-3 }

Document the observed discrepancy, investigation, service or recalibration, and the tests that justify returning the affected function to use.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>An imaging shift is reproducible in one direction. Where do you start?</summary><p>Apply known offsets with a phantom. Compare registration output, commanded couch correction and residual displacement on repeat imaging. Include coordinate sign, couch sag and calibration. Restrict affected workflows according to local action criteria.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 104](/12.%20ABR%20Part%203%20Question%20Bank/#slide-104) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R3 Beam Data Rotation Discussion Guide · chamber response, commissioning and measurement systems

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=233">IAEA, Radiation Oncology Physics, FIG. 6.17, PDF p. 233</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>How would you test a known-shift phantom end to end?</summary><p>Start with known offsets, image and register, apply corrections, then independently verify the final position. Include signs and rotations supported clinically.</p></details>
