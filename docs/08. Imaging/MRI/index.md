# 8.4 MRI

<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Open assigned readings and files](#assigned-files) · [Imaging study guide](../index.md)

<span id="discussion-topics"></span><span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#concept-1">I. Contrast</a></li>
<li><a href="#concept-2">II. Spatial accuracy</a></li>
<li><a href="#concept-3">III. Simulation and safety</a></li>
<li><a href="#source-figure">MR contrast and target delineation</a></li>
<li><a href="#comparison">MR simulation troubleshooting</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#report-guide">What to know from each report</a></li>
<li><a href="#study-resources">Study Resources</a></li>
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/8-4-mri-0fb59a.ris">Download reference library (.ris)</a>

- [AAPM TG-284 — MRI simulation for radiotherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=211)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-132 — Image registration](https://www.aapm.org/pubs/reports/detail.asp?docid=164)

- [AAPM Report 100 — MRI acceptance testing and QA](https://www.aapm.org/pubs/reports/rpt_100.pdf)
- [AAPM TG-325 — Static magnetic field homogeneity](https://www.aapm.org/pubs/reports/detail.asp?docid=289)

<span id="study-notes"></span><span id="1-topic"></span>

## I. Contrast { #concept-1 }

After excitation, longitudinal magnetization recovers with T1 and transverse coherence decays with T2. A conventional spin echo with short TR and short TE emphasizes T1 differences. Long TR and long TE emphasize T2 differences. Gradient echoes retain additional dephasing from field variations (T2*). The center of k-space contributes broad contrast and the periphery contributes fine detail. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>The Larmor frequency is proportional to the static magnetic field. For hydrogen, γ/2π is approximately 42.58 MHz/T. A slice-select gradient makes frequency depend on position during excitation. Phase and frequency encoding sample spatial frequencies. The Fourier transform reconstructs spatial information. Motion between lines of k-space can introduce ghosts in the phase direction.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>MR contrast and target delineation</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=277">IAEA, Radiation Oncology Physics, FIG. 7.13, PDF p. 277</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-106.webp"><img src="/assets/chapter-figures/figure-106.webp" loading="lazy" alt="MR contrast and target delineation"></a></figure>

## II. Spatial accuracy { #concept-2 }

Gradient nonlinearity often increases away from isocenter. Local susceptibility differences near air, tissue or metal disturb B₀. In a conventional frequency-encoded readout, displacement in pixels equals the off-resonance frequency divided by bandwidth per pixel. Increasing bandwidth reduces displacement at a cost in signal-to-noise ratio. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>A spin echo uses a refocusing pulse to reverse static dephasing. A gradient echo does not refocus the same field offsets. Near an air cavity or metal, inspect signal loss and displacement separately. A field map can suggest where distortion is likely. Measure residual error with a grid covering the actual delineation volume, including the periphery.</p></details>

## III. Simulation and safety { #concept-3 }

**MR simulation and MR-linac dosimetry.** Check implant conditions and equipment compatibility before entry. Reproduce treatment position without compressing anatomy with coils. TG-284 addresses simulation. TG-351 addresses reference dosimetry in magnetic fields. The Lorentz force bends secondary electron paths, so electrons can return to tissue at an air interface or stream along field lines toward distant surfaces. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>The magnetic field changes secondary electron trajectories. At a tissue-to-air boundary, electrons can curve back and deposit energy locally. Electrons leaving a surface can also stream along field lines. In reference dosimetry, chamber geometry, orientation and magnetic field strength matter. Verify that the correction applies to the detector and field configuration being studied.</p></details>

### MR simulation troubleshooting { #comparison }

<table class="report-mastery"><thead><tr><th scope="col">Observation or method</th><th scope="col">Interpretation</th></tr></thead><tbody><tr><th scope="row">Peripheral spatial error</th><td>Check gradient nonlinearity correction and distance from isocenter.</td></tr><tr><th scope="row">Displacement near sinuses</th><td>Review susceptibility, receiver bandwidth and readout direction.</td></tr><tr><th scope="row">Repeated anatomy along phase encoding</th><td>Look for motion or aliasing and review field of view.</td></tr></tbody></table>

## Clinical discussion { #practice }

**Hands-on exercise.** On a distortion phantom, compare known and measured grid positions near isocenter and at the edge of the treatment volume. Record sequence, bandwidth and distortion corrections. Explain which errors a rigid CT–MR registration could correct. <sup><a href="#source-3">[3]</a></sup>

### Worked example

What are the hydrogen resonance frequencies at 1.5 T and 3 T?

42.58 × 1.5 = 63.87 MHz and 42.58 × 3 = 127.74 MHz. Doubling field strength doubles resonance frequency.

<details><summary>An MR image acquired with a diagnostic coil has excellent contrast. Why might it be unsuitable for contour transfer?</summary><p>The coil can deform the surface and the support can change posture. Compare immobilization, table geometry and landmarks with planning CT. Evaluate distortion under the acquisition conditions.</p></details>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=211">TG-284</a></th><td>Specify the simulation setup, coil arrangement and spatial accuracy tests.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=289">TG-325</a></th><td>Relate static field homogeneity measurements to sequence-specific distortion.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=164">TG-132</a></th><td>Check alignment of the MR-defined target with planning CT.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

[MV imaging rotation plan, 3.1–3.3](/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx) · [Required readings and reference library](#2-essential-readings) · [Recommended readings](#3-additional-readings)

## Study Resources { #study-resources }

<span id="flashcards"></span>

[Flashcards](../Flashcards/index.md#8.4-cards) · [Practice questions](../Flashcards/index.md#8.4-questions) · [Mock oral exam](../index.md#exam-review)

### Check your understanding

<details><summary>How far does a 300 Hz offset move a signal at 150 Hz per pixel?</summary><p>Two pixels along the frequency-encoding axis. At 1.2 mm per pixel the displacement is 2.4 mm.</p></details>

<details><summary>What is the Ernst angle?</summary><p>For a spoiled steady-state gradient echo, cos α = exp(−TR/T1) maximizes signal for one T1 at a fixed TR. Maximum contrast between tissues can occur at a different angle.</p></details>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=277">IAEA, Radiation Oncology Physics, FIG. 7.13, PDF p. 277</a></li>
<li id="source-2">R8 Imaging Notes, March 2026, slides 53–79, 102. See also <a href="#report-guide">the chapter report guide</a>.</li>
<li id="source-3"><a href="/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx">ImagingRotation Weekly Plan MV, v3, 3.1–3.3</a>. Exercises adapted for independent study.</li>
</ol>
