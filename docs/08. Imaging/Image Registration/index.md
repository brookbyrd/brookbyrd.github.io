# 8.8 Image Registration

<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Open assigned readings and files](#assigned-files) · [Imaging study guide](../index.md)

<span id="discussion-topics"></span><span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#concept-1">I. Imaging metrics</a></li>
<li><a href="#concept-2">II. Rigid and deformable registration</a></li>
<li><a href="#concept-3">III. Validation</a></li>
<li><a href="#source-figure">Image geometry and contour propagation</a></li>
<li><a href="#comparison">Which validation measurement?</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#report-guide">What to know from each report</a></li>
<li><a href="#study-resources">Study Resources</a></li>
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/8-8-image-registration-49125a.ris">Download reference library (.ris)</a>

- [AAPM TG-132 — Image registration](https://www.aapm.org/pubs/reports/detail.asp?docid=164)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-179 — CT-based image guidance QA](https://www.aapm.org/pubs/reports/detail.asp?docid=136)

- [AAPM TG-132 — Registration datasets](https://www.aapm.org/pubs/reports/report132.asp)
- [AAPM TG-201 — External beam therapy data transfer](https://www.aapm.org/pubs/reports/detail.asp?docid=213)
- [AAPM TG-284 — MRI simulation](https://www.aapm.org/pubs/reports/detail.asp?docid=211)

<span id="study-notes"></span><span id="1-topic"></span>

## I. Imaging metrics { #concept-1 }

**Image quality depends on the task.** The modulation transfer function (MTF) describes contrast transfer versus spatial frequency. At a specified MTF such as 30%, the system reaching the higher frequency resolves finer periodic detail at that contrast level. Noise power spectra describe how noise is distributed across frequencies. DQE compares squared output and input signal-to-noise ratios. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>A line-pair pattern shows visibility at selected frequencies. For an edge measurement, estimate the edge spread function, differentiate it to obtain a line spread function and normalize the magnitude of its Fourier transform to obtain the MTF. For a 1 mm sampling interval the Nyquist frequency is 0.5 cycles/mm. Detail beyond this limit can alias into a false pattern.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Image geometry and contour propagation</strong><br><a href="/Adaptive%20RT%20Summer%20Course/LectureSlides/14_ImageQualityConsiderations_JScholey.pdf#page=10">J. Scholey, Image Quality Considerations, Figure 2, PDF p. 10</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-511.webp"><img src="/assets/chapter-figures/figure-511.webp" loading="lazy" alt="Image geometry and contour propagation"></a></figure>

## II. Rigid and deformable registration { #concept-2 }

Registration estimates a spatial transformation. Fusion displays corresponding images together. A rigid transform has three translations and three rotations. Mutual information can align CT and MR despite different intensity scales. For like contrasts, correlation can work well. A deformable algorithm adds local displacement and needs constraints to avoid implausible warping. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Optimization needs a transformation, similarity measure, search method and region of interest. Interpolation determines how a moving image is sampled in the reference coordinates. Repeated resampling can blur edges. Nearest-neighbor interpolation preserves discrete labels, while linear interpolation can be suitable for continuous intensities. Inspect the transformation direction when applying a saved registration.</p></details>

## III. Validation { #concept-3 }

Use independent landmarks near the target to measure target registration error. Dice overlap measures shared volume and can hide a local boundary error. Check surface distances and inspect a deformation grid for folding. A satisfactory contour transfer does not by itself establish that dose can be accumulated reliably. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Dice is twice the intersection volume divided by the sum of the two volumes. The same millimeter error has a larger effect on small structures. Compare boundary distances near critical anatomy and target registration error at points excluded from fitting. A nonpositive Jacobian determinant signals a local collapse or reversal in a map expected to be invertible.</p></details>

### Which validation measurement? { #comparison }

<table class="report-mastery"><thead><tr><th scope="col">Observation or method</th><th scope="col">Interpretation</th></tr></thead><tbody><tr><th scope="row">Independent landmarks</th><td>Measure residual target registration error in millimeters.</td></tr><tr><th scope="row">Segmented anatomy</th><td>Compare overlap and surface distances near relevant boundaries.</td></tr><tr><th scope="row">Deformation field</th><td>Inspect the grid, volume changes and anatomical plausibility.</td></tr></tbody></table>

## Clinical discussion { #practice }

**Hands-on exercise.** Apply a known rigid offset to a phantom. Recover it using two match regions and compare residual landmark distances. Then review a CT–MR pair using a checkerboard and linked crosshairs. Explain what evidence supports using the match for contouring. <sup><a href="#source-3">[3]</a></sup>

### Worked example

Contours have volumes of 40 and 50 cm³ and overlap by 36 cm³. Find Dice and identify one limitation.

Dice = 2 × 36/(40 + 50) = 0.80. The value cannot show which side is displaced or whether the error lies beside a critical structure.

<details><summary>A CT–PET registration scores well but the diaphragm is displaced. What should you review?</summary><p>Check respiratory averaging, CT acquisition phase and attenuation correction. Compare landmarks near the lesion and assess whether the intended clinical use requires a different local match.</p></details>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=164">TG-132</a></th><td>Distinguish commissioning, patient-specific review and validation for each intended use.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=213">TG-201</a></th><td>Track coordinate systems, image orientation and registration objects through export.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=211">TG-284</a></th><td>Consider MR geometric distortion before attributing a mismatch to the transform.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

[MV imaging rotation plan, 1.1 and 6.3](/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx) · [Required readings and reference library](#2-essential-readings) · [Recommended readings](#3-additional-readings)

## Study Resources { #study-resources }

<span id="flashcards"></span>

[Flashcards](../Flashcards/index.md#8.8-cards) · [Practice questions](../Flashcards/index.md#8.8-questions) · [Mock oral exam](../index.md#exam-review)

### Check your understanding

<details><summary>How can the spine line up while the target does not?</summary><p>The target may move relative to bone. A large match region can favor high-contrast anatomy away from the target.</p></details>

<details><summary>Why inspect more than the similarity score?</summary><p>A global optimum can hide a clinically important local mismatch. Inspect relevant boundaries and independent landmarks as recommended in TG-132.</p></details>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/Adaptive%20RT%20Summer%20Course/LectureSlides/14_ImageQualityConsiderations_JScholey.pdf#page=10">J. Scholey, Image Quality Considerations, Figure 2, PDF p. 10</a></li>
<li id="source-2">R8 Imaging Notes, March 2026, slides 90–92. See also <a href="#report-guide">the chapter report guide</a>.</li>
<li id="source-3"><a href="/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx">ImagingRotation Weekly Plan MV, v3, 1.1 and 6.3</a>. Exercises adapted for independent study.</li>
</ol>
