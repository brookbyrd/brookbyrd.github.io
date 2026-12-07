# 5.3 Cervical brachytherapy, MRI, applicator commissioning, endometrial cancer and EQD2

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>

Week of 12/28/26 · Mentors: Lucas Sapienza and Brook Byrd

<section class="rotation-notes"><h2>GYN applicators</h2><div class="notes-spread"><table><thead><tr><th scope="col">Geometry</th><th scope="col">Where the source can dwell</th></tr></thead><tbody><tr><th scope="row">Intracavitary</th><td>In the tandem and ring or ovoids. The applicator defines the available source paths.</td></tr><tr><th scope="row">Hybrid</th><td>In the intracavitary applicator and supplementary needles extending into tissue.</td></tr><tr><th scope="row">Interstitial</th><td>In implanted needles or catheters arranged around the target.</td></tr></tbody></table><figure class="chapter-figure"><a href="/assets/brachy-study/r5-slide-40.png" aria-label="Enlarge Hybrid ring applicator"><img loading="lazy" src="/assets/brachy-study/r5-slide-40.png" alt="Hybrid ring applicator"></a><figcaption><strong>Hybrid ring applicator.</strong> The ring guides the intracavitary source path. Additional channels guide interstitial needles. <small>Brook Byrd, R5 Reading Notes, slide 40.</small></figcaption></figure></div></section>

