# 8.4 MRI

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. MRI</a></li>
<li><a href="#concept-1">1.1 Contrast</a></li>
<li><a href="#concept-2">1.2 Spatial accuracy</a></li>
<li><a href="#concept-3">1.3 Simulation and safety</a></li>
<li><a href="#source-figure">1.4 MR contrast and target delineation</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
<li><a href="#4-practice">4. Suggested Practicum:</a></li>
<li><a href="#5-study-resources">5. Study Resources</a></li>
<li><a href="#6-questions-for-understanding">6. ABR-style practice questions</a></li>
</ol>

## 1. MRI { #1-topic }

### 1.1 Contrast { #concept-1 }

Radiofrequency excitation tips net magnetization. Timing and sequence design determine sensitivity to relaxation and other tissue properties.

### 1.2 Spatial accuracy { #concept-2 }

Gradient nonlinearity and field inhomogeneity can distort anatomy. Review the scan protocol, field of view, correction settings, and spatial accuracy across the region used for planning.

### 1.3 Simulation and safety { #concept-3 }

Validate coils and immobilization in treatment position. Include device screening, geometry checks, and registration to planning CT when used.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 MR contrast and target delineation</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=277">IAEA, Radiation Oncology Physics, FIG. 7.13, PDF p. 277</a></figcaption><a href="/assets/chapter-figures/figure-106.webp"><img src="/assets/chapter-figures/figure-106.webp" loading="lazy" alt="MR contrast and target delineation"></a></figure>

## 2. Required Readings { #2-essential-readings }

- [AAPM TG-284 — MRI simulation for radiotherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=211)

## 3. Recommended Readings { #3-additional-readings }

- [AAPM TG-132 — Image registration](https://www.aapm.org/pubs/reports/detail.asp?docid=164)

- [AAPM Report 100 — MRI acceptance testing and QA](https://www.aapm.org/pubs/reports/rpt_100.pdf)
- [AAPM TG-325 — Static magnetic field homogeneity](https://www.aapm.org/pubs/reports/detail.asp?docid=289)

## 4. Suggested Practicum: { #4-practice }

- Compare T1- and T2-weighted images on a teaching dataset, then review distortion near the edge of a phantom’s field of view.

## 5. Study Resources { #5-study-resources }

### 🧠 Flashcards { #flashcards }

<details>
<summary>What do T1 and T2 describe?</summary>
<p>T1 describes longitudinal recovery. T2 describes decay of transverse coherence from spin interactions.</p>
</details>

<details>
<summary>Why can MRI geometric distortion increase away from isocenter?</summary>
<p>Gradient nonlinearities generally grow with distance from the scanner’s center.</p>
</details>

<details>
<summary>How do field inhomogeneity and gradient nonlinearity differ?</summary>
<p>Field inhomogeneity shifts local resonance frequencies. Gradient nonlinearity changes the relationship between applied gradients and spatial position.</p>
</details>

<details>
<summary>Why use a study phantom over the full planning field of view?</summary>
<p>Spatial accuracy near the center does not establish accuracy at peripheral anatomy or large targets.</p>
</details>

<details>
<summary>Why evaluate MRI in treatment position?</summary>
<p>Immobilization and coil choices affect image quality and geometry. Differences in position can also complicate CT–MR registration.</p>
</details>

## 6. ABR-style practice questions { #6-questions-for-understanding }

<details>
<summary>Why does a high-contrast MR image still require geometric QA for planning?</summary>
<p>Contrast supports delineation, while geometric accuracy controls whether those contours map to the intended treatment coordinates.</p>
</details>

<details><summary>How can two sequences give different contrast in the same anatomy?</summary><p>Radiofrequency excitation tips net magnetization. Timing and sequence design determine sensitivity to relaxation and other tissue properties.</p></details>

<details><summary>Which sources of distortion matter when an MR image supplies treatment coordinates?</summary><p>Gradient nonlinearity and field inhomogeneity can distort anatomy. Review the scan protocol, field of view, correction settings, and spatial accuracy across the region used for planning.</p></details>
