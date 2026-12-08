# 5.5 APBI and IORT

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

<span id="content-outline"></span>

<ol class="chapter-outline" aria-label="Chapter outline" style="list-style:none">
<li><a href="#apbi"><strong>I. Accelerated partial breast irradiation</strong></a><ol style="list-style:none">
<li><a href="#delivery">a. Rationale and methods of delivery</a></li>
<li><a href="#interstitial">b. Multicatheter interstitial HDR</a></li>
<li><a href="#cavity">c. Intracavitary applicators and source channels</a></li>
<li><a href="#evaluation">d. Target definition and implant evaluation</a></li>
</ol></li>
<li><a href="#iort"><strong>II. Intraoperative radiotherapy</strong></a><ol style="list-style:none">
<li><a href="#iort-systems">a. Electron and low-energy x-ray systems</a></li>
</ol></li>
</ol>

## Required Readings { #essential-readings }

<a download href="/assets/chapter-references/5-5-apbi-and-iort-9a4bf4.ris">Download reference library (.ris)</a>

- [ABS guidelines for accelerated partial breast (B. Anderson et al., 2022)](https://doi.org/10.1016/j.brachy.2022.07.004)
- [RTOG 0413/NSABP B39 protocol (sections 11-14)](/assets/brachy-readings/week-5-rtog-0413-nsab39-protocol.pdf)
- [APBI: A review of available techniques (Njeh et al)](https://doi.org/10.1186/1748-717X-5-90)

## Recommended Readings { #additional-readings }

- [AAPM TG-48 — Electron intraoperative radiation therapy](https://doi.org/10.1016/0360-3016(95)00280-C)
- [AAPM TG-72 — Commissioning and QA of mobile electron IORT systems](https://www.aapm.org/pubs/reports/detail.asp?docid=93)
- [ABS consensus statement on IORT (MC Tom et al)](https://doi.org/10.1016/j.brachy.2019.01.015)
- [Present state and issues in IORT physics (Hensley)](https://doi.org/10.1186/s13014-016-0754-z)

<span id="study-notes"></span>

## I. Accelerated partial breast irradiation { #apbi }

### a. Rationale and methods of delivery { #delivery }

Most local breast recurrences after breast-conserving surgery arise in or near the original tumor bed. Accelerated partial breast irradiation (APBI) targets the tissue surrounding that bed. The NSABP B-39/RTOG 0413 trial compared whole-breast irradiation with partial-breast irradiation delivered by one of three methods. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup><sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup>

| Delivery method | How radiation reaches the tumor bed | Schedule in B-39/RTOG 0413 |
| --- | --- | --- |
| External beam (3D conformal) | Beams from outside the body converge on the cavity and surrounding target. | 38.5 Gy in 10 fractions <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup><sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup> |
| Multicatheter interstitial HDR | A temporary source travels through catheters implanted in the breast tissue around the cavity. | 34 Gy in 10 fractions <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup><sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup> |
| Intracavitary HDR | An applicator sits inside the lumpectomy cavity. The source travels through its channels to irradiate the surrounding tissue. | 34 Gy in 10 fractions <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup><sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup> |

The trial gave two fractions per day. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup>

### b. Multicatheter interstitial HDR { #interstitial }

The catheters surround the lumpectomy bed. The source steps through dwell positions along these catheters to treat the surrounding breast tissue. <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup><sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup>

### c. Intracavitary applicators and source channels { #cavity }

A cavity applicator provides the paths for the HDR source. A single central channel permits dwell-time adjustment along one axis. Additional channels give the planner more control over the dose on different sides of the cavity. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup>

<figure class="chapter-figure" id="figure-r5-76"><figcaption><strong>Balloon applicator and source channel.</strong> The diagram labels the balloon, catheter, source port, and obturator. <small>R5 Reading Notes, slide 76. </small> <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-076.png" aria-label="Enlarge Balloon applicator and source channel"><img src="/assets/brachy-study/slide-figures/r5-076.png" loading="lazy" alt="Balloon applicator and source channel"></a></figure>

| Applicator | Where the source can dwell |
| --- | --- |
| MammoSite | One central channel inside the balloon <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup> |
| MammoSite ML | Four parallel channels <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup> |
| Contura | Five channels arranged in a nonparallel geometry <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup> |
| SAVI | Multiple channels in an expandable strut assembly <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup> |

<figure id="fig-r5-slide-77" class="chapter-figure"><figcaption><strong>Breast applicator designs.</strong> The illustration shows how the source channels are arranged in three cavity applicators. <small>R5 Reading Notes, slide 77.</small> <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup></figcaption><a href="/assets/brachy-study/r5-slide-77.png" aria-label="Enlarge Breast applicator designs"><img loading="lazy" src="/assets/brachy-study/r5-slide-77.png" alt="Breast applicator designs"></a></figure>

<figure id="fig-mppg13b-t3" class="chapter-figure atlas-figure"><figcaption><strong>Breast applicator techniques.</strong> Table 3 describes breast applicator techniques. <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 3, p. 10</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small> <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup></figcaption><a href="/assets/brachy-study/mppg13b-t3.png" aria-label="Enlarge Breast applicator techniques"><img loading="lazy" src="/assets/brachy-study/mppg13b-t3.png" alt="Breast applicator techniques"></a></figure>

### d. Target definition and implant evaluation { #evaluation }

For the intracavitary arm of B-39/RTOG 0413, the evaluation target was a **10 mm shell of breast tissue around the device**. The protocol excluded the device itself, the first 5 mm beneath the skin, the chest wall, and the pectoral muscles. The protocol specified four implant checks. <sup><a href="#source-9" aria-label="Reference 9">[9]</a></sup>

| Protocol check | What to look for |
| --- | --- |
| Cavity contact | The coverage calculation accounts for target tissue displaced by trapped air or fluid. More than 10% of the evaluation volume precludes meeting the protocol coverage criterion. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup> |
| Symmetry | For the single-lumen MammoSite, balloon dimensions must be within 2 mm of the expected dimensions. For multilumen devices, meeting the dosimetric goals provided indirect evidence of symmetry. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup> |
| Skin spacing | At least 7 mm was preferred. From 5 to 7 mm, the protocol required documentation that maximum skin dose was ≤145% of prescription. The minimum spacing was 5 mm. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup> |
| High-dose tissue | V150 and V200 are the volumes receiving at least 150% and 200% of prescription. The protocol limits were ≤50 cm³ and ≤10 cm³, respectively. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup> |


## II. Intraoperative radiotherapy { #iort }

### a. Electron and low-energy x-ray systems { #iort-systems }

IORT delivers radiation to the surgical bed during the operation. With **electron IORT**, a cone defines the field and the selected beam energy determines its useful depth. With **low-energy x-ray IORT** for the breast, tissue is brought against a spherical applicator and dose falls rapidly with distance from its surface. <sup><a href="#source-11" aria-label="Reference 11">[11]</a></sup>

<figure id="fig-tg72-fig1" class="chapter-figure"><figcaption><strong>Soft docking for electron IORT.</strong> The applicator stays in contact with the surgical bed while the accelerator is aligned above it. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=93">AAPM TG-72, Figure 1, PDF p. 6</a>.</small> <sup><a href="#source-12" aria-label="Reference 12">[12]</a></sup></figcaption><a href="/assets/brachy-study/tg72-fig1.png" aria-label="Enlarge Soft docking for electron IORT"><img loading="lazy" src="/assets/brachy-study/tg72-fig1.png" alt="Soft docking for electron IORT"></a></figure>

## Chapter resources

### Assigned readings and files { #assigned-files }

**Supplied course files · Week 5**

<ul>
<li><a href="/assets/brachy-readings/week-5-abs-consessus-statement-on-iort.pdf">Week 5 - ABS consessus statement on IORT.pdf</a></li>
<li><a href="/assets/brachy-readings/week-5-abs-guidelines-for-accelerated-partial-breast.pdf">Week 5 - ABS Guidelines for accelerated partial breast.pdf</a></li>
<li><a href="/assets/brachy-readings/week-5-apbi-a-review-njeh-et-al.pdf">Week 5 - APBI_A review (Njeh et al).pdf</a></li>
<li><a href="/assets/brachy-readings/week-5-present-state-and-issues-in-iort-physics-hensley.pdf">Week 5 - Present state and issues in IORT physics (Hensley).pdf</a></li>
<li><a href="/assets/brachy-readings/week-5-rtog-0413-nsab39-protocol.pdf">Week 5 - RTOG 0413:NSAB39_Protocol.pdf</a></li>
<li><a href="/assets/brachy-readings/week-5-tg-72-iort.pdf">Week 5 - TG 72 IORT.pdf</a> — Commissioning and QA of mobile electron IORT systems</li>
</ul>

**Supporting files**

<ul>
<li>HDR library cases <small>(XLSX)</small></li>
<li>Khan · Treatment planning <small>(PDF)</small></li>
<li>Sample brachytherapy case log <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplemental teaching materials (5)</summary><p></p><ul><li>ABS · Partial breast irradiation consensus<small>Partial breast irradiation. An updated consensus statement from the ABS.pdf</small></li><li>ABS · Intraoperative radiation therapy consensus<small>ABS consessus statement on IORT.pdf</small></li><li>AAPM TG-72 · Electron IORT<small>TG 72.pdf</small></li><li>Megan’s notes · Breast<small>Breast.pdf</small></li><li>Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 2<small>MPHY606_class9_2022_brachydosecalc2_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Compare skin applicator geometry](session-06.md#fig-mppg13b-t4) · [Figure and table index](../index.md#figure-index) · [5.6 Applicator geometry and surface dose](session-06.md#study-notes)

- [Surface Brachy](../5.6%20Surface%20Brachy/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.5-cards)
- [❓ ABR Part 2 Question Bank](/05.%20Brachytherapy/Flashcards/#5.5-questions)

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1">R5 Reading Notes, slide 74</li>
<li id="source-2"><a href="/assets/brachy-readings/week-5-rtog-0413-nsab39-protocol.pdf#page=13">NSABP B-39/RTOG 0413 protocol, study schema, PDF p. 13</a></li>
<li id="source-3"><a href="/assets/brachy-readings/week-5-rtog-0413-nsab39-protocol.pdf#page=51">NSABP B-39/RTOG 0413 protocol, §12, multicatheter brachytherapy</a></li>
<li id="source-4">R5 Reading Notes, slide 75</li>
<li id="source-5"><a href="/assets/brachy-readings/week-5-apbi-a-review-njeh-et-al.pdf#page=9">Njeh et al., Accelerated Partial Breast Irradiation: A review of available techniques (2010), PDF pp. 9–10</a></li>
<li id="source-6">R5 Reading Notes, slide 76</li>
<li id="source-7">R5 Reading Notes, slide 77</li>
<li id="source-8"><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 3, p. 10</a></li>
<li id="source-9"><a href="/assets/brachy-readings/week-5-rtog-0413-nsab39-protocol.pdf#page=55">NSABP B-39/RTOG 0413 protocol, §13.1.3, target volumes, printed p. 44</a></li>
<li id="source-10"><a href="/assets/brachy-readings/week-5-rtog-0413-nsab39-protocol.pdf#page=56">NSABP B-39/RTOG 0413 protocol, §13.1.4, implant acceptability, printed p. 45</a></li>
<li id="source-11"><a href="/assets/brachy-readings/week-5-present-state-and-issues-in-iort-physics-hensley.pdf#page=4">Hensley, Present state and issues in IORT physics (2017), PDF pp. 4–8</a></li>
<li id="source-12"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=93">AAPM TG-72, Figure 1, PDF p. 6</a></li>
</ol>