[Study notes](#study-notes) · [Readings](#essential-readings) · [Practicum](#practicum) · [Questions](../Flashcards/index.md#5.3-questions) · [Flashcards](../Flashcards/index.md#5.3-cards)

## Study notes

### Cervical brachytherapy: T&R, T&O, Vienna (Hybrid IC/IS)

Identify Point A and B on a reconstruction, then compare what the point doses and volume metrics describe. Record the prescription and organ-at-risk limits used for the case.

<details markdown="1">
<summary>Detailed study notes</summary>

- Anatomy and clinical background

- Manchester system (points A, B, bladder, rectum points) and dose reporting.

- Image-based (CT, MRI) treatment planning.

- Prescriptions and OAR dose limits.

- Benefit and types of hybrid applicators

- For locally advanced cervical cancer treated with curative intent, brachytherapy is an essential component of the external-beam and concurrent-chemotherapy course.

- Its steep dose gradient allows high dose to the residual primary target while limiting dose to bladder, rectum, sigmoid, bowel, and other tissues.

- Applicator placement and image-guided adaptation determine whether that advantage is realized.

- The planning goal is not simply to reproduce a standard pear-shaped distribution; it is to cover the target at the time of brachytherapy while respecting cumulative target and OAR goals.

- Tandem-and-ring (T&R) and tandem-and-ovoid (T&O) applicators provide an intracavitary source geometry.

- Selection depends on anatomy, vaginal fornices, uterine axis, tumor extent, and the ability to seat the applicator safely and reproducibly.

- A Vienna-style hybrid applicator adds interstitial needle channels to an intracavitary applicator.

- Needles can extend dose laterally or asymmetrically when the residual target extends beyond the coverage achievable with intracavitary channels alone.

- Before planning, verify the patient, procedure, applicator type and size, tandem angle and insertion depth, ring/ovoid orientation, packing or retraction devices, needle identity, and channel labels.

- Review the post-insertion image set to confirm position and anatomy.

- When the patient is moved or imaging is repeated, reassess applicator stability and reconstruction rather than assuming that the prior geometry persists.

- The Manchester system and ICRU 38 provide a historical two-dimensional framework.

- Point A, Point B, and bladder/rectal reference points remain useful for communication and comparison with older records, but they do not describe an irregular residual tumor or the full volume of an organ at risk.

- Modern image-guided planning uses target volumes such as GTVres, HR-CTV, and IR-CTV and reports dose-volume metrics.

- D90 describes the dose received by 90% of a target volume; D2cc describes the dose to the most exposed 2 cm³ of an OAR.

- Dose to small volumes such as D0.1cc can help characterize a hotspot, but it should be interpreted alongside the full plan, contour quality, and the applicable protocol.

- MRI is often favored for soft-tissue delineation; CT may be used with careful interpretation of tissue boundaries and applicator geometry.

- ICRU 89 provides a modern reporting framework while Point A may still be reported for continuity.

- Consider hybrid or interstitial geometry when the target is bulky, asymmetric, lateral, parametrial, or otherwise inadequately covered by standard intracavitary loading.

- Needles can improve conformality, but they add risks: incorrect channel mapping, needle displacement, reconstruction error, and sharp dose gradients near OARs.

- Optimization should follow verified reconstruction and should maintain a clinically sensible dwell pattern.

- Review the dose to the target, OARs, and surrounding tissues, and inspect the 3D isodose distribution rather than relying on a single DVH number.

- Interstitial brachytherapy places source channels or needles within tissue rather than relying only on a cavity applicator.

- It can be useful for vaginal tumors, recurrent disease, bulky or asymmetric targets, and anatomy that cannot be adequately covered with a cylinder or intracavitary applicator.

- Template-based systems such as Syed or Kelowna help organize needle spacing and orientation; hybrid devices combine intracavitary and interstitial channels.

- Applicator choice is clinical and should reflect target depth, length, geometry, prior irradiation, and OAR location.

- The image set must support reliable localization of every catheter and needle.

- Reconstruction errors directly change dwell coordinates and dose.

- Confirm applicator model, template orientation, needle labels, channel mapping, proximal/distal positions, dwell step size, and any displacement between imaging and treatment.

- Check plan geometry against the operative or simulation record and review the 3D dose distribution.

</details>

Read alongside [ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

Read alongside [ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

Read alongside [ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [ICRU online publications](https://www.icru.org/)

Read alongside [ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

Read alongside [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

### MRI in GYN brachy

Assess artifact and distortion near each source channel and identify how reconstruction is tied to the commissioned applicator geometry.

<details markdown="1">
<summary>Detailed study notes</summary>

- MRI offers strong soft-tissue contrast for GYN target and OAR delineation.

- A safe MRI workflow includes an MR safety screen, confirmation that applicators and accessories are MR Safe or MR Conditional under the stated conditions, selection of appropriate coils and sequences, geometric-accuracy QA, distortion review, and a validated reconstruction method.

- T2-weighted sequences are commonly used for target definition.

- Susceptibility artifacts can obscure metallic needles or distort local anatomy; the sequence and applicator model determine whether model-based, marker-based, CT/MR fusion, or another validated reconstruction method is appropriate.

- The MRI image is not an infallible coordinate system.

- Geometric distortion, gradient nonlinearity, patient motion, applicator susceptibility, and image registration can all shift a reconstructed source path.

- Check that the distortion QA volume covers the relevant anatomy and that the planning geometry stays within a commissioned range.

- Record the sequence, coil, applicator, reconstruction method, and any limitations.

</details>

<figure class="chapter-figure"><a href="/assets/brachy-study/tg303-fig1.png" aria-label="Enlarge Tandem and ring on CT and MRI"><img loading="lazy" src="/assets/brachy-study/tg303-fig1.png" alt="Tandem and ring on CT and MRI"></a><figcaption><strong>Tandem and ring on CT and MRI.</strong> Compare the same implant in sagittal views. Look for the tandem, ring and rectal retractor. <small><a href="https://doi.org/10.1002/mp.15713">AAPM TG-303, Figure 1, PDF p. 10</a>.</small></figcaption></figure>

Read alongside [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

<figure class="source-table"><figcaption><strong>Imaging and planning tool validation</strong><br>Locate the imaging or registration test that applies to the reconstruction workflow.</figcaption><a href="/assets/brachy-study/mppg13a-t6.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 6"><img loading="lazy" src="/assets/brachy-study/mppg13a-t6.png" alt="Imaging and planning tool validation, Table 6 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 6, p. 13. <a href="/assets/brachy-study/mppg13a-t6.png">View full size</a></p></figure>

### Applicator Commissioning

Compare physical measurements, images and the planning-system library. Verify channel numbering, source-path length, offsets and usable dwell positions before accepting the model.

<figure class="source-table"><figcaption><strong>Applicator and transfer guide tube tests</strong><br>Follow one applicator check across the test, frequency and tolerance columns.</figcaption><a href="/assets/brachy-study/mppg13a-t5.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 5"><img loading="lazy" src="/assets/brachy-study/mppg13a-t5.png" alt="Applicator and transfer guide tube tests, Table 5 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 5, p. 11. <a href="/assets/brachy-study/mppg13a-t5.png">View full size</a></p></figure>

### Medically Inoperable endometrial cancer

For a medically inoperable patient, disease extent and uterine anatomy guide applicator selection. Review target coverage and the relationship to bladder, rectum and bowel with the treating physician.



### ABS EQD2 spreadsheet and how we use it

In the ABS worksheet, enter each external-beam and brachytherapy component separately using its fraction size, fraction count and the appropriate tissue α/β. Check target and organ-at-risk totals independently.

<details markdown="1">
<summary>Detailed study notes</summary>

- The linear-quadratic model expresses biologically effective dose as BED = n × d × \[1 + d/(α/β)\], where n is the number of fractions and d is dose per fraction.

- Equivalent dose in 2-Gy fractions is EQD2 = D × (d + α/β)/(2 + α/β), where D = n × d.

- For a mixed course, calculate each component with the stated α/β assumption and sum the component EQD2 values for the same tissue or target.

- The common teaching assumptions are α/β = 10 Gy for tumor and α/β = 3 Gy for late-responding OAR tissue, but the selected clinical protocol may specify otherwise.

- Cumulative EQD2 depends on accurate fraction records, organ/target mapping, prior treatment, and consistent assumptions.

- It is a biological comparison tool, not a substitute for contour review, DVH assessment, clinical judgment, or protocol constraints.

- The LQ model has limits at very large dose per fraction, and simple summation may not represent organ motion, dose heterogeneity, repair, or spatial overlap perfectly.

- Document the data source, formula, assumptions, and uncertainty.

</details>

Read alongside [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

## Essential readings

- [ABS consensus guidelines for locally advanced carcinoma of the cervix. Part 1: General principles](https://pubmed.ncbi.nlm.nih.gov/22265436/)
- [ABS consensus guidelines for locally advanced carcinoma of the cervix. Part 2: HDR](https://pubmed.ncbi.nlm.nih.gov/22265437/)
- Khan Chapter 15.6-15.7
- [AAPM TG 303: MRI implementation in HDR brachy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)
- [ABS Consensus guidelines for interstitial vaginal cancer](https://pubmed.ncbi.nlm.nih.gov/22265440/)
- [Recommendations for GEC-ESTRO working group: Considerations and pitfalls in commissioning and applicator reconstruction in 3D image-based treatment planning of cervix cancer brachy](https://doi.org/10.1016/j.radonc.2010.06.004)

## Additional readings

- [ICRU 38 and ICRU 89](https://www.icru.org/)
- Perez&Brady, Chapter 22, “Intracavitary Brachytherapy” section (pg452-460)
- Applicator-specific planning manuals
- [A simple method of obtaining equivalent doses for use in HDR brachytherapy (Nag et al).](https://doi.org/10.1016/S0360-3016%2899%2900330-2)
- [ABS Consensus for medically inoperable endometrial.](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)
- The EMBRACE II study: The outcome and prospect of two decades of evolution within the GEC-ESTRO GYN working group and the EMBRACE studies.

## Practicum

- Plan 2 Syed or Kelowna library cases

## Radiation safety summary

- Match reconstructed source paths to the applicator and insertion record. Verify MRI conditions and the channel map.

## Detailed topic resources

- [Gyn Brachy](../5.5.%20Gyn%20Brachy/index.md)

## Study resources

- [🧠 Brachytherapy flashcards on Quizlet](https://quizlet.com/1239115656/05-brachytherapy-flash-cards/?i=3ekvu6&x=1jqt)

### Penn seminar discussion

On one implant, identify Point A and the MRI-defined high-risk target. Explain how a point dose and target coverage could suggest different conclusions about a lateral extension.

Emily Hubley, MPHY 606, *Brachytherapy Dose Calculation 2*, class 9, slides 8–16 (2023).

## Questions for understanding

[Practice this chapter with answers and sources](../Flashcards/index.md#5.3-questions)

<details markdown="1">
<summary>How would you check the cumulative target and organ doses across treatment components?</summary>

In the ABS worksheet, enter each external-beam and brachytherapy component separately using its fraction size, fraction count and the appropriate tissue α/β. Check target and organ-at-risk totals independently.

</details>
