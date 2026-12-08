# 5.1 Remote afterloaders, daily QA and vaginal cylinders

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#remote-afterloaders"><strong>1. Remote afterloaders</strong></a><ol role="list" style="list-style:none">
<li><a href="#anatomy-of-an-afterloader">1.1 Anatomy of an afterloader</a></li>
</ol></li>
<li><a href="#daily-qa"><strong>2. Daily QA</strong></a><ol role="list" style="list-style:none">
<li><a href="#tests-and-tolerances">2.1 Tests and tolerances</a></li>
</ol></li>
<li><a href="#vaginal-cylinders"><strong>3. Vaginal cylinders</strong></a><ol role="list" style="list-style:none">
<li><a href="#anatomy-and-clinical-background">3.1 Anatomy and clinical background</a></li>
<li><a href="#template-based-planning-and-manual-planning">3.2 Template-based planning and manual planning</a></li>
<li><a href="#dose-fractionations-and-prescription-points">3.3 Dose fractionations and prescription points</a></li>
</ol></li>
</ol>

## Required Readings { #essential-readings }

<a download href="/assets/chapter-references/5-1-remote-afterloaders-daily-qa-and-vaginal-cylinders-1ab921.ris">Download reference library (.ris)</a>

- [AAPM TG-59 — HDR brachytherapy treatment delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60)
- MPPG 13.a, HDR brachytherapy · [Part A](https://www.aapm.org/pubs/mppg/detail.asp?docid=266) and [Part B](https://doi.org/10.1002/acm2.70118)
- [Khan 5e, Ch. 15.8; Ch. 23.1–23.2 A/B](https://search.worldcat.org/isbn/9781451182453)
- [ABS Guidelines Adjuvant Vaginal Cuff Brachytherapy after Hysterectomy](/assets/brachy-readings/week-1-abs-guidelines-for-adjuvant-vaginal-cuff-brachytherapy-after-hysterectomy.pdf)

## Recommended Readings { #additional-readings }

- [Compendium of fractionation choices for gynecologic HDR brachytherapy-An ABS Task Group Report.](https://doi.org/10.1016/j.brachy.2019.02.008)
- [PORTEC-2: Nout et al., Lancet 2010; 375:816–823 (vaginal brachytherapy versus pelvic EBRT)](/assets/brachy-readings/week-1-portec2-nout-et-al-lancet-2010.pdf)

<span id="study-notes"></span>

## 1. Remote afterloaders { #remote-afterloaders }

### 1.1 Anatomy of an afterloader { #anatomy-of-an-afterloader }

The afterloader stores the source behind shielding between treatments. During delivery, the source travels along the transfer tube into the applicator and returns to storage after the final dwell. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup>

<figure class="chapter-figure" id="figure-r5-16"><figcaption><strong>Remote afterloader units.</strong> From left to right: <b>Elekta Flexitron</b>, <b>Varian VariSource iX</b>, <b>Varian GammaMedplus iX</b> (arrow), and <b>Varian BRAVOS</b>. <small>R5 Reading Notes, slide 16 · <a href="https://amos3.aapm.org/abstracts/pdf/99-27707-359478-112513-711538877.pdf#page=12">AAPM lecture, VariSource iX photograph</a>. </small> <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup><sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-016.png" aria-label="Enlarge Remote afterloader units"><img src="/assets/brachy-study/slide-figures/r5-016.png" loading="lazy" alt="Four HDR remote afterloaders, identified from left to right in the caption."></a></figure>


| Component | What to identify |
| --- | --- |
| Shielded safe | The source’s storage position before and after irradiation. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup> |
| Drive assembly and source cable | The mechanism that advances and retracts the source. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup> |
| Afterloader channel and transfer tube | The physical connection between the selected afterloader channel and the applicator. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup> |
| Applicator channel | The path that defines where the source can dwell. The plan specifies the dwell positions and the time at each position. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup> |

TG-59 Figure 2 places the independent check between treatment planning and delivery. <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup>

<figure id="fig-tg59-fig2" class="chapter-figure"><figcaption><strong>HDR procedure flow.</strong> TG-59 shows how imaging, planning and independent checks fit into one staffing model. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">AAPM TG-59, Figure 2, PDF p. 8</a>.</small> <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup></figcaption><a href="/assets/brachy-study/tg59-fig2.png" aria-label="Enlarge HDR procedure flow"><img loading="lazy" src="/assets/brachy-study/tg59-fig2.png" alt="HDR procedure flow"></a></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM MPPG 13.a Part A (2023)](https://doi.org/10.1002/acm2.13829) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60) · [AAPM TG-43U1 brachytherapy dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=85)

</details>

## 2. Daily QA { #daily-qa }

### 2.1 Tests and tolerances { #tests-and-tolerances }


<figure id="fig-mppg13a-t4" class="source-table"><figcaption><strong>Afterloader QA</strong> <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup></figcaption><a href="/assets/brachy-study/mppg13a-t4.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 4"><img loading="lazy" src="/assets/brachy-study/mppg13a-t4.png" alt="Afterloader QA, Table 4 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 4, p. 10. <a href="/assets/brachy-study/mppg13a-t4.png">View full size</a></p></figure>


MPPG 13.a lists the frequency and tolerance for afterloader checks. Its frequency column distinguishes treatment-day checks from checks after a source exchange or service. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup>

| Afterloader check | Frequency in Table 4 | Acceptance criterion |
| --- | --- | --- |
| Source positioning accuracy | Treatment days and source exchange | 1 mm recommended, 2 mm required. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup> |
| Timer accuracy | Treatment days and source exchange | Within 1 second or 1%, whichever is greater. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup> |
| Console source strength compared with the decay chart | Treatment days and source exchange | Within 1%. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup> |
| Independent room radiation monitor and remote display | Treatment days | Functional. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup> |
| Measured source strength | Source exchange | Agreement within 3% recommended, 5% required. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup> |
| Timer linearity | After service | 1% recommended, 3% required. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup> |

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM MPPG 13.a Part B (2025)](https://doi.org/10.1002/acm2.70118) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60)

</details>

## 3. Vaginal cylinders { #vaginal-cylinders }

### 3.1 Anatomy and clinical background { #anatomy-and-clinical-background }

In adjuvant vaginal cuff brachytherapy, the cylinder positions the source near the upper vagina after hysterectomy. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup>

<figure class="chapter-figure" id="figure-r5-23"><figcaption><strong>Vaginal recurrence estimates by risk group.</strong> Harkenrider et al., Gynecologic Oncology 136 (2015), Table 5, pp. 365–372.  <small>R5 Reading Notes, slide 23. </small> <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-023.png" aria-label="Enlarge Vaginal recurrence estimates by risk group"><img src="/assets/brachy-study/slide-figures/r5-023.png" loading="lazy" alt="Vaginal recurrence estimates by risk group"></a></figure>


<section class="rotation-notes"><h4>Cylinder geometry</h4><div class="notes-spread"><table><thead><tr><th scope="col">Term</th><th scope="col">What it describes</th></tr></thead><tbody><tr><th scope="row">Cylinder diameter</th><td>Applicator size and its contact with the vaginal wall. <sup><a href="#source-9" aria-label="Reference 9">[9]</a></sup></td></tr><tr><th scope="row">Active length</th><td>Span of the programmed dwell positions along the source channel. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup></td></tr><tr><th scope="row">Prescription depth</th><td>Distance from the reference surface at which the prescribed dose is specified. <sup><a href="#source-11" aria-label="Reference 11">[11]</a></sup></td></tr></tbody></table><figure class="chapter-figure" id="fig-r5-slide-24"><figcaption><strong>Cylinder reference points.</strong> <small>R5 Reading Notes, slide 24.</small> <sup><a href="#source-12" aria-label="Reference 12">[12]</a></sup></figcaption><a aria-label="Enlarge Cylinder reference points" href="/assets/brachy-study/r5-slide-24.png"><img alt="Cylinder reference points" loading="lazy" src="/assets/brachy-study/r5-slide-24.png"/></a></figure></div></section>

[Read the ABS vaginal cuff recommendations](https://www.sciencedirect.com/science/article/pii/S1538472111003874) · [Review the clinical comparison in PORTEC-2](https://pubmed.ncbi.nlm.nih.gov/20206777/)

### 3.2 Template-based planning and manual planning { #template-based-planning-and-manual-planning }

A cylinder library plan specifies an applicator diameter and active length. <sup><a href="#source-13" aria-label="Reference 13">[13]</a></sup>

<figure id="fig-mppg13b-fig1" class="chapter-figure atlas-figure"><figcaption><strong>Documenting a multichannel cylinder.</strong> <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Figure 1, p. 4</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small> <sup><a href="#source-14" aria-label="Reference 14">[14]</a></sup></figcaption><a href="/assets/brachy-study/mppg13b-fig1.jpg" aria-label="Enlarge Documenting a multichannel cylinder"><img loading="lazy" src="/assets/brachy-study/mppg13b-fig1.jpg" alt="Documenting a multichannel cylinder"></a></figure>

### 3.3 Dose fractionations and prescription points { #dose-fractionations-and-prescription-points }

The course notes give 7 Gy in each of three fractions at 5 mm depth as an example vaginal cylinder prescription. <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup>


[ABS fractionation compendium](https://www.sciencedirect.com/science/article/abs/pii/S1538472118306305)

<figure id="fig-portec4a-cylinder-reference-points-fig1" class="chapter-figure atlas-figure"><figcaption><strong>PORTEC-4a vaginal cylinder reference points.</strong> <small><a href="https://doi.org/10.1016/j.radonc.2020.10.038">Wortman et al., Radiotherapy and Oncology 155 (2021), Figure 1, p. 162</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small> <sup><a href="#source-15" aria-label="Reference 15">[15]</a></sup></figcaption><a href="/assets/brachy-study/portec4a-cylinder-reference-points-fig1.png" aria-label="Enlarge PORTEC-4a vaginal cylinder reference points"><img loading="lazy" src="/assets/brachy-study/portec4a-cylinder-reference-points-fig1.png" alt="PORTEC-4a vaginal cylinder reference points"></a></figure>


<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [AAPM TG-43U1 brachytherapy dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=85)

</details>

## Clinical discussion

### Radiation safety summary

TG-59 describes a post-treatment radiation survey to verify that the source has returned to its shielded storage position. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">TG-59</a></th><td>The area monitor indicates whether radiation is present in the room. TG-59 describes a separate survey of the patient and room with a portable detector to confirm that the source has returned to shielded storage. <sup><a href="#source-16" aria-label="Reference 16">[16]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=58">TG-56</a></th><td>TG-56 organizes quality assurance around program goals, equipment and clinical practice, including patient and staff safety. <sup><a href="#source-17" aria-label="Reference 17">[17]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">TG-43U1</a></th><td>Air-kerma strength multiplied by the dose-rate constant gives the dose rate in water at the reference point. Away from that point the normalized geometry factor, radial dose function and anisotropy function account for geometry, attenuation and scatter, and angular variation. <sup><a href="#source-18" aria-label="Reference 18">[18]</a></sup></td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.13829">MPPG 13.a A</a></th><td>Table 4 distinguishes treatment-day tests from tests at source exchange and after service. Source positioning and timer accuracy are checked on treatment days and at source exchange. Timer linearity is listed after service. <sup><a href="#source-19" aria-label="Reference 19">[19]</a></sup></td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Supplied course files · Week 1**

<ul>
<li><a href="/assets/brachy-readings/week-1-abs-compendium-of-fractionation-choices-for-gyn-hdr.pdf">Week 1 - ABS compendium of fractionation choices for GYN HDR.pdf</a></li>
<li><a href="/assets/brachy-readings/week-1-abs-guidelines-for-adjuvant-vaginal-cuff-brachytherapy-after-hysterectomy.pdf">Week 1 - ABS guidelines for adjuvant vaginal cuff brachytherapy after hysterectomy.pdf</a></li>
<li><a href="/assets/brachy-readings/week-1-mppg13-a-hdr-brachytherapy-part-a.pdf">Week 1 - MPPG13 a  HDR brachytherapy  part A.pdf</a></li>
<li><a href="/assets/brachy-readings/week-1-mppg13-a-hdr-brachytherapy-part-b.pdf">Week 1 - MPPG13 a  HDR brachytherapy  part B.pdf</a></li>
<li><a href="/assets/brachy-readings/week-1-portec2-nout-et-al-lancet-2010.pdf">Week 1 - PORTEC2 Nout et al_Lancet_2010.pdf</a></li>
<li><a href="/assets/brachy-readings/week-1-tg-59-hdr-brachytherapy-treatment-delivery.pdf">Week 1 - TG 59_HDR brachytherapy treatment delivery.pdf</a></li>
</ul>

**Supporting files**

<ul>
<li>HDR library cases <small>(XLSX)</small></li>
<li>Khan · Treatment planning <small>(PDF)</small></li>
<li>Sample brachytherapy case log <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplemental teaching materials (7)</summary><p></p><ul><li>AAPM MPPG 13.a · HDR brachytherapy, Part A<small>MPPG13 a  HDR brachytherapy  part A.pdf</small></li><li>ABS · Adjuvant vaginal cuff brachytherapy<small>ABS guidelines for adjuvant vaginal cuff brachytherapy after hysterectomy.pdf</small></li><li>ABS · GYN HDR fractionation compendium<small>ABS compendium of fractionation choices for GYN HDR.pdf</small></li><li>AAPM TG-59 · HDR treatment delivery<small>TG 59_HDR brachytherapy treatment delivery.pdf</small></li><li>AAPM TG-56 · Brachytherapy physics practice<small>TG 56_code of practice for brachytherapy physics.pdf</small></li><li>Megan’s notes · LDR vs HDR Brachytherapy<small>LDR vs HDR Brachytherapy.pdf</small></li><li>Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 1<small>MPHY606_class8_2022_brachydosecalc1_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Compare cylinder reference points with Manchester A and B](session-03.md#fig-r5-slide35-manchester-points-ab) · [Figure and table index](../index.md#figure-index) · [5.3 Applicator geometry and Manchester points](session-03.md#study-notes)

- [Radiation Units](../5.0.%20Radiation%20Units/index.md)
- [Brachy QA](../5.2.%20Brachy%20QA/index.md)
- [Vaginal Cylinder](../5.4.%20Vaginal%20Cylinder/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.1-cards)

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/assets/brachy-readings/week-1-tg-59-hdr-brachytherapy-treatment-delivery.pdf">AAPM TG-59, HDR brachytherapy treatment delivery</a></li>
<li id="source-2"><a href="https://amos3.aapm.org/abstracts/pdf/99-27707-359478-112513-711538877.pdf#page=12">AAPM lecture, VariSource iX photograph</a></li>
<li id="source-3">R5 Reading Notes, slide 16</li>
<li id="source-4"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">AAPM TG-59, Figure 2, PDF p. 8</a></li>
<li id="source-5"><a href="https://doi.org/10.1002/acm2.13829">Richardson et al. AAPM MPPG 13.a, HDR brachytherapy, Part A (2023) , Table 4, p. 10.</a></li>
<li id="source-6"><a href="/assets/brachy-readings/week-1-mppg13-a-hdr-brachytherapy-part-a.pdf#page=11">MPPG 13.a Part A, Table 4, printed p. 10 (PDF p. 11)</a></li>
<li id="source-7"><a href="/assets/brachy-readings/week-1-abs-guidelines-for-adjuvant-vaginal-cuff-brachytherapy-after-hysterectomy.pdf">ABS guidelines for adjuvant vaginal cuff brachytherapy after hysterectomy</a></li>
<li id="source-8">R5 Reading Notes, slide 23</li>
<li id="source-9"><a href="/assets/brachy-readings/week-1-abs-guidelines-for-adjuvant-vaginal-cuff-brachytherapy-after-hysterectomy.pdf#page=5">ABS, adjuvant vaginal cuff brachytherapy, PDF p. 5</a></li>
<li id="source-10">R5 Reading Notes, slide 25, cylinder library plan</li>
<li id="source-11"><a href="/assets/brachy-readings/week-1-abs-guidelines-for-adjuvant-vaginal-cuff-brachytherapy-after-hysterectomy.pdf#page=1">ABS, adjuvant vaginal cuff brachytherapy, PDF p. 1</a></li>
<li id="source-12">R5 Reading Notes, slide 24</li>
<li id="source-13">R5 Reading Notes, slide 25</li>
<li id="source-14"><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Figure 1, p. 4</a></li>
<li id="source-15"><a href="https://doi.org/10.1016/j.radonc.2020.10.038">Wortman et al., Radiotherapy and Oncology 155 (2021), Figure 1, p. 162</a></li>
<li id="source-16"><a href="/assets/brachy-readings/week-1-tg-59-hdr-brachytherapy-treatment-delivery.pdf#page=19">AAPM TG-59, post-treatment quality assurance, PDF p. 19</a></li>
<li id="source-17"><a href="/assets/brachy-readings/week-2-tg-56-code-of-practice-for-brachytherapy-physics.pdf#page=1">AAPM TG-56, code of practice for brachytherapy physics, PDF pp. 1–2</a></li>
<li id="source-18"><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf#page=5">AAPM TG-43U1, §III.A, PDF pp. 5–7</a></li>
<li id="source-19"><a href="/assets/brachy-readings/week-1-mppg13-a-hdr-brachytherapy-part-a.pdf#page=11">AAPM MPPG 13.a Part A, Table 4, PDF p. 11</a></li>
</ol>
