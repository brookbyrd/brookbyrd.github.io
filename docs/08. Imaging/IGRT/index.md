# 8.6 IGRT

<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Open assigned readings and files](#assigned-files) · [Imaging study guide](../index.md)

<span id="discussion-topics"></span><span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#concept-1">I. Imaging purpose</a></li>
<li><a href="#concept-2">II. CBCT artifacts</a></li>
<li><a href="#concept-3">III. QA</a></li>
<li><a href="#source-figure">Onboard X-ray imaging for image guidance</a></li>
<li><a href="#comparison">Matching the modality to the task</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#report-guide">What to know from each report</a></li>
<li><a href="#study-resources">Study Resources</a></li>
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/8-6-igrt-505942.ris">Download reference library (.ris)</a>

- [AAPM TG-179 — CT-based image guidance QA](https://www.aapm.org/pubs/reports/detail.asp?docid=136)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-132 — Image registration](https://www.aapm.org/pubs/reports/detail.asp?docid=164)
- [AAPM TG-58 — Electronic portal imaging](https://www.aapm.org/pubs/reports/detail.asp?docid=74)
- [AAPM TG-180 — Image guidance dose management](https://www.aapm.org/pubs/reports/detail.asp?docid=174)

- [AAPM TG-142 — Accelerator QA](https://www.aapm.org/pubs/reports/detail.asp?docid=125)
- [AAPM TG-198 — Implementation of accelerator QA](https://www.aapm.org/pubs/reports/detail.asp?docid=215)
- [AAPM TG-111 — CT dosimetry methodology](https://www.aapm.org/pubs/reports/detail.asp?docid=109)

<span id="study-notes"></span><span id="1-topic"></span>

## I. Imaging purpose { #concept-1 }

For bony anatomy or fiducials, orthogonal kV images can answer a focused setup question. A volumetric CBCT also shows changes in soft tissue, filling and external contour. A good bone match can coexist with a displaced target. Decide which anatomy matters before choosing the registration region. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>A kV flat panel commonly uses a scintillator to convert X-rays to light, photodiodes to collect charge and an array of switches to read pixels. With an indirect MV portal imager, a metal plate increases secondary electron production. The lower soft-tissue contrast of MV images changes the appropriate matching task. Compare field borders, bony landmarks and fiducials separately.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Onboard X-ray imaging for image guidance</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=578">IAEA, Radiation Oncology Physics, FIG. 15.10, PDF p. 578</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-201.webp"><img src="/assets/chapter-figures/figure-201.webp" loading="lazy" alt="Onboard X-ray imaging for image guidance"></a></figure>

## II. CBCT artifacts { #concept-2 }

Cone-beam projections cover a large volume, increasing scatter and reducing contrast. FDK is a filtered backprojection method for circular cone-beam acquisitions. Iterative methods compare measured projections with projections of an estimated volume. Reduced streaks alone do not validate HU for dose calculation. Check any synthetic CT against independent anatomy and density information. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Reconstruction assumes a consistent object across projections. Breathing violates that assumption. Scatter reduces contrast and can bias central CT numbers. Truncation removes peripheral projection data. Metal combines energy-dependent attenuation with low transmitted counts. Before changing the registration algorithm, inspect source images for the artifact and determine whether it overlaps the clinical region of interest.</p></details>

## III. QA { #concept-3 }

**Imaging dose.** For fluoroscopy, review pulse rate, field size and beam-on time. For CT, DLP = CTDIvol × scan length. CTDIvol is a standardized phantom output index. Size-specific dose estimates account for patient size. For repeated imaging, consider the organs exposed, scan frequency and field overlap when reviewing cumulative dose. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>In an end-to-end test, begin with an independently known displacement. Compare the system’s proposed correction with the expected direction and magnitude. Verify residual position using independent geometry. Repeat for different gantry positions where applicable to reveal mechanical sag. Record coordinate conventions, rotation center and whether the software reports a patient displacement or couch correction.</p></details>

### Matching the modality to the task { #comparison }

<table class="report-mastery"><thead><tr><th scope="col">Observation or method</th><th scope="col">Interpretation</th></tr></thead><tbody><tr><th scope="row">Planar kV pair</th><td>Localize visible markers or bone from two directions.</td></tr><tr><th scope="row">Volumetric CBCT</th><td>Check three-dimensional anatomy, filling and relative target position.</td></tr><tr><th scope="row">Fluoroscopy</th><td>Observe motion over time while tracking exposure and pulse rate.</td></tr></tbody></table>

## Clinical discussion { #practice }

**Hands-on exercise.** Review three de-identified CBCT cases from different sites with a qualified physicist. Document the reference series, match region, initial transform, manual changes, residual mismatch and need for escalation. For one case, explain how an anatomical change could affect the dose distribution. <sup><a href="#source-3">[3]</a></sup>

### Worked example

A scan protocol has CTDIvol of 8 mGy over 35 cm. What can you report?

DLP = 8 × 35 = 280 mGy·cm. Neither number directly gives absorbed organ dose. Identify the reference phantom and clinical scan extent before comparing protocols.

<details><summary>A match looks good at isocenter but deteriorates farther away. How large is the effect of a 2° rotation at 10 cm?</summary><p>The arc length is approximately 100 mm × 2π/180 = 3.49 mm. Inspect rotation center and the location of relevant anatomy before interpreting a translation-only result.</p></details>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=136">TG-179</a></th><td>Separate geometric, image-quality and end-to-end checks for CT-based guidance.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=174">TG-180</a></th><td>Assess imaging exposure across a treatment course.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=215">TG-198</a></th><td>Connect accelerator QA recommendations to practical imaging tests.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

[MV imaging rotation plan, 6.1–6.3](/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx) · [Required readings and reference library](#2-essential-readings) · [Recommended readings](#3-additional-readings)

## Study Resources { #study-resources }

<span id="flashcards"></span>

[Flashcards](../Flashcards/index.md#8.6-cards) · [Practice questions](../Flashcards/index.md#8.6-questions) · [Mock oral exam](../index.md#exam-review)

### Check your understanding

<details><summary>What could cause a new ring artifact?</summary><p>An abnormal or miscalibrated detector element can produce a ring as projections rotate. Check a uniform phantom and detector calibration history.</p></details>

<details><summary>What does an image-quality phantom miss?</summary><p>It may show adequate contrast and resolution while the imaging and treatment coordinate systems disagree. A known-offset localization and repositioning test probes the full chain.</p></details>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=578">IAEA, Radiation Oncology Physics, FIG. 15.10, PDF p. 578</a></li>
<li id="source-2">R8 Imaging Notes, March 2026, slides 2–4, 98, 103. See also <a href="#report-guide">the chapter report guide</a>.</li>
<li id="source-3"><a href="/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx">ImagingRotation Weekly Plan MV, v3, 6.1–6.3</a>. Exercises adapted for independent study.</li>
</ol>
