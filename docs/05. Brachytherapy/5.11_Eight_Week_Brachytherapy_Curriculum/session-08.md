# 5.8 HDR shielding, program safeguards, FMEA and brachytherapy plan checks

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

<span id="content-outline"></span>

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

<span id="study-notes"></span>

## 1. HDR shielding { #hdr-shielding }


<figure class="chapter-figure" id="figure-r5-128"><figcaption><strong>1.1 Primary and secondary barrier terminology.</strong> <small>R5 Reading Notes, slide 128. </small> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-128.png" aria-label="Enlarge Primary and secondary barrier terminology"><img src="/assets/brachy-study/slide-figures/r5-128.png" loading="lazy" alt="Primary and secondary barrier terminology"></a></figure>


<details markdown="1">
<summary>Detailed study notes</summary>

In the supplied HDR example, required barrier transmission is proportional to the design goal and the square of the source-to-point distance, and inversely proportional to weekly workload and occupancy. The workload depends on source activity and treatment time. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup>

The lecture example uses a 10 Ci iridium-192 source and 250 minutes of treatment per week. With a weekly workload of 19.2 cGy at 1 m, a point 2 m away, full occupancy and a design goal of 0.04 cGy per week, the required transmission is approximately 0.008. <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[NCRP Report 151](https://ncrponline.org/wp-content/themes/ncrp/PDFs/Rept_151_Press_Release.pdf) · [10 CFR Part 20](https://www.ecfr.gov/current/title-10/chapter-I/part-20)

</details>

## 2. HDR program safeguards { #safety-considerations-and-safeguards-for-starting-an-hdr-program }


<figure id="fig-mppg13b-t1" class="chapter-figure atlas-figure"><figcaption><strong>2.1 Imaging at each stage of HDR treatment.</strong> <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 1, p. 3</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small> <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup></figcaption><a href="/assets/brachy-study/mppg13b-t1.png" aria-label="Enlarge Imaging at each stage of HDR treatment"><img loading="lazy" src="/assets/brachy-study/mppg13b-t1.png" alt="Imaging at each stage of HDR treatment"></a></figure>

## 3. Failure modes and brachytherapy events { #fmea-brachytherapy-events-and-program-safety }

In failure modes and effects analysis, the risk priority number is the product of occurrence, severity and detectability scores. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup>

<section class="rotation-notes"><h3>Risk analysis</h3><div class="notes-spread"><table><thead><tr><th scope="col">FMEA factor</th><th scope="col">Question to ask</th></tr></thead><tbody><tr><th scope="row">Occurrence</th><td>How often might the failure happen? <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup></td></tr><tr><th scope="row">Severity</th><td>What would the consequence be if the failure reached the patient? <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup></td></tr><tr><th scope="row">Detectability</th><td>How likely is the failure to escape the existing checks? <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup></td></tr></tbody></table><figure class="chapter-figure" id="fig-r5-slide-124"><figcaption><strong>3.1 Ranking failure modes.</strong> Huq et al., TG-100, Table II, p. 4222.  <small>R5 Reading Notes, slide 124.</small> <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup></figcaption><a aria-label="Enlarge Ranking failure modes" href="/assets/brachy-study/r5-slide-124.png"><img alt="Ranking failure modes" loading="lazy" src="/assets/brachy-study/r5-slide-124.png"/></a></figure></div></section>

<figure id="fig-liu-jones-hdr-fmea-t4" class="chapter-figure atlas-figure"><figcaption><strong>3.2 Scored failure modes in gynecologic HDR.</strong> <small><a href="https://doi.org/10.5114/jcb.2024.136295">Liu and Jones, Journal of Contemporary Brachytherapy (2024), Table 4, p. 39 (cropped)</a> · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a></small> <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup></figcaption><a href="/assets/brachy-study/liu-jones-hdr-fmea-t4.png" aria-label="Enlarge Scored failure modes in gynecologic HDR"><img loading="lazy" src="/assets/brachy-study/liu-jones-hdr-fmea-t4.png" alt="Scored failure modes in gynecologic HDR"></a></figure>


<details markdown="1">
<summary>Detailed study notes</summary>

The risk priority number is the product of occurrence, severity and detectability scores. TG-100 describes it as a relative ranking of the risk associated with an undetected failure mode. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup>

The supplied regulation sets separate medical-event criteria for permanent implant brachytherapy. For other administrations, the applicable dose and deviation criteria must be read together with the type of event. <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup>

</details>

<figure id="fig-tg100-fig1" class="chapter-figure"><figcaption><strong>3.3 Reading a fault tree.</strong> <small><a href="https://doi.org/10.1118/1.4947547">AAPM TG-100, Figure 1, PDF p. 9</a>.</small> <sup><a href="#source-9" aria-label="Reference 9">[9]</a></sup></figcaption><a href="/assets/brachy-study/tg100-fig1.png" aria-label="Enlarge Reading a fault tree"><img loading="lazy" src="/assets/brachy-study/tg100-fig1.png" alt="Reading a fault tree"></a></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-100, Risk Analysis Methods for Radiation Therapy Quality Management](https://www.aapm.org/pubs/reports/detail.asp?docid=156)

</details>

## 4. Independent plan checks { #independent-plan-checks-informed-by-fmea }

TG-275 uses risk analysis to prioritize checks during physics plan and chart review. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup>

<figure id="fig-tg59-t16" class="chapter-figure atlas-figure"><figcaption><strong>4.1 HDR pretreatment safety checks.</strong> Identify the corresponding pretreatment check, then use the TG-100 fault tree to consider how the error could escape detection. TG-59 presents this table as a checklist. <small><a href="https://doi.org/10.1118/1.598232">Kubo et al., AAPM TG-59 (1998), Table XVI, p. 401</a></small> <sup><a href="#source-11" aria-label="Reference 11">[11]</a></sup></figcaption><a href="/assets/brachy-study/tg59-t16.png" aria-label="Enlarge HDR pretreatment safety checks"><img loading="lazy" src="/assets/brachy-study/tg59-t16.png" alt="HDR pretreatment safety checks"></a></figure>

## Clinical discussion

### Radiation safety summary

The supplied regulation sets separate medical-event criteria for permanent implant brachytherapy. For other administrations, the applicable dose and deviation criteria must be read together with the type of event. <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=58">TG-56</a></th><td>TG-56 organizes quality assurance around program goals, equipment and clinical practice, including patient and staff safety. <sup><a href="#source-12" aria-label="Reference 12">[12]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">TG-59</a></th><td>The area monitor indicates whether radiation is present in the room. TG-59 describes a separate survey of the patient and room with a portable detector to confirm that the source has returned to shielded storage. <sup><a href="#source-13" aria-label="Reference 13">[13]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=156">TG-100</a></th><td>The risk priority number is the product of occurrence, severity and detectability scores. TG-100 describes it as a relative ranking of the risk associated with an undetected failure mode. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=198">TG-275</a></th><td>TG-275 applies risk analysis to physics plan and chart review. Its brachytherapy analysis specifically addresses gynecologic HDR treatments, alongside separate photon and proton external-beam analyses. <sup><a href="#source-14" aria-label="Reference 14">[14]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=133">TG-160</a></th><td>The report discusses the training and experience of the radiation safety officer responsible for a medical radiation protection program. <sup><a href="#source-15" aria-label="Reference 15">[15]</a></sup></td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.70118">MPPG 13.a B</a></th><td>Table 1 distinguishes imaging recommendations by treatment site and by the purpose of imaging the applicator. <sup><a href="#source-16" aria-label="Reference 16">[16]</a></sup></td></tr></tbody></table>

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

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1">R5 Reading Notes, slide 128</li>
<li id="source-2"><a href="/assets/brachy-readings/mcgill-radonc-shielding-shielding-2-final.pdf#page=59">McGill, Radiation Oncology Shielding, HDR brachytherapy, PDF pp. 59–60</a></li>
<li id="source-3"><a href="/assets/brachy-readings/mcgill-radonc-shielding-shielding-2-final.pdf#page=62">McGill, Radiation Oncology Shielding, HDR worked example, PDF pp. 62–64</a></li>
<li id="source-4"><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 1, p. 3</a></li>
<li id="source-5">R5 Reading Notes, slide 124</li>
<li id="source-6"><a href="/assets/brachy-readings/week-8-tg-100-risk-analysis-methods.pdf#page=13">AAPM TG-100, risk priority number, PDF p. 13</a></li>
<li id="source-7"><a href="https://doi.org/10.5114/jcb.2024.136295">Liu and Jones, Journal of Contemporary Brachytherapy (2024), Table 4, p. 39 (cropped)</a></li>
<li id="source-8"><a href="https://www.ecfr.gov/current/title-10/section-35.3045">10 CFR § 35.3045</a> · 10 CFR Part 35 (up to date as of 6-14-2024).pdf · PDF page 72</li>
<li id="source-9"><a href="https://doi.org/10.1118/1.4947547">AAPM TG-100, Figure 1, PDF p. 9</a></li>
<li id="source-10"><a href="/assets/brachy-readings/week-8-tg-275-chart-checks.pdf#page=2">AAPM TG-275, strategies for effective physics plan and chart review</a></li>
<li id="source-11"><a href="https://doi.org/10.1118/1.598232">Kubo et al., AAPM TG-59 (1998), Table XVI, p. 401</a></li>
<li id="source-12"><a href="/assets/brachy-readings/week-2-tg-56-code-of-practice-for-brachytherapy-physics.pdf#page=1">AAPM TG-56, code of practice for brachytherapy physics, PDF pp. 1–2</a></li>
<li id="source-13"><a href="/assets/brachy-readings/week-1-tg-59-hdr-brachytherapy-treatment-delivery.pdf#page=19">AAPM TG-59, post-treatment quality assurance, PDF p. 19</a></li>
<li id="source-14"><a href="/assets/brachy-readings/week-8-tg-275-chart-checks.pdf#page=1">AAPM TG-275, plan and chart review, PDF pp. 1–2</a></li>
<li id="source-15"><a href="/assets/brachy-readings/week-7-tg-160-rso-qualifications.pdf#page=7">AAPM TG-160, radiation safety officer qualifications, PDF p. 7</a></li>
<li id="source-16"><a href="/assets/brachy-readings/week-1-mppg13-a-hdr-brachytherapy-part-b.pdf#page=3">AAPM MPPG 13.a Part B, Table 1, PDF p. 3</a></li>
</ol>
