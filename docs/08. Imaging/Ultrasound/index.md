# 8.5 Ultrasound

<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Open assigned readings and files](#assigned-files) · [Imaging study guide](../index.md)

<span id="discussion-topics"></span><span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#concept-1">I. Pulse–echo imaging</a></li>
<li><a href="#concept-2">II. Localization</a></li>
<li><a href="#concept-3">III. QA</a></li>
<li><a href="#source-figure">Ultrasound QA phantom</a></li>
<li><a href="#comparison">Reading a phantom</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#report-guide">What to know from each report</a></li>
<li><a href="#study-resources">Study Resources</a></li>
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/8-5-ultrasound-aff9ad.ris">Download reference library (.ris)</a>

- [AAPM TG-128 — Ultrasound QA for prostate brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=117)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-147 — Nonradiographic localization QA](https://www.aapm.org/pubs/reports/detail.asp?docid=127)

- [AAPM TG-154 — Ultrasound-guided prostate localization QA](https://www.aapm.org/pubs/reports/detail.asp?docid=131)
- [AAPM TG-132 — Registration and fusion](https://www.aapm.org/pubs/reports/detail.asp?docid=164)

<span id="study-notes"></span><span id="1-topic"></span>

## I. Pulse–echo imaging { #concept-1 }

Assuming a soft-tissue sound speed of 1540 m/s, depth is **ct/2** because an echo makes a round trip. A 65 µs delay places a reflector about 5 cm deep. A wrong assumed speed shifts the displayed depth. Acoustic impedance differences produce reflections, and air at the probe face can block transmission. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>For normal incidence the fraction of reflected intensity is approximately [(Z₂ − Z₁)/(Z₂ + Z₁)]², where acoustic impedance Z equals density times sound speed. A large impedance mismatch gives a strong echo and little transmission. Coupling gel displaces air. A smooth oblique boundary may redirect reflected energy away from the transducer.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Ultrasound QA phantom</strong> The schematic identifies the test objects used to measure image geometry and resolution. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128, Figure 3, PDF p. 4</a>.</small> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/brachy-study/tg128-fig3.png" aria-label="Enlarge Ultrasound QA phantom"><img loading="lazy" src="/assets/brachy-study/tg128-fig3.png" alt="Ultrasound QA phantom"></a></figure>

## II. Localization { #concept-2 }

A shorter spatial pulse length improves axial resolution. Lateral resolution follows beam width and is best near the focus. Higher frequencies shorten wavelength but attenuate more rapidly. For localization, excess probe pressure can physically displace a target even when its boundary appears clear. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Axial resolution is approximately half the spatial pulse length. For a fixed number of cycles, increasing frequency shortens the pulse. Lateral resolution varies with focus and aperture. Out-of-plane thickness can mix echoes from adjacent anatomy. Increasing gain brightens the image without recovering fine information lost to bandwidth or beam width.</p></details>

## III. QA { #concept-3 }

Image quality and tracking need separate checks. A correctly displayed distance between wires can coexist with a displaced tracking origin. TG-154 addresses ultrasound-guided localization. TG-128 covers prostate brachytherapy ultrasound QA, including checks relevant to the template and needle display. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Check depth calibration with axial targets and lateral distance with targets at a common depth. Assess near-field dead zone, penetration, uniformity and resolution with fixed settings. With a tracked probe, record the same point from several orientations. In a prostate template test, separately verify displayed grid alignment with the physical template.</p></details>

### Reading a phantom { #comparison }

<table class="report-mastery"><thead><tr><th scope="col">Observation or method</th><th scope="col">Interpretation</th></tr></thead><tbody><tr><th scope="row">Missing vertical band</th><td>Check for a failed element or channel using a uniform region.</td></tr><tr><th scope="row">Deep targets disappear</th><td>Compare frequency, attenuation, output and gain to baseline.</td></tr><tr><th scope="row">Target shifts when probe rotates</th><td>Investigate tracking calibration with a rigid phantom.</td></tr></tbody></table>

## Clinical discussion { #practice }

**Hands-on exercise.** Scan a wire phantom at two frequencies. Compare penetration, axial separation and lateral separation at several depths. For a tracked system, image a known point from different probe angles and compare the reported room coordinates. <sup><a href="#source-3">[3]</a></sup>

### Worked example

For a 5 MHz probe and a three-cycle pulse, estimate axial resolution at 1540 m/s.

Wavelength = 1540/5,000,000 m = 0.308 mm. The pulse length is 0.924 mm and ideal axial resolution is about 0.46 mm.

<details><summary>The same distance is accurate on the image but shifted on the treatment display. Which tests isolate the error?</summary><p>Check image scale, orientation and origin on export. Then image a point with known treatment coordinates and test the probe-to-room transformation at several angles.</p></details>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">TG-128</a></th><td>Describe a reproducible transrectal ultrasound QA setup.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=131">TG-154</a></th><td>Test the complete workflow from ultrasound acquisition to localization.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=127">TG-147</a></th><td>Compare tracking systems and their dependence on external references.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

[MV imaging rotation plan, 4.1](/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx) · [Required readings and reference library](#2-essential-readings) · [Recommended readings](#3-additional-readings)

## Study Resources { #study-resources }

<span id="flashcards"></span>

[Flashcards](../Flashcards/index.md#8.5-cards) · [Practice questions](../Flashcards/index.md#8.5-questions) · [Mock oral exam](../index.md#exam-review)

### Check your understanding

<details><summary>Why does a reflector look deeper on screen than it is?</summary><p>If actual sound speed is lower than the assumed speed, the measured travel time is longer and the scanner overestimates depth.</p></details>

<details><summary>How can you separate probe pressure from a tracking error?</summary><p>Test a rigid phantom from several angles to isolate tracking and calibration. In deformable anatomy, compare images acquired with reproducible light pressure.</p></details>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128, Figure 3, PDF p. 4</a></li>
<li id="source-2">R8 Imaging Notes, March 2026, slides 99–100. See also <a href="#report-guide">the chapter report guide</a>.</li>
<li id="source-3"><a href="/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx">ImagingRotation Weekly Plan MV, v3, 4.1</a>. Exercises adapted for independent study.</li>
</ol>
