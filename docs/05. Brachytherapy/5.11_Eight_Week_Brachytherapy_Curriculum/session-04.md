# 5.4 Prostate brachytherapy (LDR and HDR) and ultrasound QA

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

<span id="content-outline"></span>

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

<a download href="/assets/chapter-references/5-4-prostate-brachytherapy-ldr-and-hdr-and-ultrasound-qa-135213.ris">Download reference library (.ris)</a>

- [AAPM TG-64 — Permanent prostate seed implant physics](https://www.aapm.org/pubs/reports/detail.asp?docid=67)
- [AAPM TG-128 — QA of prostate brachytherapy ultrasound systems](https://www.aapm.org/pubs/reports/detail.asp?docid=117)
- [ABS consensus guidelines for HDR prostate brachy](/assets/brachy-readings/week-4-abs-guidelines-on-hdr-prostate-brachy.pdf)
- [ABS consensus guidelines for transrectal ultrasound-guided permanent prostate brachy.](/assets/brachy-readings/week-4-abs-guidelines-on-trus-guided-permanent-prostate-seed-implants.pdf)

## Recommended Readings { #additional-readings }

- [Khan Ch 24](https://search.worldcat.org/isbn/9781451182453)
- [NRC Fact Sheet: Failed Prostate LDR Procedures](/assets/brachy-readings/week-8-brachy-events-fact-sheet-from-us-nrc.pdf)

<span id="study-notes"></span>

## 1. LDR and HDR prostate implants { #prostate-brachytherapy-ldr-and-hdr }


In an LDR prostate implant, the seeds remain in the prostate. In HDR, a temporary source travels through implanted catheters during treatment. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup>

<section class="rotation-notes"><h3>Prostate implants</h3><div class="notes-spread"><table><thead><tr><th scope="col">Technique</th><th scope="col">What determines the dose distribution</th></tr></thead><tbody><tr><th scope="row">Permanent LDR seeds</th><td>Seed strength and final implant geometry. Postimplant imaging shows where the seeds settled. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup></td></tr><tr><th scope="row">Temporary HDR catheters</th><td>Reconstructed catheter paths, dwell positions and dwell times. The source retracts after delivery. <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup></td></tr><tr><th scope="row">Ultrasound QA</th><td>Distance accuracy, image resolution and alignment of the needle template with the image grid. <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup></td></tr></tbody></table><figure class="chapter-figure" id="fig-r5-slide-59"><figcaption><strong>1.1 Peripheral seed loading.</strong> <small>R5 Reading Notes, slide 59.</small> <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup></figcaption><a aria-label="Enlarge Peripheral seed loading" href="/assets/brachy-study/r5-slide-59.png"><img alt="Peripheral seed loading" loading="lazy" src="/assets/brachy-study/r5-slide-59.png"/></a></figure></div></section>

<figure class="chapter-figure" id="figure-r5-61"><figcaption><strong>1.2 Loose and stranded seeds during edema.</strong> <small>R5 Reading Notes, slide 61. </small> <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-061.png" aria-label="Enlarge Loose and stranded seeds during edema"><img src="/assets/brachy-study/slide-figures/r5-061.png" loading="lazy" alt="Loose and stranded seeds during edema"></a></figure>

<figure id="fig-abs-hdr-prostate-t3" class="chapter-figure atlas-figure"><figcaption><strong>1.3 Historical HDR prostate fractionation schedules.</strong> <small><a href="https://pubmed.ncbi.nlm.nih.gov/22265435/">Yamada et al., ABS HDR prostate brachytherapy guidelines (2012), Table 3, p. 27</a></small> <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup></figcaption><a href="/assets/brachy-study/abs-hdr-prostate-t3.png" aria-label="Enlarge Historical HDR prostate fractionation schedules"><img loading="lazy" src="/assets/brachy-study/abs-hdr-prostate-t3.png" alt="Historical HDR prostate fractionation schedules"></a></figure>

<figure id="fig-abs-ldr-prostate-t5" class="chapter-figure atlas-figure"><figcaption><strong>1.4 Permanent seed implant prescription doses.</strong> <small><a href="https://doi.org/10.1016/j.brachy.2011.07.005">Davis et al., ABS permanent prostate brachytherapy guidelines (2012), Table 5, p. 11</a></small> <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup></figcaption><a href="/assets/brachy-study/abs-ldr-prostate-t5.png" aria-label="Enlarge Permanent seed implant prescription doses"><img loading="lazy" src="/assets/brachy-study/abs-ldr-prostate-t5.png" alt="Permanent seed implant prescription doses"></a></figure>


<details markdown="1">
<summary>Detailed study notes</summary>

In permanent prostate brachytherapy, implanted radioactive seeds deliver dose as they decay. TG-64 covers source selection, implant planning and evaluation of the implant after placement. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup>

In HDR planning the source travels through implanted catheters. Varying dwell times changes target coverage and the dose to adjacent organs. <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>

D90 is the dose received by 90% of the prostate volume. V100 is the fraction of the prostate receiving at least the prescription dose. One reports dose and the other reports volume. <sup><a href="#source-9" aria-label="Reference 9">[9]</a></sup>

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[ABS prostate consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/prostate/) · [AAPM TG-64, Permanent Prostate Seed Implant Brachytherapy](https://www.aapm.org/pubs/reports/default.asp?s=Prostate+Seed) · [AAPM TG-137, Dose Prescription and Reporting for Permanent Prostate Implants](https://aapm.org/pubs/reports/default.asp?s=Dose+Prescription)

</details>

<figure id="fig-mppg13b-t6" class="chapter-figure atlas-figure"><figcaption><strong>1.5 HDR prostate imaging workflows.</strong> <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 6, p. 12</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small> <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup></figcaption><a href="/assets/brachy-study/mppg13b-t6.png" aria-label="Enlarge HDR prostate imaging workflows"><img loading="lazy" src="/assets/brachy-study/mppg13b-t6.png" alt="HDR prostate imaging workflows"></a></figure>

## 2. Ultrasound QA { #ultrasound-qa }


Ultrasound QA includes checks of image resolution, depth of penetration and geometric accuracy. <sup><a href="#source-11" aria-label="Reference 11">[11]</a></sup>

<figure class="chapter-figure" id="figure-r5-51"><figcaption><strong>2.1 Ultrasound reverberation artifacts.</strong> <small>R5 Reading Notes, slide 51. </small> <sup><a href="#source-12" aria-label="Reference 12">[12]</a></sup></figcaption><a href="/assets/brachy-study/slide-figures/r5-051.png" aria-label="Enlarge Ultrasound reverberation artifacts"><img src="/assets/brachy-study/slide-figures/r5-051.png" loading="lazy" alt="Ultrasound reverberation artifacts"></a></figure>

<details markdown="1">
<summary>Detailed study notes</summary>

TG-128 separates image quality from geometric accuracy. Its test set includes depth of penetration, resolution, distance, area and volume measurements, template-to-grid alignment, and consistency with the treatment planning system. <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup>

Higher-frequency ultrasound is attenuated more strongly in tissue, limiting visibility at depth. Depth of penetration and spatial resolution therefore test different properties of the imaging system. <sup><a href="#source-13" aria-label="Reference 13">[13]</a></sup>

</details>

<figure id="fig-tg128-fig3" class="chapter-figure"><figcaption><strong>2.2 Ultrasound QA phantom.</strong> The schematic identifies the test objects used to measure image geometry and resolution. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128, Figure 3, PDF p. 4</a>.</small> <sup><a href="#source-14" aria-label="Reference 14">[14]</a></sup></figcaption><a href="/assets/brachy-study/tg128-fig3.png" aria-label="Enlarge Ultrasound QA phantom"><img loading="lazy" src="/assets/brachy-study/tg128-fig3.png" alt="Ultrasound QA phantom"></a></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-128, Prostate Brachytherapy Ultrasound QA](https://aapm.org/pubs/reports/detail.asp?docid=117)

</details>

<figure id="fig-tg128-t2" class="source-table"><figcaption><strong>2.3 Prostate brachytherapy ultrasound QA</strong> Table II lists ultrasound quality-control tests, their recommended frequencies and their action limits. <sup><a href="#source-18" aria-label="Reference 18">[18]</a></sup></figcaption><a href="/assets/brachy-study/tg128-t2.png" aria-label="Open full-size AAPM TG-128 (2008), Table II"><img loading="lazy" src="/assets/brachy-study/tg128-t2.png" alt="Prostate brachytherapy ultrasound QA, Table II from AAPM TG-128 (2008)"></a><p>Pfeiffer et al. <a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128 (2008)</a>, Table II, p. 5475. <a href="/assets/brachy-study/tg128-t2.png">View full size</a></p></figure>

## Clinical discussion

### Radiation safety summary

The licensee’s written procedures address two separate checks before administration: verifying the individual’s identity and establishing that the administration agrees with the written directive. <sup><a href="#source-15" aria-label="Reference 15">[15]</a></sup>

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=67">TG-64</a></th><td>In permanent prostate brachytherapy, implanted radioactive seeds deliver dose as they decay. TG-64 covers source selection, implant planning and evaluation of the implant after placement. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">TG-128</a></th><td>TG-128 separates image quality from geometric accuracy. Its test set includes depth of penetration, resolution, distance, area and volume measurements, template-to-grid alignment, and consistency with the treatment planning system. <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=122">TG-137</a></th><td>D90 is the dose received by 90% of the prostate volume. V100 is the fraction of the prostate receiving at least the prescription dose. One reports dose and the other reports volume. <sup><a href="#source-9" aria-label="Reference 9">[9]</a></sup></td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.70118">MPPG 13.a B</a></th><td>Table 1 distinguishes imaging recommendations by treatment site and by the purpose of imaging the applicator. <sup><a href="#source-16" aria-label="Reference 16">[16]</a></sup></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">TG-43U1</a></th><td>Air-kerma strength multiplied by the dose-rate constant gives the dose rate in water at the reference point. Away from that point the normalized geometry factor, radial dose function and anisotropy function account for geometry, attenuation and scatter, and angular variation. <sup><a href="#source-17" aria-label="Reference 17">[17]</a></sup></td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Supplied course files · Week 4**

<ul>
<li><a href="/assets/brachy-readings/week-4-abs-guidelines-on-hdr-prostate-brachy.pdf">Week 4 - ABS guidelines on HDR prostate brachy.pdf</a></li>
<li><a href="/assets/brachy-readings/week-4-abs-guidelines-on-trus-guided-permanent-prostate-seed-implants.pdf">Week 4 - ABS guidelines on TRUS guided Permanent Prostate Seed implants.pdf</a></li>
<li><a href="/assets/brachy-readings/week-4-tg-128-qa-for-prostate-brachytherapy-ultrasound.pdf">Week 4 - TG 128_QA for prostate brachytherapy ultrasound.pdf</a></li>
<li><a href="/assets/brachy-readings/week-4-tg-137-dose-prescriptions-for-psi.pdf">Week 4 - TG 137_dose prescriptions for PSI.pdf</a></li>
<li><a href="/assets/brachy-readings/week-4-tg-64-permanent-prostate-seed-implant-brachytherapy.pdf">Week 4 - TG 64_permanent prostate seed implant brachytherapy.pdf</a></li>
</ul>

**Supporting files**

<ul>
<li>HDR library cases <small>(XLSX)</small></li>
<li>Khan · Treatment planning <small>(PDF)</small></li>
<li>Sample brachytherapy case log <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplemental teaching materials (7)</summary><p></p><ul><li>ABS · HDR prostate brachytherapy guidelines<small>ABS guidelines on HDR prostate brachy.pdf</small></li><li>ABS · TRUS-guided permanent prostate implants<small>ABS guidelines on TRUS guided Permanent Prostate Seed implants.pdf</small></li><li>AAPM TG-64 · Permanent prostate seed implants<small>TG 64_permanent prostate seed implant brachytherapy.pdf</small></li><li>AAPM TG-128 · Prostate ultrasound QA<small>TG 128_QA for prostate brachytherapy ultrasound.pdf</small></li><li>AAPM TG-137 · Permanent prostate implant dose reporting<small>TG 137_dose prescriptions for PSI.pdf</small></li><li>Megan’s notes · Prostate Brachy<small>Prostate Brachy.pdf</small></li><li>Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 2<small>MPHY606_class9_2022_brachydosecalc2_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Review the TG-43 source coordinates](session-02.md#fig-tg43u1-fig1) · [Figure and table index](../index.md#figure-index) · [5.2 Source strength verification](session-02.md#study-notes)

- [Prostate Brachy](../5.7.%20Prostate%20Brachy/index.md)
- [Ultrasound QA](../5.8.%20Ultrasound%20QA/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.4-cards)

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/assets/brachy-readings/week-4-abs-guidelines-on-hdr-prostate-brachy.pdf">ABS guidelines for HDR prostate brachytherapy</a></li>
<li id="source-2"><a href="/assets/brachy-readings/week-4-tg-64-permanent-prostate-seed-implant-brachytherapy.pdf#page=1">AAPM TG-64, permanent prostate seed implants, PDF p. 1</a></li>
<li id="source-3"><a href="/assets/brachy-readings/week-4-abs-guidelines-on-hdr-prostate-brachy.pdf#page=7">ABS, HDR prostate brachytherapy, PDF p. 7</a></li>
<li id="source-4"><a href="/assets/brachy-readings/week-4-tg-128-qa-for-prostate-brachytherapy-ultrasound.pdf#page=1">AAPM TG-128, ultrasound QA for prostate brachytherapy, PDF p. 1</a></li>
<li id="source-5">R5 Reading Notes, slide 59</li>
<li id="source-6">R5 Reading Notes, slide 61</li>
<li id="source-7"><a href="https://pubmed.ncbi.nlm.nih.gov/22265435/">Yamada et al., ABS HDR prostate brachytherapy guidelines (2012), Table 3, p. 27</a></li>
<li id="source-8"><a href="https://doi.org/10.1016/j.brachy.2011.07.005">Davis et al., ABS permanent prostate brachytherapy guidelines (2012), Table 5, p. 11</a></li>
<li id="source-9"><a href="/assets/brachy-readings/week-4-tg-137-dose-prescriptions-for-psi.pdf#page=5">AAPM TG-137, postimplant evaluation, PDF p. 5</a></li>
<li id="source-10"><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 6, p. 12</a></li>
<li id="source-11">R5 Reading Notes, slides 48–52</li>
<li id="source-12">R5 Reading Notes, slide 51</li>
<li id="source-13"><a href="/assets/brachy-readings/week-4-tg-128-qa-for-prostate-brachytherapy-ultrasound.pdf#page=3">AAPM TG-128, ultrasound imaging physics, PDF p. 3</a></li>
<li id="source-14"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128, Figure 3, PDF p. 4</a></li>
<li id="source-15"><a href="https://www.ecfr.gov/current/title-10/section-35.41">10 CFR § 35.41</a> · 10 CFR Part 35 (up to date as of 6-14-2024).pdf · PDF page 19</li>
<li id="source-16"><a href="/assets/brachy-readings/week-1-mppg13-a-hdr-brachytherapy-part-b.pdf#page=3">AAPM MPPG 13.a Part B, Table 1, PDF p. 3</a></li>
<li id="source-17"><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf#page=5">AAPM TG-43U1, §III.A, PDF pp. 5–7</a></li>
<li id="source-18"><a href="/assets/brachy-readings/week-4-tg-128-qa-for-prostate-brachytherapy-ultrasound.pdf#page=5">AAPM TG-128, Table II, PDF p. 5</a></li>
</ol>
