# 8.3 PET

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. PET</a></li>
<li><a href="#concept-1">1.1 Signal formation</a></li>
<li><a href="#concept-2">1.2 Quantitative imaging</a></li>
<li><a href="#concept-3">1.3 PET/CT alignment</a></li>
<li><a href="#source-figure">1.4 FDG PET in radiotherapy planning</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
<li><a href="#4-practice">4. Suggested Practicum:</a></li>
<li><a href="#5-study-resources">5. Study Resources</a></li>
<li><a href="#6-questions-for-understanding">6. ABR-style practice questions</a></li>
</ol>

## 1. PET { #1-topic }

### 1.1 Signal formation { #concept-1 }

Coincidence detection estimates a line of response from annihilation photons. Corrections for randoms, scatter, and attenuation support quantitative reconstruction.

### 1.2 Quantitative imaging { #concept-2 }

Review uptake time, calibration, reconstruction, and partial-volume effects when comparing uptake measurements.

### 1.3 PET/CT alignment { #concept-3 }

Check scanner alignment with a suitable phantom and inspect the clinical registration where respiratory phase or patient position differs.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 FDG PET in radiotherapy planning</strong><br><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=295">Basic Clinical Radiobiology, Figure 20.5, PDF p. 295</a></figcaption><a href="/assets/chapter-figures/figure-479.webp"><img src="/assets/chapter-figures/figure-479.webp" loading="lazy" alt="FDG PET in radiotherapy planning"></a></figure>

## 2. Required Readings { #2-essential-readings }

- [AAPM TG-126 — PET/CT acceptance and QA](https://www.aapm.org/pubs/reports/detail.asp?docid=193)

## 3. Recommended Readings { #3-additional-readings }

- [AAPM TG-66 — CT simulation QA](https://www.aapm.org/pubs/reports/detail.asp?docid=83)

- [AAPM TG-174 — FDG-PET in radiation therapy](https://www.aapm.org/pubs/reports/detail.asp?docid=188)
- [AAPM TG-132 — Registration and fusion](https://www.aapm.org/pubs/reports/detail.asp?docid=164)

## 4. Suggested Practicum: { #4-practice }

- Compare a sample PET/CT QA worksheet with TG-126. Identify the tests for calibration, spatial resolution, and PET/CT alignment.

## 5. Study Resources { #5-study-resources }

### 🧠 Flashcards { #flashcards }

<details>
<summary>What does detection of a coincidence localize?</summary>
<p>It identifies a line of response between two detector locations, subject to timing and geometry limits.</p>
</details>

<details>
<summary>What does time-of-flight information add?</summary>
<p>The arrival-time difference constrains where along the line the annihilation likely occurred.</p>
</details>

<details>
<summary>What causes partial-volume bias?</summary>
<p>Finite spatial resolution spreads activity over nearby voxels, often reducing measured concentration in small structures.</p>
</details>

<details>
<summary>Why check the PET and CT components for alignment?</summary>
<p>Misalignment affects anatomical localization and can bias PET attenuation correction.</p>
</details>

<details>
<summary>What can bias a longitudinal SUV comparison?</summary>
<p>Changes in uptake time, scanner calibration, reconstruction, attenuation correction, or lesion size can change the measurement.</p>
</details>

## 6. ABR-style practice questions { #6-questions-for-understanding }

<details>
<summary>How can respiratory mismatch affect both localization and PET uptake estimates?</summary>
<p>Anatomy can shift between acquisitions, and misaligned CT attenuation correction can bias the reconstructed PET signal.</p>
</details>

<details><summary>How does PET assign an annihilation event to a line of response?</summary><p>Coincidence detection estimates a line of response from annihilation photons. Corrections for randoms, scatter, and attenuation support quantitative reconstruction.</p></details>

<details><summary>Two scans give different uptake values. Which acquisition and reconstruction factors would you compare?</summary><p>Review uptake time, calibration, reconstruction, and partial-volume effects when comparing uptake measurements.</p></details>
