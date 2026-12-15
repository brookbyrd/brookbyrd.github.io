# 9.1 Small-field dosimetry

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">When is a field small?</a></li>
<li><a href="#comparison">Small-field measurement errors</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-9-1.ris">Download reference library (.ris)</a>

- [IAEA–AAPM TRS-483](https://www-pub.iaea.org/MTCD/Publications/PDF/D483_web.pdf)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-155 — Small-field dosimetry](https://doi.org/10.1002/mp.15030)
- [AAPM TG-106 — Accelerator beam data commissioning](https://doi.org/10.1118/1.2969070)
- [AAPM-RSS MPPG 9.b · SRS and SBRT](https://doi.org/10.1002/acm2.14624)

## Suggested Practicum { #practicum }

Plot output ratio and corrected output factor against measured field width for two detectors. Mark the range of validated corrections.

## When is a field small? { #1-topic }

Look for partial source occlusion, loss of lateral charged-particle equilibrium or a detector size comparable to the field. Any one can alter the measurement. Determine field size from measured profiles at the measurement depth, especially when the penumbras overlap.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>For a detector reading ratio of 0.72 and an illustrative TRS-483 correction of 1.03, the output factor is 0.742 after rounding. Match the detector model, beam, measured equivalent field and reference conditions to the table. Never assume the correction is unity.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Field width and penumbra on a beam profile</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=233">IAEA, Radiation Oncology Physics, FIG. 6.17, PDF p. 233</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-84.webp"><img src="/assets/chapter-figures/figure-84.webp" loading="lazy" alt="Field width and penumbra on a beam profile"></a></figure>

## Small-field measurement errors { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Volume averaging</th><td>The active volume spans a gradient. The reading represents a spatial average even with fine scan increments.</td></tr><tr><th scope="row">Material perturbation</th><td>The detector changes particle transport relative to water. A small active volume alone cannot eliminate this effect.</td></tr></tbody></table>

## Key concepts { #concepts }

### Small-field conditions { #concept-1 }

Consider partial source occlusion, loss of lateral charged-particle equilibrium, and detector size relative to field width.

### Field size { #concept-2 }

Use measured profile widths under the protocol conditions. Very small fields can differ materially from the nominal collimator setting.

### Output factors { #concept-3 }

Use the applicable detector-specific correction for the clinical and reference field pair. Compare measurements from detectors with complementary response characteristics.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>A diode reads higher than a microchamber. Which is right?</summary><p>Center both in orthogonal scans. Review volume averaging, perturbation, polarity and energy dependence. Compare corrected values and uncertainties against a third appropriate detector before selecting commissioning data.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 77](/12.%20ABR%20Part%203%20Question%20Bank/#slide-77) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R9 SRS Reading Notes and R7 CyberKnife review · small fields, localization and end-to-end tests

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=233">IAEA, Radiation Oncology Physics, FIG. 6.17, PDF p. 233</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>Can the detector determine whether a field counts as small?</summary><p>Yes. Even with adequate source visibility, a sensitive volume comparable to the field can perturb and average the signal. Source occlusion and loss of lateral equilibrium are the other key conditions.</p></details>
