# 9.4 Gamma Knife

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">How do many narrow fields produce a shot?</a></li>
<li><a href="#comparison">Two independent calibrations</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-9-4.ris">Download reference library (.ris)</a>

- [10 CFR § 35.635, Gamma stereotactic radiosurgery full calibration](https://www.ecfr.gov/current/title-10/section-35.635)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-178 — Gamma stereotactic radiosurgery dosimetry and QA · literature search](https://pubmed.ncbi.nlm.nih.gov/?term=Task+Group+178+gamma+stereotactic)

## Suggested Practicum { #practicum }

Compare two shots at different prescription isodose levels. Recover the maximum dose and explain why the same prescription can produce different distributions.

## How do many narrow fields produce a shot? { #1-topic }

Multiple cobalt-60 beams converge at a common focus. Collimator selection and sector blocking change shape and output. Combining shots with different positions and times shapes the prescription surface. Review the relationship between prescribed isodose and maximum dose.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>For a plan normalized to its maximum, 12 Gy prescribed at 50% implies a 24 Gy maximum. The time calculation must reflect calibrated dose rate, decay, shot weights and collimation. A lower dose rate increases time for otherwise unchanged conditions.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Gamma Knife source and patient positioning geometry</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=548">IAEA, Radiation Oncology Physics, FIG. 15.1, PDF p. 548</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-192.webp"><img src="/assets/chapter-figures/figure-192.webp" loading="lazy" alt="Gamma Knife source and patient positioning geometry"></a></figure>

## Two independent calibrations { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Spatial focus</th><td>Verify the relationship between the radiological focus and stereotactic coordinates.</td></tr><tr><th scope="row">Dose rate</th><td>Verify traceability, reference geometry, decay correction and collimator-dependent output.</td></tr></tbody></table>

## Key concepts { #concepts }

### Dose formation { #concept-1 }

Multiple cobalt-60 beams converge at a focal point. A shot combines focus position, collimation, and irradiation time.

### Localization { #concept-2 }

Relate the stereotactic coordinate system, imaging, immobilization, and patient positioning. Frame and mask workflows have different localization and motion checks.

### QA { #concept-3 }

Distinguish reference dose-rate calibration, focal accuracy, positioning, and an end-to-end check of the clinical workflow.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>A treatment time changes after a source exchange. What should be verified?</summary><p>Check the new calibration, source date, decay reference, output factors, focus alignment and independent time calculation. Apply applicable licensing and full calibration requirements before clinical use.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 77](/12.%20ABR%20Part%203%20Question%20Bank/#slide-77) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R9 SRS Reading Notes and R7 CyberKnife review · small fields, localization and end-to-end tests

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=548">IAEA, Radiation Oncology Physics, FIG. 15.1, PDF p. 548</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>Can the detector determine whether a field counts as small?</summary><p>Yes. Even with adequate source visibility, a sensitive volume comparable to the field can perturb and average the signal. Source occlusion and loss of lateral equilibrium are the other key conditions.</p></details>
