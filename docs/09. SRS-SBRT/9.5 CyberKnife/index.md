# 9.5 CyberKnife

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">What is the tracking system actually following?</a></li>
<li><a href="#comparison">Static and respiratory tracking</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-9-5.ris">Download reference library (.ris)</a>

- [AAPM TG-135 — Robotic radiosurgery QA](https://doi.org/10.1118/1.3579139)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-155 — Small-field dosimetry](https://doi.org/10.1002/mp.15030)

## Suggested Practicum { #practicum }

Compare tracking logs with phantom ground truth. Mark an interval in which correlation changes despite similar external motion.

## What is the tracking system actually following? { #1-topic }

A robotic accelerator delivers from many nodes. Skull, spine and fiducial tracking use different radiographic surrogates. Respiratory tracking relates an external breathing signal to internal positions sampled with radiographs. Surrogate accuracy and correlation stability are distinct uncertainties.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>A static hidden-target test checks localization and delivery. A dynamic test adds motion period, amplitude, phase and tracking response. Vary the trace and verify each clinical path and collimator. Keep the target independent of the alignment features when possible.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Robotic linac beam delivery</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=550">IAEA, Radiation Oncology Physics, FIG. 15.3, PDF p. 550</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-194.webp"><img src="/assets/chapter-figures/figure-194.webp" loading="lazy" alt="Robotic linac beam delivery"></a></figure>

## Static and respiratory tracking { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Static anatomy</th><td>Radiographs localize a rigid surrogate such as skull or spine. Check whether the target remains fixed relative to that anatomy.</td></tr><tr><th scope="row">Respiratory motion</th><td>An external signal estimates internal position between observations. Confirm correlation and account for latency.</td></tr></tbody></table>

## Key concepts { #concepts }

### Geometry { #concept-1 }

A robot positions a compact linac for noncoplanar beam delivery. Cone, variable-aperture, and MLC configurations require their own commissioning data.

### Tracking { #concept-2 }

Choose a tracking method with a validated anatomical or surrogate target. Consider conditions in which the surrogate can decouple from the target.

### QA { #concept-3 }

Evaluate imaging, robot positioning, collimation, and tracking with end-to-end measurements representative of clinical configurations.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>The external breathing trace appears stable while internal images drift. What matters?</summary><p>External regularity cannot establish internal agreement. Review correlation residuals, fiducial geometry, imaging history and phantom performance. Apply the approved interruption and re-establishment criteria before continuing.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 226](/12.%20ABR%20Part%203%20Question%20Bank/#slide-226) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R9 SRS Reading Notes and R7 CyberKnife review · small fields, localization and end-to-end tests

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=550">IAEA, Radiation Oncology Physics, FIG. 15.3, PDF p. 550</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>How would you commission optical surface guidance?</summary><p>Test known translations and rotations, field of view, region selection, occlusion, latency and beam hold. Verify agreement with independent internal imaging and document where the surface is a poor surrogate.</p></details>
