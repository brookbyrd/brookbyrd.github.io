# 5.2 TG-43U1, MBDCA, source exchange QA and well chambers

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

<span id="content-outline"></span>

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

<span id="study-notes"></span>

## I. Source dosimetry with TG-43U1 { #tg-43u1 }


The TG-43 reference point lies 1 cm from the source center on its transverse plane (θ = 90°). <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup>

<figure class="chapter-figure" id="figure-r5-86"><figcaption><strong>a. Sealed-source construction.</strong> <small>R5 Reading Notes, slide 86. </small> <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-086.png" aria-label="Enlarge Sealed-source construction"><img src="/assets/brachy-study/slide-figures/r5-086.png" loading="lazy" alt="Sealed-source construction"></a></figure>

<figure class="chapter-figure" id="figure-r5-93"><figcaption><strong>b. Radial dose functions.</strong> <small>R5 Reading Notes, slide 93. Figure credited on the slide to P. Ramachandran, World Journal of Radiology 9 (2017), pp. 148–154.</small> <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-093.png" aria-label="Enlarge Radial dose functions"><img src="/assets/brachy-study/slide-figures/r5-093.png" loading="lazy" alt="Radial dose functions"></a></figure>


<details markdown="1">
<summary>Detailed study notes</summary>

Ḋ(r, θ) = Sₖ Λ × \[Gᴸ(r, θ) / Gᴸ(r₀, θ₀)\] × gᴸ(r) × F(r, θ) <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup>
| Term | What it represents |
|----|----|
| Sₖ | Air-kerma strength in U, at the reference time for the calculation. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup> |
| Λ | Dose-rate constant in cGy/h/U at the reference point in water. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup> |
| Gᴸ ratio | Relative geometric falloff for the line-source approximation. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup> |
| gᴸ(r) | Radial dose function accounting for attenuation and scatter in water after removing geometric falloff. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup> |
| F(r, θ) | Anisotropy function describing angular variation for the source model. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup> |

Air-kerma strength multiplied by the dose-rate constant gives the dose rate in water at the reference point. Away from that point the normalized geometry factor, radial dose function and anisotropy function account for geometry, attenuation and scatter, and angular variation. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup>

The two-dimensional calculation retains the polar angle. The one-dimensional formalism uses an angularly averaged anisotropy function that varies with distance. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup>

TG-43 uses a water reference geometry. Model-based calculations can account for the composition and geometry of the patient and applicator. Interpreting the reported dose also requires knowing the medium in which dose was scored. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup>

TG-372 provides reference test cases for comparing a treatment planning system’s model-based dose distributions with reference Monte Carlo and vendor-specific calculations. <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup>

</details>

<figure id="fig-tg43u1-fig1" class="chapter-figure"><figcaption><strong>c. Line-source geometry.</strong> The distance and polar angle specify the calculation point. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">Rivard et al., TG-43U1, Figure 1, p. 637</a>.</small> <sup><a href="#source-9" aria-label="Reference 9">[9]</a></sup></figcaption><a href="/assets/brachy-study/tg43u1-fig1.png"><img src="/assets/brachy-study/tg43u1-fig1.png" alt="TG-43 line-source coordinate system"></a></figure>

<figure id="fig-tg43u1-t12" class="source-table"><figcaption><strong>d. Uncertainty in experimental and calculated dosimetry</strong> The table separates measurement and Monte Carlo uncertainty budgets. Its entries are reported for one standard deviation. <sup><a href="#source-28" aria-label="Reference 28">[28]</a></sup></figcaption><a href="/assets/brachy-study/tg43u1-t12.png" aria-label="Open full-size AAPM TG-43U1 (2004), Table XII"><img loading="lazy" src="/assets/brachy-study/tg43u1-t12.png" alt="Uncertainty in experimental and calculated dosimetry, Table XII from AAPM TG-43U1 (2004)"></a><p>Rivard et al. <a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">AAPM TG-43U1 (2004)</a>, Table XII, p. 648. <a href="/assets/brachy-study/tg43u1-t12.png">View full size</a></p></figure>

## II. Model-based dose calculation { #mbdca }


TG-43 specifies dose in water. A model-based calculation can represent tissue composition and applicator materials. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup>

