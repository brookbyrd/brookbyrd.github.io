# 5.8 HDR shielding, program safeguards, FMEA and brachytherapy plan checks

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

## Content Outline { #content-outline }

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#hdr-shielding"><strong>1. HDR shielding</strong></a><ol role="list" style="list-style:none">
<li><a href="#figure-r5-128">1.1 Primary and secondary barrier terminology</a></li>
</ol></li>
<li><a href="#safety-considerations-and-safeguards-for-starting-an-hdr-program"><strong>2. HDR program safeguards</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-mppg13b-t1">2.1 Imaging at each stage of HDR treatment</a></li>
</ol></li>
<li><a href="#fmea-brachytherapy-events-and-program-safety"><strong>3. Failure modes and brachytherapy events</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-r5-slide-124">3.1 Ranking failure modes</a></li>
<li><a href="#fig-liu-jones-hdr-fmea-t4">3.2 Scored failure modes in gynecologic HDR</a></li>
<li><a href="#fig-tg100-fig1">3.3 Reading a fault tree</a></li>
</ol></li>
<li><a href="#independent-plan-checks-informed-by-fmea"><strong>4. Independent plan checks</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-tg59-t16">4.1 HDR pretreatment safety checks</a></li>
</ol></li>
</ol>

## Required Readings { #essential-readings }

<a download href="/assets/chapter-references/5-8-hdr-shielding-program-safeguards-fmea-and-brachytherapy-plan-checks-749470.ris">Download reference library (.ris)</a>

