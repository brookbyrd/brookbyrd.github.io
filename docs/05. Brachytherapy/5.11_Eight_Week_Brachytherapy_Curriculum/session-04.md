# 5.4 Prostate brachytherapy (LDR and HDR) and ultrasound QA

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#prostate-brachytherapy-ldr-and-hdr"><strong>1. LDR and HDR prostate implants</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-r5-slide-59">1.1 Peripheral seed loading</a></li>
<li><a href="#figure-r5-61">1.2 Loose and stranded seeds during edema</a></li>
<li><a href="#fig-abs-hdr-prostate-t3">1.3 Historical HDR prostate fractionation schedules</a></li>
<li><a href="#fig-abs-ldr-prostate-t5">1.4 Permanent seed implant prescription doses</a></li>
<li><a href="#fig-mppg13b-t6">1.5 HDR prostate imaging workflows</a></li>
</ol></li>
<li><a href="#ultrasound-qa"><strong>2. Ultrasound QA</strong></a><ol role="list" style="list-style:none">
<li><a href="#figure-r5-51">2.1 Ultrasound reverberation artifacts</a></li>
<li><a href="#fig-tg128-fig3">2.2 Ultrasound QA phantom</a></li>
<li><a href="#fig-tg128-t2">2.3 Prostate brachytherapy ultrasound QA</a></li>
</ol></li>
</ol>

## Required Readings { #essential-readings }

<a download href="/assets/chapter-references/5-4-prostate-brachytherapy-ldr-and-hdr-and-ultrasound-qa-135213.ris">Download reference library (.ris)</a>