<figure class="chapter-figure" id="figure-r5-103"><figcaption><strong>a. Materials in a brachytherapy calculation.</strong> <small>R5 Reading Notes, slide 103. </small> <sup><a href="#source-11" aria-label="Reference 11">[11]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-103.png" aria-label="Enlarge Materials in a brachytherapy calculation"><img src="/assets/brachy-study/slide-figures/r5-103.png" loading="lazy" alt="Materials in a brachytherapy calculation"></a></figure>

<figure id="fig-mppg13b-fig4" class="chapter-figure atlas-figure"><figcaption><strong>b. Checking a library applicator model.</strong> <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Figure 4, p. 8</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small> <sup><a href="#source-12" aria-label="Reference 12">[12]</a></sup></figcaption><a href="/assets/brachy-study/mppg13b-fig4.jpg" aria-label="Enlarge Checking a library applicator model"><img loading="lazy" src="/assets/brachy-study/mppg13b-fig4.jpg" alt="Checking a library applicator model"></a></figure>

<figure id="fig-mppg13a-t7" class="source-table"><figcaption><strong>c. TPS source validation and dose calculation</strong> <sup><a href="#source-13" aria-label="Reference 13">[13]</a></sup></figcaption><a href="/assets/brachy-study/mppg13a-t7.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 7"><img loading="lazy" src="/assets/brachy-study/mppg13a-t7.png" alt="TPS source validation and dose calculation, Table 7 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 7, p. 14. <a href="/assets/brachy-study/mppg13a-t7.png">View full size</a></p></figure>

<figure id="fig-mppg13a-t8" class="chapter-figure atlas-figure"><figcaption><strong>d. Commissioning the treatment planning system.</strong> <small><a href="https://doi.org/10.1002/acm2.13829">Richardson et al., AAPM MPPG 13.a, Part A (2023), Table 8, printed p. 15</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small> <sup><a href="#source-14" aria-label="Reference 14">[14]</a></sup></figcaption><a href="/assets/brachy-study/mppg13a-t8.png" aria-label="Enlarge Commissioning the treatment planning system"><img loading="lazy" src="/assets/brachy-study/mppg13a-t8.png" alt="Commissioning the treatment planning system"></a></figure>

## III. Source exchange QA { #source-exchange-qa }

- <span id="source-exchange-qa-topic-1">a. Tests and tolerances</span>
- <span id="source-exchange-qa-topic-2">b. Air Kerma Strength measurement and calibrations for LDR and HDR sources</span>

The independent source assay and the manufacturer’s calibration refer to a specified date and time. Decay correction puts the two strengths on a common time basis. <sup><a href="#source-15" aria-label="Reference 15">[15]</a></sup>

<details markdown="1">
<summary>Detailed study notes</summary>

A new HDR source has a manufacturer’s air-kerma strength and a calibration reference time. The physicist independently measures the source strength. Values measured at different times must refer to the same time for comparison. <sup><a href="#source-16" aria-label="Reference 16">[16]</a></sup>

A well chamber and source holder have a position of maximum response, often called the sweet spot. The position is specific to the chamber and holder combination. <sup><a href="#source-17" aria-label="Reference 17">[17]</a></sup>

