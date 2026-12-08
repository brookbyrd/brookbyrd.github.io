# 2.4 Dose Calculation Algorithms

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. Dose Calculation Algorithms</a></li>
<li><a href="#concept-1">1.1 Convolution and superposition</a></li>
<li><a href="#concept-2">1.2 Transport methods</a></li>
<li><a href="#concept-3">1.3 Reporting</a></li>
<li><a href="#source-figure">1.4 Dose calculation in heterogeneous media</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
<li><a href="#4-practice">4. Suggested Practicum:</a></li>
<li><a href="#5-study-resources">5. Study Resources</a></li>
<li><a href="#6-questions-for-understanding">6. ABR-style practice questions</a></li>
</ol>

## 1. Dose Calculation Algorithms { #1-topic }

### 1.1 Convolution and superposition { #concept-1 }

Estimate energy released by photon interactions and distribute the deposited energy using kernels. Lung and interfaces challenge models that simplify transport.

### 1.2 Transport methods { #concept-2 }

Monte Carlo samples particle histories. Deterministic transport solves a discretized transport equation. Both depend on the beam model and material assignment.

### 1.3 Reporting { #concept-3 }

Record calculation grid, statistical uncertainty where applicable, and dose reporting medium. Dose-to-water and dose-to-medium conventions affect comparisons.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 Dose calculation in heterogeneous media</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=287">IAEA, Radiation Oncology Physics, FIG. 7.20, PDF p. 287</a></figcaption><a href="/assets/chapter-figures/figure-118.webp"><img src="/assets/chapter-figures/figure-118.webp" loading="lazy" alt="Dose calculation in heterogeneous media"></a></figure>

## 2. Required Readings { #2-essential-readings }

- [AAPM TG-65 — Tissue inhomogeneity corrections](https://www.aapm.org/pubs/reports/detail.asp?docid=86)

## 3. Recommended Readings { #3-additional-readings }

- [AAPM TG-119 — IMRT commissioning](https://www.aapm.org/pubs/reports/detail.asp?docid=112)

## 4. Suggested Practicum: { #4-practice }

- Recalculate the same phantom plan in homogeneous and lung-equivalent media. Compare profiles near the interface and explain the model assumptions.

## 5. Study Resources { #5-study-resources }

- [Flashcards](/01.%20Therapy%20Physics%20Basics/Flashcards/)
- [ABR Part 2 Question Bank](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

## 6. ABR-style practice questions { #6-questions-for-understanding }

<details>
<summary>Why might dose differ at a lung–tissue boundary even with the same beam fluence?</summary>
<p>Secondary-electron transport and lateral equilibrium change at the interface. Algorithms differ in how they model that transport.</p>
</details>

<details><summary>Why is a lung–tissue interface a useful test of a convolution algorithm?</summary><p>Estimate energy released by photon interactions and distribute the deposited energy using kernels. Lung and interfaces challenge models that simplify transport.</p></details>

<details><summary>Which feature distinguishes Monte Carlo transport from a deterministic transport solver?</summary><p>Monte Carlo samples particle histories. Deterministic transport solves a discretized transport equation. Both depend on the beam model and material assignment.</p></details>
