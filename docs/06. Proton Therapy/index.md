# Proton Therapy study guide

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

Trace the beam from energy selection to the distal edge. For each case, predict how a change in anatomy affects water-equivalent path length, then test that prediction against a recalculation.

[Chapters](#topics) · [Mock oral exam](#exam-review) · [ABR Part 3 Question Bank](/12.%20ABR%20Part%203%20Question%20Bank/)

## Chapters { #topics }

<ol class="brachy-topics">
<li><a href="6.1.%20Proton%20Physics%20-%20101/"><span class="chapter-number">6.1</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-274.webp" alt="" loading="lazy"><span>Proton physics<small>How does a narrow peak cover a thick target?</small></span></a></li>
<li><a href="6.2.%20Basics%20of%20Proton%20Planning/"><span class="chapter-number">6.2</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-274.webp" alt="" loading="lazy"><span>Proton treatment planning<small>How much does each field contribute?</small></span></a></li>
<li><a href="6.3.%20Range%20Uncertainty/"><span class="chapter-number">6.3</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-274.webp" alt="" loading="lazy"><span>Range uncertainty<small>How much material does the beam see?</small></span></a></li>
<li><a href="6.4.%20Dose%20Calculation%20Algorithms/"><span class="chapter-number">6.4</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-274.webp" alt="" loading="lazy"><span>Proton dosimetry and algorithms<small>What physics is included in a proton beam model?</small></span></a></li>
<li><a href="6.5.%20Proton-Specific%20Imaging/"><span class="chapter-number">6.5</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-99.webp" alt="" loading="lazy"><span>Imaging for proton therapy<small>Why does the CT calibration matter twice?</small></span></a></li>
<li><a href="6.6.%20Site-Specific%20Guidance/"><span class="chapter-number">6.6</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-275.webp" alt="" loading="lazy"><span>Site-specific proton planning<small>Which anatomy varies along the beam path?</small></span></a></li>
<li><a href="6.7.%20Clinical%20Scenarios/"><span class="chapter-number">6.7</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-274.webp" alt="" loading="lazy"><span>Proton clinical scenarios<small>What makes interplay different from a static range error?</small></span></a></li>
<li><a href="6.8.%20Machine%20QA/"><span class="chapter-number">6.8</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-274.webp" alt="" loading="lazy"><span>Proton machine QA<small>Which detector answers which question?</small></span></a></li>
</ol>

## Mock oral exam { #exam-review }

Pick a case. State your assumptions, describe the check and explain which result would change your decision. Open the question to compare your reasoning.

<details class="rotation-notes"><summary>6.1 · A range measurement agrees but lateral dose is broader than expected. Why?</summary><p>Longitudinal range and lateral scattering are different observables. Review in-air spot size, divergence, range shifter, air gap, phantom depth and the detector response. Compare orthogonal profiles at several planes.</p></details>

<details class="rotation-notes"><summary>6.2 · Why might the plan with a slightly worse nominal DVH be preferred?</summary><p>Compare matched uncertainty scenarios and locate the dose differences. More stable coverage across plausible anatomy changes with less distal dose to a critical structure may outweigh a nominal improvement.</p></details>

<details class="rotation-notes"><summary>6.3 · What do you examine when a sinus clears during treatment?</summary><p>Identify fields crossing the sinus and the anatomy beyond the distal edge. Obtain an appropriate verification dataset, recalculate with validated densities and compare coverage and critical-structure endpoints before deciding on adaptation.</p></details>

<details class="rotation-notes"><summary>6.4 · Why might a small chamber disagree with calculation near a distal edge?</summary><p>A shallow positioning error becomes a large dose error in a steep gradient. Compare range landmarks and high-dose plateaus separately. Account for volume averaging and the experimental water-equivalent depth before attributing a discrepancy to normalization.</p></details>

<details class="rotation-notes"><summary>6.5 · Should a well-registered daily CBCT always be used for range calculation?</summary><p>Geometric accuracy alone does not validate HU. Scatter, truncation and artifacts can bias the path. Use a commissioned quantitative workflow or obtain a suitable repeat CT when a change could affect range.</p></details>

<details class="rotation-notes"><summary>6.6 · A lung plan covers the target on an average CT. Is that sufficient?</summary><p>Evaluate representative phases, setup and range uncertainty, then consider timing between scanning and breathing. Average anatomy can hide an unfavorable phase or delivery interplay.</p></details>

<details class="rotation-notes"><summary>6.7 · How would you investigate unexpected dose variation in a moving phantom?</summary><p>Establish a static control. Verify motion amplitude, period, synchronization and detector response. Repeat with different start phases and compare accumulated profiles, then separate timing sensitivity from a persistent range shift.</p></details>

<details class="rotation-notes"><summary>6.8 · Daily output is stable but a range test fails. What is the response?</summary><p>Apply the site’s hold and escalation process to affected modes. Check detector setup and energy selection, confirm with independent range measurements and document restoration against baseline before authorized release.</p></details>

## Study Resources { #study-resources }

R6 Proton Reading Notes · hardware, planning, uncertainty, motion and QA

[Practice the Master Question Bank](/12.%20ABR%20Part%203%20Question%20Bank/) · [Review Part 2 questions](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)
