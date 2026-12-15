# 8.1 CT Sim

<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Open assigned readings and files](#assigned-files) · [Imaging study guide](../index.md)

<span id="discussion-topics"></span><span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#concept-1">I. Image formation</a></li>
<li><a href="#concept-2">II. Simulation QA</a></li>
<li><a href="#concept-3">III. Phantoms and motion</a></li>
<li><a href="#source-figure">CT simulator geometry</a></li>
<li><a href="#comparison">Separating CT artifacts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#report-guide">What to know from each report</a></li>
<li><a href="#study-resources">Study Resources</a></li>
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/8-1-ct-sim-62e085.ris">Download reference library (.ris)</a>

- [AAPM TG-66 — CT simulation QA](https://www.aapm.org/pubs/reports/detail.asp?docid=83)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-233 — CT performance evaluation](https://www.aapm.org/pubs/reports/detail.asp?docid=186)
- [AAPM TG-76 — Respiratory motion management](https://www.aapm.org/pubs/reports/detail.asp?docid=92)
- [AAPM TG-324 — Respiratory motion management survey](https://www.aapm.org/pubs/reports/detail.asp?docid=233)
- [AAPM MPPG 91.b / TG-324 — Respiratory motion management](https://doi.org/10.1002/mp.70677)

- [AAPM TG-111 — CT dosimetry methodology](https://www.aapm.org/pubs/reports/detail.asp?docid=109)
- [AAPM TG-126 — PET/CT acceptance and QA](https://www.aapm.org/pubs/reports/detail.asp?docid=193)
- [AAPM TG-198 — Implementation of accelerator QA](https://www.aapm.org/pubs/reports/detail.asp?docid=215)

<span id="study-notes"></span><span id="1-topic"></span>

## I. Image formation { #concept-1 }

For a 512 × 512 reconstruction with a 720 mm field of view, each pixel spans **720/512 = 1.41 mm**. At 360 mm it spans 0.70 mm. A smaller pixel samples the image more finely, but focal spot size, detector aperture and reconstruction kernel still limit resolution. An extended field of view may include estimated data where projections were truncated. Check contours and CT numbers near that boundary. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Each detector measures transmitted intensity. Taking −ln(I/I₀) converts an ideal monoenergetic measurement into a line integral of attenuation. Backprojecting these values alone blurs edges. Filtered backprojection weights spatial frequencies before distributing each projection across the image. Iterative algorithms forward-project an estimate, compare it with the measurements and update the estimate using a noise model or regularization.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>CT simulator geometry</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=272">IAEA, Radiation Oncology Physics, FIG. 7.9, PDF p. 272</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-102.webp"><img src="/assets/chapter-figures/figure-102.webp" loading="lazy" alt="CT simulator geometry"></a></figure>

## II. Simulation QA { #concept-2 }

**Separate image quality from geometry.** Measure the mean and standard deviation in a water region for CT number and noise. Compare center and peripheral regions for uniformity. Test high-contrast detail with line pairs and low-contrast detectability with larger, faint targets. A sharp kernel can improve edge definition while making a low-contrast target harder to see. For simulation, follow an offset marker from lasers through DICOM export to the planning system. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>A water phantom tests stability near 0 HU but cannot establish a tissue calibration. Scan lung, soft tissue and bone substitutes under the clinical protocols. Keep regions away from insert borders to limit partial volume. A shift confined to dense materials suggests energy dependence or beam hardening. A common shift across materials calls for checking calibration and the DICOM slope and intercept.</p></details>

## III. Phantoms and motion { #concept-3 }

Helical pitch is table travel per rotation divided by total nominal beam collimation. In respiratory-correlated CT, each longitudinal location needs enough data to represent the breathing cycle. Phase sorting groups similar times within each cycle. Amplitude sorting groups similar surrogate positions and should distinguish inhalation from exhalation. Irregular breathing can produce duplicated diaphragms or gaps. A maximum intensity projection can obscure tumor boundaries beside equally dense tissue. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>In cine acquisition the couch stops while several respiratory states are recorded. In helical acquisition the couch moves continuously. Fast travel can leave insufficient data at a position. Compare the external trace, phase images and target trajectory. The internal target volume should account for observed motion. An average image smooths motion and cannot establish the full excursion by itself.</p></details>

### Separating CT artifacts { #comparison }

<table class="report-mastery"><thead><tr><th scope="col">Observation or method</th><th scope="col">Interpretation</th></tr></thead><tbody><tr><th scope="row">Dark bands between dense objects</th><td>Beam hardening or photon starvation. Compare corrected and original reconstructions.</td></tr><tr><th scope="row">Concentric ring</th><td>Check detector calibration on a uniform scan.</td></tr><tr><th scope="row">Stair step at the diaphragm</th><td>Review respiratory sorting and the anatomical continuity between couch positions.</td></tr></tbody></table>

## Clinical discussion { #practice }

**Hands-on exercise.** Compare two reconstructions of one phantom acquisition. Record field of view, matrix, slice thickness, kernel, water noise and the smallest visible low-contrast object. Then compare the motion envelope on a moving phantom’s individual phases with its maximum intensity projection. <sup><a href="#source-3">[3]</a></sup>

### Worked example

A scanner uses 40 mm collimation and travels 24 mm per rotation. What is the pitch?

Pitch = 24/40 = 0.60. With a 0.5 s rotation, the couch moves 48 mm/s. Whether this samples a full breath depends on the acquisition mode and local data collection time.

<details><summary>A large patient extends outside the scan field. The external contour is smooth. What could still be wrong?</summary><p>A reconstructed contour can look convincing where projections were extrapolated. Compare known phantom thickness and HU at the periphery and check water-equivalent path length through the affected region.</p></details>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=83">TG-66</a></th><td>Follow the geometry from lasers and table coordinates through export and virtual simulation.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=92">TG-76</a></th><td>Choose a motion assessment method and recognize when the respiratory surrogate fails.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=186">TG-233</a></th><td>Compare task-dependent resolution and noise across protocols.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

[MV imaging rotation plan, 2.1–2.3 and 2.5](/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx) · [Required readings and reference library](#2-essential-readings) · [Recommended readings](#3-additional-readings)

## Study Resources { #study-resources }

<span id="flashcards"></span>

[Flashcards](../Flashcards/index.md#8.1-cards) · [Practice questions](../Flashcards/index.md#8.1-questions) · [Mock oral exam](../index.md#exam-review)

### Check your understanding

<details><summary>Why might a high-contrast insert look sharper while a faint lesion disappears?</summary><p>A sharper filter preserves more high-frequency information, including noise. The edge improves, but the lesion’s contrast relative to noise may fall.</p></details>

<details><summary>What happens to noise if mAs doubles?</summary><p>With quantum-limited data and unchanged reconstruction, noise scales as 1/√mAs. It falls to about 71% of baseline while scanner output roughly doubles.</p></details>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=272">IAEA, Radiation Oncology Physics, FIG. 7.9, PDF p. 272</a></li>
<li id="source-2">R8 Imaging Notes, March 2026, slides 5–34, 93–98. See also <a href="#report-guide">the chapter report guide</a>.</li>
<li id="source-3"><a href="/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx">ImagingRotation Weekly Plan MV, v3, 2.1–2.3 and 2.5</a>. Exercises adapted for independent study.</li>
</ol>
