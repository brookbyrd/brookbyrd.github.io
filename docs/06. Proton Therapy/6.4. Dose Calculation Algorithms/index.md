# 6.4 Proton Dosimetry and Dose Calculation

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. Proton Dosimetry and Dose Calculation</a></li>
<li><a href="#concept-1">1.1 Analytical pencil-beam models</a></li>
<li><a href="#concept-2">1.2 Monte Carlo</a></li>
<li><a href="#concept-3">1.3 Commissioning</a></li>
<li><a href="#source-figure">1.4 Depth-dose behavior to test in a proton beam model</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
<li><a href="#4-practice">4. Suggested Practicum:</a></li>
<li><a href="#5-study-resources">5. Study Resources</a></li>
<li><a href="#6-questions-for-understanding">6. ABR-style practice questions</a></li>
</ol>

## 1. Proton Dosimetry and Dose Calculation { #1-topic }

### 1.1 Analytical pencil-beam models { #concept-1 }

Combine parameterized depth-dose and lateral-spread contributions from modeled spots. Abrupt lateral heterogeneities can challenge their scattering approximations.

### 1.2 Monte Carlo { #concept-2 }

Sample proton transport and interactions in the assigned materials. Assess statistical uncertainty separately from uncertainty in the nozzle model and CT-to-material conversion.

### 1.3 Commissioning { #concept-3 }

Compare measured range, spot profiles, and output across energies. Include range shifters and heterogeneous geometries in model validation.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 Depth-dose behavior to test in a proton beam model</strong><br><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=83">Basic Clinical Radiobiology, Figure 6.8, PDF p. 83</a></figcaption><a href="/assets/chapter-figures/figure-274.webp"><img src="/assets/chapter-figures/figure-274.webp" loading="lazy" alt="Depth-dose behavior to test in a proton beam model"></a></figure>

## 2. Required Readings { #2-essential-readings }

- [Characterizing a scanned proton beam for Monte Carlo dose calculation](https://pubmed.ncbi.nlm.nih.gov/25549079/)

## 3. Recommended Readings { #3-additional-readings }

- [AAPM TG-224 — Proton machine QA](https://www.aapm.org/pubs/reports/detail.asp?docid=187)

## 4. Suggested Practicum: { #4-practice }

- Compare analytical and Monte Carlo profiles in a phantom with a lateral lung-equivalent insert. Identify differences near the interface and distal edge.

## 5. Study Resources { #5-study-resources }

- [Flashcards](/01.%20Therapy%20Physics%20Basics/Flashcards/)
- [ABR Part 2 Question Bank](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

## 6. ABR-style practice questions { #6-questions-for-understanding }

<details>
<summary>Why can a noisy Monte Carlo result improve with more histories while a systematic range discrepancy remains?</summary>
<p>Additional histories reduce sampling noise. Errors in material assignment or beam modeling require independent investigation.</p>
</details>

<details><summary>Why challenge an analytical pencil-beam algorithm with lateral heterogeneity?</summary><p>Combine parameterized depth-dose and lateral-spread contributions from modeled spots. Abrupt lateral heterogeneities can challenge their scattering approximations.</p></details>

<details><summary>How does Monte Carlo represent proton transport, and which uncertainty should be assessed separately?</summary><p>Sample proton transport and interactions in the assigned materials. Assess statistical uncertainty separately from uncertainty in the nozzle model and CT-to-material conversion.</p></details>
