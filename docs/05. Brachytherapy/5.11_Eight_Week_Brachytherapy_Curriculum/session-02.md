# 5.2 TG-43U1, MBDCA, source exchange QA and well chambers

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

## Content Outline { #content-outline }

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#tg-43u1"><strong>1. Source dosimetry with TG-43U1</strong></a><ol role="list" style="list-style:none">
<li><a href="#figure-r5-86">1.1 Sealed-source construction</a></li>
<li><a href="#figure-r5-93">1.2 Radial dose functions</a></li>
<li><a href="#fig-tg43u1-fig1">1.3 Line-source geometry</a></li>
<li><a href="#fig-tg43u1-t12">1.4 Uncertainty in experimental and calculated dosimetry</a></li>
</ol></li>
<li><a href="#mbdca"><strong>2. Model-based dose calculation</strong></a><ol role="list" style="list-style:none">
<li><a href="#figure-r5-103">2.1 Materials in a brachytherapy calculation</a></li>
<li><a href="#fig-mppg13b-fig4">2.2 Checking a library applicator model</a></li>
<li><a href="#fig-mppg13a-t7">2.3 TPS source validation and dose calculation</a></li>
<li><a href="#fig-mppg13a-t8">2.4 Commissioning the treatment planning system</a></li>
</ol></li>
<li><a href="#source-exchange-qa"><strong>3. Source exchange QA</strong></a><ol role="list" style="list-style:none">
<li><a href="#source-exchange-qa-topic-1">3.1 Tests and tolerances</a></li>
<li><a href="#source-exchange-qa-topic-2">3.2 Air Kerma Strength measurement and calibrations for LDR and HDR sources</a></li>
</ol></li>
<li><a href="#well-chambers"><strong>4. Well-chamber measurements</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-r5-slide-70">4.1 Inside a well chamber</a></li>
</ol></li>
</ol>

## Required Readings { #essential-readings }

