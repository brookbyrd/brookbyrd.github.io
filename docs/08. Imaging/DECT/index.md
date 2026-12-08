# 8.2 DECT

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. DECT</a></li>
<li><a href="#concept-1">1.1 Material separation</a></li>
<li><a href="#concept-2">1.2 Proton planning</a></li>
<li><a href="#concept-3">1.3 Protocol dependence</a></li>
<li><a href="#source-figure">1.4 Energy-dependent photon interactions</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
<li><a href="#4-practice">4. Suggested Practicum:</a></li>
<li><a href="#5-study-resources">5. Study Resources</a></li>
<li><a href="#6-questions-for-understanding">6. ABR-style practice questions</a></li>
</ol>

## 1. DECT { #1-topic }

### 1.1 Material separation { #concept-1 }

Two X-ray spectra sample different energy-dependent attenuation. Decomposition can estimate material properties such as electron density and effective atomic number.

### 1.2 Proton planning { #concept-2 }

Relative stopping power depends on material properties. Validate the conversion with tissue-equivalent inserts and confirm range performance with representative samples.

### 1.3 Protocol dependence { #concept-3 }

Spectra, scanner reconstruction, artifacts, and patient or phantom size can affect the result. Check which image series is exported for calculation.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 Energy-dependent photon interactions</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=75">IAEA, Radiation Oncology Physics, FIG. 1.8, PDF p. 75</a></figcaption><a href="/assets/chapter-figures/figure-14.webp"><img src="/assets/chapter-figures/figure-14.webp" loading="lazy" alt="Energy-dependent photon interactions"></a></figure>

## 2. Required Readings { #2-essential-readings }

- [AAPM TG-291 — Multi-energy CT](https://www.aapm.org/pubs/reports/detail.asp?docid=201)

## 3. Recommended Readings { #3-additional-readings }

- [AAPM TG-66 — CT simulation QA](https://www.aapm.org/pubs/reports/detail.asp?docid=83)

- [Xie et al. — Ex vivo validation of DECT stopping-power calibration](https://pubmed.ncbi.nlm.nih.gov/29513647/)
- [Ainsley and Yeager — CT scanner calibration for proton therapy](https://doi.org/10.1120/jacmp.v15i3.4721)

## 4. Suggested Practicum: { #4-practice }

- Compare a teaching scanner’s single-energy and dual-energy calibrations on known inserts. Trace how a stopping-power discrepancy changes water-equivalent thickness.

## 5. Study Resources { #5-study-resources }

### 🧠 Flashcards { #flashcards }

<details>
<summary>Why acquire two energy spectra?</summary>
<p>Different materials can have similar attenuation at one spectrum and different energy dependence. The second measurement helps distinguish them.</p>
</details>

<details>
<summary>What is a virtual monoenergetic image?</summary>
<p>A reconstructed estimate of how attenuation would appear at one selected photon energy.</p>
</details>

<details>
<summary>How do electron density and proton stopping-power ratio differ?</summary>
<p>Electron density counts electrons per unit volume. Stopping-power ratio compares proton energy loss per unit path length with water and also depends on material properties.</p>
</details>

<details>
<summary>What is water-equivalent path length?</summary>
<p>The integral of relative stopping power along the beam path. A physical path through different materials can have the same water-equivalent length.</p>
</details>

<details>
<summary>Why validate DECT on multiple materials and sizes?</summary>
<p>The accuracy of decomposition can vary with composition, object size, beam hardening, and the scanner protocol.</p>
</details>

## 6. ABR-style practice questions { #6-questions-for-understanding }

<details>
<summary>Why can equal CT numbers in one spectrum correspond to different stopping powers?</summary>
<p>A single CT number combines multiple attenuation mechanisms and can represent materials with different composition.</p>
</details>

<details><summary>How do two spectra provide information for material decomposition?</summary><p>Two X-ray spectra sample different energy-dependent attenuation. Decomposition can estimate material properties such as electron density and effective atomic number.</p></details>

<details><summary>What needs validation before using a DECT-derived stopping-power map?</summary><p>Relative stopping power depends on material properties. Validate the conversion with tissue-equivalent inserts and confirm range performance with representative samples.</p></details>
