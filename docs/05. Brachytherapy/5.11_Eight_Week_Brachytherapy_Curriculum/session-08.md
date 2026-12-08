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

- [Powerpoint: McGill HDR Shielding_2_final](https://drive.google.com/file/d/1P5lrPjApBlL_Yq_UenPgipW1SvJWL7GB/view?usp=drivesdk)
- [TG 100](https://drive.google.com/file/d/1pU35T10LerPNkHXt8HScvgkcNN-3saZJ/view?usp=drivesdk)
- [Brachytherapy events powerpoint](https://docs.google.com/presentation/d/1aekhlBR4kOpRuFN-3dgY4d4MYxxPvKAL/edit?usp=drivesdk&ouid=100627622470360684241&rtpof=true&sd=true)
- [Brachy events – Fact sheet from US NRC](https://drive.google.com/file/d/11IjraGT8FPtdJMEkQURh2mGuiW7eeqsl/view?usp=drivesdk)

## Recommended Readings { #additional-readings }

- [McGinley Shielding Techniques for Rad Onc Facilities (Ch8)](https://drive.google.com/file/d/1FWay9Eb1NVLdwzE-Bi8em_PSYfUg7oVp/view?usp=drivesdk)
- [NCRP 151](https://drive.google.com/file/d/1RK7t2yvkHC7KwajCMSi-qKEnW8quLcWO/view?usp=drivesdk)
- NCRP 49
- [AAPM TG-275 — physics plan and chart review, brachytherapy section](https://drive.google.com/file/d/1RnUuLWjaq7cRK1k1DZ488SUoV90wRAsr/view?usp=drivesdk)

## Practicum

- Complete the problems listed in “Brachy Shielding Problems” powerpoint.

- Think of 2 possible failure modes in our clinical HDR workflow. Assign each an RPN score. Are there any checks we currently have and should do to reduce the occurrence or increase the detectability of these failure modes?

<span id="study-notes"></span>

## 1. HDR shielding { #hdr-shielding }

State workload, source position, distance, occupancy, barrier material and design goal for each occupied location in the assigned problems.

<figure class="chapter-figure" id="figure-r5-128"><a href="/assets/brachy-study/slide-figures/r5-128.png" aria-label="Enlarge Primary and secondary barrier terminology"><img src="/assets/brachy-study/slide-figures/r5-128.png" loading="lazy" alt="Primary and secondary barrier terminology"></a><figcaption><strong>1.1 Primary and secondary barrier terminology.</strong> Read the classification of primary radiation, leakage and scatter before working through the shielding exercise. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 128</a>. </small></figcaption></figure>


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

<figure id="fig-mppg13b-t1" class="chapter-figure atlas-figure"><a href="/assets/brachy-study/mppg13b-t1.png" aria-label="Enlarge Imaging at each stage of HDR treatment"><img loading="lazy" src="/assets/brachy-study/mppg13b-t1.png" alt="Imaging at each stage of HDR treatment"></a><figcaption><strong>2.1 Imaging at each stage of HDR treatment.</strong> Trace a treatment site across the table from placement to verification. Decide which transition could introduce a displacement that earlier images would miss. <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 1, p. 3</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption></figure>

## 3. Failure modes and brachytherapy events { #fmea-brachytherapy-events-and-program-safety }

Score severity, occurrence and detectability for each of two workflow failures. Calculate RPN as their product and explain which control changes which score.

<section class="rotation-notes"><h3>Risk analysis</h3><div class="notes-spread"><table><thead><tr><th scope="col">FMEA factor</th><th scope="col">Question to ask</th></tr></thead><tbody><tr><th scope="row">Occurrence</th><td>How often might the failure happen?</td></tr><tr><th scope="row">Severity</th><td>What would the consequence be if the failure reached the patient?</td></tr><tr><th scope="row">Detectability</th><td>How likely is the failure to escape the existing checks?</td></tr></tbody></table><figure id="fig-r5-slide-124" class="chapter-figure"><a href="/assets/brachy-study/r5-slide-124.png" aria-label="Enlarge Ranking failure modes"><img loading="lazy" src="/assets/brachy-study/r5-slide-124.png" alt="Ranking failure modes"></a><figcaption><strong>3.1 Ranking failure modes.</strong> Compare the occurrence, severity and detectability scales. Huq et al., TG-100, Table II, p. 4222. <small>Brook Byrd, R5 Reading Notes, slide 124.</small></figcaption></figure></div></section>

<figure id="fig-liu-jones-hdr-fmea-t4" class="chapter-figure atlas-figure"><a href="/assets/brachy-study/liu-jones-hdr-fmea-t4.png" aria-label="Enlarge Scored failure modes in gynecologic HDR"><img loading="lazy" src="/assets/brachy-study/liu-jones-hdr-fmea-t4.png" alt="Scored failure modes in gynecologic HDR"></a><figcaption><strong>3.2 Scored failure modes in gynecologic HDR.</strong> Compare the source-stuck and organ-at-risk change rows. The former had a higher severity score but a lower risk priority number in this program. Explain why a team reviews severity separately when selecting controls. <small><a href="https://doi.org/10.5114/jcb.2024.136295">Liu and Jones, Journal of Contemporary Brachytherapy (2024), Table 4, p. 39 (cropped)</a> · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a></small></figcaption></figure>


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

<figure id="fig-tg100-fig1" class="chapter-figure"><a href="/assets/brachy-study/tg100-fig1.png" aria-label="Enlarge Reading a fault tree"><img loading="lazy" src="/assets/brachy-study/tg100-fig1.png" alt="Reading a fault tree"></a><figcaption><strong>3.3 Reading a fault tree.</strong> Follow the inputs through their quality checks to see how failures can reach the process output. <small><a href="https://doi.org/10.1118/1.4947547">AAPM TG-100, Figure 1, PDF p. 9</a>.</small></figcaption></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-100, Risk Analysis Methods for Radiation Therapy Quality Management](https://www.aapm.org/pubs/reports/detail.asp?docid=156)

</details>

## 4. Independent plan checks { #independent-plan-checks-informed-by-fmea }

For each failure mode, specify an independent input, a check, the point in the workflow and the action if the check fails. Examples include reconstructing the channel map from the insertion record and reconciling treatment parameters with the written directive.

<figure id="fig-tg59-t16" class="chapter-figure atlas-figure"><a href="/assets/brachy-study/tg59-t16.png" aria-label="Enlarge HDR pretreatment safety checks"><img loading="lazy" src="/assets/brachy-study/tg59-t16.png" alt="HDR pretreatment safety checks"></a><figcaption><strong>4.1 HDR pretreatment safety checks.</strong> Pick one failure such as a switched transfer tube. Identify the corresponding pretreatment check, then use the TG-100 fault tree to consider how the error could escape detection. TG-59 presents this table as a checklist. <small><a href="https://doi.org/10.1118/1.598232">Kubo et al., AAPM TG-59 (1998), Table XVI, p. 401</a></small></figcaption></figure>

## Clinical discussion

### Radiation safety summary

- Connect each safeguard to a failure mode and an independent check. Record the assumptions supporting the shielding design and survey.

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th><th scope="col">Check your understanding</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=58">TG-56</a></th><td>Organize brachytherapy QA around source strength, applicator geometry, treatment planning and the transfer of information into delivery.</td><td><details><summary>Practice task</summary>Trace one mock implant from source assay to plan and treatment record. Identify the independent evidence that verifies the source strength and the evidence that verifies the correct physical applicator.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">TG-59</a></th><td>Connect the written prescription, reconstruction, source-path connections, treatment delivery and post-treatment checks in an HDR workflow.</td><td><details><summary>Practice task</summary>For a mock plan with two channels transposed, show where a comparison of the physical connections to an independent channel map would reveal the problem, even with a correct total treatment time.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=156">TG-100</a></th><td>Use a process map to identify failure modes, then distinguish their causes, effects, likelihood and ability to escape detection.</td><td><details><summary>Practice task</summary>Map a catheter-labeling error from simulation to connection. Propose one preventive control and one independent detection step, then explain which risk factor each changes.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=198">TG-275</a></th><td>Use the report’s gynecologic HDR review to prioritize checks that can detect high-risk errors before treatment.</td><td><details><summary>Practice task</summary>Given a mock GYN plan, its written directive and an independent insertion diagram, demonstrate checks of prescription and channel correspondence. Explain which mismatch would escape a review confined to the dose distribution.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=133">TG-160</a></th><td>Describe the radiation safety officer’s authority and responsibilities in a medical program’s incident response.</td><td><details><summary>Practice task</summary>For a simulated source incident, distinguish immediate protective actions under the facility procedure from the RSO’s subsequent investigation and review of applicable reporting requirements.</details></td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.70118">MPPG 13.a B</a></th><td>Identify when imaging verifies an implant during an HDR course.</td><td><details><summary>Practice task</summary>Find one treatment site and name the failure that a verification image could detect. See Table 1.</details></td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Assigned to this chapter**

<ul>
<li><a href="https://drive.google.com/file/d/19fTavyzf7ZILn9av5magDlL4vJ7GpTSO/view?usp=drivesdk" title="Week 8 - 49 CFR Part 173 Subpart I (up to date as of 12-07-2023).pdf">49 CFR Part 173, Subpart I · Class 7 radioactive materials (2023 copy)</a> <small>(PDF)</small></li>
<li><a href="https://docs.google.com/presentation/d/1aekhlBR4kOpRuFN-3dgY4d4MYxxPvKAL/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="Week 8 - Brachytherapy Events.pptx">Brachytherapy events</a> <small>(PPTX)</small></li>
<li><a href="https://docs.google.com/presentation/d/1W_GT40q0_ZE05y3VAeTL1SuVtOk1AN3g/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="Week 8 - Brachy shielding problems.pptx">Brachytherapy shielding problems</a> <small>(PPTX)</small></li>
<li><a href="https://drive.google.com/file/d/1FWay9Eb1NVLdwzE-Bi8em_PSYfUg7oVp/view?usp=drivesdk" title="Week 8 - McGinley - Shielding Techniques for Radiation Oncology Facilitites.pdf">McGinley · Shielding Techniques for Radiation Oncology Facilities</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1RK7t2yvkHC7KwajCMSi-qKEnW8quLcWO/view?usp=drivesdk" title="Week 8 - NCRP Report No. 151.pdf">NCRP Report 151 · Structural shielding design</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1UHNFIoA_q5uKnwCkYm7dlD6xPaX347YH/view?usp=drivesdk" title="Week 8 - TG100 - 2-FMEA_Guide.pdf">TG-100 · FMEA guide</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1pU35T10LerPNkHXt8HScvgkcNN-3saZJ/view?usp=drivesdk" title="Week 8 - TG-100 Risk Analysis Methods.pdf">TG-100 · Risk analysis methods</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1RnUuLWjaq7cRK1k1DZ488SUoV90wRAsr/view?usp=drivesdk" title="Week 8 - TG-275 chart checks.pdf">TG-275 · Physics plan and chart review</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/11IjraGT8FPtdJMEkQURh2mGuiW7eeqsl/view?usp=drivesdk" title="Week 8 - Brachy Events - Fact Sheet from US NRC.pdf">U.S. NRC · Brachytherapy events fact sheet</a> <small>(PDF)</small></li>
</ul>

**Supporting files**

<ul>
<li><a href="https://docs.google.com/spreadsheets/d/1DlmcEM4RU3mKu8XE-cBXV53xXickzpFc/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - HDR Library cases.xlsx">HDR library cases</a> <small>(XLSX)</small></li>
<li><a href="https://drive.google.com/file/d/1zyw57cSP3ftecWgt8FeE3z2ZlmFatck6/view?usp=drivesdk" title="_Khan - Tx Planning.pdf">Khan · Treatment planning</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1P5lrPjApBlL_Yq_UenPgipW1SvJWL7GB/view?usp=drivesdk" title="McGill RadOnc Shielding - shielding_2_final.pdf">McGill · Radiation oncology shielding</a> <small>(PDF)</small></li>
<li><a href="https://docs.google.com/spreadsheets/d/1ZbJJvUe8jeGVYnJS2CHQJBOujWWyNaik/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - Sample brachy cases log.xlsx">Sample brachytherapy case log</a> <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplied course files (9)</summary><p>These links open the supplied copies in Google Drive with their existing access settings.</p><ul><li><a href="https://drive.google.com/file/d/14DmtFxnvZuP0nUmRfXJr_Fjj84dpYpSR/view?usp=drivesdk">10 CFR Part 35 · 2024 course copy</a><small>10 CFR Part 35 (up to date as of 6-14-2024).pdf</small></li><li><a href="https://drive.google.com/file/d/11C8mBTrIsUF0Ez5M4liIWeZ3dlz69CtC/view?usp=drivesdk">AAPM MPPG 13.a · HDR brachytherapy, Part A</a><small>MPPG13 a  HDR brachytherapy  part A.pdf</small></li><li><a href="https://drive.google.com/file/d/17KaQBG9Mcpk7hP-aYO2JC-DT004tW3Vs/view?usp=drivesdk">AAPM TG-59 · HDR treatment delivery</a><small>TG 59_HDR brachytherapy treatment delivery.pdf</small></li><li><a href="https://drive.google.com/file/d/1jSeGDnhFQYGz6894ysRQpqdW8bfFIxFB/view?usp=drivesdk">AAPM TG-56 · Brachytherapy physics practice</a><small>TG 56_code of practice for brachytherapy physics.pdf</small></li><li><a href="https://drive.google.com/file/d/1TpYWB6yFX9PTY1RsyWXgZjaSkwkPQPFx/view?usp=drivesdk">AAPM TG-160 · Radiation safety officer qualifications</a><small>TG 160 - RSO qualifications.pdf</small></li><li><a href="https://drive.google.com/file/d/1Bl73hLpzIhuQ3LrGe1BzpiYnmObPklak/view?usp=drivesdk">Megan’s notes · NRC Regulations</a><small>NRC Regulations.pdf</small></li><li><a href="https://drive.google.com/file/d/12h9ZwZJ6IFy5ru4nOb1e6xo_qGrpUufK/view?usp=drivesdk">Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 2</a><small>MPHY606_class9_2022_brachydosecalc2_Hubley.pdf</small></li><li><a href="https://docs.google.com/presentation/d/1tzAWaP-2uxy3fVay5mdbwjPPUp6gEX5p/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true">Mentor presentation · Brachytherapy events</a><small>Brachytherapy Events.pptx</small></li><li><a href="https://docs.google.com/presentation/d/1ralteFeluwYzGHCzKSBeWmv9-o6iFNs7/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true">Mentor presentation · Brachytherapy shielding problems</a><small>Brachy shielding problems.pptx</small></li></ul></details>



### Detailed topic resources

[Find the treatment-day afterloader QA checks](session-01.md#fig-mppg13a-t4) · [Figure and table index](../index.md#figure-index) · [5.1 Treatment-day afterloader QA](session-01.md#study-notes)

- [Radiation Safety](../5.10.%20Radiation%20Safety/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.8-cards)
- [❓ ABR Part 2 Question Bank](/05.%20Brachytherapy/Flashcards/#5.8-questions)

## ABR-style practice questions { #questions-for-understanding }

<div data-prompt><p><strong>1. Which three ratings determine the risk priority number in the supplied FMEA table?</strong></p><details><summary>Show answer and source</summary><p>Multiply occurrence, severity and detectability. A failure that is harder to detect receives a higher detectability score.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-8-1.png"><img loading="lazy" src="/assets/brachy-study/review/5-8-1.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 124"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 124</a> · <a href="/assets/brachy-study/review/5-8-1.png">Enlarge excerpt</a></figcaption></figure></details></div>

<div data-prompt><p><strong>2. After remote afterloading, what must the portable-instrument survey confirm under §35.604(a)?</strong></p><details><summary>Show answer and source</summary><p>Survey both the patient and the remote afterloader to confirm removal of the source from the patient and its return to the shielded position.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-8-2.png"><img loading="lazy" src="/assets/brachy-study/review/5-8-2.png" alt="Source excerpt from 10 CFR Part 35 · 2024 course copy, PDF p. 51"></a><figcaption><a href="https://drive.google.com/file/d/14DmtFxnvZuP0nUmRfXJr_Fjj84dpYpSR/view?usp=drivesdk">10 CFR Part 35 · 2024 course copy, PDF p. 51</a> · <a href="/assets/brachy-study/review/5-8-2.png">Enlarge excerpt</a></figcaption></figure></details></div>

<div data-prompt><p><strong>3. Under §35.41(b)(4), what transfer must the written procedures verify for computer-generated dose calculations?</strong></p><details><summary>Show answer and source</summary><p>They must verify correct transfer of the calculations into the consoles of the applicable therapeutic medical units.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-8-3.png"><img loading="lazy" src="/assets/brachy-study/review/5-8-3.png" alt="Source excerpt from 10 CFR Part 35 · 2024 course copy, PDF p. 19"></a><figcaption><a href="https://drive.google.com/file/d/14DmtFxnvZuP0nUmRfXJr_Fjj84dpYpSR/view?usp=drivesdk">10 CFR Part 35 · 2024 course copy, PDF p. 19</a> · <a href="/assets/brachy-study/review/5-8-3.png">Enlarge excerpt</a></figcaption></figure></details></div>
