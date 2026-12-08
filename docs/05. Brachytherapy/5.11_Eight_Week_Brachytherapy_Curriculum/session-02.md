# 5.2 TG-43U1, MBDCA, source exchange QA and well chambers

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

## Content Outline { #content-outline }

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#tg-43u1"><strong>I. Source dosimetry with TG-43U1</strong></a><ol role="list" style="list-style:none">
<li><a href="#figure-r5-86">a. Sealed-source construction</a></li>
<li><a href="#figure-r5-93">b. Radial dose functions</a></li>
<li><a href="#fig-tg43u1-fig1">c. Line-source geometry</a></li>
<li><a href="#fig-tg43u1-t12">d. Uncertainty in experimental and calculated dosimetry</a></li>
</ol></li>
<li><a href="#mbdca"><strong>II. Model-based dose calculation</strong></a><ol role="list" style="list-style:none">
<li><a href="#figure-r5-103">a. Materials in a brachytherapy calculation</a></li>
<li><a href="#fig-mppg13b-fig4">b. Checking a library applicator model</a></li>
<li><a href="#fig-mppg13a-t7">c. TPS source validation and dose calculation</a></li>
<li><a href="#fig-mppg13a-t8">d. Commissioning the treatment planning system</a></li>
</ol></li>
<li><a href="#source-exchange-qa"><strong>III. Source exchange QA</strong></a><ol role="list" style="list-style:none">
<li><a href="#source-exchange-qa-topic-1">a. Tests and tolerances</a></li>
<li><a href="#source-exchange-qa-topic-2">b. Air Kerma Strength measurement and calibrations for LDR and HDR sources</a></li>
</ol></li>
<li><a href="#well-chambers"><strong>IV. Well-chamber measurements</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-r5-slide-70">a. Inside a well chamber</a></li>
</ol></li>
</ol>

## Required Readings { #essential-readings }

<a download href="/assets/chapter-references/5-2-tg-43u1-mbdca-source-exchange-qa-and-well-chambers-765e8e.ris">Download reference library (.ris)</a>

