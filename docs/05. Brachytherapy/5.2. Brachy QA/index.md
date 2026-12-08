# 5.2 Brachy QA

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#topic">1 Topic</a></li>
<li><a href="#source-figure">1.1 Afterloader QA</a></li>
<li><a href="#readings">2 Readings</a></li>
<li><a href="#practice">3 Practicum</a></li>
<li><a href="#study-summary">4 Study Summary</a></li>
<li><a href="#hdr-treatment-pathway-and-remote-afterloader">4.1 HDR treatment pathway and remote afterloader</a></li>
<li><a href="#daily-qa-and-emergency-readiness">4.2 Daily QA and emergency readiness</a></li>
<li><a href="#reading-aapm-mppg-13a-part-a-table-4">4.3 Reading AAPM MPPG 13.a Part A Table 4</a></li>
<li><a href="#related-study-pages">5 Related study pages</a></li>
<li><a href="#cfr-source-excerpts">6 10 CFR source excerpts</a></li>
<li><a href="#cfr-35-643">6.1 §35.643 Remote afterloader periodic spot checks</a></li>
<li><a href="#study-resources">7 Study Resources</a></li>
<li><a href="#chapter-practice">8 ABR-style practice questions</a></li>
</ol>



<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


## 1 Topic { #topic }
- Follow the HDR treatment chain and explain what each layer of QA can detect.




<figure class="source-table" id="source-figure"><figcaption><strong>1.1 Afterloader QA</strong><br/>Use the frequency column to distinguish daily tests from source-exchange and after-service checks.</figcaption><a aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 4" href="/assets/brachy-study/mppg13a-t4.png"><img alt="Afterloader QA, Table 4 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)" loading="lazy" src="/assets/brachy-study/mppg13a-t4.png"/></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 4, p. 10. <a href="/assets/brachy-study/mppg13a-t4.png">View full size</a></p></figure>

