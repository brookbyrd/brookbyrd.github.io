# 9.2 SRS commissioning and QA

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">What does a hidden-target test measure?</a></li>
<li><a href="#comparison">Isolation of uncertainty</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-9-2.ris">Download reference library (.ris)</a>

- [AAPM TG-101 — Stereotactic body radiation therapy](https://doi.org/10.1118/1.3438081)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-155 — Small-field dosimetry](https://doi.org/10.1002/mp.15030)
- [AAPM-RSS MPPG 9.b · SRS and SBRT](https://doi.org/10.1002/acm2.14624)

## Suggested Practicum { #practicum }

Draw the coordinate chain from scan to delivery. Introduce a known test offset and predict the sign of each correction and residual.

## What does a hidden-target test measure? { #1-topic }

Take an independently defined phantom target through CT, registration, planning, localization, image-guided correction and irradiation. Quantify both spatial displacement and dose error. A mechanical test alone cannot verify the whole chain.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>For a translation of 0.4, 0.3 and 0.2 mm, the vector magnitude is √0.29 = 0.54 mm. Keep the signed components for diagnosis. Check whether the reported metric is radial error, diameter or a single-axis maximum before comparing against a criterion.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Linac stereotactic treatment geometry</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=549">IAEA, Radiation Oncology Physics, FIG. 15.2, PDF p. 549</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-193.webp"><img src="/assets/chapter-figures/figure-193.webp" loading="lazy" alt="Linac stereotactic treatment geometry"></a></figure>

## Isolation of uncertainty { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Localization test</th><td>Verify a known phantom displacement and recovery in the image-guidance system. Record the signed residual.</td></tr><tr><th scope="row">Hidden-target test</th><td>Image, plan and deliver to an independently defined location. Measure the final offset and delivered dose.</td></tr></tbody></table>

## Key concepts { #concepts }

### Spatial accuracy { #concept-1 }

Verify image localization, treatment isocenter, couch geometry, and the coordinate chain through representative trajectories.

### Small-field dose { #concept-2 }

Validate output and profile measurements with suitable detectors. Include clinically relevant apertures, offsets, and steep gradients.

### End-to-end { #concept-3 }

Include immobilization, imaging, planning, image guidance, delivery, and independent localization and dose readout.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>The isocenter test passes but an off-axis target misses. Why?</summary><p>Investigate image registration rotation, coordinate transfer, couch walkout and distance from isocenter. Repeat with a known rotation and representative target spacing. Include noncoplanar angles and motion management when used.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 106](/12.%20ABR%20Part%203%20Question%20Bank/#slide-106) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R9 SRS Reading Notes and R7 CyberKnife review · small fields, localization and end-to-end tests

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=549">IAEA, Radiation Oncology Physics, FIG. 15.2, PDF p. 549</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>What does a star shot measure?</summary><p>Narrow beams acquired at different angles bound the rotational locus in the measurement plane. Report the radius or diameter explicitly and distinguish the tested rotation axis.</p></details>
