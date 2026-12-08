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

<a download href="/assets/chapter-references/5-6-interstitial-implant-dosimetry-systems-surface-brachytherapy-and-eye-plaques-bf10dc.ris">Download reference library (.ris)</a>

- [Khan, section 15.4](https://search.worldcat.org/isbn/9781451182453) or [Perez & Brady, chapter 22, “Interstitial Implantation”](https://www.ncbi.nlm.nih.gov/nlmcatalog/101311092) (Manchester, Quimby and Paris systems).
- [Aspects of dosimetry and clinical practice of skin brachytherapy: The ABS working group report.](https://doi.org/10.1016/j.brachy.2015.06.005)
- [ABS consensus guidelines for plaque brachytherapy of uveal melanoma and retinoblastoma.](https://doi.org/10.1016/j.brachy.2013.11.008)
- [AAPM TG-129 — Dosimetry of iodine-125 and palladium-103 COMS eye plaques](https://www.aapm.org/pubs/reports/detail.asp?docid=118)
- [AAPM TG-221 — Clinical physics and QA for ocular plaque brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=196)

## Recommended Readings { #additional-readings }

- [ICRU 58](/assets/brachy-readings/week-6-icru-58-interstitial-reporting.pdf)

## Suggested Practicum: { #practicum }

- Observe an eye proton plan and discuss with mentor the pros and cons of eye plaques vs proton eyeline.

<small>Source: Brachytherapy Rotation Schedule v3, plan / assignment.</small>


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

<figure id="fig-mppg13b-t4" class="chapter-figure atlas-figure"><figcaption><strong>2.1 Skin brachytherapy techniques.</strong> Compare surface applicators and interstitial approaches. Relate the chosen geometry to target depth and the reproducibility of applicator contact. <small><a href="https://doi.org/10.1002/acm2.70118">Richardson et al., AAPM MPPG 13.a, Part B (2025), Table 4, p. 11</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small></figcaption><a href="/assets/brachy-study/mppg13b-t4.png" aria-label="Enlarge Skin brachytherapy techniques"><img loading="lazy" src="/assets/brachy-study/mppg13b-t4.png" alt="Skin brachytherapy techniques"></a></figure>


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

<section class="rotation-notes"><h3>Implant geometry</h3><div class="notes-spread"><table><thead><tr><th scope="col">Application</th><th scope="col">What to identify</th></tr></thead><tbody><tr><th scope="row">Interstitial implants</th><td>Source spacing, implant boundaries and the dose reference used by the implant system.</td></tr><tr><th scope="row">Surface applicators</th><td>Applicator contact, air gaps and the reference depth below the treated surface.</td></tr><tr><th scope="row">Eye plaques</th><td>Tumor base and apex, plaque orientation, seed loading and nearby critical structures.</td></tr></tbody></table><figure id="fig-r5-slide-108" class="chapter-figure"><figcaption><strong>3.1 COMS eye plaques.</strong> Compare the backing and insert sizes before studying the plaque cross section. <small>R5 Reading Notes, slide 108.</small></figcaption><a href="/assets/brachy-study/r5-slide-108.png" aria-label="Enlarge COMS eye plaques"><img loading="lazy" src="/assets/brachy-study/r5-slide-108.png" alt="COMS eye plaques"></a></figure></div></section>

<figure class="chapter-figure" id="figure-r5-112"><figcaption><strong>3.2 Fundus map and ocular geometry.</strong> Compare the fundus diagram with the cross section showing tumor apex, basal diameter and tumor height. <small>R5 Reading Notes, slide 112. Diagrams credited on the slide to Eye Physics.</small></figcaption><a href="/assets/brachy-study/slide-figures/r5-112.png" aria-label="Enlarge Fundus map and ocular geometry"><img src="/assets/brachy-study/slide-figures/r5-112.png" loading="lazy" alt="Fundus map and ocular geometry"></a></figure>

<details markdown="1">
<summary>Detailed study notes</summary>

- Ocular plaque brachytherapy requires careful plaque selection, source orientation and loading, tumor apex/base geometry, and protection of critical structures such as optic nerve and macula.

- Independent dose verification and applicator/source QA are central.

- TG-129 covers COMS plaque dosimetry. TG-221 addresses ocular plaque commissioning, quality management and clinical physics practice. The ABS ocular consensus provides clinical context.

- Prescriptions and source models are case- and protocol-specific.

</details>

<figure id="fig-tg129-fig2" class="chapter-figure"><figcaption><strong>3.3 COMS plaque in cross section.</strong> Locate the seed grooves, Silastic insert and gold-alloy backing relative to the eye. <small><a href="https://doi.org/10.1118/1.4749933">AAPM TG-129, Figure 2, PDF p. 5</a>.</small></figcaption><a href="/assets/brachy-study/tg129-fig2.png" aria-label="Enlarge COMS plaque in cross section"><img loading="lazy" src="/assets/brachy-study/tg129-fig2.png" alt="COMS plaque in cross section"></a></figure>

<details class="chapter-references" markdown="1"><summary>Topic references</summary>

[AAPM TG-129, COMS Eye Plaque Dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=118) · [AAPM TG-221, Ocular Plaque Brachytherapy Practice](https://www.aapm.org/pubs/reports/detail.asp?docid=196) · [ABS ocular plaque consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/eye/)

</details>

<figure class="chapter-figure" id="figure-r5-116"><figcaption><strong>3.4 Plaque dose distributions in water and heterogeneous media.</strong> Compare the dashed and solid isodose curves, then locate the corresponding differences on the lower map. <small>R5 Reading Notes, slide 116. Figure credited on the slide to Rivard et al., Medical Physics 38 (2011), pp. 306–316.</small></figcaption><a href="/assets/brachy-study/slide-figures/r5-116.png" aria-label="Enlarge Plaque dose distributions in water and heterogeneous media"><img src="/assets/brachy-study/slide-figures/r5-116.png" loading="lazy" alt="Plaque dose distributions in water and heterogeneous media"></a></figure>

## Clinical discussion

### Radiation safety summary

- Check surface contact and prescription depth for a skin applicator. For an eye plaque, confirm laterality, orientation, source loading and accountability.

## What to know from each report { #report-guide }

<table class="report-mastery"><thead><tr><th scope="col">Report</th><th scope="col">What to know</th></tr></thead><tbody><tr><th scope="row"><a href="https://doi.org/10.1118/1.598496">TG-60</a></th><td>Distinguish longitudinal coverage of a vessel segment from radial dose falloff around an intravascular source.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=118">TG-129</a></th><td>Explain how the gold-alloy backing, seed carrier and seed model affect dose from an iodine-125 or palladium-103 COMS plaque.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=196">TG-221</a></th><td>Trace the clinical physics checks that connect plaque commissioning, source calibration, loading verification and implant documentation.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=205">TG-253</a></th><td>Relate skin lesion extent, target depth, source-to-skin spacing and surface conformity to the commissioning and use of a surface applicator.</td></tr><tr><th scope="row"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=158">TG-167</a></th><td>Describe the evidence needed to introduce a new brachytherapy device, including source calibration traceability, dose verification and the clinical team’s readiness.</td></tr><tr><th scope="row"><a href="https://doi.org/10.1002/acm2.70118">MPPG 13.a B</a></th><td>Identify the applicator geometry and prescription depth in a skin treatment.</td></tr></tbody></table>

### Assigned readings and files { #assigned-files }

**Supplied course files · Week 6**

<ul>
<li><a href="/assets/brachy-readings/week-6-abs-consensus-on-plaques-brachyhterapy.pdf">Week 6 - ABS consensus on plaques brachyhterapy.pdf</a></li>
<li><a href="/assets/brachy-readings/week-6-icru-58-interstitial-reporting.pdf">Week 6 - ICRU 58_Interstitial_Reporting.pdf</a></li>
<li><a href="/assets/brachy-readings/week-6-tg-129-2012-dosimetry-of-125i-and-103pd-coms-eye-plaques-for-intraocular-tumors.pdf">Week 6 - TG 129 (2012) - Dosimetry of 125I and 103Pd COMS eye plaques for intraocular tumors.pdf</a> — Dosimetry of iodine-125 and palladium-103 COMS eye plaques</li>
<li><a href="/assets/brachy-readings/week-6-tg-167-2016-guidelines-by-the-aapm-and-gec-estro-on-the-use-of-innovative-brachytherapy-devices-and.pdf">Week 6 - TG 167 (2016) - Guidelines by the AAPM and GEC‐ESTRO on the use of innovative brachytherapy devices and.pdf</a> — Evaluating innovative brachytherapy devices</li>
<li><a href="/assets/brachy-readings/week-6-tg-221-2020-aapm-recommendations-on-medical-physics-practices-for-ocular-plaque-brachytherapy.pdf">Week 6 - TG 221 (2020) - AAPM recommendations on medical physics practices for ocular plaque brachytherapy .pdf</a> — Clinical physics and QA for ocular plaque brachytherapy</li>
<li><a href="/assets/brachy-readings/week-6-tg-253-2020-surface-brachy-joint-report-of-the-aapm-and-the-gec-estro.pdf">Week 6 - TG 253 (2020) - Surface brachy, Joint report of the AAPM and the GEC‐ESTRO.pdf</a> — Surface brachytherapy applicators and dosimetry</li>
</ul>

**Supporting files**

<ul>
<li>HDR library cases <small>(XLSX)</small></li>
<li>Khan · Treatment planning <small>(PDF)</small></li>
<li>Sample brachytherapy case log <small>(XLSX)</small></li>
</ul>

### Supplied course files

<details class="course-sources"><summary>Supplemental teaching materials (5)</summary><p></p><ul><li>ABS · Ophthalmic plaque brachytherapy consensus<small>ABS consensus on plaques brachyhterapy.pdf</small></li><li>AAPM TG-60 · Intravascular brachytherapy<small>TG 60_intravascular brachytherapy.pdf</small></li><li>AAPM TG-167 · Innovative brachytherapy devices<small>TG 167 Guidelines by the AAPM and GEC‐ESTRO on the use of innovative brachytherapy devices and.pdf</small></li><li>Megan’s notes · Brachytherapy Dosimetry<small>Brachytherapy Dosimetry.pdf</small></li><li>Penn MPHY606 · Hubley, Brachytherapy Dose Calculation 2<small>MPHY606_class9_2022_brachydosecalc2_Hubley.pdf</small></li></ul></details>



### Detailed topic resources

[Review applicator model verification](session-02.md#fig-mppg13b-fig4) · [Figure and table index](../index.md#figure-index) · [5.2 Model-based dose calculation](session-02.md#study-notes)

- [Surface applicators and commissioning](../5.6%20Surface%20Brachy/index.md)

## Study Resources { #study-resources }

- [🧠 Flashcards](/05.%20Brachytherapy/Flashcards/#5.6-cards)
- [❓ ABR Part 2 Question Bank](/05.%20Brachytherapy/Flashcards/#5.6-questions)

## Source questions and exercises { #questions-for-understanding }

<div data-prompt><h3>How big of an improvement is MC?</h3><details><summary>Show answer</summary><p>a) Isodose plots of homogeneous water (dashed lines) compared to MC heterogeneous plaque (solid lines) c) Percent difference between homogeneous and heterogeneous calculations</p></details><p class="card-source"><small>R5 Reading Notes, slide 116</small></p></div>
