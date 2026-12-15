# 9.3 Linac-based SRS

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">How does rotational error translate into target displacement?</a></li>
<li><a href="#comparison">Interpreting spatial errors</a></li>
<li><a href="#clinical-workflow">Clinical workflow</a></li>
<li><a href="#commissioning">Commissioning and QA</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-9-3.ris">Download reference library (.ris)</a>

- [AAPM-RSS MPPG 9.b · SRS and SBRT](https://doi.org/10.1002/acm2.14624)

## Recommended Readings { #3-additional-readings }

- [IAEA–AAPM TRS-483 · small fields](https://www-pub.iaea.org/MTCD/Publications/PDF/D483_web.pdf)

## Suggested Practicum { #practicum }

Calculate displacement from a 0.5° residual at 2, 5 and 10 cm from the axis. Compare the values with the size of each target.

## How does rotational error translate into target displacement? { #1-topic }

For a small rotation, displacement is approximately perpendicular distance to the rotation axis times the angle in radians. At 8 cm, a 1° residual gives about 1.40 mm. The target at isocenter can appear well aligned while peripheral targets are displaced.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>A Winston–Lutz test compares the radiation field center with the projection of a localized sphere across beam and couch angles. Separate the localization method from the field measurement. Plot signed deviations against angle to distinguish sag from a fixed offset.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Linac stereotactic irradiation</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=549">IAEA, Radiation Oncology Physics, FIG. 15.2, PDF p. 549</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-193.webp"><img src="/assets/chapter-figures/figure-193.webp" loading="lazy" alt="Linac stereotactic irradiation"></a></figure>

## Interpreting spatial errors { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Translation</th><td>All rigidly linked targets shift by approximately the same vector. Compare signs with the couch movement.</td></tr><tr><th scope="row">Rotation</th><td>Magnitude grows with perpendicular distance from the axis. Check each off-axis target independently.</td></tr></tbody></table>

## Clinical workflow { #clinical-workflow }

Simulate in reproducible immobilization. Verify local MR alignment and contours, then check every target against the prescription and the full dose distribution. Test couch and gantry clearance before delivery. Confirm imaging corrections and intrafraction monitoring against the approved protocol.

## Commissioning and QA { #commissioning }

Verify small-field output and profiles, couch attenuation, imaging coincidence and the full targeting chain. Use film or a validated high-resolution detector for steep gradients. Establish baselines at clinically relevant angles. After service, repeat tests corresponding to affected functions. Review the current MPPG 9.b and local action levels for each metric.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>A multi-target plan has a small target far from isocenter. How would you review it?</summary><p>Check MRI fusion locally at that target, grid resolution, conformity, dose gradient and perturbations under realistic rotations. Verify the off-axis delivery chain with an appropriate phantom and assess intrafraction motion and clearance.</p></details>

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
