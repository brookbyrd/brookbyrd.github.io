# 6.7 Proton clinical scenarios

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">What makes interplay different from a static range error?</a></li>
<li><a href="#comparison">Recognizing motion effects</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-6-7.ris">Download reference library (.ris)</a>

- [AAPM TG-290 — Respiratory motion management for particle therapy · literature search](https://pubmed.ncbi.nlm.nih.gov/?term=AAPM+task+group+290)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-224 — Proton machine QA](https://doi.org/10.1002/mp.13622)
- [ESTRO-EPTN · proton robustness evaluation](https://doi.org/10.1016/j.phro.2025.100900)

## Suggested Practicum { #practicum }

Use a motion phantom dataset to compare single-pass and repainted delivery for at least two starting phases.

## What makes interplay different from a static range error? { #1-topic }

Pencil beam scanning delivers spots sequentially. Respiratory motion can move tissue between spots and layers so the accumulated distribution depends on starting phase and timing. A static phase calculation tests anatomy but loses the time sequence.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Compare different starting phases using a representative delivery sequence and motion trace. Repainting may reduce stochastic variation. Repeated delivery cannot remove a systematic change in stopping power. Evaluate gating and breath hold only when reproducible and commissioned.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Range changes along a proton beam path</strong><br><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-274.webp"><img src="/assets/chapter-figures/figure-274.webp" loading="lazy" alt="Range changes along a proton beam path"></a></figure>

## Recognizing motion effects { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Interplay</th><td>Results depend on the timing of layer delivery and motion. Repeat with shifted starting phases.</td></tr><tr><th scope="row">Systematic change</th><td>A similar shift persists across starting phases. Investigate anatomy, beam model and setup before adding repaints.</td></tr></tbody></table>

## Key concepts { #concepts }

### New air cavity { #concept-1 }

Compare water-equivalent beam paths and dose on updated imaging. Distinguish the change from residual setup error.

### Moving thoracic target { #concept-2 }

Compare phase-specific dose with delivery simulations that include sequencing when assessing interplay.

### Unexpected QA result { #concept-3 }

Separate positioning, detector response, beam delivery, and calculation hypotheses. Use an independent check to isolate the cause.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>How would you investigate unexpected dose variation in a moving phantom?</summary><p>Establish a static control. Verify motion amplitude, period, synchronization and detector response. Repeat with different start phases and compare accumulated profiles, then separate timing sensitivity from a persistent range shift.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 222](/12.%20ABR%20Part%203%20Question%20Bank/#slide-222) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R6 Proton Reading Notes · hardware, planning, uncertainty, motion and QA

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>Define helical pitch and explain a motion artifact.</summary><p>Pitch equals table travel per rotation divided by nominal total collimation. Irregular breathing can cause missing or duplicated anatomy in reconstructed bins. Check temporal coverage and the trace.</p></details>
