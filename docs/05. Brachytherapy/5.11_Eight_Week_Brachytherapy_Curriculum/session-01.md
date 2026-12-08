# 5.1 Remote afterloaders, daily QA and vaginal cylinders

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

## Content Outline { #content-outline }

1. [Remote afterloaders](#remote-afterloaders)
    - [Anatomy of an afterloader](#anatomy-of-an-afterloader)
2. [Daily QA](#daily-qa)
    - [Tests and tolerances](#tests-and-tolerances)
3. [Vaginal cylinders](#vaginal-cylinders)
    - [Anatomy and clinical background](#anatomy-and-clinical-background)
    - [Template-based planning and manual planning](#template-based-planning-and-manual-planning)
    - [Dose fractionations and prescription points](#dose-fractionations-and-prescription-points)

## Required Readings { #essential-readings }

- [TG 59 – HDR treatment delivery](https://drive.google.com/file/d/1DlbzLzBVq2wJBIFyck-NuM1ez8vKjQHO/view?usp=drivesdk)
- MPPG 13.a, HDR brachytherapy · [Part A](https://drive.google.com/file/d/1VO6flTUtl-sUT-hm7361CnWgY92ioW6s/view?usp=drivesdk) and [Part B](https://drive.google.com/file/d/1gZSoxFE7M2e3z8Xlm8YqnXD3a7smhbzv/view?usp=drivesdk)
- Khan 5e, Ch. 15.8; Ch. 23.1–23.2 A/B
- [ABS Guidelines Adjuvant Vaginal Cuff Brachytherapy after Hysterectomy](https://drive.google.com/file/d/1AQKOw2yOsg9SZj8xdfcrJrPoVTB9juZp/view?usp=drivesdk)

## Recommended Readings { #additional-readings }

- [Compendium of fractionation choices for gynecologic HDR brachytherapy-An ABS Task Group Report.](https://drive.google.com/file/d/1k0byLipIY-NUGgHduwNw6FRQ-QGJj4u4/view?usp=drivesdk)
- [PORTEC-2: Nout et al., Lancet 2010; 375:816–823 (vaginal brachytherapy versus pelvic EBRT)](https://drive.google.com/file/d/1q2ifqbDcR30RVkX3lh-F2_D9_-6zV536/view?usp=drivesdk)

## Practicum

- Plan 1-2 library vaginal cylinder cases.

- Compare TG-59/MPPG 13a Daily QA procedures with our daily QA.

<span id="study-notes"></span>

## 1. Remote afterloaders { #remote-afterloaders }

### Anatomy of an afterloader

Trace the source path from storage to treatment and back.

<figure class="chapter-figure" id="figure-r5-16"><a href="/assets/brachy-study/slide-figures/r5-016.png" aria-label="Enlarge Remote afterloader units"><img src="/assets/brachy-study/slide-figures/r5-016.png" loading="lazy" alt="Remote afterloader units"></a><figcaption><strong>Remote afterloader units.</strong> The callout identifies the GammaMedplus iX among the units shown. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 16</a>. </small></figcaption></figure>


| Component | What to identify |
| --- | --- |
| Shielded safe | The source’s storage position before and after irradiation. |
| Drive assembly and source cable | The mechanism that advances and retracts the source. |
| Afterloader channel and transfer tube | The physical connection between the selected afterloader channel and the applicator. |
| Applicator channel | The path that defines where the source can dwell. The plan specifies the dwell positions and the time at each position. |

**Technical guides.** Use [MPPG 13.a Part A](https://doi.org/10.1002/acm2.13829) for equipment and commissioning guidance. Follow [TG-59 Figure 2](#fig-tg59-fig2) to trace the handoff from planning to delivery and identify where the team checks the channel assignment.

<details markdown="1">
<summary>Detailed study notes</summary>

- HDR brachytherapy places a high-activity sealed source near or within the target for a controlled dwell time.

- In a remote afterloader, the source remains shielded in the unit until a treatment command sends it through a transfer tube into a planned channel.

- The source advances through programmed dwell positions; dose at each position is proportional to source strength and dwell time, modified by source geometry and attenuation/scatter in the patient and applicator.

- After the final dwell, the source retracts into the shielded safe.

- A useful mental model is a chain of linked records and physical components: patient identity and written directive → applicator and channel map → image set and contours → plan and dwell positions → transfer tubes and afterloader channels → delivery record → post-treatment survey and documentation.

- A mismatch anywhere in that chain can cause a wrong-site, wrong-channel, or wrong-dose event.

- For Ir-192, the half-life is about 73.8 days, so source strength decreases continuously.

- The source date and expected activity must agree across the certificate, treatment-planning system, console, and treatment record.

- Clinical source exchange schedules and strength entries are unit-specific.

</details>

<figure id="fig-tg59-fig2" class="chapter-figure"><a href="/assets/brachy-study/tg59-fig2.png" aria-label="Enlarge HDR procedure flow"><img loading="lazy" src="/assets/brachy-study/tg59-fig2.png" alt="HDR procedure flow"></a><figcaption><strong>HDR procedure flow.</strong> TG-59 shows how imaging, planning and independent checks fit into one staffing model. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">AAPM TG-59, Figure 2, PDF p. 8</a>.</small></figcaption></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM MPPG 13.a Part A (2023)](https://doi.org/10.1002/acm2.13829) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60) · [AAPM TG-43U1 brachytherapy dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=85)

</details>

## 2. Daily QA { #daily-qa }

### Tests and tolerances

**Practicum.** Compare the treatment-day checks in MPPG 13.a and TG-59 with the local daily QA checklist.

<figure id="fig-mppg13a-t4" class="source-table"><figcaption><strong>Afterloader QA</strong><br>Use the frequency column to distinguish daily tests from source-exchange and after-service checks.</figcaption><a href="/assets/brachy-study/mppg13a-t4.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 4"><img loading="lazy" src="/assets/brachy-study/mppg13a-t4.png" alt="Afterloader QA, Table 4 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 4, p. 10. <a href="/assets/brachy-study/mppg13a-t4.png">View full size</a></p></figure>


For each TG-59 or MPPG check, record the observable result, the locally approved tolerance and the action taken for a failed check. Separate treatment-day tests from checks after a source change.

<details markdown="1">
<summary>Detailed study notes</summary>

- Daily QA is a risk-control layer before the first treatment.

- The local checklist should verify the correct source and source date, displayed activity or decay information, timer performance, source-position accuracy, channel identification, transfer-tube integrity, applicator compatibility, door and console interlocks, emergency stop/retract functions, audiovisual communication, and radiation monitor operation.

- Each test has a defined method, frequency, acceptance criterion, and record in the local procedure.

- Do not substitute a remembered tolerance for the current procedure or the current AAPM practice guideline.

- A failed check is a stop condition.

- Secure the room and notify the supervising physicist or RSO according to procedure.

- For a suspected failure to retract, use the facility’s written emergency procedure: protect staff and patient, call for assistance, use a survey meter from the prescribed location, and follow the approved recovery steps.

- Never improvise source handling.

- A source should be handled only by trained authorized personnel using the specified emergency tools and method.

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM MPPG 13.a Part B (2025)](https://doi.org/10.1002/acm2.70118) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60)

</details>

## 3. Vaginal cylinders { #vaginal-cylinders }

### Anatomy and clinical background

After hysterectomy, the vaginal cuff is the treatment target for adjuvant vaginal cylinder brachytherapy. Identify the cuff at the apex, then check how closely the cylinder contacts the vaginal wall along the intended treatment length.

<figure class="chapter-figure" id="figure-r5-23"><a href="/assets/brachy-study/slide-figures/r5-023.png" aria-label="Enlarge Vaginal recurrence estimates by risk group"><img src="/assets/brachy-study/slide-figures/r5-023.png" loading="lazy" alt="Vaginal recurrence estimates by risk group"></a><figcaption><strong>Vaginal recurrence estimates by risk group.</strong> Compare the authors’ estimated recurrence rates with observation and vaginal brachytherapy within each risk group. Harkenrider et al., Gynecologic Oncology 136 (2015), Table 5, pp. 365–372. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 23</a>. </small></figcaption></figure>


<section class="rotation-notes"><h4>Cylinder geometry</h4><div class="notes-spread"><table><thead><tr><th scope="col">Term</th><th scope="col">What it describes</th></tr></thead><tbody><tr><th scope="row">Cylinder diameter</th><td>Applicator size and its contact with the vaginal wall.</td></tr><tr><th scope="row">Active length</th><td>Span of the programmed dwell positions along the source channel.</td></tr><tr><th scope="row">Prescription depth</th><td>Distance from the reference surface at which the prescribed dose is specified.</td></tr></tbody></table><figure id="fig-r5-slide-24" class="chapter-figure"><a href="/assets/brachy-study/r5-slide-24.png" aria-label="Enlarge Cylinder reference points"><img loading="lazy" src="/assets/brachy-study/r5-slide-24.png" alt="Cylinder reference points"></a><figcaption><strong>Cylinder reference points.</strong> Trace the central source channel, then locate the points at the tip and along the cylinder wall. <small>Brook Byrd, R5 Reading Notes, slide 24.</small></figcaption></figure></div></section>

[Read the ABS vaginal cuff recommendations](https://www.sciencedirect.com/science/article/pii/S1538472111003874) · [Review the clinical comparison in PORTEC-2](https://pubmed.ncbi.nlm.nih.gov/20206777/)

### Template-based planning and manual planning

- **Template-based plan.** Match the library plan to the cylinder model, diameter, channel and prescribed treatment length. Check the fit and dose distribution on the patient images.
- **Manual plan.** Reconstruct the channel, identify the distal dwell position, and review the dwell positions and times against the prescription. Assess coverage and bladder and rectum dose.
- **Practicum.** Plan one or two library cases. Compare the two approaches for the same cylinder geometry and prescription.

<figure class="chapter-figure" id="figure-r5-25"><a href="/assets/brachy-study/slide-figures/r5-025.png" aria-label="Enlarge Cylinder template in the planning library"><img src="/assets/brachy-study/slide-figures/r5-025.png" loading="lazy" alt="Cylinder template in the planning library"></a><figcaption><strong>Cylinder template in the planning library.</strong> Read the cylinder diameter and active length separately in the template name. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 25</a>. </small></figcaption></figure>


<figure id="fig-mppg13b-fig1" class="chapter-figure atlas-figure"><a href="/assets/brachy-study/mppg13b-fig1.jpg" aria-label="Enlarge Documenting a multichannel cylinder"><img loading="lazy" src="/assets/brachy-study/mppg13b-fig1.jpg" alt="Documenting a multichannel cylinder"></a><figcaption><strong>Documenting a multichannel cylinder.</strong> Compare the physical channel labels against the documented orientation. A rotated applicator can preserve channel numbering while changing the anatomic direction of each dwell. <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Figure 1, p. 4</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption></figure>

### Dose fractionations and prescription points

The example on slide 23 of the supplied R5 Reading Notes prescribes **7 Gy per fraction for three fractions at 5 mm depth**. Use the PORTEC reference-point figure below to distinguish the prescription depth from the locations used to report dose.

Read the dose per fraction and number of fractions together with the prescription depth and treated length. On the reference-point figure, identify which points describe dose at the surface and which describe dose at depth. Compare the two library plans at the same depth.

[ABS fractionation compendium](https://www.sciencedirect.com/science/article/abs/pii/S1538472118306305)

<figure id="fig-portec4a-cylinder-reference-points-fig1" class="chapter-figure atlas-figure"><a href="/assets/brachy-study/portec4a-cylinder-reference-points-fig1.png" aria-label="Enlarge PORTEC-4a vaginal cylinder reference points"><img loading="lazy" src="/assets/brachy-study/portec4a-cylinder-reference-points-fig1.png" alt="PORTEC-4a vaginal cylinder reference points"></a><figcaption><strong>PORTEC-4a vaginal cylinder reference points.</strong> Find A2 halfway along the active dwell positions, 5 mm from the cylinder surface. Compare this prescription point with the apical and lateral reporting points. The red curve shows the prescription isodose. <small><a href="https://doi.org/10.1016/j.radonc.2020.10.038">Wortman et al., Radiotherapy and Oncology 155 (2021), Figure 1, p. 162</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption></figure>


<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [AAPM TG-43U1 brachytherapy dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=85)

</details>

## Clinical discussion

### Radiation safety summary

- Check applicator identity, channel connection, source retraction and the required post-treatment survey.

### Penn seminar discussion

If two fractions have the same prescription, what evidence tells you the applicator is in the same position? Explain what an independent dose calculation checks and what requires a new placement assessment.

Emily Hubley, MPHY 606, *Brachytherapy Dose Calculation 1*, class 8, slides 42–44 (2023).

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th><th scope="col">Check your understanding</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">TG-59</a></th><td>Trace the clinical handoffs from applicator insertion through imaging, planning, delivery and the post-treatment survey. Identify where an independent check can catch a wrong channel.</td><td><details><summary>Practice task</summary>Follow the staffing and workflow example in Figure 2. At the plan-to-afterloader handoff, name the two records you would compare and the mismatch that would stop treatment.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=58">TG-56</a></th><td>Connect applicator identification, physical channel length and the planned source positions to the same physical device.</td><td><details><summary>Practice task</summary>For a cylinder library case, annotate the chain from the plan’s applicator and channel designation to the transfer connection. Explain how a length error could shift a correctly timed dwell.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">TG-43U1</a></th><td>Explain why both angle and distance matter near the end of a line source.</td><td><details><summary>Practice task</summary>Use Figure 1 to mark the transverse reference point and an apical point at the same radius. Identify which terms in the two-dimensional formalism can change with angle.</details></td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.13829">MPPG 13.a A</a></th><td>Separate treatment-day checks from source-exchange tests.</td><td><details><summary>Practice task</summary>Find the row for the failed check. Read its frequency, tolerance and footnotes before interpreting the result. See Table 4.</details></td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Assigned to this chapter**

<ul>
<li><a href="https://drive.google.com/file/d/1AQKOw2yOsg9SZj8xdfcrJrPoVTB9juZp/view?usp=drivesdk" title="Week 1 - ABS guidelines for adjuvant vaginal cuff brachytherapy after hysterectomy.pdf">ABS · Adjuvant vaginal cuff brachytherapy after hysterectomy</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1k0byLipIY-NUGgHduwNw6FRQ-QGJj4u4/view?usp=drivesdk" title="Week 1 - ABS compendium of fractionation choices for GYN HDR.pdf">ABS · GYN HDR fractionation compendium</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1VO6flTUtl-sUT-hm7361CnWgY92ioW6s/view?usp=drivesdk" title="Week 1 - MPPG13 a  HDR brachytherapy  part A.pdf">MPPG 13.a · HDR brachytherapy, Part A</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1gZSoxFE7M2e3z8Xlm8YqnXD3a7smhbzv/view?usp=drivesdk" title="Week 1 - MPPG13 a  HDR brachytherapy  part B.pdf">MPPG 13.a · HDR brachytherapy, Part B</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1q2ifqbDcR30RVkX3lh-F2_D9_-6zV536/view?usp=drivesdk" title="Week 1 - PORTEC2 Nout et al_Lancet_2010.pdf">Nout et al. · PORTEC-2 trial</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1DlbzLzBVq2wJBIFyck-NuM1ez8vKjQHO/view?usp=drivesdk" title="Week 1 - TG 59_HDR brachytherapy treatment delivery.pdf">TG-59 · HDR treatment delivery</a> <small>(PDF)</small></li>
</ul>

**Supporting files**

<ul>
<li><a href="https://docs.google.com/spreadsheets/d/1DlmcEM4RU3mKu8XE-cBXV53xXickzpFc/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - HDR Library cases.xlsx">HDR library cases</a> <small>(XLSX)</small></li>
<li><a href="https://drive.google.com/file/d/1zyw57cSP3ftecWgt8FeE3z2ZlmFatck6/view?usp=drivesdk" title="_Khan - Tx Planning.pdf">Khan · Treatment planning</a> <small>(PDF)</small></li>
<li><a href="https://docs.google.com/spreadsheets/d/1ZbJJvUe8jeGVYnJS2CHQJBOujWWyNaik/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - Sample brachy cases log.xlsx">Sample brachytherapy case log</a> <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplied course files (7)</summary><p>These links open the supplied copies in Google Drive with their existing access settings.</p><ul><li><a href="https://drive.google.com/file/d/11C8mBTrIsUF0Ez5M4liIWeZ3dlz69CtC/view?usp=drivesdk">AAPM MPPG 13.a · HDR brachytherapy, Part A</a><small>MPPG13 a  HDR brachytherapy  part A.pdf</small></li><li><a href="https://drive.google.com/file/d/151BGBhAjwZ1pK45VTO49TRE3hgWr8Y3X/view?usp=drivesdk">ABS · Adjuvant vaginal cuff brachytherapy</a><small>ABS guidelines for adjuvant vaginal cuff brachytherapy after hysterectomy.pdf</small></li><li><a href="https://drive.google.com/file/d/1btzuhNijidQxPS6md4rSmV-yXVSHBXy5/view?usp=drivesdk">ABS · GYN HDR fractionation compendium</a><small>ABS compendium of fractionation choices for GYN HDR.pdf</small></li><li><a href="https://drive.google.com/file/d/17KaQBG9Mcpk7hP-aYO2JC-DT004tW3Vs/view?usp=drivesdk">AAPM TG-59 · HDR treatment delivery</a><small>TG 59_HDR brachytherapy treatment delivery.pdf</small></li><li><a href="https://drive.google.com/file/d/1jSeGDnhFQYGz6894ysRQpqdW8bfFIxFB/view?usp=drivesdk">AAPM TG-56 · Brachytherapy physics practice</a><small>TG 56_code of practice for brachytherapy physics.pdf</small></li><li><a href="https://drive.google.com/file/d/1XFQva95tBPzcdDOQ6JTyhmf6GFk1avAZ/view?usp=drivesdk">Megan’s notes · LDR vs HDR Brachytherapy</a><small>LDR vs HDR Brachytherapy.pdf</small></li><li><a href="https://drive.google.com/file/d/14XnM-H5-FLiKvcbDgen5sGao-Zxbgz82/view?usp=drivesdk">Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 1</a><small>MPHY606_class8_2022_brachydosecalc1_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Compare cylinder reference points with Manchester A and B](session-03.md#fig-r5-slide35-manchester-points-ab) · [Figure and table index](../index.md#figure-index) · [5.3 Applicator geometry and Manchester points](session-03.md#study-notes)

- [Radiation Units](../5.0.%20Radiation%20Units/index.md)
- [Brachy QA](../5.2.%20Brachy%20QA/index.md)
- [Vaginal Cylinder](../5.4.%20Vaginal%20Cylinder/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.1-cards)
- [❓ ABR Part 2 Question Bank](/05.%20Brachytherapy/Flashcards/#5.1-questions)

## ABR-style practice questions { #questions-for-understanding }

<div data-prompt><p><strong>1. In the source-exchange workflow shown in the notes, what measurement uses film?</strong></p><details><summary>Show answer and source</summary><p>The positional accuracy check. The workflow uses film to record the source position.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-1-1.png"><img loading="lazy" src="/assets/brachy-study/review/5-1-1.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 68"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 68</a> · <a href="/assets/brachy-study/review/5-1-1.png">Enlarge excerpt</a></figcaption></figure></details></div>

<div data-prompt><p><strong>2. What recommended and required tolerances does MPPG 13.a Table 4 give for source positioning accuracy?</strong></p><details><summary>Show answer and source</summary><p>The recommended tolerance is 1 mm and the required tolerance is 2 mm. The table lists testing on treatment days and at source exchange.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-1-2.png"><img loading="lazy" src="/assets/brachy-study/review/5-1-2.png" alt="Source excerpt from AAPM MPPG 13.a · HDR brachytherapy, Part A, PDF p. 11"></a><figcaption><a href="https://drive.google.com/file/d/11C8mBTrIsUF0Ez5M4liIWeZ3dlz69CtC/view?usp=drivesdk">AAPM MPPG 13.a · HDR brachytherapy, Part A, PDF p. 11</a> · <a href="/assets/brachy-study/review/5-1-2.png">Enlarge excerpt</a></figcaption></figure></details></div>

<div data-prompt><p><strong>3. In the supplied cylinder library, what does the template name 3.0cmCYL2.5cm tell you?</strong></p><details><summary>Show answer and source</summary><p>It denotes a 3.0 cm cylinder diameter and a 2.5 cm active length.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-1-3.png"><img loading="lazy" src="/assets/brachy-study/review/5-1-3.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 25"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 25</a> · <a href="/assets/brachy-study/review/5-1-3.png">Enlarge excerpt</a></figcaption></figure></details></div>
