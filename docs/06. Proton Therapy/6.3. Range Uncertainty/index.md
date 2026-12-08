# 6.3 Range Uncertainty

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. Range Uncertainty</a></li>
<li><a href="#concept-1">1.1 Sources</a></li>
<li><a href="#concept-2">1.2 Robust optimization</a></li>
<li><a href="#concept-3">1.3 Robust evaluation</a></li>
<li><a href="#source-figure">1.4 Distal falloff and range displacement</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
<li><a href="#4-practice">4. Suggested Practicum:</a></li>
<li><a href="#5-study-resources">5. Study Resources</a></li>
<li><a href="#6-questions-for-understanding">6. ABR-style practice questions</a></li>
</ol>

## 1. Range Uncertainty { #1-topic }

### 1.1 Sources { #concept-1 }

CT-to-stopping-power calibration, anatomy changes, and setup changes can shift where protons stop.

### 1.2 Robust optimization { #concept-2 }

Include selected uncertainty scenarios in the objective calculation. Document how the optimizer combines them.

### 1.3 Robust evaluation { #concept-3 }

Recompute complete scenario doses. Distinguish a voxelwise worst-case map from the dose distribution of any one physically coherent scenario.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 Distal falloff and range displacement</strong><br><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a></figcaption><a href="/assets/chapter-figures/figure-274.webp"><img src="/assets/chapter-figures/figure-274.webp" loading="lazy" alt="Distal falloff and range displacement"></a></figure>

## 2. Required Readings { #2-essential-readings }

- [AAPM TG-224 — Proton machine QA](https://www.aapm.org/pubs/reports/detail.asp?docid=187)

## 3. Recommended Readings { #3-additional-readings }

- [Research and practice resources in the 06 overview](../index.md)

## 4. Suggested Practicum: { #4-practice }

- Compare a nominal DVH with setup and range scenario DVHs on a teaching case. Record which scenario drives the worst coverage.

## 5. Study Resources { #5-study-resources }

- [Flashcards](/01.%20Therapy%20Physics%20Basics/Flashcards/)
- [ABR Part 2 Question Bank](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

## 6. ABR-style practice questions { #6-questions-for-understanding }

<details>
<summary>Why can a margin alone miss a range-related failure?</summary>
<p>A geometric expansion does not reproduce a beam-path-dependent shift of the distal falloff.</p>
</details>

<details><summary>Which changes can shift the distal falloff even when the prescribed beam energy is unchanged?</summary><p>CT-to-stopping-power calibration, anatomy changes, and setup changes can shift where protons stop.</p></details>

<details><summary>How do uncertainty scenarios enter robust optimization?</summary><p>Include selected uncertainty scenarios in the objective calculation. Document how the optimizer combines them.</p></details>