- [TG 43 U1 (2004)](https://drive.google.com/file/d/1xmIA2nzX7L01fXTPKXXF-ipQzm3JT-Ci/view?usp=drivesdk)
- [TG 43 original (1995) (section III only)](https://drive.google.com/file/d/1mT4Z1zOw-yx5JomQaOHyMWOtvDshxuwV/view?usp=drivesdk)
- [TG 186 MBDCA](https://drive.google.com/file/d/1s4e_wsgFUIo7pO9UX9PHSsFg0CoLIOmK/view?usp=drivesdk)
- Khan, Chapter 15.2
- [TG 40 – Comprehensive QA for Rad Onc (afterloader section only)](https://drive.google.com/file/d/1eyxNge99ifJ2ApykHF6_T4ZrtjKW8o9N/view?usp=drivesdk)
- [TG 56 – Brachy code of practice](https://drive.google.com/file/d/1PkvCTe33i1Dncs4p38VOqz9bUpW-kerq/view?usp=drivesdk)
- [TG 59 – HDR treatment delivery](https://drive.google.com/file/d/1DlbzLzBVq2wJBIFyck-NuM1ez8vKjQHO/view?usp=drivesdk)

## Recommended Readings { #additional-readings }

- [TG 181 – dose calibrators](https://drive.google.com/file/d/1JdoblKQ314x_LvyiqGBUWGL9b8Ks-B2R/view?usp=drivesdk)
- [AAPM report: Third‐party brachytherapy source calibrations and physicist responsibilities](https://drive.google.com/file/d/1iZUZ1XVIbqNFRHtLtP6k6wUC_MOuMERu/view?usp=drivesdk)

## Practicum

- Complete TG-43 1D and 2D calculation exercises

- Perform one source exchange when scheduled.

<span id="study-notes"></span>

## 1. Source dosimetry with TG-43U1 { #tg-43u1 }

- All terms in equation, definitions, where/how to find values, units, typical values
- Where does consensus data come from
- Uncertainty in TG 43
- Why AKS instead of Activity? (TG43 U1, appendix E)
- Differences between the original and the U1 protocols

Use the transverse reference point to locate the calculation point in the TG-43 coordinate system.

<figure class="chapter-figure" id="figure-r5-86"><figcaption><strong>1.1 Sealed-source construction.</strong> Compare the active material, capsule and end welds across the source models. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 86</a>. </small></figcaption><a href="/assets/brachy-study/slide-figures/r5-086.png" aria-label="Enlarge Sealed-source construction"><img src="/assets/brachy-study/slide-figures/r5-086.png" loading="lazy" alt="Sealed-source construction"></a></figure>

<figure class="chapter-figure" id="figure-r5-93"><figcaption><strong>1.2 Radial dose functions.</strong> Compare the curves at the same distance from the source. The radial dose function describes attenuation and scatter after the geometry term is accounted for. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 93</a>. Figure credited on the slide to P. Ramachandran, World Journal of Radiology 9 (2017), pp. 148–154.</small></figcaption><a href="/assets/brachy-study/slide-figures/r5-093.png" aria-label="Enlarge Radial dose functions"><img src="/assets/brachy-study/slide-figures/r5-093.png" loading="lazy" alt="Radial dose functions"></a></figure>


<details markdown="1">
<summary>Detailed study notes</summary>

At the transverse reference point the normalized geometry ratio, radial dose function and anisotropy function equal one. Air-kerma strength characterizes source output and accounts for differences in encapsulation and photon yield that activity alone misses.

Ḋ(r, θ) = Sₖ Λ × \[Gᴸ(r, θ) / Gᴸ(r₀, θ₀)\] × gᴸ(r) × F(r, θ)

| Term | What it represents |
|----|----|
| Sₖ | Air-kerma strength in U, at the reference time for the calculation. |
| Λ | Dose-rate constant in cGy/h/U at the reference point in water. |
| Gᴸ ratio | Relative geometric falloff for the line-source approximation. |
| gᴸ(r) | Radial dose function accounting for attenuation and scatter in water after removing geometric falloff. |
| F(r, θ) | Anisotropy function describing angular variation for the source model. |

- Reference point: r₀ = 1 cm and θ₀ = 90° from the source axis. By normalization, the geometry ratio, radial dose function, and 2D anisotropy function equal one there.

- Unit check: At the reference point, Sₖ × Λ gives cGy/h. For an HDR dwell of fixed strength, multiplying dose rate by time in hours gives dose in cGy.

- Superposition: At a point, add the contributions from individual dwell positions or sources.

- Model specificity: Use the dataset for the actual radionuclide and source design. Geometry, encapsulation, and active length influence the tabulated parameters.

- Water assumption: TG-43 calculations use a water reference medium. Model-based methods can account for effects such as air, shielding, and finite patient boundaries, subject to validation and commissioning.

| Choice | Geometry | Angular correction |
|----|----|----|
| 1D | Use the geometry convention supplied with the dataset. | Use the distance-dependent 1D anisotropy function for that model. |
| 2D | Use the line-source geometry factor when the dataset is line-source based. | Use F(r, θ) for the calculation point. |

- Worked reference-point check: For an illustrative Sₖ of 10 U and Λ of 1 cGy/h/U, the reference rate is 10 cGy/h. A fixed-strength dwell of 0.1 h contributes 1 cGy at that point.

- Dataset consistency: Keep Λ, active length, geometry convention, radial dose function, and anisotropy data from the same source model. Verify interpolation and any permitted extrapolation against the applicable report.

- High-energy HDR: AAPM Report 229 supplies TG-43–based recommendations and datasets for high-energy sources, including Ir-192. The original TG-43U1 consensus tables are chiefly low-energy examples.

- Model-based comparison: Keep the same dwell configuration when comparing algorithms. Identify air, shielding, finite scatter, material assignment, and dose reporting convention as potential contributors to differences.

</details>

<figure id="fig-tg43u1-fig1" class="chapter-figure"><figcaption><strong>1.3 Line-source geometry.</strong> The distance and polar angle specify the calculation point. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">Rivard et al., TG-43U1, Figure 1, p. 637</a>.</small></figcaption><a href="/assets/brachy-study/tg43u1-fig1.png"><img src="/assets/brachy-study/tg43u1-fig1.png" alt="TG-43 line-source coordinate system"></a></figure>

<figure id="fig-tg43u1-t12" class="source-table"><figcaption><strong>1.4 Uncertainty in experimental and calculated dosimetry</strong><br>Compare the Type A and Type B columns, and distinguish the TLD measurements from the Monte Carlo calculations.</figcaption><a href="/assets/brachy-study/tg43u1-t12.png" aria-label="Open full-size AAPM TG-43U1 (2004), Table XII"><img loading="lazy" src="/assets/brachy-study/tg43u1-t12.png" alt="Uncertainty in experimental and calculated dosimetry, Table XII from AAPM TG-43U1 (2004)"></a><p>Rivard et al. <a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">AAPM TG-43U1 (2004)</a>, Table XII, p. 648. <a href="/assets/brachy-study/tg43u1-t12.png">View full size</a></p></figure>

## 2. Model-based dose calculation { #mbdca }

- Magnitude of differences between TG 43 and MBDCA
- How to implement MBDCA in clinic

TG-43 assumes a water medium and reference scatter conditions. A model-based algorithm can use patient materials, applicator shielding and finite scatter. The size and direction of the difference depend on geometry and reporting medium. Commission against benchmark cases, then compare paired clinical calculations with identical dwell positions and times.

<figure class="chapter-figure" id="figure-r5-103"><figcaption><strong>2.1 Materials in a brachytherapy calculation.</strong> Identify the applicator and air on the slide images, then consider which materials the water-based calculation represents as water. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 103</a>. </small></figcaption><a href="/assets/brachy-study/slide-figures/r5-103.png" aria-label="Enlarge Materials in a brachytherapy calculation"><img src="/assets/brachy-study/slide-figures/r5-103.png" loading="lazy" alt="Materials in a brachytherapy calculation"></a></figure>

<figure id="fig-mppg13b-fig4" class="chapter-figure atlas-figure"><figcaption><strong>2.2 Checking a library applicator model.</strong> Follow the modeled source path through the image of the cylinder. Agreement at the body of the cylinder alone cannot establish the location of the most distal dwell. <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Figure 4, p. 8</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption><a href="/assets/brachy-study/mppg13b-fig4.jpg" aria-label="Enlarge Checking a library applicator model"><img loading="lazy" src="/assets/brachy-study/mppg13b-fig4.jpg" alt="Checking a library applicator model"></a></figure>

<figure id="fig-mppg13a-t7" class="source-table"><figcaption><strong>2.3 TPS source validation and dose calculation</strong><br>Distinguish checks performed at commissioning from those repeated after source exchange.</figcaption><a href="/assets/brachy-study/mppg13a-t7.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 7"><img loading="lazy" src="/assets/brachy-study/mppg13a-t7.png" alt="TPS source validation and dose calculation, Table 7 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 7, p. 14. <a href="/assets/brachy-study/mppg13a-t7.png">View full size</a></p></figure>

<figure id="fig-mppg13a-t8" class="chapter-figure atlas-figure"><figcaption><strong>2.4 Commissioning the treatment planning system.</strong> Locate the tests of applicator geometry, source position and data transfer. Explain why an end-to-end dry run complements isolated component tests. <small><a href="https://doi.org/10.1002/acm2.13829">Richardson et al., AAPM MPPG 13.a, Part A (2023), Table 8, printed p. 15</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption><a href="/assets/brachy-study/mppg13a-t8.png" aria-label="Enlarge Commissioning the treatment planning system"><img loading="lazy" src="/assets/brachy-study/mppg13a-t8.png" alt="Commissioning the treatment planning system"></a></figure>

## 3. Source exchange QA { #source-exchange-qa }

- <span id="source-exchange-qa-topic-1">3.1 Tests and tolerances</span>
- <span id="source-exchange-qa-topic-2">3.2 Air Kerma Strength measurement and calibrations for LDR and HDR sources</span>

Compare the certificate and well-chamber assay at the same reference time. Record the source model, insert, position of maximum response, chamber calibration and independent check before clinical release. Coordinate the exchange when the source is available.

<details markdown="1">
<summary>Detailed study notes</summary>

[Review the source-exchange rows in MPPG 13.a Table 4](session-01.md#daily-qa).

- A source exchange changes the physical source and the source data used by the planning and delivery systems.

- The source certificate, radionuclide, source model, serial or lot identifier, calibration date, reference date/time, and stated strength must be reconciled with the unit configuration and written records.

- Decay correction should be independently checked using the correct half-life and reference time.

- The exchange procedure also tests source-position accuracy, timer behavior, transfer path, applicator/connector fit, safety interlocks, and radiation survey response according to the current manufacturer and institutional procedures.

- Well-chamber measurements depend on the chamber, insert, electrometer, setup geometry, calibration coefficient, environmental corrections when applicable, and correct reference position.

- A well chamber used for brachytherapy source measurements should not be conflated with a radionuclide dose calibrator used to assay nuclear-medicine doses.

- Independent measurements and review help identify transcription, timing, geometry, and equipment errors.

- The applicable acceptance limits are the current guideline and local procedure, not a generic value from an old checklist.

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-40, Comprehensive QA for Radiation Oncology](https://www.aapm.org/pubs/reports/detail.asp?docid=45) · [AAPM TG-56, Code of Practice for Brachytherapy Physics](https://www.aapm.org/pubs/reports/detail.asp?docid=58)

</details>

## 4. Well-chamber measurements { #well-chambers }

- HDR 1000 Plus well chamber design and materials
- Well chambers vs. nuc med dose calibrators

The well surrounds the inserted source with a sensitive gas volume. The insert fixes geometry, and the electrode collects ionization charge. Use the HDR 1000 Plus manual to identify the electrode and wall materials in the specific chamber. A brachytherapy chamber measures source strength using a traceable calibration; a nuclear medicine dose calibrator reports activity for a selected radionuclide and container geometry.

<section class="rotation-notes"><h3>From source assay to dose</h3><div class="notes-spread"><table><thead><tr><th scope="col">Quantity</th><th scope="col">Role in the calculation</th></tr></thead><tbody><tr><th scope="row">Air-kerma strength</th><td>Describes source output. Compare the well-chamber assay and the certificate at the same reference time.</td></tr><tr><th scope="row">TG-43U1</th><td>Calculates dose using source-specific data in a water reference geometry.</td></tr><tr><th scope="row">Model-based calculation</th><td>Accounts for material composition, applicator geometry and scatter conditions.</td></tr></tbody></table><figure id="fig-r5-slide-70" class="chapter-figure"><figcaption><strong>4.1 Inside a well chamber.</strong> Follow the source insert into the chamber and locate the collecting electrode. <small>Brook Byrd, R5 Reading Notes, slide 70.</small></figcaption><a href="/assets/brachy-study/r5-slide-70.png" aria-label="Enlarge Inside a well chamber"><img loading="lazy" src="/assets/brachy-study/r5-slide-70.png" alt="Inside a well chamber"></a></figure></div></section>


- Well chambers vs. nuc med dose calibrators

## Clinical discussion

### Radiation safety summary

- Reconcile the certificate, independent source-strength measurement and console entry at a common reference time.

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th><th scope="col">Check your understanding</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=50">TG-43 (1995)</a></th><td>Interpret the geometry, radial dose and anisotropy terms of the original interstitial-source formalism.</td><td><details><summary>Practice task</summary>In §III, trace how the calculation moves from a reference-point dose rate to an off-axis point. Identify which term describes attenuation and scatter after geometry is factored out.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">TG-43U1</a></th><td>Calculate dose rate in water from source strength and the data for a specified source model.</td><td><details><summary>Practice task</summary>Use the reference point in Figure 1 (1 cm, 90°) to simplify the 2D equation to Sₖ × Λ. Then identify the additional inputs at a different radius and angle.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=84">TG-43U1 Supplement 1</a></th><td>Select the consensus dataset for the exact low-energy seed model under review.</td><td><details><summary>Practice task</summary>Locate a source model in the supplement and match its designation, dose-rate constant and radial dose data to the treatment planning system’s source record.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=167">TG-43U1 Supplement 2</a></th><td>Use the updated joint AAPM/GEC-ESTRO consensus data for a source model covered by Supplement 2.</td><td><details><summary>Practice task</summary>Choose a listed seed, record the source-model identifier and recompute a transverse-plane dose rate using its published data. Document the dataset version used.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=123">TG-138</a></th><td>Construct a dosimetric uncertainty budget and distinguish standard uncertainty from an expanded uncertainty.</td><td><details><summary>Practice task</summary>For two independent relative standard uncertainties of 3% and 4%, calculate the combined value (5%). State why correlation would require revisiting that calculation.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=138">TG-186</a></th><td>Explain how source environment, material composition and dose-reporting medium affect a model-based calculation.</td><td><details><summary>Practice task</summary>Compare TG-43 and model-based results for identical dwell positions and times. Inspect a point behind a shield. Identify the assigned applicator material and dose-reporting medium before interpreting the difference.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=45">TG-40</a></th><td>Recognize how a historical afterloader QA program separated checks by frequency and purpose.</td><td><details><summary>Practice task</summary>Use the remote-afterloader QA material to classify source positioning, timer and safety-system tests. Compare the historical schedule with current MPPG 13.a Part A, Table 4, for the department’s equipment.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=58">TG-56</a></th><td>Explain how calibration traceability and independent verification enter the source-strength record.</td><td><details><summary>Practice task</summary>Trace a new source from its certificate and local assay to its planning-system entry. Compare like units at a common date and time, and identify the records needed to investigate a disagreement.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">TG-59</a></th><td>Explain how treatment-specific checks complement machine QA when a service returns an afterloader to use.</td><td><details><summary>Practice task</summary>For a mock first case after source exchange, trace the strength and reference date through the approved plan and delivery console. Identify the independent check before exposure.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=137">TG-181</a></th><td>Distinguish activity measurement in a radionuclide calibrator from HDR air-kerma strength measurement in a calibrated brachytherapy well chamber.</td><td><details><summary>Practice task</summary>For the nuclear medicine calibrator in this supplemental reading, pair a long-lived check source with constancy and a decaying source series with linearity. Explain why a stable daily reading alone cannot demonstrate linearity.</details></td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.13829">MPPG 13.a A</a></th><td>Distinguish TPS commissioning from routine source-strength updates.</td><td><details><summary>Practice task</summary>Trace one dwell position from the TPS through data transfer and an end-to-end test. See Table 8.</details></td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Assigned to this chapter**

<ul>
<li><a href="https://docs.google.com/document/d/1-UT1g8APAoWqQNMLhLQNY41EE-YnST_h/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="Week 2 - Brachy Dose Calc Assignment.docx">Brachytherapy dose calculation assignment</a> <small>(DOCX)</small></li>
<li><a href="https://drive.google.com/file/d/1Q9WnY4UW2cQN8mHda9r88gJ9dZIuvyEC/view?usp=drivesdk" title="Week 2 - Dose calc for photon-emitting brachy sources over 50keV.pdf">Dose calculation for photon-emitting sources above 50 keV</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1sSlCzP44pyv785plJtx9RcBLHxThRWV2/view?usp=drivesdk" title="Week 2 - TG 138_dose analysis for photon emitting brachytherapy sources.pdf">TG-138 · Dosimetric uncertainty for photon-emitting sources</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1JdoblKQ314x_LvyiqGBUWGL9b8Ks-B2R/view?usp=drivesdk" title="Week 2 - TG 181 dose calibrators.pdf">TG-181 · Radionuclide dose calibrators</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1s4e_wsgFUIo7pO9UX9PHSsFg0CoLIOmK/view?usp=drivesdk" title="Week 2 - TG 186_ model-based brachy dose calc.pdf">TG-186 · Model-based brachytherapy dose calculation</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1xvWjYHoJLF6pKEarVfSiNUozUdp2fCXR/view?usp=drivesdk" title="Week 2 - TG 372 (2023) MBDCA.pdf">TG-372 · Model-based dose calculation</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1eyxNge99ifJ2ApykHF6_T4ZrtjKW8o9N/view?usp=drivesdk" title="Week 2 - TG 40 - Comprehensive QA for Radiation Oncology.pdf">TG-40 · Comprehensive QA for radiation oncology</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1-cLibLrN8Sqvp9aLUOZ4UbxwUcRWlj2a/view?usp=drivesdk" title="Week 2 - TG 43 (2005)_dose specification for Pd103 and I125.pdf">TG-43 · Dose specification for Pd-103 and I-125 (2005)</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1mT4Z1zOw-yx5JomQaOHyMWOtvDshxuwV/view?usp=drivesdk" title="Week 2 - TG 43 (1995)_dosimetry of interstitial brachytherapy sources.pdf">TG-43 · Original interstitial source dosimetry protocol (1995)</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1xmIA2nzX7L01fXTPKXXF-ipQzm3JT-Ci/view?usp=drivesdk" title="Week 2 - TG 43 (2004)_revised protocol for brachytherapy dose calculations.pdf">TG-43U1 · Revised dosimetry protocol (2004)</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1Z4Uh0fo78wEIY3yB5q7pUs71-t7AJcZN/view?usp=drivesdk" title="Week 2 - TG 43 (2007)_supplement to 2004 protocol.pdf">TG-43U1 · Supplement (2007)</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1vdw8ty5Y0h504u13G_2uB3IanMPPhu9h/view?usp=drivesdk" title="Week 2 - TG 43 (2017) U1 supplement 2.pdf">TG-43U1 · Supplement 2 (2017)</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1PkvCTe33i1Dncs4p38VOqz9bUpW-kerq/view?usp=drivesdk" title="Week 2 - TG 56_code of practice for brachytherapy physics.pdf">TG-56 · Code of practice for brachytherapy physics</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1iZUZ1XVIbqNFRHtLtP6k6wUC_MOuMERu/view?usp=drivesdk" title="Week 2 - Third‐party brachytherapy source calibrations and physicist responsibilities  Report of.pdf">Third-party source calibrations and physicist responsibilities</a> <small>(PDF)</small></li>
</ul>

**Supporting files**

<ul>
<li><a href="https://docs.google.com/spreadsheets/d/1DlmcEM4RU3mKu8XE-cBXV53xXickzpFc/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - HDR Library cases.xlsx">HDR library cases</a> <small>(XLSX)</small></li>
<li><a href="https://drive.google.com/file/d/1zyw57cSP3ftecWgt8FeE3z2ZlmFatck6/view?usp=drivesdk" title="_Khan - Tx Planning.pdf">Khan · Treatment planning</a> <small>(PDF)</small></li>
<li><a href="https://docs.google.com/spreadsheets/d/1ZbJJvUe8jeGVYnJS2CHQJBOujWWyNaik/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - Sample brachy cases log.xlsx">Sample brachytherapy case log</a> <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplied course files (11)</summary><p>These links open the supplied copies in Google Drive with their existing access settings.</p><ul><li><a href="https://drive.google.com/file/d/18FoGAzoyCmUy-BUr6LqU8pJ2D9LgQr5p/view?usp=drivesdk">AAPM TG-43U1 · Revised dosimetry protocol</a><small>TG 43 (2004)_revised protocol for brachytherapy dose calculations.pdf</small></li><li><a href="https://drive.google.com/file/d/1lDElaLJgjv7vNr3Wmd2gvIrL2XapFaxw/view?usp=drivesdk">AAPM TG-43 · Original 1995 protocol</a><small>TG 43 (1995)_dosimetry of interstitial brachytherapy sources.pdf</small></li><li><a href="https://drive.google.com/file/d/1pzeqArHWdwV9s9r0srzdP4VtClDFtSic/view?usp=drivesdk">TG-43U1 Supplement 1 · 2007</a><small>TG 43 (2007)_supplement to 2004 protocol.pdf</small></li><li><a href="https://drive.google.com/file/d/1gnfAf9euE0Z3R52GRRy70K1GBeiKuGea/view?usp=drivesdk">TG-43U1 Supplement 2 · 2017</a><small>TG 43 (2017) U1 supplement 2.pdf</small></li><li><a href="https://drive.google.com/file/d/10ZHRvQcwWZdeQylV_OwurmLyFAWEt15r/view?usp=drivesdk">Pd-103 and I-125 implant dose specification · 2005</a><small>TG 43 (2005)_dose specification for Pd103 and I125.pdf</small></li><li><a href="https://drive.google.com/file/d/1O0u285QnQROvbRlbcD6LLuii4iFrfN9W/view?usp=drivesdk">AAPM TG-186 · Model-based dose calculations</a><small>TG 186_ model-based brachy dose calc.pdf</small></li><li><a href="https://drive.google.com/file/d/1alikJBxhwfcZLqcqAmQ9aJ4f84kYWDgK/view?usp=drivesdk">AAPM TG-138 · Dosimetric uncertainties</a><small>TG 138_dose analysis for photon emitting brachytherapy sources.pdf</small></li><li><a href="https://drive.google.com/file/d/1rFIqf4tlWA_ujpWb9FWh6Ksg6Cokuj_8/view?usp=drivesdk">Third-party source calibrations and physicist responsibilities</a><small>Third‐party brachytherapy source calibrations and physicist responsibilities  Report of.pdf</small></li><li><a href="https://docs.google.com/document/d/1fAq2gMzwBroe_KlhqGWmwyv21JB6UQjb/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true">Brachytherapy dose calculation assignment</a><small>Brachy Dose Calc Assignment.docx</small></li><li><a href="https://drive.google.com/file/d/1pAJ277RzpBZp7npF7VK5PZrxoLuG3PXb/view?usp=drivesdk">Megan’s notes · Brachytherapy Dosimetry</a><small>Brachytherapy Dosimetry.pdf</small></li><li><a href="https://drive.google.com/file/d/14XnM-H5-FLiKvcbDgen5sGao-Zxbgz82/view?usp=drivesdk">Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 1</a><small>MPHY606_class8_2022_brachydosecalc1_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Check the applicator and transfer tube](session-03.md#fig-mppg13a-t5) · [Figure and table index](../index.md#figure-index) · [5.1 Afterloader QA](session-01.md#study-notes)

- [TG-43 Dosimetry Formulism](../5.1.%20TG-43%20Dosimetry%20Formulism/index.md)
- [Source exchange and independent verification](../5.3.%20Source%20Exchange/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.2-cards)
- [❓ ABR Part 2 Question Bank](/05.%20Brachytherapy/Flashcards/#5.2-questions)

## ABR-style practice questions { #questions-for-understanding }

<div data-prompt><p><strong>1. Which effects belong to the TG-43 radial dose function, and which geometric effect is accounted for separately?</strong></p><details><summary>Show answer and source</summary><p>The radial dose function accounts for attenuation and scatter. Geometric falloff is handled by the geometry function.</p><figure class="chapter-figure"><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 93</a> · <a href="/assets/brachy-study/review/5-2-1.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-2-1.png"><img loading="lazy" src="/assets/brachy-study/review/5-2-1.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 93"></a></figure></details></div>

<div data-prompt><p><strong>2. Why can a TG-43 calculation miss the effects of an applicator or an air cavity?</strong></p><details><summary>Show answer and source</summary><p>Its water-medium assumption omits the different material properties of the applicator and the air cavity.</p><figure class="chapter-figure"><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 103</a> · <a href="/assets/brachy-study/review/5-2-2.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-2-2.png"><img loading="lazy" src="/assets/brachy-study/review/5-2-2.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 103"></a></figure></details></div>

<div data-prompt><p><strong>3. Which position is checked in the well chamber during the source-exchange exercise?</strong></p><details><summary>Show answer and source</summary><p>The position of maximum chamber response, called the sweet spot.</p><figure class="chapter-figure"><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 68</a> · <a href="/assets/brachy-study/review/5-2-3.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-2-3.png"><img loading="lazy" src="/assets/brachy-study/review/5-2-3.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 68"></a></figure></details></div>
