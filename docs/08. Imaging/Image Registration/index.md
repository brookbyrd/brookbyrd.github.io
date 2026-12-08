# 8.8 Image Registration

<span id="content-outline"></span>

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. Image Registration</a></li>
<li><a href="#concept-1">1.1 Imaging metrics</a></li>
<li><a href="#concept-2">1.2 Rigid and deformable registration</a></li>
<li><a href="#concept-3">1.3 Validation</a></li>
<li><a href="#source-figure">1.4 Image geometry and contour propagation</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
</ol>

## 1. Image Registration { #1-topic }

### 1.1 Imaging metrics { #concept-1 }

Contrast describes signal separation, resolution describes spatial detail, MTF describes transfer of contrast by spatial frequency, and DQE describes preservation of signal-to-noise performance.

### 1.2 Rigid and deformable registration { #concept-2 }

A rigid transform uses translations and rotations. A deformable mapping allows local changes. Similarity metrics and constraints determine which transformations are favored.

### 1.3 Validation { #concept-3 }

Check landmarks, target-region alignment, and deformation plausibility. Commission with known transformations and use evaluation criteria matched to the intended task.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 Image geometry and contour propagation</strong><br><a href="/Adaptive%20RT%20Summer%20Course/LectureSlides/14_ImageQualityConsiderations_JScholey.pdf#page=10">J. Scholey, Image Quality Considerations, Figure 2, PDF p. 10</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-511.webp"><img src="/assets/chapter-figures/figure-511.webp" loading="lazy" alt="Image geometry and contour propagation"></a></figure>

## 2. Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/8-8-image-registration-49125a.ris">Download reference library (.ris)</a>

- [AAPM TG-132 — Image registration](https://www.aapm.org/pubs/reports/detail.asp?docid=164)

## 3. Recommended Readings { #3-additional-readings }

- [AAPM TG-179 — CT-based image guidance QA](https://www.aapm.org/pubs/reports/detail.asp?docid=136)

- [AAPM TG-132 — Registration datasets](https://www.aapm.org/pubs/reports/report132.asp)
- [AAPM TG-201 — External beam therapy data transfer](https://www.aapm.org/pubs/reports/detail.asp?docid=213)
- [AAPM TG-284 — MRI simulation](https://www.aapm.org/pubs/reports/detail.asp?docid=211)

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/Adaptive%20RT%20Summer%20Course/LectureSlides/14_ImageQualityConsiderations_JScholey.pdf#page=10">J. Scholey, Image Quality Considerations, Figure 2, PDF p. 10</a></li>
</ol>
