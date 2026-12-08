# 5.10 Radiation Safety

<span id="content-outline"></span>

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#topic">1 Topic</a></li>
<li><a href="#source-figure">1.1 HDR pretreatment safety checks</a></li>
<li><a href="#readings">2 Readings</a></li>
<li><a href="#study-summary">4 Study Summary</a></li>
<li><a href="#written-directives-and-operating-procedures">4.1 Written directives and operating procedures</a></li>
<li><a href="#source-security-survey-and-transport">4.2 Source security, survey, and transport</a></li>
<li><a href="#patient-release-and-written-instructions">4.3 Patient release and written instructions</a></li>
<li><a href="#regulatory-distinctions-and-shielding-assumptions">4.4 Regulatory distinctions and shielding assumptions</a></li>
<li><a href="#hdr-shielding">5 HDR Shielding</a></li>
<li><a href="#shielding-design-inputs">5.1 Design inputs</a></li>
<li><a href="#shielding-worked-example">5.2 Worked transmission example</a></li>
<li><a href="#shielding-readings">5.3 Shielding readings</a></li>
<li><a href="#related-study-pages">6 Related study pages</a></li>
<li><a href="#cfr-source-excerpts">7 10 CFR source excerpts</a></li>
<li><a href="#cfr-35-40">7.1 §35.40 Written directives</a></li>
<li><a href="#cfr-35-3045">7.2 §35.3045 Definition and criteria for medical events</a></li>
<li><a href="#cfr-35-75">7.3 §35.75 Patient release and written instructions</a></li>
<li><a href="#study-resources">8 Study Resources</a></li>
</ol>



<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


## 1 Topic { #topic }

<figure class="chapter-figure atlas-figure" id="source-figure"><figcaption><strong>1.1 HDR pretreatment safety checks</strong> Pick one failure such as a switched transfer tube. Identify the corresponding pretreatment check, then use the TG-100 fault tree to consider how the error could escape detection. TG-59 presents this table as a checklist. <small><a href="https://doi.org/10.1118/1.598232">Kubo et al., AAPM TG-59 (1998), Table XVI, p. 401</a></small> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a aria-label="Enlarge HDR pretreatment safety checks" href="/assets/brachy-study/tg59-t16.png"><img alt="HDR pretreatment safety checks" loading="lazy" src="/assets/brachy-study/tg59-t16.png"/></a></figure>

## 2 Readings { #readings }

