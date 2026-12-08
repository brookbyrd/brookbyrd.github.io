# 5.6 Interstitial implant dosimetry systems, surface brachytherapy and eye plaques

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


[Open assigned readings and files](#assigned-files)

<span id="discussion-topics"></span>

## Content Outline { #content-outline }

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#systems-of-interstitial-implant-dosimetry"><strong>1. Interstitial implant dosimetry systems</strong></a><ol role="list" style="list-style:none">
<li><a href="#systems-of-interstitial-implant-dosimetry-topic-1">1.1 Manchester, Quimby, Paris systems</a></li>
</ol></li>
<li><a href="#surface-brachy"><strong>2. Surface brachytherapy</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-mppg13b-t4">2.1 Skin brachytherapy techniques</a></li>
</ol></li>
<li><a href="#eye-plaque-brachytherapy"><strong>3. Eye plaque brachytherapy</strong></a><ol role="list" style="list-style:none">
<li><a href="#fig-r5-slide-108">3.1 COMS eye plaques</a></li>
<li><a href="#figure-r5-112">3.2 Fundus map and ocular geometry</a></li>
<li><a href="#fig-tg129-fig2">3.3 COMS plaque in cross section</a></li>
<li><a href="#figure-r5-116">3.4 Plaque dose distributions in water and heterogeneous media</a></li>
</ol></li>
</ol>

## Required Readings { #essential-readings }

- Khan 15.4 Or Perez&Brady, Ch22 “Interstitial Implantation” section (starts pg441 Manchester, Quimby, Paris systems).
- [Aspects of dosimetry and clinical practice of skin brachytherapy: The ABS working group report.](https://doi.org/10.1016/j.brachy.2015.06.005)
- [ABS consensus guidelines for plaque brachytherapy of uveal melanoma and retinoblastoma.](https://drive.google.com/file/d/1MxtV6Ly5y54YQtMj9dEd8of7SbZ4rC-m/view?usp=drivesdk)
- [TG 129](https://drive.google.com/file/d/1o_7vmZI8hZoH1q0lofCwARRn1kKsFK_f/view?usp=drivesdk)
- [TG 221](https://drive.google.com/file/d/1CLOiZvhzMgKMFkYBZXPCKPny33P3Wth8/view?usp=drivesdk)

## Recommended Readings { #additional-readings }

- [ICRU 58](https://drive.google.com/file/d/1Afh59qwhgpINqFw-Y4gFMHg1TB67lCcq/view?usp=drivesdk)

## Practicum

- Observe an eye proton plan and compare eye plaques with ocular proton therapy.

<span id="study-notes"></span>

## 1. Interstitial implant dosimetry systems { #systems-of-interstitial-implant-dosimetry }

- <span id="systems-of-interstitial-implant-dosimetry-topic-1">1.1 Manchester, Quimby, Paris systems</span>

Compare the source distribution assumed by Manchester, the uniform distribution used by Quimby and the parallel, equidistant lines of the Paris system. Identify the dose reference used in each.

<details markdown="1">
<summary>Detailed study notes</summary>


- The Manchester, Quimby, and Paris systems are historical frameworks for specifying interstitial implant geometry and dose.

- Manchester uses loading rules, often with greater peripheral activity, to improve dose uniformity. Quimby uses a more uniform source distribution with a central high-dose region. In the Paris system, dose-rate minima between parallel, equally spaced source lines establish the basal dose rate.

- Modern image-guided planning adds 3D volumes and explicit source reconstruction.

</details>

## 2. Surface brachytherapy { #surface-brachy }

- Leipzig/Valencia and flap-based applicators
- Clinical workflow, commissioning, dose calc for surface brachy.

Rigid Leipzig and Valencia applicators use fixed treatment geometry. Flexible flaps follow the surface; contour, channel spacing and air gaps affect the dose at depth. Review the commissioned applicator and prescription depth together.

<figure id="fig-mppg13b-t4" class="chapter-figure atlas-figure"><a href="/assets/brachy-study/mppg13b-t4.png" aria-label="Enlarge Skin brachytherapy techniques"><img loading="lazy" src="/assets/brachy-study/mppg13b-t4.png" alt="Skin brachytherapy techniques"></a><figcaption><strong>2.1 Skin brachytherapy techniques.</strong> Compare surface applicators and interstitial approaches. Relate the chosen geometry to target depth and the reproducibility of applicator contact. <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 4, p. 11</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption></figure>


<details markdown="1">
<summary>Detailed study notes</summary>

- Surface applicators bring a source close to a superficial lesion.

- A reliable plan depends on the applicator’s commissioned geometry and dose distribution, lesion depth and lateral extent, applicator contact, air gaps, dwell positions, source path, and any bolus or shielding.

- Small applicator geometry can produce steep gradients, so a minor shift or gap may change surface and depth dose substantially.

- Verify the selected applicator, orientation, source-to-surface distance or reference geometry, active dwell area, treatment length, and dose at the prescribed reference depth.

- Document applicator-specific commissioning and QA rather than assuming the treatment planning system’s generic source model captures every applicator effect.

</details>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM/GEC-ESTRO TG-253, Surface Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=205)

</details>

## 3. Eye plaque brachytherapy { #eye-plaque-brachytherapy }

- Fundus diagram
- Typical Rx and clinical workflow
- COMS clinical trial guidance

On the fundus diagram, locate the tumor base relative to the disc and macula. Review plaque diameter, margin, loading, prescription depth and placement verification. Compare these geometric uncertainties with gaze fixation, beam direction and range in the observed eye proton plan. Discuss the applicable COMS cohort and endpoint with the mentor.

<section class="rotation-notes"><h3>Implant geometry</h3><div class="notes-spread"><table><thead><tr><th scope="col">Application</th><th scope="col">What to identify</th></tr></thead><tbody><tr><th scope="row">Interstitial implants</th><td>Source spacing, implant boundaries and the dose reference used by the implant system.</td></tr><tr><th scope="row">Surface applicators</th><td>Applicator contact, air gaps and the reference depth below the treated surface.</td></tr><tr><th scope="row">Eye plaques</th><td>Tumor base and apex, plaque orientation, seed loading and nearby critical structures.</td></tr></tbody></table><figure id="fig-r5-slide-108" class="chapter-figure"><a href="/assets/brachy-study/r5-slide-108.png" aria-label="Enlarge COMS eye plaques"><img loading="lazy" src="/assets/brachy-study/r5-slide-108.png" alt="COMS eye plaques"></a><figcaption><strong>3.1 COMS eye plaques.</strong> Compare the backing and insert sizes before studying the plaque cross section. <small>Brook Byrd, R5 Reading Notes, slide 108.</small></figcaption></figure></div></section>

<figure class="chapter-figure" id="figure-r5-112"><a href="/assets/brachy-study/slide-figures/r5-112.png" aria-label="Enlarge Fundus map and ocular geometry"><img src="/assets/brachy-study/slide-figures/r5-112.png" loading="lazy" alt="Fundus map and ocular geometry"></a><figcaption><strong>3.2 Fundus map and ocular geometry.</strong> Compare the fundus diagram with the cross section showing tumor apex, basal diameter and tumor height. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 112</a>. Diagrams credited on the slide to Eye Physics.</small></figcaption></figure>

<details markdown="1">
<summary>Detailed study notes</summary>

- Ocular plaque brachytherapy requires careful plaque selection, source orientation and loading, tumor apex/base geometry, and protection of critical structures such as optic nerve and macula.

- Independent dose verification and applicator/source QA are central.

- TG-129 covers COMS plaque dosimetry. TG-221 addresses ocular plaque commissioning, quality management and clinical physics practice. The ABS ocular consensus provides clinical context.

- Prescriptions and source models are case- and protocol-specific.

</details>

<figure id="fig-tg129-fig2" class="chapter-figure"><a href="/assets/brachy-study/tg129-fig2.png" aria-label="Enlarge COMS plaque in cross section"><img loading="lazy" src="/assets/brachy-study/tg129-fig2.png" alt="COMS plaque in cross section"></a><figcaption><strong>3.3 COMS plaque in cross section.</strong> Locate the seed grooves, Silastic insert and gold-alloy backing relative to the eye. <small><a href="https://doi.org/10.1118/1.4749933">AAPM TG-129, Figure 2, PDF p. 5</a>.</small></figcaption></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-129, COMS Eye Plaque Dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=118) · [AAPM TG-221, Ocular Plaque Brachytherapy Practice](https://www.aapm.org/pubs/reports/detail.asp?docid=196) · [ABS ocular plaque consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/eye/)

</details>

<figure class="chapter-figure" id="figure-r5-116"><a href="/assets/brachy-study/slide-figures/r5-116.png" aria-label="Enlarge Plaque dose distributions in water and heterogeneous media"><img src="/assets/brachy-study/slide-figures/r5-116.png" loading="lazy" alt="Plaque dose distributions in water and heterogeneous media"></a><figcaption><strong>3.4 Plaque dose distributions in water and heterogeneous media.</strong> Compare the dashed and solid isodose curves, then locate the corresponding differences on the lower map. <small><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 116</a>. Figure credited on the slide to Rivard et al., Medical Physics 38 (2011), pp. 306–316.</small></figcaption></figure>

## Clinical discussion

### Radiation safety summary

- Check surface contact and prescription depth for a skin applicator. For an eye plaque, confirm laterality, orientation, source loading and accountability.

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th><th scope="col">Check your understanding</th></tr></thead><tbody><tr><th scope="row"><a href="https://doi.org/10.1118/1.598496">TG-60</a></th><td>Distinguish longitudinal coverage of a vessel segment from radial dose falloff around an intravascular source.</td><td><details><summary>Practice task</summary>On a sketch of an eccentric source catheter, mark the near and far vessel walls. At the same axial position, predict which receives more dose and explain why longitudinal coverage alone cannot identify that difference.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=118">TG-129</a></th><td>Explain how the gold-alloy backing, seed carrier and seed model affect dose from an iodine-125 or palladium-103 COMS plaque.</td><td><details><summary>Practice task</summary>Compare calculations for the same plaque loading in water and with plaque components modeled. Identify what changed in the calculation and name the dose convention before comparing an apex or organ dose.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=196">TG-221</a></th><td>Trace the clinical physics checks that connect plaque commissioning, source calibration, loading verification and implant documentation.</td><td><details><summary>Practice task</summary>For an asymmetric plaque loading, show how the source inventory and loading diagram are reconciled with the physical plaque and its orientation before handoff.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=205">TG-253</a></th><td>Relate skin lesion extent, target depth, source-to-skin spacing and surface conformity to the commissioning and use of a surface applicator.</td><td><details><summary>Practice task</summary>A custom mold fits on its model but lifts off one edge on the patient. Identify which geometric assumption failed and how to verify the gap and reassess the planned distribution.</details></td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=158">TG-167</a></th><td>Describe the evidence needed to introduce a new brachytherapy device, including source calibration traceability, dose verification and the clinical team’s readiness.</td><td><details><summary>Practice task</summary>A vendor proposes a new shielded applicator. Outline an independent comparison of dose in its open and shielded directions and identify the commissioning evidence to document before clinical use.</details></td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.70118">MPPG 13.a B</a></th><td>Identify the applicator geometry and prescription depth in a skin treatment.</td><td><details><summary>Practice task</summary>Compare positioning and imaging for two listed techniques. See Table 4.</details></td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Assigned to this chapter**

<ul>
<li><a href="https://drive.google.com/file/d/1MxtV6Ly5y54YQtMj9dEd8of7SbZ4rC-m/view?usp=drivesdk" title="Week 6 - ABS consensus on plaques brachyhterapy.pdf">ABS · Ophthalmic plaque brachytherapy consensus</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1Afh59qwhgpINqFw-Y4gFMHg1TB67lCcq/view?usp=drivesdk" title="Week 6 - ICRU 58_Interstitial_Reporting.pdf">ICRU Report 58 · Interstitial reporting</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1o_7vmZI8hZoH1q0lofCwARRn1kKsFK_f/view?usp=drivesdk" title="Week 6 - TG 129 (2012) - Dosimetry of 125I and 103Pd COMS eye plaques for intraocular tumors.pdf">TG-129 · I-125 and Pd-103 COMS eye plaque dosimetry</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1Bt8Ywl6ZoW2SnZTp1frA1uYTe0W07G9W/view?usp=drivesdk" title="Week 6 - TG 167 (2016) - Guidelines by the AAPM and GEC‐ESTRO on the use of innovative brachytherapy devices and.pdf">TG-167 · Innovative brachytherapy devices</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1CLOiZvhzMgKMFkYBZXPCKPny33P3Wth8/view?usp=drivesdk" title="Week 6 - TG 221 (2020) - AAPM recommendations on medical physics practices for ocular plaque brachytherapy .pdf">TG-221 · Medical physics practice for ocular plaque brachytherapy</a> <small>(PDF)</small></li>
<li><a href="https://drive.google.com/file/d/1-ga732m1GDOWrRK6lVHYObVaMs2R0q-9/view?usp=drivesdk" title="Week 6 - TG 253 (2020) - Surface brachy, Joint report of the AAPM and the GEC‐ESTRO.pdf">TG-253 · Surface brachytherapy</a> <small>(PDF)</small></li>
</ul>

**Supporting files**

<ul>
<li><a href="https://docs.google.com/spreadsheets/d/1DlmcEM4RU3mKu8XE-cBXV53xXickzpFc/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - HDR Library cases.xlsx">HDR library cases</a> <small>(XLSX)</small></li>
<li><a href="https://drive.google.com/file/d/1zyw57cSP3ftecWgt8FeE3z2ZlmFatck6/view?usp=drivesdk" title="_Khan - Tx Planning.pdf">Khan · Treatment planning</a> <small>(PDF)</small></li>
<li><a href="https://docs.google.com/spreadsheets/d/1ZbJJvUe8jeGVYnJS2CHQJBOujWWyNaik/edit?usp=drivesdk&amp;ouid=100627622470360684241&amp;rtpof=true&amp;sd=true" title="General - Sample brachy cases log.xlsx">Sample brachytherapy case log</a> <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplied course files (5)</summary><p>These links open the supplied copies in Google Drive with their existing access settings.</p><ul><li><a href="https://drive.google.com/file/d/19XbdkcIYu5SdUBU7gVIzEtyxtiBHCUef/view?usp=drivesdk">ABS · Ophthalmic plaque brachytherapy consensus</a><small>ABS consensus on plaques brachyhterapy.pdf</small></li><li><a href="https://drive.google.com/file/d/1N2Fxsv29QgP4n9_j7QxAlHH3rzBH8-am/view?usp=drivesdk">AAPM TG-60 · Intravascular brachytherapy</a><small>TG 60_intravascular brachytherapy.pdf</small></li><li><a href="https://drive.google.com/file/d/1JsrfbsZM4pUDvIvzhzg2jof_2ZO4zd_u/view?usp=drivesdk">AAPM TG-167 · Innovative brachytherapy devices</a><small>TG 167 Guidelines by the AAPM and GEC‐ESTRO on the use of innovative brachytherapy devices and.pdf</small></li><li><a href="https://drive.google.com/file/d/1pAJ277RzpBZp7npF7VK5PZrxoLuG3PXb/view?usp=drivesdk">Megan’s notes · Brachytherapy Dosimetry</a><small>Brachytherapy Dosimetry.pdf</small></li><li><a href="https://drive.google.com/file/d/12h9ZwZJ6IFy5ru4nOb1e6xo_qGrpUufK/view?usp=drivesdk">Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 2</a><small>MPHY606_class9_2022_brachydosecalc2_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Review applicator model verification](session-02.md#fig-mppg13b-fig4) · [Figure and table index](../index.md#figure-index) · [5.2 Model-based dose calculation](session-02.md#study-notes)

- [Surface applicators and commissioning](../5.6%20Surface%20Brachy/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.6-cards)
- [❓ ABR Part 2 Question Bank](/05.%20Brachytherapy/Flashcards/#5.6-questions)

## ABR-style practice questions { #questions-for-understanding }

<div data-prompt><p><strong>1. What functions do the gold backing and Silastic insert serve in a COMS plaque?</strong></p><details><summary>Show answer and source</summary><p>The gold backing provides shielding and structural support. The insert holds the seeds and separates them from the eye.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-6-1.png"><img loading="lazy" src="/assets/brachy-study/review/5-6-1.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 108"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 108</a> · <a href="/assets/brachy-study/review/5-6-1.png">Enlarge excerpt</a></figcaption></figure></details></div>

<div data-prompt><p><strong>2. What feature of the tumor location can make a notched plaque appropriate?</strong></p><details><summary>Show answer and source</summary><p>Proximity to the optic nerve. The notch accommodates the nerve when positioning the plaque to cover the tumor base and margin.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-6-2.png"><img loading="lazy" src="/assets/brachy-study/review/5-6-2.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 113"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 113</a> · <a href="/assets/brachy-study/review/5-6-2.png">Enlarge excerpt</a></figcaption></figure></details></div>

<div data-prompt><p><strong>3. Which construction difference distinguishes the Eye Physics plaque in the slides from a COMS plaque?</strong></p><details><summary>Show answer and source</summary><p>The Eye Physics plaque shown has no Silastic seed insert. The COMS design uses one.</p><figure class="chapter-figure"><a href="/assets/brachy-study/review/5-6-3.png"><img loading="lazy" src="/assets/brachy-study/review/5-6-3.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 109"></a><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 109</a> · <a href="/assets/brachy-study/review/5-6-3.png">Enlarge excerpt</a></figcaption></figure></details></div>
