# 2.7 SBRT planning

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">Where does the dose fall outside the target?</a></li>
<li><a href="#comparison">Interpreting conformity</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-2-7.ris">Download reference library (.ris)</a>

- [AAPM TG-101 — Stereotactic body radiation therapy](https://doi.org/10.1118/1.3438081)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-155 — Small-field dosimetry](https://doi.org/10.1002/mp.15030)

## Suggested Practicum { #practicum }

Calculate prescription and half-prescription volume ratios. Mark the largest dose spill on the axial series. Compare with the relevant protocol table.

## Where does the dose fall outside the target? { #1-topic }

Review the prescription isodose, intermediate spill, high dose outside the PTV and nearby small-volume organ limits. For lung, also inspect each respiratory phase and confirm that the localization strategy captures the intended anatomy.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>For a 40 cc PTV, a 48 cc prescription volume and a 200 cc half-prescription volume, the simple prescription volume ratio is 1.2 and R50% is 5. These ratios say nothing about where the volumes intersect the target. Inspect coverage separately.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Prescription isodose and target geometry</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=296">IAEA, Radiation Oncology Physics, FIG. 7.25, PDF p. 296</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-123.webp"><img src="/assets/chapter-figures/figure-123.webp" loading="lazy" alt="Prescription isodose and target geometry"></a></figure>

## Interpreting conformity { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Prescription volume ratio</th><td>Prescription volume divided by target volume. Two equal volumes can be poorly aligned.</td></tr><tr><th scope="row">Paddick conformity index</th><td>Square the intersection volume and divide by the product of target and prescription volumes. A perfect match gives one.</td></tr></tbody></table>

## Key concepts { #concepts }

### Motion and setup { #concept-1 }

Establish how motion was assessed, what the imaging surrogate represents, and what verification is needed before and during treatment.

### Dose distribution { #concept-2 }

Review coverage, conformity, dose falloff, and nearby organ metrics with the applicable protocol. Inspect hotspot location in the spatial distribution.

### Delivery { #concept-3 }

Check geometry, small-aperture modeling, and plan transfer. Verify that immobilization and guidance are consistent with the planned coordinate system.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>What if R50% improves but bowel dose worsens?</summary><p>A global gradient can improve while dose is redirected toward a critical structure. Trace the relevant isodoses across the bowel wall and reconsider beam paths and priorities using the specific protocol and motion envelope.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 62](/12.%20ABR%20Part%203%20Question%20Bank/#slide-62) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R2 Advanced Planning Notes · inverse planning, heterogeneity corrections and IMRT commissioning

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=296">IAEA, Radiation Oncology Physics, FIG. 7.25, PDF p. 296</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>What changes when moving from conventional IMRT to lung SBRT?</summary><p>The larger dose per fraction places greater weight on localization, motion management, small-field validation and fraction-specific organ limits. Review intermediate-dose spill as well as coverage.</p></details>