- [AAPM TG-64 — Permanent prostate seed implant physics](https://www.aapm.org/pubs/reports/detail.asp?docid=67)
- [AAPM TG-128 — QA of prostate brachytherapy ultrasound systems](https://www.aapm.org/pubs/reports/detail.asp?docid=117)
- [ABS consensus guidelines for HDR prostate brachy](/assets/brachy-readings/week-4-abs-guidelines-on-hdr-prostate-brachy.pdf)
- [ABS consensus guidelines for transrectal ultrasound-guided permanent prostate brachy.](/assets/brachy-readings/week-4-abs-guidelines-on-trus-guided-permanent-prostate-seed-implants.pdf)

## Recommended Readings { #additional-readings }

- [Khan Ch 24](https://search.worldcat.org/isbn/9781451182453)
- [NRC Fact Sheet: Failed Prostate LDR Procedures](/assets/brachy-readings/week-8-brachy-events-fact-sheet-from-us-nrc.pdf)

<span id="study-notes"></span>

## 1. LDR and HDR prostate implants { #prostate-brachytherapy-ldr-and-hdr }

- Anatomy and clinical background for prostate brachy
- LDR & HDR (workflows, prescriptions, isotopes, pros and cons)

In an LDR prostate implant, the seeds remain in the prostate. In HDR, a temporary source travels through implanted catheters during treatment. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup>

<section class="rotation-notes"><h3>Prostate implants</h3><div class="notes-spread"><table><thead><tr><th scope="col">Technique</th><th scope="col">What determines the dose distribution</th></tr></thead><tbody><tr><th scope="row">Permanent LDR seeds</th><td>Seed strength and final implant geometry. Postimplant imaging shows where the seeds settled.</td></tr><tr><th scope="row">Temporary HDR catheters</th><td>Reconstructed catheter paths, dwell positions and dwell times. The source retracts after delivery.</td></tr><tr><th scope="row">Ultrasound QA</th><td>Distance accuracy, image resolution and alignment of the needle template with the image grid.</td></tr></tbody></table><figure id="fig-r5-slide-59" class="chapter-figure"><figcaption><strong>1.1 Peripheral seed loading.</strong> <small>R5 Reading Notes, slide 59.</small> <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup></figcaption><a href="/assets/brachy-study/r5-slide-59.png" aria-label="Enlarge Peripheral seed loading"><img loading="lazy" src="/assets/brachy-study/r5-slide-59.png" alt="Peripheral seed loading"></a></figure></div></section>

<figure class="chapter-figure" id="figure-r5-61"><figcaption><strong>1.2 Loose and stranded seeds during edema.</strong> <small>R5 Reading Notes, slide 61. </small> <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-061.png" aria-label="Enlarge Loose and stranded seeds during edema"><img src="/assets/brachy-study/slide-figures/r5-061.png" loading="lazy" alt="Loose and stranded seeds during edema"></a></figure>

<figure id="fig-abs-hdr-prostate-t3" class="chapter-figure atlas-figure"><figcaption><strong>1.3 Historical HDR prostate fractionation schedules.</strong> <small><a href="https://pubmed.ncbi.nlm.nih.gov/22265435/">Yamada et al., ABS HDR prostate brachytherapy guidelines (2012), Table 3, p. 27</a></small> <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup></figcaption><a href="/assets/brachy-study/abs-hdr-prostate-t3.png" aria-label="Enlarge Historical HDR prostate fractionation schedules"><img loading="lazy" src="/assets/brachy-study/abs-hdr-prostate-t3.png" alt="Historical HDR prostate fractionation schedules"></a></figure>

<figure id="fig-abs-ldr-prostate-t5" class="chapter-figure atlas-figure"><figcaption><strong>1.4 Permanent seed implant prescription doses.</strong> <small><a href="https://doi.org/10.1016/j.brachy.2011.07.005">Davis et al., ABS permanent prostate brachytherapy guidelines (2012), Table 5, p. 11</a></small> <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup></figcaption><a href="/assets/brachy-study/abs-ldr-prostate-t5.png" aria-label="Enlarge Permanent seed implant prescription doses"><img loading="lazy" src="/assets/brachy-study/abs-ldr-prostate-t5.png" alt="Permanent seed implant prescription doses"></a></figure>


<details markdown="1">
<summary>Detailed study notes</summary>

- HDR prostate brachytherapy uses temporary catheters or needles connected to a remote afterloader.

- The patient is positioned, the prostate and nearby structures are imaged, catheters are inserted through a template or freehand approach, and the applicator geometry is reconstructed for planning.

- The physicist checks catheter identity, tip locations, dwell positions, channel assignments, target/OAR contours, optimization, and delivery parameters.

- Each insertion and image set creates a geometry-specific plan; if the applicators are repositioned, the prior plan cannot simply be reused without verifying the geometry.

- Permanent seed implants use many low-activity sources left in the prostate.

- Isotope choice affects half-life, photon energy, dose-rate history, implant workflow, and follow-up.

- Common sources include I-125, Pd-103, and Cs-131.

- Source strength and dosimetry parameters must match the seed model and calibration convention.

- Post-implant imaging and dosimetry assess the delivered implant; ultrasound-based intraoperative planning and CT-based post-implant analysis answer different questions.

- HDR and LDR prescriptions, margins, and constraints are guideline- and protocol-specific.

- Avoid transplanting a numeric constraint from one regimen to another.

- Review the physician’s written prescription, risk group, prior treatment, target definition, urethra, rectum, bladder, and any relevant treatment history.

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[ABS prostate consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/prostate/) · [AAPM TG-64, Permanent Prostate Seed Implant Brachytherapy](https://www.aapm.org/pubs/reports/default.asp?s=Prostate+Seed) · [AAPM TG-137, Dose Prescription and Reporting for Permanent Prostate Implants](https://aapm.org/pubs/reports/default.asp?s=Dose+Prescription)

</details>

<figure id="fig-mppg13b-t6" class="chapter-figure atlas-figure"><figcaption><strong>1.5 HDR prostate imaging workflows.</strong> <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 6, p. 12</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small> <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup></figcaption><a href="/assets/brachy-study/mppg13b-t6.png" aria-label="Enlarge HDR prostate imaging workflows"><img loading="lazy" src="/assets/brachy-study/mppg13b-t6.png" alt="HDR prostate imaging workflows"></a></figure>

## 2. Ultrasound QA { #ultrasound-qa }

- US Fundamentals
- TG-128 Tests and tolerances

Ultrasound QA includes checks of image resolution, depth of penetration and geometric accuracy. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup>

<figure class="chapter-figure" id="figure-r5-51"><figcaption><strong>2.1 Ultrasound reverberation artifacts.</strong> <small>R5 Reading Notes, slide 51. </small> <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-051.png" aria-label="Enlarge Ultrasound reverberation artifacts"><img src="/assets/brachy-study/slide-figures/r5-051.png" loading="lazy" alt="Ultrasound reverberation artifacts"></a></figure>

<details markdown="1">
<summary>Detailed study notes</summary>

- Ultrasound images result from transmitted pulses and echoes at tissue boundaries.

- Acoustic impedance is Z = density × speed of sound.

- Reflection is stronger when adjacent tissues have different impedances.

- In soft tissue, systems commonly assume a sound speed near 1540 m/s; the assumption can produce range error when actual tissue properties differ.

- Higher frequency generally improves spatial resolution but reduces penetration.

- TG-128 describes QA for prostate brachytherapy ultrasound systems.

- Tests should be performed in the clinical configuration and include image uniformity/grayscale, penetration depth, axial and lateral resolution, distance and area/volume accuracy, probe characterization, grid alignment, and needle visibility.

- A physical needle or a suitable phantom test can reveal misregistration between the electronic grid and the actual needle path.

- Artifacts such as reverberation or ringdown around needles can obscure the needle tip or distort apparent anatomy.

- The imaging QA program is useful only if its results are tied to an action: identify the affected probe or system, determine whether data transfer or planning is affected, document the deviation, and obtain physicist approval before clinical use.

</details>

<figure id="fig-tg128-fig3" class="chapter-figure"><figcaption><strong>2.2 Ultrasound QA phantom.</strong> The schematic identifies the test objects used to measure image geometry and resolution. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128, Figure 3, PDF p. 4</a>.</small> <sup><a href="#source-9" aria-label="Reference 9">[9]</a></sup></figcaption><a href="/assets/brachy-study/tg128-fig3.png" aria-label="Enlarge Ultrasound QA phantom"><img loading="lazy" src="/assets/brachy-study/tg128-fig3.png" alt="Ultrasound QA phantom"></a></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-128, Prostate Brachytherapy Ultrasound QA](https://aapm.org/pubs/reports/detail.asp?docid=117)

</details>

<figure id="fig-tg128-t2" class="source-table"><figcaption><strong>2.3 Prostate brachytherapy ultrasound QA</strong> </figcaption><a href="/assets/brachy-study/tg128-t2.png" aria-label="Open full-size AAPM TG-128 (2008), Table II"><img loading="lazy" src="/assets/brachy-study/tg128-t2.png" alt="Prostate brachytherapy ultrasound QA, Table II from AAPM TG-128 (2008)"></a><p>Pfeiffer et al. <a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128 (2008)</a>, Table II, p. 5475. <a href="/assets/brachy-study/tg128-t2.png">View full size</a></p></figure>

## Clinical discussion

### Radiation safety summary

- Review ultrasound geometry and needle-grid alignment before relying on image-guided placement.

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=67">TG-64</a></th><td>Follow the permanent seed implant from image-based planning and seed inventory to postimplant localization and dose evaluation.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">TG-128</a></th><td>Separate ultrasound image scale, spatial resolution and physical-template to electronic-grid alignment.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=122">TG-137</a></th><td>Interpret D90 and V100 together and account for postimplant scan timing when comparing permanent prostate implants.</td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.70118">MPPG 13.a B</a></th><td>Trace the imaging workflow for an HDR prostate implant.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">TG-43U1</a></th><td>Relate source strength, geometry and dwell duration to dose in water.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Supplied course files · Week 4**

<ul>
<li><a href="/assets/brachy-readings/week-4-abs-guidelines-on-hdr-prostate-brachy.pdf">Week 4 - ABS guidelines on HDR prostate brachy.pdf</a></li>
<li><a href="/assets/brachy-readings/week-4-abs-guidelines-on-trus-guided-permanent-prostate-seed-implants.pdf">Week 4 - ABS guidelines on TRUS guided Permanent Prostate Seed implants.pdf</a></li>
<li><a href="/assets/brachy-readings/week-4-tg-128-qa-for-prostate-brachytherapy-ultrasound.pdf">Week 4 - TG 128_QA for prostate brachytherapy ultrasound.pdf</a></li>
<li><a href="/assets/brachy-readings/week-4-tg-137-dose-prescriptions-for-psi.pdf">Week 4 - TG 137_dose prescriptions for PSI.pdf</a></li>
<li><a href="/assets/brachy-readings/week-4-tg-64-permanent-prostate-seed-implant-brachytherapy.pdf">Week 4 - TG 64_permanent prostate seed implant brachytherapy.pdf</a></li>
</ul>

**Supporting files**

<ul>
<li>HDR library cases <small>(XLSX)</small></li>
<li>Khan · Treatment planning <small>(PDF)</small></li>
<li>Sample brachytherapy case log <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplemental teaching materials (7)</summary><p></p><ul><li>ABS · HDR prostate brachytherapy guidelines<small>ABS guidelines on HDR prostate brachy.pdf</small></li><li>ABS · TRUS-guided permanent prostate implants<small>ABS guidelines on TRUS guided Permanent Prostate Seed implants.pdf</small></li><li>AAPM TG-64 · Permanent prostate seed implants<small>TG 64_permanent prostate seed implant brachytherapy.pdf</small></li><li>AAPM TG-128 · Prostate ultrasound QA<small>TG 128_QA for prostate brachytherapy ultrasound.pdf</small></li><li>AAPM TG-137 · Permanent prostate implant dose reporting<small>TG 137_dose prescriptions for PSI.pdf</small></li><li>Megan’s notes · Prostate Brachy<small>Prostate Brachy.pdf</small></li><li>Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 2<small>MPHY606_class9_2022_brachydosecalc2_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Review the TG-43 source coordinates](session-02.md#fig-tg43u1-fig1) · [Figure and table index](../index.md#figure-index) · [5.2 Source strength verification](session-02.md#study-notes)

- [Prostate Brachy](../5.7.%20Prostate%20Brachy/index.md)
- [Ultrasound QA](../5.8.%20Ultrasound%20QA/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.4-cards)

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/assets/brachy-readings/week-4-abs-guidelines-on-hdr-prostate-brachy.pdf">ABS guidelines for HDR prostate brachytherapy</a></li>
<li id="source-2">R5 Reading Notes, slide 59</li>
<li id="source-3">R5 Reading Notes, slide 61</li>
<li id="source-4"><a href="https://pubmed.ncbi.nlm.nih.gov/22265435/">Yamada et al., ABS HDR prostate brachytherapy guidelines (2012), Table 3, p. 27</a></li>
<li id="source-5"><a href="https://doi.org/10.1016/j.brachy.2011.07.005">Davis et al., ABS permanent prostate brachytherapy guidelines (2012), Table 5, p. 11</a></li>
<li id="source-6"><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 6, p. 12</a></li>
<li id="source-7">R5 Reading Notes, slides 48–52</li>
<li id="source-8">R5 Reading Notes, slide 51</li>
<li id="source-9"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128, Figure 3, PDF p. 4</a></li>
</ol>
