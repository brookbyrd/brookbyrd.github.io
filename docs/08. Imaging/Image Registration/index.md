# 8.8 Image Registration

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. Image Registration</a></li>
<li><a href="#concept-1">1.1 Imaging metrics</a></li>
<li><a href="#concept-2">1.2 Rigid and deformable registration</a></li>
<li><a href="#concept-3">1.3 Validation</a></li>
<li><a href="#source-figure">1.4 Image geometry and contour propagation</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
<li><a href="#4-practice">4. Suggested Practicum:</a></li>
<li><a href="#5-study-resources">5. Study Resources</a></li>
<li><a href="#6-questions-for-understanding">6. ABR-style practice questions</a></li>
</ol>

## 1. Image Registration { #1-topic }

### 1.1 Imaging metrics { #concept-1 }

Contrast describes signal separation, resolution describes spatial detail, MTF describes transfer of contrast by spatial frequency, and DQE describes preservation of signal-to-noise performance.

### 1.2 Rigid and deformable registration { #concept-2 }

A rigid transform uses translations and rotations. A deformable mapping allows local changes. Similarity metrics and constraints determine which transformations are favored.

### 1.3 Validation { #concept-3 }

Check landmarks, target-region alignment, and deformation plausibility. Commission with known transformations and use evaluation criteria matched to the intended task.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 Image geometry and contour propagation</strong><br><a href="/Adaptive%20RT%20Summer%20Course/LectureSlides/14_ImageQualityConsiderations_JScholey.pdf#page=10">J. Scholey, Image Quality Considerations, Figure 2, PDF p. 10</a></figcaption><a href="/assets/chapter-figures/figure-511.webp"><img src="/assets/chapter-figures/figure-511.webp" loading="lazy" alt="Image geometry and contour propagation"></a></figure>

## 2. Required Readings { #2-essential-readings }

- [AAPM TG-132 — Image registration](https://www.aapm.org/pubs/reports/detail.asp?docid=164)

## 3. Recommended Readings { #3-additional-readings }

- [AAPM TG-179 — CT-based image guidance QA](https://www.aapm.org/pubs/reports/detail.asp?docid=136)

- [AAPM TG-132 — Registration datasets](https://www.aapm.org/pubs/reports/report132.asp)
- [AAPM TG-201 — External beam therapy data transfer](https://www.aapm.org/pubs/reports/detail.asp?docid=213)
- [AAPM TG-284 — MRI simulation](https://www.aapm.org/pubs/reports/detail.asp?docid=211)

## 4. Suggested Practicum: { #4-practice }

- Estimate an MTF from a teaching edge profile. Perform a CT–MR or CT–PET fusion and compare landmarks used by the optimizer with landmarks near the target.

## 5. Study Resources { #5-study-resources }

### 🧠 Flashcards { #flashcards }

<details>
<summary>What is the difference between registration and fusion?</summary>
<p>Registration calculates a spatial mapping. Fusion displays information from images brought into correspondence.</p>
</details>

<details>
<summary>What changes when moving from rigid to deformable registration?</summary>
<p>Rigid transforms preserve distances. Deformable transforms permit local displacement and can change shape.</p>
</details>

<details>
<summary>Why use mutual information for multimodality registration?</summary>
<p>It measures statistical dependence between image intensities without requiring equal intensities for corresponding tissue.</p>
</details>

<details>
<summary>What does MTF represent?</summary>
<p>The fraction of contrast an imaging system transfers as a function of spatial frequency.</p>
</details>

<details>
<summary>Why check landmarks near the target after automatic registration?</summary>
<p>A global similarity score can look good even when the clinically relevant local anatomy is misaligned.</p>
</details>

## 6. ABR-style practice questions { #6-questions-for-understanding }

<details>
<summary>Why can a high similarity score fail to detect a clinically meaningful mismatch?</summary>
<p>A global score can be dominated by anatomy outside the target region.</p>
</details>

<details><summary>How do contrast and spatial resolution describe different characteristics of an image?</summary><p>Contrast describes signal separation, resolution describes spatial detail, MTF describes transfer of contrast by spatial frequency, and DQE describes preservation of signal-to-noise performance.</p></details>

<details><summary>Which anatomical changes exceed the capabilities of a rigid transformation?</summary><p>A rigid transform uses translations and rotations. A deformable mapping allows local changes. Similarity metrics and constraints determine which transformations are favored.</p></details>
