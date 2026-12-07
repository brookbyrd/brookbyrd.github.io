# 5.6 Interstitial implant dosimetry systems, surface brachytherapy and eye plaques

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>

Week of 01/18/27 · Mentors: Twyla/Hardev/Roi Dagan

<section class="rotation-notes"><h2>Implant geometry</h2><div class="notes-spread"><table><thead><tr><th scope="col">Application</th><th scope="col">What to identify</th></tr></thead><tbody><tr><th scope="row">Interstitial implants</th><td>Source spacing, implant boundaries and the dose reference used by the implant system.</td></tr><tr><th scope="row">Surface applicators</th><td>Applicator contact, air gaps and the reference depth below the treated surface.</td></tr><tr><th scope="row">Eye plaques</th><td>Tumor base and apex, plaque orientation, seed loading and nearby critical structures.</td></tr></tbody></table><figure class="chapter-figure"><a href="/assets/brachy-study/r5-slide-108.png" aria-label="Enlarge COMS eye plaques"><img loading="lazy" src="/assets/brachy-study/r5-slide-108.png" alt="COMS eye plaques"></a><figcaption><strong>COMS eye plaques.</strong> Compare the backing and insert sizes before studying the plaque cross section. <small>Brook Byrd, R5 Reading Notes, slide 108.</small></figcaption></figure></div></section>

[Study notes](#study-notes) · [Readings](#essential-readings) · [Practicum](#practicum) · [Questions](../Flashcards/index.md#5.6-questions) · [Flashcards](../Flashcards/index.md#5.6-cards)

## Study notes

### Systems of Interstitial Implant Dosimetry

Compare the source distribution assumed by Manchester, the uniform distribution used by Quimby and the parallel, equidistant lines of the Paris system. Identify the dose reference used in each.

<details markdown="1">
<summary>Detailed study notes</summary>

- Manchester, Quimby, Paris systems

- The Manchester, Quimby, and Paris systems are historical frameworks for specifying interstitial implant geometry and dose.

- Manchester uses loading rules, often with greater peripheral activity, to improve dose uniformity. Quimby uses a more uniform source distribution with a central high-dose region. In the Paris system, dose-rate minima between parallel, equally spaced source lines establish the basal dose rate.

- Modern image-guided planning adds 3D volumes and explicit source reconstruction.

</details>



### Surface Brachy

Rigid Leipzig and Valencia applicators use fixed treatment geometry. Flexible flaps follow the surface; contour, channel spacing and air gaps affect the dose at depth. Review the commissioned applicator and prescription depth together.

<details markdown="1">
<summary>Detailed study notes</summary>

- Leipzig/Valencia and flap-based applicators

- Clinical workflow, commissioning, dose calc for surface brachy.

- Surface applicators bring a source close to a superficial lesion.

- A reliable plan depends on the applicator’s commissioned geometry and dose distribution, lesion depth and lateral extent, applicator contact, air gaps, dwell positions, source path, and any bolus or shielding.

- Small applicator geometry can produce steep gradients, so a minor shift or gap may change surface and depth dose substantially.

- Verify the selected applicator, orientation, source-to-surface distance or reference geometry, active dwell area, treatment length, and dose at the prescribed reference depth.

- Document applicator-specific commissioning and QA rather than assuming the treatment planning system’s generic source model captures every applicator effect.

</details>

Read alongside [AAPM/GEC-ESTRO TG-253, Surface Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=205)

### Eye Plaque Brachytherapy

On the fundus diagram, locate the tumor base relative to the disc and macula. Review plaque diameter, margin, loading, prescription depth and placement verification. Compare these geometric uncertainties with gaze fixation, beam direction and range in the observed eye proton plan. Discuss the applicable COMS cohort and endpoint with the mentor.

<details markdown="1">
<summary>Detailed study notes</summary>

- Fundus diagram

- Typical Rx and clinical workflow

- COMS clinical trial guidance

- Ocular plaque brachytherapy requires careful plaque selection, source orientation and loading, tumor apex/base geometry, and protection of critical structures such as optic nerve and macula.

- Independent dose verification and applicator/source QA are central.

- TG-129 and TG-221 address ophthalmic plaque dosimetry and interstitial brachytherapy physics; the ABS ocular consensus provides clinical context.

- Prescriptions and source models are case- and protocol-specific.

</details>

<figure class="chapter-figure"><a href="/assets/brachy-study/tg129-fig2.png" aria-label="Enlarge COMS plaque in cross section"><img loading="lazy" src="/assets/brachy-study/tg129-fig2.png" alt="COMS plaque in cross section"></a><figcaption><strong>COMS plaque in cross section.</strong> Locate the seed grooves, Silastic insert and gold-alloy backing relative to the eye. <small><a href="https://doi.org/10.1118/1.4749933">AAPM TG-129, Figure 2, PDF p. 5</a>.</small></figcaption></figure>

Read alongside [AAPM TG-129, COMS Eye Plaque Dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=118) · [AAPM TG-221, Ocular Plaque Brachytherapy Practice](https://www.aapm.org/pubs/reports/detail.asp?docid=196) · [ABS ocular plaque consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/eye/)

## Essential readings

- Khan 15.4 Or Perez&Brady, Ch22 “Interstitial Implantation” section (starts pg441 Manchester, Quimby, Paris systems).
- Aspects of dosimetry and clinical practice of skin brachytherapy: The ABS working group report.
- [ABS consensus guidelines for plaque brachytherapy of uveal melanoma and retinoblastoma.](https://doi.org/10.1016/j.brachy.2013.11.008)
- [TG 129](https://www.aapm.org/pubs/reports/detail.asp?docid=118)
- [TG 221](https://www.aapm.org/pubs/reports/detail.asp?docid=196)

## Additional readings

- [ICRU 58](https://www.icru.org/)

## Practicum

- Observe an eye proton plan and discuss with mentor the pros and cons of eye plaques vs proton eyeline.

## Radiation safety summary

- Check surface contact and prescription depth for a skin applicator. For an eye plaque, confirm laterality, orientation, source loading and accountability.

## Detailed topic resources

- [Surface applicators and commissioning](../5.6%20Surface%20Brachy/index.md)

## Study resources

- [🧠 Brachytherapy flashcards on Quizlet](https://quizlet.com/1239115656/05-brachytherapy-flash-cards/?i=3ekvu6&x=1jqt)

### Penn seminar discussion

Sketch an ocular plaque in cross section. Identify which components govern seed position and which affect attenuation or scatter.

Emily Hubley, MPHY 606, *Brachytherapy Dose Calculation 2*, class 9, slides 42–46 (2023).

## Questions for understanding

[Practice this chapter with answers and sources](../Flashcards/index.md#5.6-questions)

<details markdown="1">
<summary>Which localization uncertainties differ between an eye plaque and a proton eyeline?</summary>

On the fundus diagram, locate the tumor base relative to the disc and macula. Review plaque diameter, margin, loading, prescription depth and placement verification. Compare these geometric uncertainties with gaze fixation, beam direction and range in the observed eye proton plan. Discuss the applicable COMS cohort and endpoint with the mentor.

</details>
