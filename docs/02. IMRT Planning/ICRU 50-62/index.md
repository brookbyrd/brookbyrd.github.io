# 2.9 Standardization and ICRU volumes

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">What information belongs in a structure name?</a></li>
<li><a href="#comparison">Volume definitions</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-2-9.ris">Download reference library (.ris)</a>

- [AAPM TG-263 · standardized nomenclature](https://www.aapm.org/pubs/reports/RPT_263.pdf)

## Recommended Readings { #3-additional-readings }

- [ICRU Report 62 · supplement to Report 50](https://doi.org/10.1093/jicru/os32.1.Report62)

## Suggested Practicum { #practicum }

Map five anonymized structure names to TG-263 conventions. Flag laterality, PRVs and cropped organs that cannot be resolved safely from the label alone.

## What information belongs in a structure name? { #1-topic }

ICRU 50 and 62 distinguish visible disease, clinical extent, internal variation and setup allowance. TG-263 addresses consistent naming and reporting. A standardized label cannot tell you whether the contour follows the right atlas.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Compare a clinical organ with an avoidance structure cropped away from PTV. Keep both and record the Boolean operation. A dose constraint on the full organ must be evaluated on that organ unless the protocol specifies otherwise.</p></details>

## Volume definitions { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">ITV</th><td>Represents internal variation in CTV position, size or shape. Confirm how the respiratory dataset was used.</td></tr><tr><th scope="row">PRV</th><td>Accounts for geometric uncertainty around an organ at risk. Keep the native organ for endpoints defined on the organ itself.</td></tr></tbody></table>

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>A script reports a favorable cord dose after import. How do you validate it?</summary><p>Confirm the exact structure identifier, contour extent, units and sampling. Compare an independently queried DVH with the source. Test the script with a missing structure and a similarly named PRV to verify it flags ambiguity.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 175](/12.%20ABR%20Part%203%20Question%20Bank/#slide-175) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R2 Advanced Planning Notes · inverse planning, heterogeneity corrections and IMRT commissioning

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>What distinction did ICRU 62 add to a simple CTV-to-PTV expansion?</summary><p>Separate internal changes in target position and shape from setup uncertainty. Consider correlations and image guidance when combining them. An organ at risk may need a planning risk volume.</p></details>
