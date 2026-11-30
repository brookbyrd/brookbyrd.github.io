# Cervical and Advanced GYN Brachytherapy

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## Topic

Connect cervical applicator geometry to target coverage, organ-at-risk sparing, and image-guided dose reporting.

## Readings

- [ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)
- [ICRU online publications](https://www.icru.org/)
- [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

### Additional reading

- ABS consensus guidelines for locally advanced cervical carcinoma, Parts I–III; ABS 2025 consensus guidance for hybrid intracavitary/interstitial brachytherapy.
- ICRU Report 38, Dose and Volume Specification for Reporting Intracavitary Therapy in Gynecology; ICRU Report 89, Prescribing, Recording, and Reporting Brachytherapy for Cancer of the Cervix.
- Khan, 5th ed., §§15.6–15.7; Perez & Brady, 6th ed., Ch. 22, intracavitary brachytherapy section.

## Practice

- Sketch tandem-and-ring and tandem-and-ovoid geometry. Explain what adding needles can change in a hybrid plan.
- In a training DVH, interpret HR-CTV D90 and bladder or rectum D2cc.
- Explain why Point A and a volume-based coverage metric answer different questions.

## Study Summary

![A tandem and ring have intracavitary paths, while a hybrid configuration adds interstitial needles.](../../assets/brachy-study/week-02.png)

*Conceptual diagram. Geometry is illustrative.*

### Why brachytherapy is central to definitive cervical treatment

- For locally advanced cervical cancer treated with curative intent, brachytherapy is an essential component of the external-beam and concurrent-chemotherapy course.
- Its steep dose gradient allows high dose to the residual primary target while limiting dose to bladder, rectum, sigmoid, bowel, and other tissues.
- Applicator placement and image-guided adaptation determine whether that advantage is realized.
- The planning goal is not simply to reproduce a standard pear-shaped distribution; it is to cover the target at the time of brachytherapy while respecting cumulative target and OAR goals.

**Read alongside** [ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

### Applicators and geometry

- Tandem-and-ring (T&R) and tandem-and-ovoid (T&O) applicators provide an intracavitary source geometry.
- Selection depends on anatomy, vaginal fornices, uterine axis, tumor extent, and the ability to seat the applicator safely and reproducibly.
- A Vienna-style hybrid applicator adds interstitial needle channels to an intracavitary applicator.
- Needles can extend dose laterally or asymmetrically when the residual target extends beyond the coverage achievable with intracavitary channels alone.
- Before planning, verify the patient, procedure, applicator type and size, tandem angle and insertion depth, ring/ovoid orientation, packing or retraction devices, needle identity, and channel labels.
- Review the post-insertion image set to confirm position and anatomy.
- When the patient is moved or imaging is repeated, reassess applicator stability and reconstruction rather than assuming that the prior geometry persists.

**Read alongside** [ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

### From Manchester points to modern image-guided reporting

- The Manchester system and ICRU 38 provide a historical two-dimensional framework.
- Point A, Point B, and bladder/rectal reference points remain useful for communication and comparison with older records, but they do not describe an irregular residual tumor or the full volume of an organ at risk.
- Modern image-guided planning uses target volumes such as GTVres, HR-CTV, and IR-CTV and reports dose-volume metrics.
- D90 describes the dose received by 90% of a target volume; D2cc describes the dose to the most exposed 2 cm³ of an OAR.
- Dose to small volumes such as D0.1cc can help characterize a hotspot, but it should be interpreted alongside the full plan, contour quality, and the applicable protocol.
- MRI is often favored for soft-tissue delineation; CT may be used with careful interpretation of tissue boundaries and applicator geometry.
- ICRU 89 provides a modern reporting framework while Point A may still be reported for continuity.

**Read alongside** [ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [ICRU online publications](https://www.icru.org/)

### Advanced GYN case reasoning

- Consider hybrid or interstitial geometry when the target is bulky, asymmetric, lateral, parametrial, or otherwise inadequately covered by standard intracavitary loading.
- Needles can improve conformality, but they add risks: incorrect channel mapping, needle displacement, reconstruction error, and sharp dose gradients near OARs.
- Optimization should follow verified reconstruction and should maintain a clinically sensible dwell pattern.
- Review the dose to the target, OARs, and surrounding tissues, and inspect the 3D isodose distribution rather than relying on a single DVH number.

**Read alongside** [ABS GYN consensus statements, including hybrid IC/IS guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

[← HDR Foundations and Vaginal Cylinders](week-01.md) · [All study topics](../5.11_Eight_Week_Brachytherapy_Curriculum.md) · [Prostate HDR and LDR and Ultrasound QA →](week-03.md)
