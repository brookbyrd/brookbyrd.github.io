# 3.2 Reference dosimetry with TG-51

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">How do you convert a reading to dose to water?</a></li>
<li><a href="#comparison">Photon and electron beam quality</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-3-2.ris">Download reference library (.ris)</a>

- [AAPM TG-51 protocol](https://doi.org/10.1118/1.598691)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-142 — Medical accelerator QA](https://doi.org/10.1118/1.3190392)
- [AAPM TG-198 — Implementation of TG-142](https://doi.org/10.1002/mp.14992)
- [TG-51 photon addendum](https://www.aapm.org/pubs/reports/RPT_67_Addendum.pdf)
- [TG-51 electron addendum · literature search](https://pubmed.ncbi.nlm.nih.gov/?term=electron+addendum+TG-51)
- [AAPM TG-51 resources and historical context for TG-21](https://www.aapm.org/links/medphys/resources/TG51/)

## Suggested Practicum { #practicum }

Complete a reference dosimetry worksheet from test readings. Have a second reader trace each unit and independently recover the final cGy/MU.

## How do you convert a reading to dose to water? { #1-topic }

Use DᵂQ = M × ND,w × kQ. Track units from corrected charge through the reference calibration coefficient to absorbed dose. Confirm whether the electrometer calibration is separate. Measure water temperature and ambient pressure at the chamber location.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>For an illustrative corrected 20.0 nC, coefficient 0.050 Gy/nC and kQ 0.990, dose is 0.990 Gy. At 100 MU that is 0.990 cGy/MU at the reference depth. Transfer to a clinical normalization depth only with a consistent measured ratio.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Reference dosimetry measurement chain</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=363">IAEA, Radiation Oncology Physics, FIG. 9.4, PDF p. 363</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-154.webp"><img src="/assets/chapter-figures/figure-154.webp" loading="lazy" alt="Reference dosimetry measurement chain"></a></figure>

## Photon and electron beam quality { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Photons</th><td>Use the photon component of the percentage depth dose at 10 cm under protocol conditions. Account for contaminant electrons where required.</td></tr><tr><th scope="row">Electrons</th><td>Use the water depth at half maximum absorbed dose, R50. Convert from ionization depth if needed. Reference depth is 0.6 × R50 − 0.1 cm when R50 is expressed in cm of water.</td></tr></tbody></table>

## Key concepts { #concepts }

### Reference geometry { #concept-1 }

Document beam quality, field geometry, depth, chamber positioning, and the calibration certificate before collecting the reference readings.

### Corrections { #concept-2 }

Temperature–pressure accounts for air density in a vented chamber. Polarity and recombination account for collection effects. Apply beam-quality conversion using the applicable TG-51 protocol and addenda.

### QA baseline { #concept-3 }

Distinguish calibration traceability from routine output constancy. A same-day constancy reading cannot establish the absolute absorbed dose to water by itself.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>What if the absolute measurement changes but daily constancy is stable?</summary><p>Repeat the setup from scratch. Verify depth, SSD or SAD, humidity assumptions, units, temperature, pressure, bias, leakage, polarity and recombination. Compare another calibrated system and investigate before changing output.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 66](/12.%20ABR%20Part%203%20Question%20Bank/#slide-66) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

R3 Beam Data Rotation Discussion Guide · chamber response, commissioning and measurement systems

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=363">IAEA, Radiation Oncology Physics, FIG. 9.4, PDF p. 363</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>Explain the TG-51 absorbed dose equation.</summary><p>Dose to water equals corrected chamber reading times the absorbed-dose-to-water calibration coefficient times kQ. The coefficient links the chamber to a reference standard and kQ transfers it to clinical beam quality.</p></details>
