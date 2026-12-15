# 8.2 DECT

<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Open assigned readings and files](#assigned-files) · [Imaging study guide](../index.md)

<span id="discussion-topics"></span><span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#concept-1">I. Material separation</a></li>
<li><a href="#concept-2">II. Proton planning</a></li>
<li><a href="#concept-3">III. Protocol dependence</a></li>
<li><a href="#source-figure">Energy-dependent photon interactions</a></li>
<li><a href="#comparison">Which series answers the question?</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#report-guide">What to know from each report</a></li>
<li><a href="#study-resources">Study Resources</a></li>
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/8-2-dect-5ad498.ris">Download reference library (.ris)</a>

- [AAPM TG-291 — Multi-energy CT](https://www.aapm.org/pubs/reports/detail.asp?docid=201)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-66 — CT simulation QA](https://www.aapm.org/pubs/reports/detail.asp?docid=83)

- [Xie et al. — Ex vivo validation of DECT stopping-power calibration](https://pubmed.ncbi.nlm.nih.gov/29513647/)
- [Ainsley and Yeager — CT scanner calibration for proton therapy](https://doi.org/10.1120/jacmp.v15i3.4721)

<span id="study-notes"></span><span id="1-topic"></span>

## I. Material separation { #concept-1 }

**HU = 1000 × (μ − μwater)/μwater.** Water is near 0 HU by definition. Bone and iodine depend strongly on spectrum because photoelectric absorption changes with energy and composition. Two materials can have similar CT numbers at one energy and separate at another. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>At diagnostic energies, the relative contributions of the photoelectric effect and Compton scattering change with photon energy and elemental composition. Dual-source, rapid kVp switching and dual-layer detectors sample two spectra in different ways. Spectral overlap reduces the independent information in the measurements. Motion between low- and high-energy samples can mimic a material difference.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Energy-dependent photon interactions</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=75">IAEA, Radiation Oncology Physics, FIG. 1.8, PDF p. 75</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-14.webp"><img src="/assets/chapter-figures/figure-14.webp" loading="lazy" alt="Energy-dependent photon interactions"></a></figure>

## II. Proton planning { #concept-2 }

For single-energy stoichiometric calibration, scan inserts of known composition, fit a scanner-specific attenuation model, predict HU for reference tissues and pair these with calculated proton stopping-power ratios (SPR). Dual-energy CT supplies another measurement to estimate relative electron density and effective atomic number. Electron density sets much of the stopping power. Mean excitation energy enters the logarithmic term in the Bethe equation and still requires modeling. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>In a stoichiometric fit, distinguish the materials used to estimate scanner parameters from the human tissue compositions used to construct the clinical curve. Test another set of materials after fitting. In a dual-energy method, estimate electron density and a composition surrogate, then infer mean excitation energy. Uncertainty in this last relationship persists even with perfectly measured CT numbers.</p></details>

## III. Protocol dependence { #concept-3 }

**Range example.** A 10 cm uniform path at SPR 1.05 has a water-equivalent thickness of 10.5 cm. An absolute SPR bias of +0.02 adds 2 mm to that estimate. For mixed tissues, sum length × SPR along the path. This calculation isolates calibration error. Setup changes, motion and anatomy contribute separate uncertainties. <sup><a href="#source-2">[2]</a></sup>

<details class="rotation-notes"><summary>Detailed study notes</summary><p>To test a calibration, compare the measured change in proton range after inserting a sample with the predicted integral of SPR. Repeat across material classes and sizes. Plot signed residuals as well as their magnitudes. Opposite errors in lung and bone can cancel in the overall mean while leaving a bias on a specific beam path.</p></details>

### Which series answers the question? { #comparison }

<table class="report-mastery"><thead><tr><th scope="col">Observation or method</th><th scope="col">Interpretation</th></tr></thead><tbody><tr><th scope="row">Virtual monoenergetic image</th><td>Review contrast and streaks at a selected energy.</td></tr><tr><th scope="row">Electron density map</th><td>Check density against known inserts. Composition information is still needed for SPR.</td></tr><tr><th scope="row">SPR map</th><td>Compare integrated thickness against a range measurement.</td></tr></tbody></table>

## Clinical discussion { #practice }

**Hands-on exercise.** Plot predicted versus independently measured water-equivalent thickness for lung, soft tissue and bone substitutes. Compare residuals for both scan protocols. Repeat with a larger phantom and review which series and calibration curve the planning system receives. <sup><a href="#source-3">[3]</a></sup>

### Worked example

A path crosses 4 cm of lung at SPR 0.30, 6 cm of soft tissue at 1.00 and 1 cm of bone at 1.60. Find the water-equivalent thickness.

4 × 0.30 + 6 × 1.00 + 1 × 1.60 = 8.8 cm of water for an 11 cm physical path.

<details><summary>A virtual monoenergetic reconstruction looks cleaner near a metal implant. Can the standard conversion curve be applied?</summary><p>Check whether that energy, reconstruction and scanner combination was commissioned. Reduced streaks do not establish an accurate HU-to-SPR relationship. Test representative inserts and paths independently.</p></details>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=201">TG-291</a></th><td>Compare dual-energy acquisition and decomposition methods.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=83">TG-66</a></th><td>Identify the CT accuracy and reproducibility checks needed before fitting a curve.</td></tr><tr><th scope="row"><a href="https://pubmed.ncbi.nlm.nih.gov/29513647/">Xie et al.</a></th><td>Explain how an independent range measurement tests a predicted stopping power.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

[MV imaging rotation plan, 2.3–2.4](/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx) · [Required readings and reference library](#2-essential-readings) · [Recommended readings](#3-additional-readings)

## Study Resources { #study-resources }

<span id="flashcards"></span>

[Flashcards](../Flashcards/index.md#8.2-cards) · [Practice questions](../Flashcards/index.md#8.2-questions) · [Mock oral exam](../index.md#exam-review)

### Check your understanding

<details><summary>Why can two inserts at the same HU give different proton ranges?</summary><p>X-ray attenuation and proton energy loss depend differently on elemental composition. One attenuation measurement cannot uniquely determine composition and electron density.</p></details>

<details><summary>Does DECT remove range uncertainty?</summary><p>No. Spectral separation, noise, beam hardening, tissue modeling and changes in anatomy still matter. Validate the entire calculation chain before assigning a local uncertainty.</p></details>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=75">IAEA, Radiation Oncology Physics, FIG. 1.8, PDF p. 75</a></li>
<li id="source-2">R8 Imaging Notes, March 2026, slides 35–52. See also <a href="#report-guide">the chapter report guide</a>.</li>
<li id="source-3"><a href="/assets/imaging/ImagingRotation_WeeklyPlan_MV_v3.docx">ImagingRotation Weekly Plan MV, v3, 2.3–2.4</a>. Exercises adapted for independent study.</li>
</ol>
