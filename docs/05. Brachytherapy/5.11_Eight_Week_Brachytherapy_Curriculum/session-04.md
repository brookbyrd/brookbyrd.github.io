# 5.4 Prostate brachytherapy (LDR and HDR) and ultrasound QA

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

## Content Outline { #content-outline }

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

- [TG 64 Permanent prostate seed implants](https://drive.google.com/file/d/1b1EQy4HPql-U1l7_uai_IOlpHLNCcdHr/view?usp=drivesdk)
- [TG 128 (QA for prostate brachy ultrasound)](https://drive.google.com/file/d/1oNkIdufLMVYCJa2vGFm7hX8j4pEQELhf/view?usp=drivesdk)
- [ABS consensus guidelines for HDR prostate brachy](https://drive.google.com/file/d/1N-nt3400FQVB1TObaNneHRlKwfqvLwvX/view?usp=drivesdk)
- [ABS consensus guidelines for transrectal ultrasound-guided permanent prostate brachy.](https://drive.google.com/file/d/1JNWJZD9nS8eJBEpthLOLHzkbX2cItEFs/view?usp=drivesdk)

## Recommended Readings { #additional-readings }

- Khan Ch 24
- [NRC Fact Sheet: Failed Prostate LDR Procedures](https://drive.google.com/file/d/11IjraGT8FPtdJMEkQURh2mGuiW7eeqsl/view?usp=drivesdk)

## Practicum

- Complete the prostate ultrasound lab.

- Discuss the LDR and HDR implant workflows with a clinical physicist.

<span id="study-notes"></span>

## 1. LDR and HDR prostate implants { #prostate-brachytherapy-ldr-and-hdr }

- Anatomy and clinical background for prostate brachy
- LDR & HDR (workflows, prescriptions, isotopes, pros and cons)

Compare permanent seed placement and postimplant imaging with temporary HDR catheter placement, reconstruction, optimization and removal.

<section class="rotation-notes"><h3>Prostate implants</h3><div class="notes-spread"><table><thead><tr><th scope="col">Technique</th><th scope="col">What determines the dose distribution</th></tr></thead><tbody><tr><th scope="row">Permanent LDR seeds</th><td>Seed strength and final implant geometry. Postimplant imaging shows where the seeds settled.</td></tr><tr><th scope="row">Temporary HDR catheters</th><td>Reconstructed catheter paths, dwell positions and dwell times. The source retracts after delivery.</td></tr><tr><th scope="row">Ultrasound QA</th><td>Distance accuracy, image resolution and alignment of the needle template with the image grid.</td></tr></tbody></table><figure id="fig-r5-slide-59" class="chapter-figure"><a href="/assets/brachy-study/r5-slide-59.png" aria-label="Enlarge Peripheral seed loading"><img loading="lazy" src="/assets/brachy-study/r5-slide-59.png" alt="Peripheral seed loading"></a><figcaption><strong>1.1 Peripheral seed loading.</strong> Compare the peripheral seed positions with the urethra in the center of this planning illustration. <small>Brook Byrd, R5 Reading Notes, slide 59.</small></figcaption></figure></div></section>

<figure class="chapter-figure" id="figure-r5-61"><a href="/assets/brachy-study/slide-figures/r5-061.png" aria-label="Enlarge Loose and stranded seeds during edema"><img src="/assets/brachy-study/slide-figures/r5-061.png" loading="lazy" alt="Loose and stranded seeds during edema"></a><figcaption><strong>1.2 Loose and stranded seeds during edema.</strong> Compare the seed spacing across the three illustrated implant geometries as edema changes. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 61</a>. </small></figcaption></figure>

<figure id="fig-abs-hdr-prostate-t3" class="chapter-figure atlas-figure"><a href="/assets/brachy-study/abs-hdr-prostate-t3.png" aria-label="Enlarge Historical HDR prostate fractionation schedules"><img loading="lazy" src="/assets/brachy-study/abs-hdr-prostate-t3.png" alt="Historical HDR prostate fractionation schedules"></a><figcaption><strong>1.3 Historical HDR prostate fractionation schedules.</strong> Read the treatment setting before comparing doses. The institutional examples distinguish monotherapy, an HDR boost with external beam treatment, and salvage. Use the table to interpret the cited series. <small><a href="https://pubmed.ncbi.nlm.nih.gov/22265435/">Yamada et al., ABS HDR prostate brachytherapy guidelines (2012), Table 3, p. 27</a></small></figcaption></figure>

<figure id="fig-abs-ldr-prostate-t5" class="chapter-figure atlas-figure"><a href="/assets/brachy-study/abs-ldr-prostate-t5.png" aria-label="Enlarge Permanent seed implant prescription doses"><img loading="lazy" src="/assets/brachy-study/abs-ldr-prostate-t5.png" alt="Permanent seed implant prescription doses"></a><figcaption><strong>1.4 Permanent seed implant prescription doses.</strong> Read down the isotope column, then across the monotherapy and boost columns. For combined treatment, the implant prescription is one component of the course. <small><a href="https://doi.org/10.1016/j.brachy.2011.07.005">Davis et al., ABS permanent prostate brachytherapy guidelines (2012), Table 5, p. 11</a></small></figcaption></figure>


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

<figure id="fig-mppg13b-t6" class="chapter-figure atlas-figure"><a href="/assets/brachy-study/mppg13b-t6.png" aria-label="Enlarge HDR prostate imaging workflows"><img loading="lazy" src="/assets/brachy-study/mppg13b-t6.png" alt="HDR prostate imaging workflows"></a><figcaption><strong>1.5 HDR prostate imaging workflows.</strong> Follow one implant from placement through imaging and planning. Identify which image documents the relationship of the needles to the prostate. <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 6, p. 12</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption></figure>

## 2. Ultrasound QA { #ultrasound-qa }

- US Fundamentals
- TG-128 Tests and tolerances

In the ultrasound lab, relate a phantom measurement to the clinical error it detects. Check scale, resolution, depth of visualization and grid alignment against the TG-128 test and the local baseline.

<figure class="chapter-figure" id="figure-r5-51"><a href="/assets/brachy-study/slide-figures/r5-051.png" aria-label="Enlarge Ultrasound reverberation artifacts"><img src="/assets/brachy-study/slide-figures/r5-051.png" loading="lazy" alt="Ultrasound reverberation artifacts"></a><figcaption><strong>2.1 Ultrasound reverberation artifacts.</strong> Follow the successive echo paths in the TG-128 Appendix E illustration reproduced on the slide. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 51</a>. </small></figcaption></figure>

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

<figure id="fig-tg128-fig3" class="chapter-figure"><a href="/assets/brachy-study/tg128-fig3.png" aria-label="Enlarge Ultrasound QA phantom"><img loading="lazy" src="/assets/brachy-study/tg128-fig3.png" alt="Ultrasound QA phantom"></a><figcaption><strong>2.2 Ultrasound QA phantom.</strong> The schematic identifies the test objects used to measure image geometry and resolution. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128, Figure 3, PDF p. 4</a>.</small></figcaption></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-128, Prostate Brachytherapy Ultrasound QA](https://aapm.org/pubs/reports/detail.asp?docid=117)

</details>

<figure id="fig-tg128-t2" class="source-table"><figcaption><strong>2.3 Prostate brachytherapy ultrasound QA</strong><br>Compare the minimum frequency and action level for each phantom measurement.</figcaption><a href="/assets/brachy-study/tg128-t2.png" aria-label="Open full-size AAPM TG-128 (2008), Table II"><img loading="lazy" src="/assets/brachy-study/tg128-t2.png" alt="Prostate brachytherapy ultrasound QA, Table II from AAPM TG-128 (2008)"></a><p>Pfeiffer et al. <a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128 (2008)</a>, Table II, p. 5475. <a href="/assets/brachy-study/tg128-t2.png">View full size</a></p></figure>

## Clinical discussion

### Radiation safety summary

- Review ultrasound geometry and needle-grid alignment before relying on image-guided placement.

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th><th scope="col">Check your understanding</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=67">TG-64</a></th><td>Follow the permanent seed implant from image-based planning and seed inventory to postimplant localization and dose evaluation.</td><td><details><summary>Practice task</summary>Use one teaching case to reconcile the source count, locate seeds on postimplant images, and identify a region where actual placement differs from the planned implant geometry.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">TG-128</a></th><td>Separate ultrasound image scale, spatial resolution and physical-template to electronic-grid alignment.</td><td><details><summary>Practice task</summary>Use Figure 3 to identify the phantom targets for geometric testing. For a selected test, find its frequency and action level in Table II. Explain how a shifted grid could pass a distance measurement.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=122">TG-137</a></th><td>Interpret D90 and V100 together and account for postimplant scan timing when comparing permanent prostate implants.</td><td><details><summary>Practice task</summary>Read both metrics from a cumulative prostate DVH and state their units. Compare two cases only after recording the isotope, imaging interval and target-contouring method.</details></td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.70118">MPPG 13.a B</a></th><td>Trace the imaging workflow for an HDR prostate implant.</td><td><details><summary>Practice task</summary>Identify the images used for needle placement, reconstruction and verification in one workflow. See Table 6.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">TG-43U1</a></th><td>Relate source strength, geometry and dwell duration to dose in water.</td><td><details><summary>Practice task</summary>Compare two points at the same radius from one seed. Identify the source orientation and anisotropy information needed before comparing dose rates.</details></td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Assigned to this chapter**

<ul>
<li><a href="https://drive.google.com/file/d/1N-nt3400FQVB1TObaNneHRlKwfqvLwvX/view?usp=drivesdk" title="Week 4 - ABS guidelines on HDR prostate brachy.pdf">ABS · HDR prostate brachytherapy</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1JNWJZD9nS8eJBEpthLOLHzkbX2cItEFs/view?usp=drivesdk" title="Week 4 - ABS guidelines on TRUS guided Permanent Prostate Seed implants.pdf">ABS · Ultrasound-guided permanent prostate seed implants</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1oNkIdufLMVYCJa2vGFm7hX8j4pEQELhf/view?usp=drivesdk" title="Week 4 - TG 128_QA for prostate brachytherapy ultrasound.pdf">TG-128 · Prostate brachytherapy ultrasound QA</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1p8XrdD0PFfv7lM7x_I0O1fXgW7xsMCbc/view?usp=drivesdk" title="Week 4 - TG 137_dose prescriptions for PSI.pdf">TG-137 · Prostate seed implant dose prescription and reporting</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1b1EQy4HPql-U1l7_uai_IOlpHLNCcdHr/view?usp=drivesdk" title="Week 4 - TG 64_permanent prostate seed implant brachytherapy.pdf">TG-64 · Permanent prostate seed implants</a> <small>(PDF)</small></li>
</ul>

**Supporting files**

<ul>
<li><a href="https://docs.google.com/spreadsheets/d/1DlmcEM4RU3mKu8XE-cBXV53xXickzpFc/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - HDR Library cases.xlsx">HDR library cases</a> <small>(XLSX)</small></li>
<li><a href="https://drive.google.com/file/d/1zyw57cSP3ftecWgt8FeE3z2ZlmFatck6/view?usp=drivesdk" title="_Khan - Tx Planning.pdf">Khan · Treatment planning</a> <small>(PDF)</small></li>
<li><a href="https://docs.google.com/spreadsheets/d/1ZbJJvUe8jeGVYnJS2CHQJBOujWWyNaik/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - Sample brachy cases log.xlsx">Sample brachytherapy case log</a> <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplied course files (7)</summary><p>These links open the supplied copies in Google Drive with their existing access settings.</p><ul><li><a href="https://drive.google.com/file/d/1UwJaCy_cLuvMVje4ok3rQ-ei_7S6OZIO/view?usp=drivesdk">ABS · HDR prostate brachytherapy guidelines</a><small>ABS guidelines on HDR prostate brachy.pdf</small></li><li><a href="https://drive.google.com/file/d/1GoxqzIYr77ewMHqhJUgAhhThwM0nTHJI/view?usp=drivesdk">ABS · TRUS-guided permanent prostate implants</a><small>ABS guidelines on TRUS guided Permanent Prostate Seed implants.pdf</small></li><li><a href="https://drive.google.com/file/d/12Fst0Q6uHaHNt0uJobs8BMOUJWbReEza/view?usp=drivesdk">AAPM TG-64 · Permanent prostate seed implants</a><small>TG 64_permanent prostate seed implant brachytherapy.pdf</small></li><li><a href="https://drive.google.com/file/d/1CePZ8RwhafmEyVWT7AoPP_u792aC1ay1/view?usp=drivesdk">AAPM TG-128 · Prostate ultrasound QA</a><small>TG 128_QA for prostate brachytherapy ultrasound.pdf</small></li><li><a href="https://drive.google.com/file/d/1NaxvaVayid-PT2zyL4pjfYSTmp49jUf0/view?usp=drivesdk">AAPM TG-137 · Permanent prostate implant dose reporting</a><small>TG 137_dose prescriptions for PSI.pdf</small></li><li><a href="https://drive.google.com/file/d/1-BYGOppnFIQr4DkPHheCjgLehZo-mcVL/view?usp=drivesdk">Megan’s notes · Prostate Brachy</a><small>Prostate Brachy.pdf</small></li><li><a href="https://drive.google.com/file/d/12h9ZwZJ6IFy5ru4nOb1e6xo_qGrpUufK/view?usp=drivesdk">Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 2</a><small>MPHY606_class9_2022_brachydosecalc2_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Review the TG-43 source coordinates](session-02.md#fig-tg43u1-fig1) · [Figure and table index](../index.md#figure-index) · [5.2 Source strength verification](session-02.md#study-notes)

- [Prostate Brachy](../5.7.%20Prostate%20Brachy/index.md)
- [Ultrasound QA](../5.8.%20Ultrasound%20QA/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.4-cards)
- [❓ ABR Part 2 Question Bank](/05.%20Brachytherapy/Flashcards/#5.4-questions)

## ABR-style practice questions { #questions-for-understanding }

<div data-prompt><p><strong>1. How does modified peripheral prostate loading distribute the implant needles?</strong></p><details><summary>Show answer and source</summary><p>Most needles lie along the periphery. Selected interior needles can supplement coverage depending on anatomy.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-4-1.png"><img loading="lazy" src="/assets/brachy-study/review/5-4-1.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 59"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 59</a> · <a href="/assets/brachy-study/review/5-4-1.png">Enlarge excerpt</a></figcaption></figure></details></div>

<div data-prompt><p><strong>2. Why does the timing of a postimplant prostate CT matter for dosimetry?</strong></p><details><summary>Show answer and source</summary><p>Needle-related edema changes prostate geometry and resolves over time. The timing of CT determines which anatomy is used to evaluate the implant.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-4-2.png"><img loading="lazy" src="/assets/brachy-study/review/5-4-2.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 61"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 61</a> · <a href="/assets/brachy-study/review/5-4-2.png">Enlarge excerpt</a></figcaption></figure></details></div>

<div data-prompt><p><strong>3. If ultrasound distance measurements pass, which separate TG-128 test checks whether the needle template corresponds to the displayed grid?</strong></p><details><summary>Show answer and source</summary><p>Needle-template/electronic-grid alignment. Correct image scale alone does not establish registration of the physical template to the displayed grid.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-4-3.png"><img loading="lazy" src="/assets/brachy-study/review/5-4-3.png" alt="Source excerpt from AAPM TG-128 · Prostate ultrasound QA, PDF p. 1"></a><figcaption><a href="https://drive.google.com/file/d/1CePZ8RwhafmEyVWT7AoPP_u792aC1ay1/view?usp=drivesdk">AAPM TG-128 · Prostate ultrasound QA, PDF p. 1</a> · <a href="/assets/brachy-study/review/5-4-3.png">Enlarge excerpt</a></figcaption></figure></details></div>
