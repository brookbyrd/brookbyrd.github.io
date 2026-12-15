# 2.1 Planning basics

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">Which scan owns the coordinates?</a></li>
<li><a href="#comparison">Contour review</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-2-1.ris">Download reference library (.ris)</a>

- [AAPM TG-119 — IMRT commissioning](https://doi.org/10.1118/1.3238104)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-50 — Multileaf collimation](https://www.aapm.org/pubs/reports/RPT_72.pdf)

## Suggested Practicum { #practicum }

Mark a point on the planning CT, locate it on the fused study and record the residual in each plane. Repeat at a second landmark near the target.

## Which scan owns the coordinates? { #1-topic }

Start with the treatment-position CT, confirm orientation and verify each registered study against landmarks near the target. The planning dataset supplies electron density. A diagnostic study can inform the contour even when its anatomy is unsuitable for dose calculation.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Trace one beam from the surface to the target. Identify immobilization, couch rails, metal and external bolus. Check what the algorithm considers inside the calculation volume. Recalculating without a suspected accessory on a test copy can isolate its effect.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Beam arrangement and isodose distribution</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=291">IAEA, Radiation Oncology Physics, FIG. 7.22, PDF p. 291</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-120.webp"><img src="/assets/chapter-figures/figure-120.webp" loading="lazy" alt="Beam arrangement and isodose distribution"></a></figure>

## Contour review { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Registration</th><td>Compare local landmarks in three planes. Check whether the immobilization and anatomy match between scans.</td></tr><tr><th scope="row">Density assignment</th><td>Inspect the external contour, couch and overrides on the dataset actually used for dose.</td></tr></tbody></table>

## Key concepts { #concepts }

### Plan inputs { #concept-1 }

Establish the target and organ contours, prescription, immobilization, density overrides, and image registrations before optimization. Record which image set is used for dose calculation.

### Beam geometry { #concept-2 }

Evaluate beam paths through sensitive organs, immobilization devices, and variable anatomy. Beam geometry changes which trade-offs the optimizer can make.

### Review { #concept-3 }

Compare DVHs with the spatial dose distribution in three planes. Check conformity, target coverage, hotspots, and whether the plan remains deliverable.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>Two plans have the same PTV D95. What breaks the tie?</summary><p>Locate the coldest 5% in three planes. A cold region in an expansion into air differs from one through gross disease. Compare high dose outside the target, organ endpoints, setup sensitivity and delivery complexity before presenting the trade-off.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 34](/12.%20ABR%20Part%203%20Question%20Bank/#slide-34) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R2 Advanced Planning Notes · inverse planning, heterogeneity corrections and IMRT commissioning

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=291">IAEA, Radiation Oncology Physics, FIG. 7.22, PDF p. 291</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>Can you infer a prescription from an isodose color alone?</summary><p>Read absolute units, normalization, fractions, dose levels and target labels. Verify these against the signed prescription. A color represents only a display level.</p></details>
