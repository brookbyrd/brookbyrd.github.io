# 5.3 Source Exchange

<span id="content-outline"></span>

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#topic">1 Topic</a></li>
<li><a href="#source-figure">1.1 Inside a well chamber</a></li>
<li><a href="#readings">2 Readings</a></li>
<li><a href="#practice">3 Suggested Practicum:</a></li>
<li><a href="#study-summary">4 Study Summary</a></li>
<li><a href="#source-exchange-and-independent-verification">4.1 Source exchange and independent verification</a></li>
<li><a href="#the-independent-well-chamber-comparison">4.2 The independent well-chamber comparison</a></li>
<li><a href="#study-resources">5 Study Resources</a></li>
<li><a href="#chapter-practice">6 Source questions and exercises</a></li>
</ol>



<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


## 1 Topic { #topic }
- Connect independent source-strength measurement to the certificate, treatment planning system, and afterloader.




<figure class="chapter-figure" id="source-figure"><figcaption><strong>1.1 Inside a well chamber</strong> Follow the source insert into the chamber and locate the collecting electrode. <small>R5 Reading Notes, slide 70.</small></figcaption><a aria-label="Enlarge Inside a well chamber" href="/assets/brachy-study/r5-slide-70.png"><img alt="Inside a well chamber" loading="lazy" src="/assets/brachy-study/r5-slide-70.png"/></a></figure>

## 2 Readings { #readings }

<a download href="/assets/chapter-references/5-3-source-exchange-9e18f3.ris">Download reference library (.ris)</a>
1. [AAPM MPPG 13.a Part B](https://www.aapm.org/pubs/mppg/detail.asp?docid=304)
1. [AAPM TG-138 source strength uncertainty](https://www.aapm.org/pubs/reports/detail.asp?docid=123)
1. [AAPM MPPG 13.a Part A — Afterloader QA, Table 4](https://www.aapm.org/pubs/mppg/detail.asp?docid=266)
1. [AAPM Report 229 — High-energy source data](https://www.aapm.org/pubs/reports/detail.asp?docid=148)
1. [AAPM TG-56 — Source calibration and QA](https://www.aapm.org/pubs/reports/detail.asp?docid=58)
1. [AAPM Report 98 — Third-party source calibration and physicist responsibilities](https://doi.org/10.1118/1.2959723)
1. [10 CFR §35.633 — Full calibration measurements](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.633)


## 3 Suggested Practicum: { #practice }

- Complete TG-43 1D and 2D calculation exercises
- Perform one source exchange (this will happen at some point during the rotation, not necessarily this week)

<small>Source: Brachytherapy Rotation Schedule v3, plan / assignment.</small>

## 4 Study Summary { #study-summary }
- **Related references** Compare [MPPG 13.a Part A, Table 4 and §7.1.2](https://www.aapm.org/pubs/mppg/detail.asp?docid=266) and [TG-138, air-kerma-strength calibration chain](https://www.aapm.org/pubs/reports/detail.asp?docid=123).


### 4.1 Source exchange and independent verification { #source-exchange-and-independent-verification }
- A source exchange changes the physical source and the source data used by the planning and delivery systems.
- The source certificate, radionuclide, source model, serial or lot identifier, calibration date, reference date/time, and stated strength must be reconciled with the unit configuration and written records.
- Decay correction should be independently checked using the correct half-life and reference time.
- The exchange procedure also tests source-position accuracy, timer behavior, transfer path, applicator/connector fit, safety interlocks, and radiation survey response according to the current manufacturer and institutional procedures.
- Well-chamber measurements depend on the chamber, insert, electrometer, setup geometry, calibration coefficient, environmental corrections when applicable, and correct reference position.
- A well chamber used for brachytherapy source measurements should not be conflated with a radionuclide dose calibrator used to assay nuclear-medicine doses.
- Independent measurements and review help identify transcription, timing, geometry, and equipment errors.
- The applicable acceptance limits are the current guideline and local procedure, not a generic value from an old checklist.

- **Read alongside** [AAPM TG-40, Comprehensive QA for Radiation Oncology](https://www.aapm.org/pubs/reports/detail.asp?docid=45) · [AAPM TG-56, Code of Practice for Brachytherapy Physics](https://www.aapm.org/pubs/reports/detail.asp?docid=58)


### 4.2 The independent well-chamber comparison { #the-independent-well-chamber-comparison }
- **Measurement chain:** Check the source model and chamber calibration, use the appropriate insert, find the maximum-response position, and apply corrections specified for that system.
- **Time alignment:** Compare the measured value and certificate value at the same instant, then verify the planning and delivery entries use the correct reference date and strength units.
- **MPPG 13.a Part A Table 4:** Source strength is measured at source exchange. The guideline lists 3% recommended and 5% required agreement.
- **Report 98 scope:** The third-party calibration report concerns low-energy sources. It is useful context for responsibility and traceability alongside the HDR-specific guideline.
- **Instrument distinction:** An HDR source well chamber measures calibrated source strength. The nuclear medicine radionuclide calibrator in TG-181 measures activity for a radionuclide and assay geometry.

---


## 5 Study Resources { #study-resources }
- <a href="/05.%20Brachytherapy/Flashcards/">🧠 Brachytherapy Flashcards</a>
- <a href="#chapter-practice">Source questions and exercises</a>

## 6 Source questions and exercises { #chapter-practice }

<div data-prompt><p class="card-context">From exposure to TG-43</p><h3>What was wrong with the old way?</h3><details><summary>Show answer</summary><p>The old way is based on exposure (measured in air) What we care about is dose (in tissue)</p></details><p class="card-source"><small>R5 Reading Notes, slide 85</small></p></div>
<div data-prompt><p class="card-context">TG 43 – Geometry Function, G</p><h3>Why is this separate from g or F?</h3><details><summary>Show answer</summary><p>So we can interpolate more accurately</p></details><p class="card-source"><small>R5 Reading Notes, slide 96</small></p></div>
<div data-prompt><p class="card-context">TG 43</p><h3>When do you use 1D vs 2D?</h3><details><summary>Show answer</summary><p>2D when you know the source orientation during the delivery of the dose (in HDR, the source has a fixed orientation during the entire dose delivery) 1D when you don’t know the source orientation. (In prostate seed implants, the seed orientation at time of placement is known, but the seeds move around over the delivery time (months))</p></details><p class="card-source"><small>R5 Reading Notes, slide 101</small></p></div>
<div data-prompt><p class="card-context">TG 43: Consensus data</p><h3>What is consensus data?</h3><details><summary>Show answer</summary><p>Averages of measurement and Monte Carlo data published in the literature</p></details><p class="card-source"><small>R5 Reading Notes, slide 102</small></p></div>

[QUIZ 8- TG43_TG186_Dose_Algorithms](/01.%20Therapy%20Physics%20Basics/QUIZZES/QUIZ%208-%20TG43_TG186_Dose_Algorithms.pdf)
