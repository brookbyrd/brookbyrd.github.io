# Quality Assurance study guide

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

Choose the measurement first, then the instrument. Work from chamber response and traceable dose through commissioning and patient-specific verification.

[Chapters](#topics) · [Mock oral exam](#exam-review) · [ABR Part 3 Question Bank](/12.%20ABR%20Part%203%20Question%20Bank/)

## Chapters { #topics }

<ol class="brachy-topics">
<li><a href="3.1%20Detectors/"><span class="chapter-number">3.1</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-29.webp" alt="" loading="lazy"><span>Detector selection<small>What does the sensitive volume sample?</small></span></a></li>
<li><a href="3.2%20Output%20Dosimetry%20%28TG-51%29/"><span class="chapter-number">3.2</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-154.webp" alt="" loading="lazy"><span>Reference dosimetry with TG-51<small>How do you convert a reading to dose to water?</small></span></a></li>
<li><a href="3.3%20Machine%20QA/"><span class="chapter-number">3.3</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-84.webp" alt="" loading="lazy"><span>Machine QA<small>How do you connect a test to clinical use?</small></span></a></li>
<li><a href="3.4%20Commissioning/"><span class="chapter-number">3.4</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-84.webp" alt="" loading="lazy"><span>Beam commissioning<small>How do acceptance data become a clinical model?</small></span></a></li>
<li><a href="3.5%20PSQA/"><span class="chapter-number">3.5</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-34.webp" alt="" loading="lazy"><span>Patient-specific QA<small>What does a passing gamma test establish?</small></span></a></li>
</ol>

## Mock oral exam { #exam-review }

Pick a case. State your assumptions, describe the check and explain which result would change your decision. Open the question to compare your reasoning.

<details class="rotation-notes"><summary>3.1 · Two chambers disagree only near the field edge. How do you investigate?</summary><p>Align radiation centers, check effective points and repeat in both scan directions. Compare 20–80% widths and plateau values with a smaller detector. A direction-dependent offset suggests motion lag while symmetric broadening suggests averaging.</p></details>

<details class="rotation-notes"><summary>3.2 · What if the absolute measurement changes but daily constancy is stable?</summary><p>Repeat the setup from scratch. Verify depth, SSD or SAD, humidity assumptions, units, temperature, pressure, bias, leakage, polarity and recombination. Compare another calibrated system and investigate before changing output.</p></details>

<details class="rotation-notes"><summary>3.3 · An imaging shift is reproducible in one direction. Where do you start?</summary><p>Apply known offsets with a phantom. Compare registration output, commanded couch correction and residual displacement on repeat imaging. Include coordinate sign, couch sag and calibration. Restrict affected workflows according to local action criteria.</p></details>

<details class="rotation-notes"><summary>3.4 · A profile is shifted after scanning in only one direction. What distinguishes alignment from lag?</summary><p>Reverse scan direction at lower speed and compare stationary points. Lag reverses sign with travel. A persistent displacement points toward origin, centering or tank orientation. Resolve it before smoothing or symmetrizing the data.</p></details>

<details class="rotation-notes"><summary>3.5 · How can a high pass rate hide an important error?</summary><p>A cluster near cord may be a small fraction of all pixels. Check absolute dose, array alignment and clinical anatomy. Compare an independent calculation and high-resolution measurement before closing the investigation.</p></details>

## Study Resources { #study-resources }

R3 Beam Data Rotation Discussion Guide · chamber response, commissioning and measurement systems

[Practice the Master Question Bank](/12.%20ABR%20Part%203%20Question%20Bank/) · [Review Part 2 questions](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)
