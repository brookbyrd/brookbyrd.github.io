# 8.1 CT Sim

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. CT Sim</a></li>
<li><a href="#concept-1">1.1 Image formation</a></li>
<li><a href="#concept-2">1.2 Simulation QA</a></li>
<li><a href="#concept-3">1.3 Phantoms and motion</a></li>
<li><a href="#source-figure">1.4 CT simulator geometry</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
<li><a href="#4-practice">4. Suggested Practicum:</a></li>
<li><a href="#5-study-resources">5. Study Resources</a></li>
<li><a href="#6-questions-for-understanding">6. ABR-style practice questions</a></li>
</ol>

## 1. CT Sim { #1-topic }

### 1.1 Image formation { #concept-1 }

CT reconstructs spatial attenuation from many projections. Filtered back projection applies a frequency filter to compensate for blurring. Iterative reconstruction updates an image estimate using the measured data and a model.

### 1.2 Simulation QA { #concept-2 }

Evaluate geometric accuracy, lasers and couch, CT-number accuracy, uniformity, noise, and resolution. Validate the full chain through image export and the treatment planning system.

### 1.3 Phantoms and motion { #concept-3 }

Use tissue-equivalent inserts to support density calibration and a moving phantom to test 4D sorting and motion characterization. Review individual phases for duplication or gaps before relying on a projection image.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 CT simulator geometry</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=272">IAEA, Radiation Oncology Physics, FIG. 7.9, PDF p. 272</a></figcaption><a href="/assets/chapter-figures/figure-102.webp"><img src="/assets/chapter-figures/figure-102.webp" loading="lazy" alt="CT simulator geometry"></a></figure>

## 2. Required Readings { #2-essential-readings }

- [AAPM TG-66 — CT simulation QA](https://www.aapm.org/pubs/reports/detail.asp?docid=83)

## 3. Recommended Readings { #3-additional-readings }

- [AAPM TG-233 — CT performance evaluation](https://www.aapm.org/pubs/reports/detail.asp?docid=186)
- [AAPM TG-76 — Respiratory motion management](https://www.aapm.org/pubs/reports/detail.asp?docid=92)
- [AAPM TG-324 — Respiratory motion management survey](https://www.aapm.org/pubs/reports/detail.asp?docid=233)
- [AAPM MPPG 91.b / TG-324 — Respiratory motion management](https://doi.org/10.1002/mp.70677)

- [AAPM TG-111 — CT dosimetry methodology](https://www.aapm.org/pubs/reports/detail.asp?docid=109)
- [AAPM TG-126 — PET/CT acceptance and QA](https://www.aapm.org/pubs/reports/detail.asp?docid=193)
- [AAPM TG-198 — Implementation of accelerator QA](https://www.aapm.org/pubs/reports/detail.asp?docid=215)

## 4. Suggested Practicum: { #4-practice }

- Generate a DRR from a teaching CT and compare it with a portal image. On a phantom scan, measure uniformity and CT numbers and report the difference from baseline.

## 5. Study Resources { #5-study-resources }

### 🧠 Flashcards { #flashcards }

<details>
<summary>What does a CT number describe?</summary>
<p>A voxel’s reconstructed X-ray attenuation relative to water, on the Hounsfield scale.</p>
</details>

<details>
<summary>Why does filtered back projection use a filter?</summary>
<p>Simple back projection blurs the image. Filtering compensates for that blur while shaping the noise–resolution trade-off.</p>
</details>

<details>
<summary>How does a DRR differ from a portal image?</summary>
<p>A DRR is a synthetic projection calculated from the planning CT. A portal image is acquired with the treatment imaging system.</p>
</details>

<details>
<summary>Why check both the scan and the planning-system import?</summary>
<p>Scanner image quality can pass while patient orientation, geometric coordinates, or transferred data are wrong.</p>
</details>

<details>
<summary>What can irregular breathing do to a 4DCT?</summary>
<p>It can lead to phase-sorting artifacts such as duplicated or missing anatomy. Inspect individual phases as well as derived images.</p>
</details>

## 6. ABR-style practice questions { #6-questions-for-understanding }

<details>
<summary>Why do you need both image-quality and geometric checks for a CT simulator?</summary>
<p>A sharp, low-noise image can still locate anatomy incorrectly or transfer an incorrect patient origin.</p>
</details>

<details><summary>How does iterative reconstruction differ from filtered back projection?</summary><p>CT reconstructs spatial attenuation from many projections. Filtered back projection applies a frequency filter to compensate for blurring. Iterative reconstruction updates an image estimate using the measured data and a model.</p></details>

<details><summary>Why test lasers, couch coordinates and image transfer as part of simulation QA?</summary><p>Evaluate geometric accuracy, lasers and couch, CT-number accuracy, uniformity, noise, and resolution. Validate the full chain through image export and the treatment planning system.</p></details>
