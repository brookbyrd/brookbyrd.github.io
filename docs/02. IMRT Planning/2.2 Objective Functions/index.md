# 2.2 Objective functions

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">How does a clinical goal become a cost?</a></li>
<li><a href="#comparison">Comparing optimization strategies</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-2-2.ris">Download reference library (.ris)</a>

- [AAPM TG-119 — IMRT commissioning](https://doi.org/10.1118/1.3238104)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-120 — IMRT dosimetry tools · literature search](https://pubmed.ncbi.nlm.nih.gov/?term=Dosimetry+tools+and+techniques+for+IMRT)

## Suggested Practicum { #practicum }

On an educational planning copy, change a single objective weight. Record target D95, organ mean and the location of the largest voxel dose change.

## How does a clinical goal become a cost? { #1-topic }

An upper dose objective can assign a penalty of w × max(0, D − L)² per voxel. D is voxel dose, L the threshold and w a relative weight. Below the threshold this term contributes nothing. A lower objective reverses the sign of the difference.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>With unit weight, exceeding the goal by 2 Gy costs four times as much as exceeding it by 1 Gy. A volume objective instead applies to part of the distribution. Different systems normalize costs differently, so the numerical weight has no universal clinical meaning.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Cumulative dose–volume histograms</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=298">IAEA, Radiation Oncology Physics, FIG. 7.27, PDF p. 298</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-125.webp"><img src="/assets/chapter-figures/figure-125.webp" loading="lazy" alt="Cumulative dose–volume histograms"></a></figure>

## Comparing optimization strategies { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Fluence optimization</th><td>The solution describes intensity first. Sequencing and final dose calculation can change the result.</td></tr><tr><th scope="row">Direct aperture optimization</th><td>Leaf positions and aperture weights enter the solution. Check the deliverability constraints and final dose separately.</td></tr></tbody></table>

## Key concepts { #concepts }

### Inverse planning { #concept-1 }

Set dose or volume goals, then solve for beam intensities or deliverable control points that reduce the cost function.

### Weights and priorities { #concept-2 }

A penalty changes the optimizer’s preference when goals conflict. Clinical evaluation still requires checking the final calculated plan against the applicable objectives.

### Trade-off diagnosis { #concept-3 }

Inspect where coverage was lost and whether the competing organ overlaps the target. Reassess geometry or the relationship between goals before increasing weights.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>Why did increasing an organ weight reduce target coverage?</summary><p>Inspect target–organ overlap and competing objectives. The optimizer may have traded the same voxels between terms. Map the affected voxels and review clinical priorities before accepting that trade. Recheck the final sequenced dose.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 38](/12.%20ABR%20Part%203%20Question%20Bank/#slide-38) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R2 Advanced Planning Notes · inverse planning, heterogeneity corrections and IMRT commissioning

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=298">IAEA, Radiation Oncology Physics, FIG. 7.27, PDF p. 298</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>What can a cumulative brain DVH conceal?</summary><p>It cannot locate a hot spot. Display the high-dose region relative to the optic apparatus, brainstem and target, and check which structures contributed to the histogram.</p></details>