Table 4 distinguishes treatment-day tests from tests at source exchange and after service. Source positioning and timer accuracy are checked on treatment days and at source exchange. Timer linearity is listed after service. <sup><a href="#source-18" aria-label="Reference 18">[18]</a></sup>

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-40, Comprehensive QA for Radiation Oncology](https://www.aapm.org/pubs/reports/detail.asp?docid=45) · [AAPM TG-56, Code of Practice for Brachytherapy Physics](https://www.aapm.org/pubs/reports/detail.asp?docid=58)

</details>

## IV. Well-chamber measurements { #well-chambers }


The source insert holds the source inside the chamber. The collecting electrode measures the charge produced by ionization of the gas. <sup><a href="#source-19" aria-label="Reference 19">[19]</a></sup>

<section class="rotation-notes"><h3>From source assay to dose</h3><div class="notes-spread"><table><thead><tr><th scope="col">Quantity</th><th scope="col">Role in the calculation</th></tr></thead><tbody><tr><th scope="row">Air-kerma strength</th><td>Describes source output. Compare the well-chamber assay and the certificate at the same reference time. <sup><a href="#source-16" aria-label="Reference 16">[16]</a></sup></td></tr><tr><th scope="row">TG-43U1</th><td>Calculates dose using source-specific data in a water reference geometry. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup></td></tr><tr><th scope="row">Model-based calculation</th><td>Accounts for material composition, applicator geometry and scatter conditions. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup></td></tr></tbody></table><figure class="chapter-figure" id="fig-r5-slide-70"><figcaption><strong>a. Inside a well chamber.</strong> <small>R5 Reading Notes, slide 70.</small> <sup><a href="#source-19" aria-label="Reference 19">[19]</a></sup></figcaption><a aria-label="Enlarge Inside a well chamber" href="/assets/brachy-study/r5-slide-70.png"><img alt="Inside a well chamber" loading="lazy" src="/assets/brachy-study/r5-slide-70.png"/></a></figure></div></section>



## Clinical discussion

### Radiation safety summary

A new HDR source has a manufacturer’s air-kerma strength and a calibration reference time. The physicist independently measures the source strength. Values measured at different times must refer to the same time for comparison. <sup><a href="#source-16" aria-label="Reference 16">[16]</a></sup>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=50">TG-43 (1995)</a></th><td>Source construction influences dose around a seed. The original formalism separates geometry from radial and angular dose dependence. <sup><a href="#source-20" aria-label="Reference 20">[20]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">TG-43U1</a></th><td>Air-kerma strength multiplied by the dose-rate constant gives the dose rate in water at the reference point. Away from that point the normalized geometry factor, radial dose function and anisotropy function account for geometry, attenuation and scatter, and angular variation. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=84">TG-43U1 Supplement 1</a></th><td>This supplement extends the consensus data to additional named low-energy source models. <sup><a href="#source-21" aria-label="Reference 21">[21]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=167">TG-43U1 Supplement 2</a></th><td>The AAPM/GEC-ESTRO supplement lists model-specific consensus datasets. The model designation identifies which data apply. <sup><a href="#source-22" aria-label="Reference 22">[22]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=123">TG-138</a></th><td>An uncertainty budget combines individual components. An expanded uncertainty includes a coverage factor, so the factor belongs with the reported uncertainty. <sup><a href="#source-23" aria-label="Reference 23">[23]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=138">TG-186</a></th><td>TG-43 uses a water reference geometry. Model-based calculations can account for the composition and geometry of the patient and applicator. Interpreting the reported dose also requires knowing the medium in which dose was scored. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=45">TG-40</a></th><td>The report includes brachytherapy source calibration among physics quality assurance activities. <sup><a href="#source-24" aria-label="Reference 24">[24]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=58">TG-56</a></th><td>TG-56 organizes quality assurance around program goals, equipment and clinical practice, including patient and staff safety. <sup><a href="#source-25" aria-label="Reference 25">[25]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">TG-59</a></th><td>The area monitor indicates whether radiation is present in the room. TG-59 describes a separate survey of the patient and room with a portable detector to confirm that the source has returned to shielded storage. <sup><a href="#source-26" aria-label="Reference 26">[26]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=137">TG-181</a></th><td>A radionuclide calibrator measures activity. This is a different quantity from the air-kerma strength measured in a brachytherapy source calibration. <sup><a href="#source-27" aria-label="Reference 27">[27]</a></sup></td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.13829">MPPG 13.a A</a></th><td>Table 4 distinguishes treatment-day tests from tests at source exchange and after service. Source positioning and timer accuracy are checked on treatment days and at source exchange. Timer linearity is listed after service. <sup><a href="#source-18" aria-label="Reference 18">[18]</a></sup></td></tr></tbody></table>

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

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1">R5 Reading Notes, slide 87</li>
<li id="source-2">R5 Reading Notes, slide 86</li>
<li id="source-3">R5 Reading Notes, slide 93</li>
<li id="source-4"><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf#page=5">AAPM TG-43U1, Eq. 1 and Figure 1, PDF p. 5</a></li>
<li id="source-5"><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf#page=5">AAPM TG-43U1, §III.A, PDF pp. 5–7</a></li>
<li id="source-6"><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf#page=7">AAPM TG-43U1, §III.B, PDF pp. 7–8</a></li>
<li id="source-7"><a href="/assets/brachy-readings/week-2-tg-186-model-based-brachy-dose-calc.pdf#page=1">AAPM TG-186, model-based dose calculation, PDF p. 1</a></li>
<li id="source-8"><a href="/assets/brachy-readings/week-2-tg-372-2023-mbdca.pdf#page=2">AAPM TG-372, commissioning test cases, PDF p. 2</a></li>
<li id="source-9"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">Rivard et al., TG-43U1, Figure 1, p. 637</a></li>
<li id="source-10"><a href="/assets/brachy-readings/week-2-tg-186-model-based-brachy-dose-calc.pdf#page=5">AAPM TG-186, model-based dose calculation in brachytherapy</a></li>
<li id="source-11">R5 Reading Notes, slide 103</li>
<li id="source-12"><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Figure 4, p. 8</a></li>
<li id="source-13"><a href="https://doi.org/10.1002/acm2.13829">Richardson et al. AAPM MPPG 13.a, HDR brachytherapy, Part A (2023) , Table 7, p. 14.</a></li>
<li id="source-14"><a href="https://doi.org/10.1002/acm2.13829">Richardson et al., AAPM MPPG 13.a, Part A (2023), Table 8, printed p. 15</a></li>
<li id="source-15">R5 Reading Notes, slides 68–70</li>
<li id="source-16"><a href="/assets/brachy-readings/week-1-mppg13-a-hdr-brachytherapy-part-a.pdf#page=11">AAPM MPPG 13.a Part A, §7.2, PDF pp. 11–12</a></li>
<li id="source-17"><a href="/assets/brachy-readings/week-1-mppg13-a-hdr-brachytherapy-part-a.pdf#page=12">AAPM MPPG 13.a Part A, §7.2, PDF p. 12</a></li>
<li id="source-18"><a href="/assets/brachy-readings/week-1-mppg13-a-hdr-brachytherapy-part-a.pdf#page=11">AAPM MPPG 13.a Part A, Table 4, PDF p. 11</a></li>
<li id="source-19">R5 Reading Notes, slide 70</li>
<li id="source-20"><a href="/assets/brachy-readings/week-2-tg-43-1995-dosimetry-of-interstitial-brachytherapy-sources.pdf#page=7">AAPM TG-43, original interstitial dosimetry protocol, PDF p. 7</a></li>
<li id="source-21"><a href="/assets/brachy-readings/week-2-tg-43-2007-supplement-to-2004-protocol.pdf#page=1">TG-43U1 Supplement 1, PDF p. 1</a></li>
<li id="source-22"><a href="/assets/brachy-readings/week-2-tg-43-2017-u1-supplement-2.pdf#page=2">TG-43U1 Supplement 2, PDF p. 2</a></li>
<li id="source-23"><a href="/assets/brachy-readings/week-2-tg-138-dose-analysis-for-photon-emitting-brachytherapy-sources.pdf#page=2">AAPM TG-138, uncertainty analysis, PDF pp. 2–3</a></li>
<li id="source-24"><a href="/assets/brachy-readings/week-2-tg-40-comprehensive-qa-for-radiation-oncology.pdf#page=4">AAPM TG-40, comprehensive quality assurance, PDF p. 4</a></li>
<li id="source-25"><a href="/assets/brachy-readings/week-2-tg-56-code-of-practice-for-brachytherapy-physics.pdf#page=1">AAPM TG-56, code of practice for brachytherapy physics, PDF pp. 1–2</a></li>
<li id="source-26"><a href="/assets/brachy-readings/week-1-tg-59-hdr-brachytherapy-treatment-delivery.pdf#page=19">AAPM TG-59, post-treatment quality assurance, PDF p. 19</a></li>
<li id="source-27"><a href="/assets/brachy-readings/week-2-tg-181-dose-calibrators.pdf#page=3">AAPM TG-181, radionuclide calibrators, PDF p. 3</a></li>
<li id="source-28"><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf#page=16">AAPM TG-43U1, Table XII, PDF p. 16</a></li>
</ol>
