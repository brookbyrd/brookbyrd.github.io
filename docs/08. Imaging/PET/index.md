# 8.3 PET

<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Open assigned readings and files](#assigned-files) · [Imaging study guide](../index.md)

<span id="discussion-topics"></span><span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#concept-1">I. Signal formation</a></li>
<li><a href="#concept-2">II. Quantitative imaging</a></li>
<li><a href="#concept-3">III. PET/CT alignment</a></li>
<li><a href="#source-figure">FDG PET in radiotherapy planning</a></li>
<li><a href="#comparison">Quantitative PET checks</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#report-guide">What to know from each report</a></li>
<li><a href="#study-resources">Study Resources</a></li>
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/8-3-pet-05b2d3.ris">Download reference library (.ris)</a>

- [AAPM TG-126 — PET/CT acceptance and QA](https://www.aapm.org/pubs/reports/detail.asp?docid=193)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-66 — CT simulation QA](https://www.aapm.org/pubs/reports/detail.asp?docid=83)

- [AAPM TG-174 — FDG-PET in radiation therapy](https://www.aapm.org/pubs/reports/detail.asp?docid=188)
- [AAPM TG-132 — Registration and fusion](https://www.aapm.org/pubs/reports/detail.asp?docid=164)

<span id="study-notes"></span><span id="1-topic"></span>

## I. Signal formation { #concept-1 }

After positron emission and slowing, annihilation usually produces two approximately opposed 511 keV photons. A coincidence identifies a line of response. Time of flight narrows the likely location along it by **cΔt/2**. A 400 ps timing uncertainty corresponds to about 6 cm along that line, distinct from reconstructed spatial resolution. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>A scintillator converts deposited photon energy to light. A photodetector converts that light to an electrical signal. The system estimates interaction position, energy and arrival time. A coincidence window selects pairs. Increasing the window admits more randoms, while narrowing it excessively loses valid pairs. Positron range and photon noncollinearity limit resolution even with ideal detectors.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>FDG PET in radiotherapy planning</strong><br><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=295">Basic Clinical Radiobiology, Figure 20.5, PDF p. 295</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-479.webp"><img src="/assets/chapter-figures/figure-479.webp" loading="lazy" alt="FDG PET in radiotherapy planning"></a></figure>

## II. Quantitative imaging { #concept-2 }

Body-weight SUV divides activity concentration by decay-corrected administered activity per unit body mass. Align the reference times and check residual activity, injection quality and uptake interval. Limited resolution spreads counts across boundaries, so small hot objects often have lower measured concentration than their true value. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Ordered-subsets expectation maximization updates an estimated activity distribution using groups of projections. Increasing updates can improve recovery in small structures while increasing noise. Post-reconstruction smoothing suppresses noise but broadens edges. Compare recovery coefficients across multiple sphere sizes before treating measurements from different reconstructions as interchangeable.</p></details>

## III. PET/CT alignment { #concept-3 }

CT supplies an attenuation map acquired over seconds while PET averages many breaths. Near the diaphragm this mismatch can shift apparent uptake or create a correction artifact. Compare attenuation-corrected and uncorrected PET alongside the CT before interpreting a focal discrepancy. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>For an FDG study, record fasting and glucose information, injection and acquisition times, net administered activity and signs of infiltration. Inspect both fused and unfused images. A high SUV may reflect inflammation or normal physiology. Delineation requires anatomical context, particularly near urinary activity, myocardium or a moving diaphragm.</p></details>

### Quantitative PET checks { #comparison }

<table class="report-mastery"><thead><tr><th scope="col">Observation or method</th><th scope="col">Interpretation</th></tr></thead><tbody><tr><th scope="row">Uniform cylinder</th><td>Compare measured concentration with independently prepared activity per volume.</td></tr><tr><th scope="row">Hot spheres</th><td>Measure size-dependent contrast recovery and background variability.</td></tr><tr><th scope="row">Shared PET/CT fiducials</th><td>Check spatial coincidence in three axes.</td></tr></tbody></table>

## Clinical discussion { #practice }

**Hands-on exercise.** Review a TG-126 phantom acquisition. Compare scanner activity concentration with the prepared value, calculate recovery for different sphere sizes and inspect fused landmarks in all three planes. Record reconstruction and smoothing. <sup><a href="#source-3">[3]</a></sup>

### Worked example

An image contains 12 kBq/mL. A 70 kg patient received 280 MBq referenced to the same time. What is SUV by weight?

Convert to grams and kBq. The normalizing concentration is 280,000/70,000 = 4 kBq/g. SUVbw = 12/4 = 3 g/mL, conventionally reported as 3.

<details><summary>Two lesions have the same true activity concentration. Why might the smaller one appear less avid?</summary><p>Counts spread beyond the lesion boundary because of finite resolution. Compare sphere recovery, respiratory motion, voxel size and the chosen uptake metric.</p></details>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=193">TG-126</a></th><td>Distinguish daily detector checks from quantitative accuracy and PET/CT alignment tests.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=188">TG-174</a></th><td>Review FDG acquisition and interpretation for radiotherapy planning.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=164">TG-132</a></th><td>Evaluate alignment where uptake affects target definition.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

[MV imaging rotation plan, 5.1](/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx) · [Required readings and reference library](#2-essential-readings) · [Recommended readings](#3-additional-readings)

## Study Resources { #study-resources }

<span id="flashcards"></span>

[Flashcards](../Flashcards/index.md#8.3-cards) · [Practice questions](../Flashcards/index.md#8.3-questions) · [Mock oral exam](../index.md#exam-review)

### Check your understanding

<details><summary>Why could SUV change with no biological change?</summary><p>Uptake interval, dose or clock errors, reconstruction, smoothing and partial volume can all change the measurement.</p></details>

<details><summary>What separates random from scattered coincidences?</summary><p>Randoms pair photons from different annihilations. Scatter changes a photon’s direction and can assign a true pair to the wrong line of response.</p></details>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/Basic%20Clinical%20Radiobiology.pdf#page=295">Basic Clinical Radiobiology, Figure 20.5, PDF p. 295</a></li>
<li id="source-2">R8 Imaging Notes, March 2026, slides 80–89, 101. See also <a href="#report-guide">the chapter report guide</a>.</li>
<li id="source-3"><a href="/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx">ImagingRotation Weekly Plan MV, v3, 5.1</a>. Exercises adapted for independent study.</li>
</ol>