- [Powerpoint: McGill HDR Shielding_2_final](/assets/brachy-readings/mcgill-radonc-shielding-shielding-2-final.pdf)
- [AAPM TG-100 — Risk analysis and failure modes in radiation therapy](https://www.aapm.org/pubs/reports/detail.asp?docid=156)
- [Brachytherapy events powerpoint](/assets/brachy-readings/week-8-brachytherapy-events.pptx)
- [Brachy events – Fact sheet from US NRC](/assets/brachy-readings/week-8-brachy-events-fact-sheet-from-us-nrc.pdf)

## Recommended Readings { #additional-readings }

- [McGinley Shielding Techniques for Rad Onc Facilities (Ch8)](/assets/brachy-readings/week-8-mcginley-shielding-techniques-for-radiation-oncology-facilitites.pdf)
- [NCRP 151](/assets/brachy-readings/week-8-ncrp-report-no-151.pdf)
- [NCRP Report 49 — structural shielding, including brachytherapy (section 7)](https://www.severin.su/wp-content/uploads/2020/01/ncrp-report-no-49-structural-shielding-design-and-evaluation-for-medical-use-of-x-rays-an.pdf)
- [AAPM TG-275 — Physics plan and chart review](https://www.aapm.org/pubs/reports/detail.asp?docid=198)

## Suggested Practicum: { #practicum }

- Complete the problems listed in “Brachy Shielding Problems” powerpoint.
- Think of 2 possible failure modes in our clinical HDR workflow. Assign each an RPN score. Are there any checks we currently have and should do to reduce the occurrence or increase the detectability of these failure modes?

<small>Source: Brachytherapy Rotation Schedule v3, plan / assignment.</small>


<span id="study-notes"></span>

## 1. HDR shielding { #hdr-shielding }

State workload, source position, distance, occupancy, barrier material and design goal for each occupied location in the assigned problems.

<figure class="chapter-figure" id="figure-r5-128"><figcaption><strong>1.1 Primary and secondary barrier terminology.</strong> Read the classification of primary radiation, leakage and scatter before working through the shielding exercise. <small>R5 Reading Notes, slide 128. </small></figcaption><a href="/assets/brachy-study/slide-figures/r5-128.png" aria-label="Enlarge Primary and secondary barrier terminology"><img src="/assets/brachy-study/slide-figures/r5-128.png" loading="lazy" alt="Primary and secondary barrier terminology"></a></figure>


<details markdown="1">
<summary>Detailed study notes</summary>

- Shielding design starts with the room layout, source travel range, workload, treatment time, occupancy, distance to occupied locations, neighboring area classification, and the applicable dose-design goals.

- Unlike a fixed radiotherapy beam, an HDR source may travel through a variety of dwell positions, so the design must evaluate the credible positions and directions that could send radiation toward each barrier.

- Include primary radiation, leakage, scatter, penetrations, and the source’s decay over the workload period.

- Barrier transmission and material data should follow the selected shielding methodology and current report.

- A simplified inverse-square relationship helps explain why distance matters: unshielded dose rate falls approximately as 1/r² for a point source in free space.

- Barrier attenuation then reduces transmission according to the material and beam quality.

- This relation is not a room-design calculation by itself.

- Use NCRP shielding methodology and a qualified shielding designer; verify the completed installation with a radiation survey and document assumptions and occupancy.

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[NCRP Report 151](https://ncrponline.org/wp-content/themes/ncrp/PDFs/Rept_151_Press_Release.pdf) · [10 CFR Part 20](https://www.ecfr.gov/current/title-10/chapter-I/part-20)

</details>

## 2. HDR program safeguards { #safety-considerations-and-safeguards-for-starting-an-hdr-program }

Trace normal and interrupted treatments through access controls, source monitoring, surveys and the local emergency procedure. Identify who checks each safeguard before the program starts.

<figure id="fig-mppg13b-t1" class="chapter-figure atlas-figure"><figcaption><strong>2.1 Imaging at each stage of HDR treatment.</strong> Trace a treatment site across the table from placement to verification. Decide which transition could introduce a displacement that earlier images would miss. <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 1, p. 3</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption><a href="/assets/brachy-study/mppg13b-t1.png" aria-label="Enlarge Imaging at each stage of HDR treatment"><img loading="lazy" src="/assets/brachy-study/mppg13b-t1.png" alt="Imaging at each stage of HDR treatment"></a></figure>

## 3. Failure modes and brachytherapy events { #fmea-brachytherapy-events-and-program-safety }

Score severity, occurrence and detectability for each of two workflow failures. Calculate RPN as their product and explain which control changes which score.

<section class="rotation-notes"><h3>Risk analysis</h3><div class="notes-spread"><table><thead><tr><th scope="col">FMEA factor</th><th scope="col">Question to ask</th></tr></thead><tbody><tr><th scope="row">Occurrence</th><td>How often might the failure happen?</td></tr><tr><th scope="row">Severity</th><td>What would the consequence be if the failure reached the patient?</td></tr><tr><th scope="row">Detectability</th><td>How likely is the failure to escape the existing checks?</td></tr></tbody></table><figure id="fig-r5-slide-124" class="chapter-figure"><figcaption><strong>3.1 Ranking failure modes.</strong> Compare the occurrence, severity and detectability scales. Huq et al., TG-100, Table II, p. 4222. <small>R5 Reading Notes, slide 124.</small></figcaption><a href="/assets/brachy-study/r5-slide-124.png" aria-label="Enlarge Ranking failure modes"><img loading="lazy" src="/assets/brachy-study/r5-slide-124.png" alt="Ranking failure modes"></a></figure></div></section>

<figure id="fig-liu-jones-hdr-fmea-t4" class="chapter-figure atlas-figure"><figcaption><strong>3.2 Scored failure modes in gynecologic HDR.</strong> Compare the source-stuck and organ-at-risk change rows. The former had a higher severity score but a lower risk priority number in this program. Explain why a team reviews severity separately when selecting controls. <small><a href="https://doi.org/10.5114/jcb.2024.136295">Liu and Jones, Journal of Contemporary Brachytherapy (2024), Table 4, p. 39 (cropped)</a> · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a></small></figcaption><a href="/assets/brachy-study/liu-jones-hdr-fmea-t4.png" aria-label="Enlarge Scored failure modes in gynecologic HDR"><img loading="lazy" src="/assets/brachy-study/liu-jones-hdr-fmea-t4.png" alt="Scored failure modes in gynecologic HDR"></a></figure>


<details markdown="1">
<summary>Detailed study notes</summary>

- AAPM TG-100 frames quality management around the actual clinical process.

- Start with a process map; list failure modes at each step; identify causes and effects; review existing controls; and prioritize additional actions by risk.

- A traditional risk priority number combines occurrence, severity, and detectability, but the number is a discussion aid rather than a substitute for clinical judgment.

- A low-frequency catastrophic failure can still deserve strong controls.

- Useful HDR failure-mode examples include wrong patient or treatment site, incorrect applicator or source channel, stale source strength, inaccurate reconstruction, mismatched plan-to-console transfer, incomplete source retraction, and failure to recognize a radiation monitor alarm.

- For each, ask: where could the failure begin, which independent check can detect it, and what system change would prevent recurrence?

- Near misses and good catches should be reviewed for process learning, not simply assigned blame.

- Regulatory reporting is separate from internal quality improvement and must be evaluated under current requirements.

</details>

<figure id="fig-tg100-fig1" class="chapter-figure"><figcaption><strong>3.3 Reading a fault tree.</strong> Follow the inputs through their quality checks to see how failures can reach the process output. <small><a href="https://doi.org/10.1118/1.4947547">AAPM TG-100, Figure 1, PDF p. 9</a>.</small></figcaption><a href="/assets/brachy-study/tg100-fig1.png" aria-label="Enlarge Reading a fault tree"><img loading="lazy" src="/assets/brachy-study/tg100-fig1.png" alt="Reading a fault tree"></a></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-100, Risk Analysis Methods for Radiation Therapy Quality Management](https://www.aapm.org/pubs/reports/detail.asp?docid=156)

</details>

## 4. Independent plan checks { #independent-plan-checks-informed-by-fmea }

For each failure mode, specify an independent input, a check, the point in the workflow and the action if the check fails. Examples include reconstructing the channel map from the insertion record and reconciling treatment parameters with the written directive.

<figure id="fig-tg59-t16" class="chapter-figure atlas-figure"><figcaption><strong>4.1 HDR pretreatment safety checks.</strong> Pick one failure such as a switched transfer tube. Identify the corresponding pretreatment check, then use the TG-100 fault tree to consider how the error could escape detection. TG-59 presents this table as a checklist. <small><a href="https://doi.org/10.1118/1.598232">Kubo et al., AAPM TG-59 (1998), Table XVI, p. 401</a></small></figcaption><a href="/assets/brachy-study/tg59-t16.png" aria-label="Enlarge HDR pretreatment safety checks"><img loading="lazy" src="/assets/brachy-study/tg59-t16.png" alt="HDR pretreatment safety checks"></a></figure>

## Clinical discussion

### Radiation safety summary

- Connect each safeguard to a failure mode and an independent check. Record the assumptions supporting the shielding design and survey.

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=58">TG-56</a></th><td>Organize brachytherapy QA around source strength, applicator geometry, treatment planning and the transfer of information into delivery.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">TG-59</a></th><td>Connect the written prescription, reconstruction, source-path connections, treatment delivery and post-treatment checks in an HDR workflow.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=156">TG-100</a></th><td>Use a process map to identify failure modes, then distinguish their causes, effects, likelihood and ability to escape detection.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=198">TG-275</a></th><td>Use the report’s gynecologic HDR review to prioritize checks that can detect high-risk errors before treatment.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=133">TG-160</a></th><td>Describe the radiation safety officer’s authority and responsibilities in a medical program’s incident response.</td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.70118">MPPG 13.a B</a></th><td>Identify when imaging verifies an implant during an HDR course.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Supplied course files · Week 8**

<ul>
<li><a href="/assets/brachy-readings/week-8-49-cfr-part-173-subpart-i-up-to-date-as-of-12-07-2023.pdf">Week 8 - 49 CFR Part 173 Subpart I (up to date as of 12-07-2023).pdf</a></li>
<li><a href="/assets/brachy-readings/week-8-brachy-events-fact-sheet-from-us-nrc.pdf">Week 8 - Brachy Events - Fact Sheet from US NRC.pdf</a></li>
<li><a href="/assets/brachy-readings/week-8-brachy-shielding-problems.pptx">Week 8 - Brachy shielding problems.pptx</a></li>
<li><a href="/assets/brachy-readings/week-8-brachytherapy-events.pptx">Week 8 - Brachytherapy Events.pptx</a></li>
<li><a href="/assets/brachy-readings/week-8-mcginley-shielding-techniques-for-radiation-oncology-facilitites.pdf">Week 8 - McGinley - Shielding Techniques for Radiation Oncology Facilitites.pdf</a></li>
<li><a href="/assets/brachy-readings/week-8-ncrp-report-no-151.pdf">Week 8 - NCRP Report No. 151.pdf</a></li>
<li><a href="/assets/brachy-readings/week-8-tg-100-risk-analysis-methods.pdf">Week 8 - TG-100 Risk Analysis Methods.pdf</a> — Risk analysis and failure modes in radiation therapy</li>
<li><a href="/assets/brachy-readings/week-8-tg-275-chart-checks.pdf">Week 8 - TG-275 chart checks.pdf</a> — Physics plan and chart review</li>
<li><a href="/assets/brachy-readings/week-8-tg100-2-fmea-guide.pdf">Week 8 - TG100 - 2-FMEA_Guide.pdf</a> — Implementation guide for failure modes and effects analysis</li>
</ul>

**Supporting files**

<ul>
<li>HDR library cases <small>(XLSX)</small></li>
<li>Khan · Treatment planning <small>(PDF)</small></li>
<li>McGill · Radiation oncology shielding <small>(PDF)</small></li>
<li>Sample brachytherapy case log <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplemental teaching materials (9)</summary><p></p><ul><li>10 CFR Part 35 · 2024 course copy<small>10 CFR Part 35 (up to date as of 6-14-2024).pdf</small></li><li>AAPM MPPG 13.a · HDR brachytherapy, Part A<small>MPPG13 a  HDR brachytherapy  part A.pdf</small></li><li>AAPM TG-59 · HDR treatment delivery<small>TG 59_HDR brachytherapy treatment delivery.pdf</small></li><li>AAPM TG-56 · Brachytherapy physics practice<small>TG 56_code of practice for brachytherapy physics.pdf</small></li><li>AAPM TG-160 · Radiation safety officer qualifications<small>TG 160 - RSO qualifications.pdf</small></li><li>Megan’s notes · NRC Regulations<small>NRC Regulations.pdf</small></li><li>Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 2<small>MPHY606_class9_2022_brachydosecalc2_Hubley.pdf</small></li><li>Mentor presentation · Brachytherapy events<small>Brachytherapy Events.pptx</small></li><li>Mentor presentation · Brachytherapy shielding problems<small>Brachy shielding problems.pptx</small></li></ul></details>



### Detailed topic resources

[Find the treatment-day afterloader QA checks](session-01.md#fig-mppg13a-t4) · [Figure and table index](../index.md#figure-index) · [5.1 Treatment-day afterloader QA](session-01.md#study-notes)

- [Radiation Safety](../5.10.%20Radiation%20Safety/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.8-cards)
- [❓ ABR Part 2 Question Bank](/05.%20Brachytherapy/Flashcards/#5.8-questions)

## Source questions and exercises { #questions-for-understanding }

Brachytherapy shielding problems — original exercises
