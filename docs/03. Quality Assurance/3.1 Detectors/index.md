# 3.1 Detector selection

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">What does the sensitive volume sample?</a></li>
<li><a href="#comparison">Choosing a measurement</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-3-1.ris">Download reference library (.ris)</a>

- [AAPM TG-120 — IMRT dosimetry tools · literature search](https://pubmed.ncbi.nlm.nih.gov/?term=Dosimetry+tools+and+techniques+for+IMRT)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-155 — Small-field dosimetry](https://doi.org/10.1002/mp.15030)
- [AAPM TG-191 — Luminescence dosimetry](https://doi.org/10.1002/mp.13839)
- [AAPM TG-235 — Radiochromic film dosimetry](https://doi.org/10.1002/mp.14497)

## Suggested Practicum { #practicum }

Overlay diode and chamber profiles. Compare field width and penumbra before and after centering. Record detector orientation.

## What does the sensitive volume sample? { #1-topic }

Choose a detector for the quantity being measured. A calibrated chamber is appropriate for reference dose in a broad uniform field. A diode or scintillator can better resolve a narrow penumbra, subject to energy, perturbation and orientation corrections.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>A scan records the dose distribution averaged over detector response. Decreasing scan step cannot undo averaging by a long cavity. Orient the short dimension along the gradient when appropriate. Check leakage and polarity before attributing a depth-dependent difference to the beam.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Collecting volume of a cylindrical ion chamber</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=115">IAEA, Radiation Oncology Physics, FIG. 3.2, PDF p. 115</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-29.webp"><img src="/assets/chapter-figures/figure-29.webp" loading="lazy" alt="Collecting volume of a cylindrical ion chamber"></a></figure>

## Choosing a measurement { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Point dose</th><td>Prefer a stable, calibrated detector in a broad low-gradient region. Quote the active volume and calibration uncertainty.</td></tr><tr><th scope="row">Edge position</th><td>Prefer small projected width, known orientation and fine sampling. Verify alignment before comparing profiles.</td></tr></tbody></table>

## Key concepts { #concepts }

### Ion chamber { #concept-1 }

Traceable calibration and stable response support reference work. A finite collecting volume averages steep gradients.

### Solid-state detectors { #concept-2 }

Spatial resolution can be advantageous in small fields. Material response, orientation, and field-dependent perturbation still affect the measurement.

### Film { #concept-3 }

A planar measurement reveals spatial disagreement. Calibration, scanner position and orientation, and consistent handling govern the result.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>Two chambers disagree only near the field edge. How do you investigate?</summary><p>Align radiation centers, check effective points and repeat in both scan directions. Compare 20–80% widths and plateau values with a smaller detector. A direction-dependent offset suggests motion lag while symmetric broadening suggests averaging.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 79](/12.%20ABR%20Part%203%20Question%20Bank/#slide-79) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R3 Beam Data Rotation Discussion Guide · chamber response, commissioning and measurement systems

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=115">IAEA, Radiation Oncology Physics, FIG. 3.2, PDF p. 115</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>Why do detector ratios drift as field size decreases?</summary><p>The detector changes the local fluence and samples a finite volume. Use a detector- and field-specific output correction and compare an independent detector type.</p></details>
