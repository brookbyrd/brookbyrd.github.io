# 5.5 Gynecologic Brachytherapy

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## Topic

Compare intracavitary, hybrid, and interstitial geometry and interpret image-guided dose reporting.

## Readings

- [ABS gynecologic brachytherapy guidance](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)
- [AAPM TG-303 MRI in HDR brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)
- [ICRU publications, including Report 89](https://www.icru.org/)

## Practice

- Sketch tandem-and-ring and tandem-and-ovoid geometry and explain what needles add in a hybrid implant.
- Compare HR-CTV D90 with bladder D2cc in a training DVH.
- Explain what MRI distortion or a misplaced reconstructed needle would change in the plan.

## Study Summary

![Intracavitary tandem-and-ring and hybrid geometry with needles.](../../assets/brachy-study/week-02.png)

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

### When interstitial geometry is useful
- Interstitial brachytherapy places source channels or needles within tissue rather than relying only on a cavity applicator.
- It can be useful for vaginal tumors, recurrent disease, bulky or asymmetric targets, and anatomy that cannot be adequately covered with a cylinder or intracavitary applicator.
- Template-based systems such as Syed or Kelowna help organize needle spacing and orientation; hybrid devices combine intracavitary and interstitial channels.
- Applicator choice is clinical and should reflect target depth, length, geometry, prior irradiation, and OAR location.
- The image set must support reliable localization of every catheter and needle.
- Reconstruction errors directly change dwell coordinates and dose.
- Confirm applicator model, template orientation, needle labels, channel mapping, proximal/distal positions, dwell step size, and any displacement between imaging and treatment.
- Check plan geometry against the operative or simulation record and review the 3D dose distribution.

**Read alongside** [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

### MRI implementation and geometric accuracy
- MRI offers strong soft-tissue contrast for GYN target and OAR delineation.
- A safe MRI workflow includes an MR safety screen, confirmation that applicators and accessories are MR Safe or MR Conditional under the stated conditions, selection of appropriate coils and sequences, geometric-accuracy QA, distortion review, and a validated reconstruction method.
- T2-weighted sequences are commonly used for target definition.
- Susceptibility artifacts can obscure metallic needles or distort local anatomy; the sequence and applicator model determine whether model-based, marker-based, CT/MR fusion, or another validated reconstruction method is appropriate.
- The MRI image is not an infallible coordinate system.
- Geometric distortion, gradient nonlinearity, patient motion, applicator susceptibility, and image registration can all shift a reconstructed source path.
- Check that the distortion QA volume covers the relevant anatomy and that the planning geometry stays within a commissioned range.
- Record the sequence, coil, applicator, reconstruction method, and any limitations.

**Read alongside** [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

### EQD2 and cumulative dose
- The linear-quadratic model expresses biologically effective dose as BED = n × d × [1 + d/(α/β)], where n is the number of fractions and d is dose per fraction.
- Equivalent dose in 2-Gy fractions is EQD2 = D × (d + α/β)/(2 + α/β), where D = n × d.
- For a mixed course, calculate each component with the stated α/β assumption and sum the component EQD2 values for the same tissue or target.
- The common teaching assumptions are α/β = 10 Gy for tumor and α/β = 3 Gy for late-responding OAR tissue, but the selected clinical protocol may specify otherwise.
- Cumulative EQD2 depends on accurate fraction records, organ/target mapping, prior treatment, and consistent assumptions.
- It is a biological comparison tool, not a substitute for contour review, DVH assessment, clinical judgment, or protocol constraints.
- The LQ model has limits at very large dose per fraction, and simple summation may not represent organ motion, dose heterogeneity, repair, or spatial overlap perfectly.
- Document the data source, formula, assumptions, and uncertainty.

**Read alongside** [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

## Related study pages

- <a href="EMBRACE%20Clinical%20Trials/">EMBRACE clinical trials</a>