## 2 Readings { #readings }
1. [AAPM MPPG 13.a Part A](https://www.aapm.org/pubs/mppg/detail.asp?docid=266)
1. [AAPM MPPG 13.a Part B](https://www.aapm.org/pubs/mppg/detail.asp?docid=304)
1. [AAPM TG-59](https://www.aapm.org/pubs/reports/detail.asp?docid=60)
1. [AAPM TG-56 — Brachytherapy physics code of practice](https://www.aapm.org/pubs/reports/detail.asp?docid=58)
1. [AAPM TG-40 — Historical comprehensive QA framework](https://www.aapm.org/pubs/reports/detail.asp?docid=45)
1. [AAPM TG-100 — Failure modes and risk analysis](https://www.aapm.org/pubs/reports/detail.asp?docid=156)
1. [AAPM MPPG 11.a — Plan and chart review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8425907/)
1. [10 CFR §35.643 — Periodic spot-checks](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.643)


## 3 Practicum { #practice }
1. Observe one supervised daily HDR QA session or use an equivalent afterloader simulation.
1. Repeat the daily QA checklist independently in a supervised or simulated setting. Record what each check measures, the result, and the expected follow-up for a failed check.
1. Propose two HDR workflow failures. Assign severity, occurrence, and detectability scores in a training FMEA and identify a control for each.


## 4 Study Summary { #study-summary }
- **Related references** Compare [MPPG 13.a Part A, Table 4 and §7.1](https://www.aapm.org/pubs/mppg/detail.asp?docid=266) and the workflow in [Part B](https://pmc.ncbi.nlm.nih.gov/articles/PMC12256571/).


### 4.1 HDR treatment pathway and remote afterloader { #hdr-treatment-pathway-and-remote-afterloader }
- HDR brachytherapy places a high-activity sealed source near or within the target for a controlled dwell time.
- In a remote afterloader, the source remains shielded in the unit until a treatment command sends it through a transfer tube into a planned channel.
- The source advances through programmed dwell positions; dose at each position is proportional to source strength and dwell time, modified by source geometry and attenuation/scatter in the patient and applicator.
- After the final dwell, the source retracts into the shielded safe.
- A useful mental model is a chain of linked records and physical components: patient identity and written directive → applicator and channel map → image set and contours → plan and dwell positions → transfer tubes and afterloader channels → delivery record → post-treatment survey and documentation.
- A mismatch anywhere in that chain can cause a wrong-site, wrong-channel, or wrong-dose event.
- For Ir-192, the half-life is about 73.8 days, so source strength decreases continuously.
- The source date and expected activity must agree across the certificate, treatment-planning system, console, and treatment record.
- Clinical source exchange schedules and strength entries are unit-specific.

- **Read alongside** [AAPM MPPG 13.a Part A (2023)](https://www.aapm.org/pubs/mppg/detail.asp?docid=266) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60) · [AAPM TG-43U1 brachytherapy dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=85)


### 4.2 Daily QA and emergency readiness { #daily-qa-and-emergency-readiness }
- Daily QA is a risk-control layer before the first treatment.
- The local checklist should verify the correct source and source date, displayed activity or decay information, timer performance, source-position accuracy, channel identification, transfer-tube integrity, applicator compatibility, door and console interlocks, emergency stop/retract functions, audiovisual communication, and radiation monitor operation.
- Each test has a defined method, frequency, acceptance criterion, and record in the local procedure.
- Do not substitute a remembered tolerance for the current procedure or the current AAPM practice guideline.
- A failed check is a stop condition.
- Secure the room and notify the supervising physicist or RSO according to procedure.
- For a suspected failure to retract, use the facility’s written emergency procedure: protect staff and patient, call for assistance, use a survey meter from the prescribed location, and follow the approved recovery steps.
- Never improvise source handling.
- A source should be handled only by trained authorized personnel using the specified emergency tools and method.

- **Read alongside** [AAPM MPPG 13.a Part B (2025)](https://www.aapm.org/pubs/mppg/detail.asp?docid=304) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60)


### 4.3 Reading AAPM MPPG 13.a Part A Table 4 { #reading-aapm-mppg-13a-part-a-table-4 }
| Item | Timing in Table 4 | Published value or comparison |
| --- | --- | --- |
| Source positioning accuracy | Source exchange and patient treatment day | 1 mm recommended and 2 mm required |
| Timer accuracy | Source exchange and patient treatment day | 1 second or 1%, whichever is greater |
| Decayed source value in the console | Source exchange and patient treatment day | 1% relative to the decay chart |
| Timer linearity | After service | 1% recommended and 3% required |

- **Different checks:** A timer-accuracy measurement tests elapsed time. Timer linearity tests proportionality across programmed times. Independent clinical plan review addresses the patient and plan.
- **Independent calculation versus review:** MPPG 13.a Part B distinguishes a secondary independent dose calculation, which it treats as optional, from independent review of the clinical plan.
- **FMEA:** Map the process, list what can fail, and estimate severity, occurrence and detectability. Use the ratings to support prioritization and revisit the controls after changes.
- **Applicability:** Use the report’s definitions and notes, the license requirements, and the facility’s approved QA procedure when applying these values.


## 5 Related study pages { #related-study-pages }
- <a href="Daily,%20Monthly,%20and%20Annual%20QA/">Daily, monthly, and annual QA</a>
- <a href="Planning%20Chart%20Check/">Planning chart check</a>


## 6 10 CFR source excerpts { #cfr-source-excerpts }

### 6.1 §35.643 Remote afterloader periodic spot checks { #cfr-35-643 }
[![Screenshot excerpts from 10 CFR §35.643, Remote afterloader periodic spot checks.](../../assets/brachy-study/cfr-35-643.png)](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.643)

- **Screenshot source** [GovInfo 2026 annual CFR edition](https://www.govinfo.gov/content/pkg/CFR-2026-title10-vol1/pdf/CFR-2026-title10-vol1-sec35-643.pdf). [Read the full current eCFR section](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.643).

---


## 7 Study Resources { #study-resources }
- <a href="/05.%20Brachytherapy/Flashcards/">🧠 Brachytherapy Flashcards</a>
- <a href="#chapter-practice">ABR Part 2 Question Bank</a>

## 8 ABR-style practice questions { #chapter-practice }

<div data-prompt><p><strong>1. In the source-exchange workflow shown in the notes, what measurement uses film?</strong></p><details><summary>Show answer and source</summary><p>The positional accuracy check. The workflow uses film to record the source position.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-1-1.png"><img loading="lazy" src="/assets/brachy-study/review/5-1-1.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 68"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 68</a> · <a href="/assets/brachy-study/review/5-1-1.png">Enlarge excerpt</a></figcaption></figure></details></div>

<div data-prompt><p><strong>2. What recommended and required tolerances does MPPG 13.a Table 4 give for source positioning accuracy?</strong></p><details><summary>Show answer and source</summary><p>The recommended tolerance is 1 mm and the required tolerance is 2 mm. The table lists testing on treatment days and at source exchange.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-1-2.png"><img loading="lazy" src="/assets/brachy-study/review/5-1-2.png" alt="Source excerpt from AAPM MPPG 13.a · HDR brachytherapy, Part A, PDF p. 11"></a><figcaption><a href="https://drive.google.com/file/d/11C8mBTrIsUF0Ez5M4liIWeZ3dlz69CtC/view?usp=drivesdk">AAPM MPPG 13.a · HDR brachytherapy, Part A, PDF p. 11</a> · <a href="/assets/brachy-study/review/5-1-2.png">Enlarge excerpt</a></figcaption></figure></details></div>

<details><summary>How do timer accuracy and timer linearity test different properties?</summary><p>Accuracy compares delivered and programmed time. Linearity checks proportionality across a range of programmed times.</p></details>