<a download href="/assets/chapter-references/5-10-radiation-safety-c70b00.ris">Download reference library (.ris)</a>
1. [10 CFR Part 20 radiation protection](https://www.ecfr.gov/current/title-10/chapter-I/part-20)
1. [10 CFR Part 35 medical use](https://www.ecfr.gov/current/title-10/chapter-I/part-35)
1. [NRC NUREG-1556 Volume 9 medical-use guidance](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)
1. [10 CFR §35.40 — Written directives](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.40)
1. [10 CFR §35.41 — Procedures for written directives](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.41)
1. [10 CFR §35.75 — Patient release](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.75)
1. [10 CFR §35.3045 — Medical events](https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-M/section-35.3045)
1. [10 CFR Part 19 — Notices and worker instructions](https://www.ecfr.gov/current/title-10/chapter-I/part-19)
1. [10 CFR Part 71 — Packaging and transportation](https://www.ecfr.gov/current/title-10/chapter-I/part-71)
1. [49 CFR Part 173, Subpart I — Radioactive materials transport](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-I/subchapter-C/part-173/subpart-I)
1. [AAPM TG-100 — FMEA and risk analysis](https://www.aapm.org/pubs/reports/detail.asp?docid=156)
1. [AAPM TG-160 — RSO qualifications](https://www.aapm.org/pubs/reports/detail.asp?docid=133)
1. [NRC Medical Uses Licensee Toolkit](https://www.nrc.gov/materials/miau/med-use-toolkit)


## 4 Study Summary { #study-summary }
- **Related references** Compare [MPPG 13.a Part A, Table 4](https://www.aapm.org/pubs/mppg/detail.asp?docid=266) and [10 CFR Part 35, Subpart H](https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-H).


### 4.1 Written directives and operating procedures { #written-directives-and-operating-procedures }

For high dose-rate remote afterloading, the written directive specifies the radionuclide, treatment site, dose per fraction, number of fractions and total dose. The supplied regulation also specifies who signs the directive and when. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup>

The licensee’s written procedures address two separate checks before administration: verifying the individual’s identity and establishing that the administration agrees with the written directive. <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>

### 4.2 Source security, survey, and transport { #source-security-survey-and-transport }

The area monitor indicates whether radiation is present in the room. TG-59 describes a separate survey of the patient and room with a portable detector to confirm that the source has returned to shielded storage. <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup>

The transport index is a number used to control exposure during transport. Its definition uses the radiation level at a specified distance from the package. It serves a different purpose from the administered activity of a radiopharmaceutical. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup>

### 4.3 Patient release and written instructions { #patient-release-and-written-instructions }

In the supplied June 2024 edition, release is permitted if the total effective dose equivalent to any other individual is unlikely to exceed 5 mSv. Written instructions are required when that dose is likely to exceed 1 mSv. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup>

### 4.4 Regulatory distinctions and shielding assumptions { #regulatory-distinctions-and-shielding-assumptions }

The supplied regulation sets separate medical-event criteria for permanent implant brachytherapy. For other administrations, the applicable dose and deviation criteria must be read together with the type of event. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup>

In the supplied HDR example, required barrier transmission is proportional to the design goal and the square of the source-to-point distance, and inversely proportional to weekly workload and occupancy. The workload depends on source activity and treatment time. <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup>

## 5 HDR Shielding { #hdr-shielding }

### 5.1 Design inputs { #shielding-design-inputs }

In the supplied HDR example, required barrier transmission is proportional to the design goal and the square of the source-to-point distance, and inversely proportional to weekly workload and occupancy. The workload depends on source activity and treatment time. <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup>

### 5.2 Worked transmission example { #shielding-worked-example }

The lecture example uses a 10 Ci iridium-192 source and 250 minutes of treatment per week. With a weekly workload of 19.2 cGy at 1 m, a point 2 m away, full occupancy and a design goal of 0.04 cGy per week, the required transmission is approximately 0.008. <sup><a href="#source-9" aria-label="Reference 9">[9]</a></sup>

### 5.3 Shielding readings { #shielding-readings }
1. [AAPM MPPG 13.a Part A — HDR facility design and shielding](https://www.aapm.org/pubs/mppg/detail.asp?docid=266)
1. [NCRP Report 155 — Published summary and HDR shielding scope in Appendix D](https://ncrponline.org/wp-content/themes/ncrp/PDFs/Rept_155_Press_Release.pdf)
1. [AAPM teaching lecture — HDR shielding workload and room example](https://www.aapm.org/meetings/amos2/pdf/35-9856-61449-259.pdf)
1. [NCRP Report 151 — Structural shielding of megavoltage radiotherapy facilities](https://ncrponline.org/wp-content/themes/ncrp/PDFs/Rept_151_Press_Release.pdf)


## 6 Related study pages { #related-study-pages }
- <a href="../5.11_Eight_Week_Brachytherapy_Curriculum/week-07/">Intravascular and ocular plaque study notes</a>


## 7 10 CFR source excerpts { #cfr-source-excerpts }

### 7.1 §35.40 Written directives { #cfr-35-40 }
[![Screenshot excerpts from 10 CFR §35.40, Written directives.](../../assets/brachy-study/cfr-35-40.png)](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.40)

- **Screenshot source** [GovInfo 2026 annual CFR edition](https://www.govinfo.gov/content/pkg/CFR-2026-title10-vol1/pdf/CFR-2026-title10-vol1-sec35-40.pdf). [Read the full current eCFR section](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.40).


### 7.2 §35.3045 Definition and criteria for medical events { #cfr-35-3045 }
[![Screenshot excerpts from 10 CFR §35.3045, Definition and criteria for medical events.](../../assets/brachy-study/cfr-35-3045.png)](https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-M/section-35.3045)

- **Screenshot source** [GovInfo 2026 annual CFR edition](https://www.govinfo.gov/content/pkg/CFR-2026-title10-vol1/pdf/CFR-2026-title10-vol1-sec35-3045.pdf). [Read the full current eCFR section](https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-M/section-35.3045).


### 7.3 §35.75 Patient release and written instructions { #cfr-35-75 }
[![Screenshot excerpts from 10 CFR §35.75, Patient release and written instructions.](../../assets/brachy-study/cfr-35-75.png)](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.75)

- **Screenshot source** [GovInfo 2026 annual CFR edition](https://www.govinfo.gov/content/pkg/CFR-2026-title10-vol1/pdf/CFR-2026-title10-vol1-sec35-75.pdf). [Read the full current eCFR section](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.75).

---


## 8 Study Resources { #study-resources }
- <a href="/05.%20Brachytherapy/Flashcards/">🧠 Brachytherapy Flashcards</a>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="https://doi.org/10.1118/1.598232">Kubo et al., AAPM TG-59 (1998), Table XVI, p. 401</a></li>
<li id="source-2"><a href="https://www.ecfr.gov/current/title-10/section-35.40">10 CFR § 35.40</a> · 10 CFR Part 35 (up to date as of 6-14-2024).pdf · PDF page 18</li>
<li id="source-3"><a href="https://www.ecfr.gov/current/title-10/section-35.41">10 CFR § 35.41</a> · 10 CFR Part 35 (up to date as of 6-14-2024).pdf · PDF page 19</li>
<li id="source-4"><a href="/assets/brachy-readings/week-1-tg-59-hdr-brachytherapy-treatment-delivery.pdf#page=19">AAPM TG-59, post-treatment quality assurance, PDF p. 19</a></li>
<li id="source-5"><a href="/assets/brachy-readings/week-7-49-cfr-part-173-subpart-i-up-to-date-as-of-12-07-2023.pdf#page=9">49 CFR §173.403, supplied December 7, 2023 edition, PDF p. 9</a></li>
<li id="source-6"><a href="https://www.ecfr.gov/current/title-10/section-35.75">10 CFR § 35.75</a> · 10 CFR Part 35 (up to date as of 6-14-2024).pdf · PDF page 30</li>
<li id="source-7"><a href="https://www.ecfr.gov/current/title-10/section-35.3045">10 CFR § 35.3045</a> · 10 CFR Part 35 (up to date as of 6-14-2024).pdf · PDF page 72</li>
<li id="source-8"><a href="/assets/brachy-readings/mcgill-radonc-shielding-shielding-2-final.pdf#page=59">McGill, Radiation Oncology Shielding, HDR brachytherapy, PDF pp. 59–60</a></li>
<li id="source-9"><a href="/assets/brachy-readings/mcgill-radonc-shielding-shielding-2-final.pdf#page=62">McGill, Radiation Oncology Shielding, HDR worked example, PDF pp. 62–64</a></li>
</ol>
