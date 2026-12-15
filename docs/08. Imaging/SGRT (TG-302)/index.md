# 8.7 SGRT (TG-302)

<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Open assigned readings and files](#assigned-files) · [Imaging study guide](../index.md)

<span id="discussion-topics"></span><span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#concept-1">I. Reference surface</a></li>
<li><a href="#concept-2">II. Motion monitoring</a></li>
<li><a href="#concept-3">III. Commissioning</a></li>
<li><a href="#source-figure">Planning CT as a source of external contour data</a></li>
<li><a href="#comparison">Four localization strategies</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#report-guide">What to know from each report</a></li>
<li><a href="#study-resources">Study Resources</a></li>
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/8-7-sgrt-tg-302-e174cf.ris">Download reference library (.ris)</a>

- [AAPM TG-302 — Surface-guided radiotherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=224)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-147 — Nonradiographic localization QA](https://www.aapm.org/pubs/reports/detail.asp?docid=127)

- [AAPM TG-180 — Image guidance dose](https://www.aapm.org/pubs/reports/detail.asp?docid=174)
- [AAPM TG-100 — Risk analysis for radiation therapy QA](https://www.aapm.org/pubs/reports/detail.asp?docid=156)

<span id="study-notes"></span><span id="1-topic"></span>

## I. Reference surface { #concept-1 }

A planning CT contour connects surface guidance to simulation geometry. An in-room capture records the posture at that moment and can preserve an existing offset. Document the reference and verify internal alignment before adopting a new monitoring baseline. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>A camera system projects or identifies optical features and reconstructs surface points from multiple views. It aligns a selected region to the reference. Evaluate the point cloud as well as the numerical shift. A change in chin position, arm position or a fold in a gown may dominate a global fit while the region of interest moves differently.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Planning CT as a source of external contour data</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=270">IAEA, Radiation Oncology Physics, FIG. 7.7, PDF p. 270</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-99.webp"><img src="/assets/chapter-figures/figure-99.webp" loading="lazy" alt="Planning CT as a source of external contour data"></a></figure>

## II. Motion monitoring { #concept-2 }

Optical systems triangulate a visible surface. A flat or symmetric region may poorly constrain rotation or sliding. Include distinctive, stable contours and inspect the live surface for holes from occlusion. In breath hold, similar chest heights can accompany different internal anatomy. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>A CT-derived contour depends on slice spacing, external contour threshold and immobilization. An optical reference depends on initial setup and camera coverage. For breath hold, compare free breathing, coached inspiration and recovery. Similar vertical displacement at one point does not guarantee the same shape across the chest wall or the same internal anatomy.</p></details>

## III. Commissioning { #concept-3 }

TG-302 covers surface-guided radiotherapy. Assess static accuracy at known translations and rotations, warm-up drift, camera obstruction, dynamic tracking and the delay between a threshold crossing and beam hold. Record the reference, region and software settings with the test result. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Separate static localization accuracy from dynamic response. Test known translations and rotations, recovery after an occlusion and stability during an extended hold. For gating, compare an independently timed motion trace with actual radiation output. The camera refresh interval accounts for only part of the total delay.</p></details>

### Four localization strategies { #comparison }

<table class="report-mastery"><thead><tr><th scope="col">Observation or method</th><th scope="col">Interpretation</th></tr></thead><tbody><tr><th scope="row">Optical surface</th><td>Broad external shape. Sensitive to occlusion and reference choice.</td></tr><tr><th scope="row">Infrared marker block</th><td>Local respiratory trace. Check placement and correlation to anatomy.</td></tr><tr><th scope="row">Electromagnetic transponders</th><td>Internal marker position. Assess field interference and marker geometry.</td></tr><tr><th scope="row">Ultrasound</th><td>Soft-tissue information. Check probe pressure and tracking calibration.</td></tr></tbody></table>

## Clinical discussion { #practice }

**Hands-on exercise.** Replay a moving phantom trace using a broad region and a smaller, flatter region. Compare measured amplitude, baseline drift and time lag with the independent trace. Repeat at a geometry where one camera has a restricted view. <sup><a href="#source-3">[3]</a></sup>

### Worked example

A flat region returns a stable shift but a curved region gives a different rotation. Why?

A planar patch has little information about sliding along the plane or rotation about its normal. Compare visibility, residual maps and an independent setup image before selecting the region.

<details><summary>A breath-hold trace drifts after the gantry rotates. How can you isolate the cause?</summary><p>Repeat the geometry with a stationary phantom. Check camera visibility and reconstructed surface coverage. Compare an independent position signal with the reported drift to separate occlusion, calibration and patient motion.</p></details>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=224">TG-302</a></th><td>Review region selection, reference acquisition, dynamic validation and failure modes.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=127">TG-147</a></th><td>Compare the reference frames and limitations of nonradiographic systems.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=156">TG-100</a></th><td>Identify high-impact failures and a detection method independent of the original signal.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

[MV imaging rotation plan, 6.2](/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx) · [Required readings and reference library](#2-essential-readings) · [Recommended readings](#3-additional-readings)

## Study Resources { #study-resources }

<span id="flashcards"></span>

[Flashcards](../Flashcards/index.md#8.7-cards) · [Practice questions](../Flashcards/index.md#8.7-questions) · [Mock oral exam](../index.md#exam-review)

### Check your understanding

<details><summary>What distance corresponds to 150 ms latency at 20 mm/s?</summary><p>At constant speed, 20 mm/s × 0.15 s = 3 mm of travel. This example describes latency alone and does not define a clinical tolerance.</p></details>

<details><summary>Why check internal imaging when the surface matches?</summary><p>The external contour is a surrogate. Changes in breathing pattern, posture or internal filling can alter the relationship to the target.</p></details>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=270">IAEA, Radiation Oncology Physics, FIG. 7.7, PDF p. 270</a></li>
<li id="source-2">MV rotation plan, section 6.2. See also <a href="#report-guide">the chapter report guide</a>.</li>
<li id="source-3"><a href="/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx">ImagingRotation Weekly Plan MV, v3, 6.2</a>. Exercises adapted for independent study.</li>
</ol>