- [AAPM TG-43U1 — Updated protocol for calculating dose in water](https://www.aapm.org/pubs/reports/detail.asp?docid=85)
- [AAPM TG-43 — Dose calculation for interstitial brachytherapy sources (section III)](https://www.aapm.org/pubs/reports/detail.asp?docid=50)
- [AAPM TG-186 — Model-based brachytherapy dose calculations](https://www.aapm.org/pubs/reports/detail.asp?docid=138)
- [Khan, Chapter 15.2](https://search.worldcat.org/isbn/9781451182453)
- [AAPM TG-40 — Comprehensive quality assurance in radiation oncology (afterloader section)](https://www.aapm.org/pubs/reports/detail.asp?docid=45)
- [AAPM TG-56 — Code of practice for brachytherapy physics](https://www.aapm.org/pubs/reports/detail.asp?docid=58)
- [AAPM TG-59 — HDR brachytherapy treatment delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60)

## Recommended Readings { #additional-readings }

- [AAPM TG-181 — Selecting, calibrating and testing radionuclide calibrators](https://www.aapm.org/pubs/reports/detail.asp?docid=137)
- [AAPM report: Third‐party brachytherapy source calibrations and physicist responsibilities](https://doi.org/10.1118/1.2959723)

## Suggested Practicum: { #practicum }

- Complete TG-43 1D and 2D calculation exercises
- Perform one source exchange (this will happen at some point during the rotation, not necessarily this week)

<small>Source: Brachytherapy Rotation Schedule v3, plan / assignment.</small>


<span id="study-notes"></span>

## I. Source dosimetry with TG-43U1 { #tg-43u1 }

- All terms in equation, definitions, where/how to find values, units, typical values
- Where does consensus data come from
- Uncertainty in TG 43
- Why AKS instead of Activity? (TG43 U1, appendix E)
- Differences between the original and the U1 protocols

Use the transverse reference point to locate the calculation point in the TG-43 coordinate system.

<figure class="chapter-figure" id="figure-r5-86"><figcaption><strong>a. Sealed-source construction.</strong> Compare the active material, capsule and end welds across the source models. <small>R5 Reading Notes, slide 86. </small></figcaption><a href="/assets/brachy-study/slide-figures/r5-086.png" aria-label="Enlarge Sealed-source construction"><img src="/assets/brachy-study/slide-figures/r5-086.png" loading="lazy" alt="Sealed-source construction"></a></figure>

<figure class="chapter-figure" id="figure-r5-93"><figcaption><strong>b. Radial dose functions.</strong> Compare the curves at the same distance from the source. The radial dose function describes attenuation and scatter after the geometry term is accounted for. <small>R5 Reading Notes, slide 93. Figure credited on the slide to P. Ramachandran, World Journal of Radiology 9 (2017), pp. 148–154.</small></figcaption><a href="/assets/brachy-study/slide-figures/r5-093.png" aria-label="Enlarge Radial dose functions"><img src="/assets/brachy-study/slide-figures/r5-093.png" loading="lazy" alt="Radial dose functions"></a></figure>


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

<figure id="fig-tg43u1-fig1" class="chapter-figure"><figcaption><strong>c. Line-source geometry.</strong> The distance and polar angle specify the calculation point. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">Rivard et al., TG-43U1, Figure 1, p. 637</a>.</small></figcaption><a href="/assets/brachy-study/tg43u1-fig1.png"><img src="/assets/brachy-study/tg43u1-fig1.png" alt="TG-43 line-source coordinate system"></a></figure>

<figure id="fig-tg43u1-t12" class="source-table"><figcaption><strong>d. Uncertainty in experimental and calculated dosimetry</strong><br>Compare the Type A and Type B columns, and distinguish the TLD measurements from the Monte Carlo calculations.</figcaption><a href="/assets/brachy-study/tg43u1-t12.png" aria-label="Open full-size AAPM TG-43U1 (2004), Table XII"><img loading="lazy" src="/assets/brachy-study/tg43u1-t12.png" alt="Uncertainty in experimental and calculated dosimetry, Table XII from AAPM TG-43U1 (2004)"></a><p>Rivard et al. <a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">AAPM TG-43U1 (2004)</a>, Table XII, p. 648. <a href="/assets/brachy-study/tg43u1-t12.png">View full size</a></p></figure>

## II. Model-based dose calculation { #mbdca }

- Magnitude of differences between TG 43 and MBDCA
- How to implement MBDCA in clinic

TG-43 assumes a water medium and reference scatter conditions. A model-based algorithm can use patient materials, applicator shielding and finite scatter. The size and direction of the difference depend on geometry and reporting medium. Commission against benchmark cases, then compare paired clinical calculations with identical dwell positions and times.

<figure class="chapter-figure" id="figure-r5-103"><figcaption><strong>a. Materials in a brachytherapy calculation.</strong> Identify the applicator and air on the slide images, then consider which materials the water-based calculation represents as water. <small>R5 Reading Notes, slide 103. </small></figcaption><a href="/assets/brachy-study/slide-figures/r5-103.png" aria-label="Enlarge Materials in a brachytherapy calculation"><img src="/assets/brachy-study/slide-figures/r5-103.png" loading="lazy" alt="Materials in a brachytherapy calculation"></a></figure>

<figure id="fig-mppg13b-fig4" class="chapter-figure atlas-figure"><figcaption><strong>b. Checking a library applicator model.</strong> Follow the modeled source path through the image of the cylinder. Agreement at the body of the cylinder alone cannot establish the location of the most distal dwell. <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Figure 4, p. 8</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption><a href="/assets/brachy-study/mppg13b-fig4.jpg" aria-label="Enlarge Checking a library applicator model"><img loading="lazy" src="/assets/brachy-study/mppg13b-fig4.jpg" alt="Checking a library applicator model"></a></figure>

<figure id="fig-mppg13a-t7" class="source-table"><figcaption><strong>c. TPS source validation and dose calculation</strong><br>Distinguish checks performed at commissioning from those repeated after source exchange.</figcaption><a href="/assets/brachy-study/mppg13a-t7.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 7"><img loading="lazy" src="/assets/brachy-study/mppg13a-t7.png" alt="TPS source validation and dose calculation, Table 7 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 7, p. 14. <a href="/assets/brachy-study/mppg13a-t7.png">View full size</a></p></figure>

<figure id="fig-mppg13a-t8" class="chapter-figure atlas-figure"><figcaption><strong>d. Commissioning the treatment planning system.</strong> Locate the tests of applicator geometry, source position and data transfer. Explain why an end-to-end dry run complements isolated component tests. <small><a href="https://doi.org/10.1002/acm2.13829">Richardson et al., AAPM MPPG 13.a, Part A (2023), Table 8, printed p. 15</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption><a href="/assets/brachy-study/mppg13a-t8.png" aria-label="Enlarge Commissioning the treatment planning system"><img loading="lazy" src="/assets/brachy-study/mppg13a-t8.png" alt="Commissioning the treatment planning system"></a></figure>

## III. Source exchange QA { #source-exchange-qa }

- <span id="source-exchange-qa-topic-1">a. Tests and tolerances</span>
- <span id="source-exchange-qa-topic-2">b. Air Kerma Strength measurement and calibrations for LDR and HDR sources</span>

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

## IV. Well-chamber measurements { #well-chambers }

- HDR 1000 Plus well chamber design and materials
- Well chambers vs. nuc med dose calibrators

The well surrounds the inserted source with a sensitive gas volume. The insert fixes geometry, and the electrode collects ionization charge. Use the HDR 1000 Plus manual to identify the electrode and wall materials in the specific chamber. A brachytherapy chamber measures source strength using a traceable calibration; a nuclear medicine dose calibrator reports activity for a selected radionuclide and container geometry.

<section class="rotation-notes"><h3>From source assay to dose</h3><div class="notes-spread"><table><thead><tr><th scope="col">Quantity</th><th scope="col">Role in the calculation</th></tr></thead><tbody><tr><th scope="row">Air-kerma strength</th><td>Describes source output. Compare the well-chamber assay and the certificate at the same reference time.</td></tr><tr><th scope="row">TG-43U1</th><td>Calculates dose using source-specific data in a water reference geometry.</td></tr><tr><th scope="row">Model-based calculation</th><td>Accounts for material composition, applicator geometry and scatter conditions.</td></tr></tbody></table><figure id="fig-r5-slide-70" class="chapter-figure"><figcaption><strong>a. Inside a well chamber.</strong> Follow the source insert into the chamber and locate the collecting electrode. <small>R5 Reading Notes, slide 70.</small></figcaption><a href="/assets/brachy-study/r5-slide-70.png" aria-label="Enlarge Inside a well chamber"><img loading="lazy" src="/assets/brachy-study/r5-slide-70.png" alt="Inside a well chamber"></a></figure></div></section>


- Well chambers vs. nuc med dose calibrators

## Clinical discussion

### Radiation safety summary

- Reconcile the certificate, independent source-strength measurement and console entry at a common reference time.

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=50">TG-43 (1995)</a></th><td>Interpret the geometry, radial dose and anisotropy terms of the original interstitial-source formalism.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">TG-43U1</a></th><td>Calculate dose rate in water from source strength and the data for a specified source model.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=84">TG-43U1 Supplement 1</a></th><td>Select the consensus dataset for the exact low-energy seed model under review.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=167">TG-43U1 Supplement 2</a></th><td>Use the updated joint AAPM/GEC-ESTRO consensus data for a source model covered by Supplement 2.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=123">TG-138</a></th><td>Construct a dosimetric uncertainty budget and distinguish standard uncertainty from an expanded uncertainty.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=138">TG-186</a></th><td>Explain how source environment, material composition and dose-reporting medium affect a model-based calculation.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=45">TG-40</a></th><td>Recognize how a historical afterloader QA program separated checks by frequency and purpose.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=58">TG-56</a></th><td>Explain how calibration traceability and independent verification enter the source-strength record.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">TG-59</a></th><td>Explain how treatment-specific checks complement machine QA when a service returns an afterloader to use.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=137">TG-181</a></th><td>Distinguish activity measurement in a radionuclide calibrator from HDR air-kerma strength measurement in a calibrated brachytherapy well chamber.</td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.13829">MPPG 13.a A</a></th><td>Distinguish TPS commissioning from routine source-strength updates.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Supplied course files · Week 2**

<ul>
<li><a href="/assets/brachy-readings/week-2-brachy-dose-calc-assignment.docx">Week 2 - Brachy Dose Calc Assignment.docx</a></li>
<li><a href="/assets/brachy-readings/week-2-dose-calc-for-photon-emitting-brachy-sources-over-50kev.pdf">Week 2 - Dose calc for photon-emitting brachy sources over 50keV.pdf</a></li>
<li><a href="/assets/brachy-readings/week-2-tg-138-dose-analysis-for-photon-emitting-brachytherapy-sources.pdf">Week 2 - TG 138_dose analysis for photon emitting brachytherapy sources.pdf</a></li>
<li><a href="/assets/brachy-readings/week-2-tg-181-dose-calibrators.pdf">Week 2 - TG 181 dose calibrators.pdf</a> — Selecting, calibrating and testing radionuclide calibrators</li>
<li><a href="/assets/brachy-readings/week-2-tg-186-model-based-brachy-dose-calc.pdf">Week 2 - TG 186_ model-based brachy dose calc.pdf</a></li>
<li><a href="/assets/brachy-readings/week-2-tg-372-2023-mbdca.pdf">Week 2 - TG 372 (2023) MBDCA.pdf</a> — Commissioning model-based brachytherapy dose algorithms</li>
<li><a href="/assets/brachy-readings/week-2-tg-40-comprehensive-qa-for-radiation-oncology.pdf">Week 2 - TG 40 - Comprehensive QA for Radiation Oncology.pdf</a> — Comprehensive quality assurance in radiation oncology</li>
<li><a href="/assets/brachy-readings/week-2-tg-43-1995-dosimetry-of-interstitial-brachytherapy-sources.pdf">Week 2 - TG 43 (1995)_dosimetry of interstitial brachytherapy sources.pdf</a> — Original interstitial-source dose formalism</li>
<li><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf">Week 2 - TG 43 (2004)_revised protocol for brachytherapy dose calculations.pdf</a> — Updated TG-43 dose calculation protocol</li>
<li><a href="/assets/brachy-readings/week-2-tg-43-2005-dose-specification-for-pd103-and-i125.pdf">Week 2 - TG 43 (2005)_dose specification for Pd103 and I125.pdf</a> — Impact on dose specification for Pd-103 and I-125</li>
<li><a href="/assets/brachy-readings/week-2-tg-43-2007-supplement-to-2004-protocol.pdf">Week 2 - TG 43 (2007)_supplement to 2004 protocol.pdf</a> — First supplement of low-energy source datasets</li>
<li><a href="/assets/brachy-readings/week-2-tg-43-2017-u1-supplement-2.pdf">Week 2 - TG 43 (2017) U1 supplement 2.pdf</a> — Second supplement of low-energy source datasets</li>
<li><a href="/assets/brachy-readings/week-2-tg-56-code-of-practice-for-brachytherapy-physics.pdf">Week 2 - TG 56_code of practice for brachytherapy physics.pdf</a></li>
<li><a href="/assets/brachy-readings/week-2-third-party-brachytherapy-source-calibrations-and-physicist-responsibilities-report-of.pdf">Week 2 - Third‐party brachytherapy source calibrations and physicist responsibilities  Report of.pdf</a></li>
</ul>

**Supporting files**

<ul>
<li>HDR library cases <small>(XLSX)</small></li>
<li>Khan · Treatment planning <small>(PDF)</small></li>
<li>Sample brachytherapy case log <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplemental teaching materials (11)</summary><p></p><ul><li>AAPM TG-43U1 · Revised dosimetry protocol<small>TG 43 (2004)_revised protocol for brachytherapy dose calculations.pdf</small></li><li>AAPM TG-43 · Original 1995 protocol<small>TG 43 (1995)_dosimetry of interstitial brachytherapy sources.pdf</small></li><li>TG-43U1 Supplement 1 · 2007<small>TG 43 (2007)_supplement to 2004 protocol.pdf</small></li><li>TG-43U1 Supplement 2 · 2017<small>TG 43 (2017) U1 supplement 2.pdf</small></li><li>Pd-103 and I-125 implant dose specification · 2005<small>TG 43 (2005)_dose specification for Pd103 and I125.pdf</small></li><li>AAPM TG-186 · Model-based dose calculations<small>TG 186_ model-based brachy dose calc.pdf</small></li><li>AAPM TG-138 · Dosimetric uncertainties<small>TG 138_dose analysis for photon emitting brachytherapy sources.pdf</small></li><li>Third-party source calibrations and physicist responsibilities<small>Third‐party brachytherapy source calibrations and physicist responsibilities  Report of.pdf</small></li><li>Brachytherapy dose calculation assignment<small>Brachy Dose Calc Assignment.docx</small></li><li>Megan’s notes · Brachytherapy Dosimetry<small>Brachytherapy Dosimetry.pdf</small></li><li>Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 1<small>MPHY606_class8_2022_brachydosecalc1_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Check the applicator and transfer tube](session-03.md#fig-mppg13a-t5) · [Figure and table index](../index.md#figure-index) · [5.1 Afterloader QA](session-01.md#study-notes)

- [TG-43 Dosimetry Formulism](../5.1.%20TG-43%20Dosimetry%20Formulism/index.md)
- [Source exchange and independent verification](../5.3.%20Source%20Exchange/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.2-cards)
- [❓ ABR Part 2 Question Bank](/05.%20Brachytherapy/Flashcards/#5.2-questions)

## Source questions and exercises { #questions-for-understanding }

<div data-prompt><p class="card-context">From exposure to TG-43</p><h3>What was wrong with the old way?</h3><details><summary>Show answer</summary><p>The old way is based on exposure (measured in air) What we care about is dose (in tissue)</p></details><p class="card-source"><small>R5 Reading Notes, slide 85</small></p></div>
<div data-prompt><p class="card-context">TG 43 – Geometry Function, G</p><h3>Why is this separate from g or F?</h3><details><summary>Show answer</summary><p>So we can interpolate more accurately</p></details><p class="card-source"><small>R5 Reading Notes, slide 96</small></p></div>
<div data-prompt><p class="card-context">TG 43</p><h3>When do you use 1D vs 2D?</h3><details><summary>Show answer</summary><p>2D when you know the source orientation during the delivery of the dose (in HDR, the source has a fixed orientation during the entire dose delivery) 1D when you don’t know the source orientation. (In prostate seed implants, the seed orientation at time of placement is known, but the seeds move around over the delivery time (months))</p></details><p class="card-source"><small>R5 Reading Notes, slide 101</small></p></div>
<div data-prompt><p class="card-context">TG 43: Consensus data</p><h3>What is consensus data?</h3><details><summary>Show answer</summary><p>Averages of measurement and Monte Carlo data published in the literature</p></details><p class="card-source"><small>R5 Reading Notes, slide 102</small></p></div>

[QUIZ 8- TG43_TG186_Dose_Algorithms](/01.%20Therapy%20Physics%20Basics/QUIZZES/QUIZ%208-%20TG43_TG186_Dose_Algorithms.pdf)
