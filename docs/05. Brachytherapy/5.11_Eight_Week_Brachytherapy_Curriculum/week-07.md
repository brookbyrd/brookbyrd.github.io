# Intravascular Brachytherapy, Licensing, and Source Safety

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## Topic

Explain IVBT source geometry and distinguish dose calculation, source accountability, and regulatory requirements.

## Readings

- [AAPM TG-149, Intravascular Brachytherapy Dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=129)
- [AAPM TG-129, COMS Eye Plaque Dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=118)
- [AAPM TG-221, Ocular Plaque Brachytherapy Practice](https://www.aapm.org/pubs/reports/detail.asp?docid=196)
- [ABS ocular plaque consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/eye/)
- [10 CFR Part 35](https://www.ecfr.gov/current/title-10/chapter-I/part-35)
- [NRC NUREG-1556 Volume 9 medical-use guidance](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)

### Additional reading

- AAPM TG-60, Intravascular Brachytherapy Physics; TG-149, Dose Calculation Formalisms and Consensus Dosimetry Parameters for Intravascular Brachytherapy.
- NRC 10 CFR Parts 20 and 35, especially §§35.40, 35.41, 35.3045, and 35.75 as applicable; 49 CFR Part 173 Subpart I; current NRC NUREG-1556 Volume 9.
- AAPM TG-129, Ocular Plaque Brachytherapy Dosimetry; TG-221, Dosimetry and Quality Assurance of Eye Plaque Brachytherapy; ABS consensus guidelines for plaque brachytherapy.

## Practice

- Use the vessel diagram to explain how poor centering changes near-wall and far-wall dose.
- Find the relevant written-directive and medical-event sections in 10 CFR Part 35 for a hypothetical documentation discrepancy.
- Compare the source-accountability and independent dose checks for a plaque and an IVBT application.

## Study Summary

![A centered source train and the space between the catheter and vessel wall illustrate the geometry of intravascular brachytherapy.](../../assets/brachy-study/week-07.png)

*Conceptual diagram. Geometry is illustrative.*

### Intravascular brachytherapy physics

- Intravascular brachytherapy (IVBT) places a sealed source within a vessel, historically to reduce restenosis after coronary intervention.
- Source trains or catheter systems may use beta or photon emitters, and the specific geometry determines the dose formalism.
- The vessel wall lies close to the source, so centering, catheter motion, source length, dwell or pullback behavior, and radial distance are central to dose accuracy.
- A small change in source-to-wall distance can create a large dose change.
- A dose calculation must identify the exact source model and calibration convention, prescription point, source position, catheter geometry, and treatment time or dwell pattern.
- TG-149 gives consensus dosimetry parameters and calculation methods for IVBT; TG-60 provides earlier foundational physics guidance.
- This is a distinct application from conventional HDR intracavitary treatment and should not be planned with assumptions copied from a GYN or prostate case.

**Read alongside** [AAPM TG-149, Intravascular Brachytherapy Dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=129)

### Written directives and operating procedures

- 10 CFR Part 35 establishes requirements for medical use of byproduct material.
- For HDR remote afterloading, the written directive includes the radionuclide, treatment site, dose per fraction, number of fractions, and total dose.
- Required written procedures address patient identity, agreement with the treatment plan and directive, dose calculation checks, transfer of computer-generated calculations to the treatment unit, and evaluation of whether a medical event occurred.
- Permanent implants have additional pre- and post-implant documentation requirements.
- The medical-event definition is detailed and conditional.
- It is not accurately summarized as “more than 20% total or 50% per fraction” alone: dose thresholds and specific wrong-drug, wrong-patient, wrong-mode, leakage, and unintended-organ criteria also apply.
- Use the current text of 10 CFR 35.3045, consult the RSO and authorized user promptly, and preserve the records needed for evaluation.
- Internal near-miss review, patient notification, and NRC reporting are related but distinct processes.

**Read alongside** [10 CFR Part 35](https://www.ecfr.gov/current/title-10/chapter-I/part-35) · [NRC NUREG-1556 Volume 9 medical-use guidance](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)

### Source security, survey, and transport

- Radiation safety controls include inventory and accountability, access control, leak testing where required, trained personnel, calibrated survey instruments, contamination controls, and written emergency response.
- Shipping and transport requirements apply to radioactive material packages and are governed by the relevant DOT and NRC rules.
- The resident should know where to find the license, procedures, emergency contact list, package paperwork, and source inventory, but should not perform source handling or regulatory actions without authorization.
- After each HDR treatment, follow the institutional survey procedure for the treatment area, patient, transfer tubes, applicator, and afterloader as applicable.
- Survey meters must be appropriate for the radiation field and checked according to procedure.
- An abnormal reading is treated as a safety event: stop, secure, notify, and follow the emergency plan.

**Read alongside** [10 CFR Part 35](https://www.ecfr.gov/current/title-10/chapter-I/part-35) · [NRC NUREG-1556 Volume 9 medical-use guidance](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)

### Carry-forward: interstitial systems and eye plaques

- The Manchester, Quimby, and Paris systems are historical frameworks for specifying interstitial implant geometry and dose.
- Manchester emphasizes dose at a defined basal point, Quimby uses a more uniform source distribution with a central hot region, and Paris system implants rely on linear, parallel, equidistant sources with a reference isodose prescription.
- Modern image-guided planning adds 3D volumes and explicit source reconstruction.
- Ocular plaque brachytherapy requires careful plaque selection, source orientation and loading, tumor apex/base geometry, and protection of critical structures such as optic nerve and macula.
- Independent dose verification and applicator/source QA are central.
- TG-129 and TG-221 address ophthalmic plaque dosimetry and interstitial brachytherapy physics; the ABS ocular consensus provides clinical context.
- Prescriptions and source models are case- and protocol-specific.

**Read alongside** [AAPM TG-129, COMS Eye Plaque Dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=118) · [AAPM TG-221, Ocular Plaque Brachytherapy Practice](https://www.aapm.org/pubs/reports/detail.asp?docid=196) · [ABS ocular plaque consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/eye/)

[← Breast APBI, IORT, and Surface Brachytherapy](week-06.md) · [All study topics](../5.11_Eight_Week_Brachytherapy_Curriculum.md) · [Radiopharmaceuticals and PET →](week-08.md)
