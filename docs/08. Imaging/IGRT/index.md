# 8.6 IGRT

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. IGRT</a></li>
<li><a href="#concept-1">1.1 Imaging purpose</a></li>
<li><a href="#concept-2">1.2 CBCT artifacts</a></li>
<li><a href="#concept-3">1.3 QA</a></li>
<li><a href="#source-figure">1.4 Onboard X-ray imaging for image guidance</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
<li><a href="#4-practice">4. Suggested Practicum:</a></li>
<li><a href="#5-study-resources">5. Study Resources</a></li>
<li><a href="#6-questions-for-understanding">6. ABR-style practice questions</a></li>
</ol>

## 1. IGRT { #1-topic }

### 1.1 Imaging purpose { #concept-1 }

Choose the modality and match region based on the treatment target, visibility, and the correction needed.

### 1.2 CBCT artifacts { #concept-2 }

Scatter, metal, and truncation can change contrast and CT numbers. Review whether the artifact affects the match area before accepting the registration.

### 1.3 QA { #concept-3 }

Separate image quality, registration performance, and imaging-to-treatment coordinate coincidence. Each can fail independently.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 Onboard X-ray imaging for image guidance</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=578">IAEA, Radiation Oncology Physics, FIG. 15.10, PDF p. 578</a></figcaption><a href="/assets/chapter-figures/figure-201.webp"><img src="/assets/chapter-figures/figure-201.webp" loading="lazy" alt="Onboard X-ray imaging for image guidance"></a></figure>

## 2. Required Readings { #2-essential-readings }

- [AAPM TG-179 — CT-based image guidance QA](https://www.aapm.org/pubs/reports/detail.asp?docid=136)

## 3. Recommended Readings { #3-additional-readings }

- [AAPM TG-132 — Image registration](https://www.aapm.org/pubs/reports/detail.asp?docid=164)
- [AAPM TG-58 — Electronic portal imaging](https://www.aapm.org/pubs/reports/detail.asp?docid=74)
- [AAPM TG-180 — Image guidance dose management](https://www.aapm.org/pubs/reports/detail.asp?docid=174)

- [AAPM TG-142 — Accelerator QA](https://www.aapm.org/pubs/reports/detail.asp?docid=125)
- [AAPM TG-198 — Implementation of accelerator QA](https://www.aapm.org/pubs/reports/detail.asp?docid=215)
- [AAPM TG-111 — CT dosimetry methodology](https://www.aapm.org/pubs/reports/detail.asp?docid=109)

## 4. Suggested Practicum: { #4-practice }

- Re-register a teaching scan using bony and soft-tissue match regions. Describe why the shifts differ and how to assess the intended match.

## 5. Study Resources { #5-study-resources }

### 🧠 Flashcards { #flashcards }

<details>
<summary>How do planar kV imaging and CBCT differ for localization?</summary>
<p>Planar views compare projections and can show landmarks or markers. CBCT reconstructs a volume and can show soft-tissue relationships.</p>
</details>

<details>
<summary>Why can a bone match disagree with a soft-tissue match?</summary>
<p>The target or organ can move relative to the skeleton.</p>
</details>

<details>
<summary>What is imaging-to-treatment coincidence?</summary>
<p>The correspondence between imaging coordinates and the treatment beam’s coordinate system.</p>
</details>

<details>
<summary>Why does a metal artifact matter even if most of the CBCT looks acceptable?</summary>
<p>An artifact can obscure or bias the landmarks within the specific region used for the match.</p>
</details>

<details>
<summary>What belongs in a review of imaging dose?</summary>
<p>Modality, protocol, scan region, acquisition frequency, and how the exposure relates to the clinical imaging task.</p>
</details>

## 6. ABR-style practice questions { #6-questions-for-understanding }

<details>
<summary>Why can an alignment that looks good in one plane still be unreliable?</summary>
<p>A partial view can hide rotational or through-plane errors. Inspect all planes and landmarks that matter to the target.</p>
</details>

<details><summary>What should determine the match region used for a setup correction?</summary><p>Choose the modality and match region based on the treatment target, visibility, and the correction needed.</p></details>

<details><summary>Why review scatter and truncation near a CBCT registration region?</summary><p>Scatter, metal, and truncation can change contrast and CT numbers. Review whether the artifact affects the match area before accepting the registration.</p></details>
