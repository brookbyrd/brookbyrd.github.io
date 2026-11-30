# Intravascular Brachytherapy, Licensing, and Source Safety

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## 1. Topic { #topic }

Explain IVBT source geometry and distinguish dose calculation, source accountability, and regulatory requirements.

## 2. Essential Readings { #readings }

- [ABS plaque brachytherapy consensus for ocular tumors](https://doi.org/10.1016/j.brachy.2013.11.008)
- [AAPM TG-129 — COMS eye plaque dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=118)
- [AAPM TG-221 — Ocular plaque physics practice](https://www.aapm.org/pubs/reports/detail.asp?docid=196)
- [10 CFR Part 20 — Radiation protection](https://www.ecfr.gov/current/title-10/chapter-I/part-20)
- [10 CFR Part 35 — Medical use of byproduct material](https://www.ecfr.gov/current/title-10/chapter-I/part-35)
- [NUREG-1556 Volume 9 Revision 3 — Medical-use licensing](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)

## 3. Additional Readings { #additional-readings }

- [AAPM TG-149 — Intravascular dose calculation and dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=129)
- [AAPM TG-60 — Intravascular brachytherapy physics (historical report)](https://www.aapm.org/pubs/reports/detail.asp?docid=65)
- [AAPM TG-160 — Radiation safety officer qualifications](https://www.aapm.org/pubs/reports/detail.asp?docid=133)
- [10 CFR Part 19 — Notices and worker instruction](https://www.ecfr.gov/current/title-10/chapter-I/part-19)
- [10 CFR Part 71 — Radioactive-material packaging and transport](https://www.ecfr.gov/current/title-10/chapter-I/part-71)
- [49 CFR Part 173 Subpart I — Class 7 transport](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-I/subchapter-C/part-173/subpart-I)
- [ICRU Report 58 — Interstitial brachytherapy reporting](https://www.icru.org/)
- Khan Chapters 15.4 and 25, or Perez & Brady Chapter 22 for implant systems — textbook readings

### 3.1 Further reading from the study notes

- [ABS ocular plaque consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/eye/)
- [10 CFR §35.40 — Written directives](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.40)
- [10 CFR §35.41 — Procedures for written directives](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.41)
- [10 CFR §35.75 — Patient release](https://www.ecfr.gov/current/title-10/chapter-I/part-35/section-35.75)
- [10 CFR §35.3045 — Medical events](https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-M/section-35.3045)
- [AAPM TG-100 — FMEA and risk analysis](https://www.aapm.org/pubs/reports/detail.asp?docid=156)
- [NRC Medical Uses Licensee Toolkit](https://www.nrc.gov/materials/miau/med-use-toolkit)
- AAPM TG-60, Intravascular Brachytherapy Physics; TG-149, Dose Calculation Formalisms and Consensus Dosimetry Parameters for Intravascular Brachytherapy.
- NRC 10 CFR Parts 20 and 35, especially §§35.40, 35.41, 35.3045, and 35.75 as applicable; 49 CFR Part 173 Subpart I; current NRC NUREG-1556 Volume 9.
- AAPM TG-129, Ocular Plaque Brachytherapy Dosimetry; TG-221, Dosimetry and Quality Assurance of Eye Plaque Brachytherapy; ABS consensus guidelines for plaque brachytherapy.

## 4. Practice { #practice }

1. Complete the shielding problem set using a hypothetical HDR room. State workload, distance, occupancy, design goal and material assumptions before estimating transmission.
1. Compare the shielding questions for permanent seeds, historical LDR implants, and reusing CT or PET/CT space.
1. Classify a hypothetical written-directive or delivery discrepancy using the federal rule and identify where local or Agreement State requirements would apply.

## 5. Study Summary { #study-summary }

![A centered source train and the space between the catheter and vessel wall illustrate the geometry of intravascular brachytherapy.](../../assets/brachy-study/week-07.png)

*Conceptual diagram. Geometry is illustrative.*

### 5.1 Intravascular brachytherapy physics

- Intravascular brachytherapy (IVBT) places a sealed source within a vessel, historically to reduce restenosis after coronary intervention.
- Source trains or catheter systems may use beta or photon emitters, and the specific geometry determines the dose formalism.
- The vessel wall lies close to the source, so centering, catheter motion, source length, dwell or pullback behavior, and radial distance are central to dose accuracy.
- A small change in source-to-wall distance can create a large dose change.
- A dose calculation must identify the exact source model and calibration convention, prescription point, source position, catheter geometry, and treatment time or dwell pattern.
- TG-149 gives consensus dosimetry parameters and calculation methods for IVBT; TG-60 provides earlier foundational physics guidance.
- This is a distinct application from conventional HDR intracavitary treatment and should not be planned with assumptions copied from a GYN or prostate case.

**Read alongside** [AAPM TG-149, Intravascular Brachytherapy Dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=129)

### 5.2 Written directives and operating procedures

- 10 CFR Part 35 establishes requirements for medical use of byproduct material.
- For HDR remote afterloading, the written directive includes the radionuclide, treatment site, dose per fraction, number of fractions, and total dose.
- Required written procedures address patient identity, agreement with the treatment plan and directive, dose calculation checks, transfer of computer-generated calculations to the treatment unit, and evaluation of whether a medical event occurred.
- Permanent implants have additional pre- and post-implant documentation requirements.
- The medical-event definition is detailed and conditional.
- It is not accurately summarized as “more than 20% total or 50% per fraction” alone: dose thresholds and specific wrong-drug, wrong-patient, wrong-mode, leakage, and unintended-organ criteria also apply.
- Use the current text of 10 CFR 35.3045, consult the RSO and authorized user promptly, and preserve the records needed for evaluation.
- Internal near-miss review, patient notification, and NRC reporting are related but distinct processes.

**Read alongside** [10 CFR Part 35](https://www.ecfr.gov/current/title-10/chapter-I/part-35) · [NRC NUREG-1556 Volume 9 medical-use guidance](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)

### 5.3 Source security, survey, and transport

- Radiation safety controls include inventory and accountability, access control, leak testing where required, trained personnel, calibrated survey instruments, contamination controls, and written emergency response.
- Shipping and transport requirements apply to radioactive material packages and are governed by the relevant DOT and NRC rules.
- The resident should know where to find the license, procedures, emergency contact list, package paperwork, and source inventory, but should not perform source handling or regulatory actions without authorization.
- After each HDR treatment, follow the institutional survey procedure for the treatment area, patient, transfer tubes, applicator, and afterloader as applicable.
- Survey meters must be appropriate for the radiation field and checked according to procedure.
- An abnormal reading is treated as a safety event: stop, secure, notify, and follow the emergency plan.

**Read alongside** [10 CFR Part 35](https://www.ecfr.gov/current/title-10/chapter-I/part-35) · [NRC NUREG-1556 Volume 9 medical-use guidance](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9)

### 5.4 Carry-forward: interstitial systems and eye plaques

- The Manchester, Quimby, and Paris systems are historical frameworks for specifying interstitial implant geometry and dose.
- Manchester emphasizes dose at a defined basal point, Quimby uses a more uniform source distribution with a central hot region, and Paris system implants rely on linear, parallel, equidistant sources with a reference isodose prescription.
- Modern image-guided planning adds 3D volumes and explicit source reconstruction.
- Ocular plaque brachytherapy requires careful plaque selection, source orientation and loading, tumor apex/base geometry, and protection of critical structures such as optic nerve and macula.
- Independent dose verification and applicator/source QA are central.
- TG-129 and TG-221 address ophthalmic plaque dosimetry and interstitial brachytherapy physics; the ABS ocular consensus provides clinical context.
- Prescriptions and source models are case- and protocol-specific.

**Read alongside** [AAPM TG-129, COMS Eye Plaque Dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=118) · [AAPM TG-221, Ocular Plaque Brachytherapy Practice](https://www.aapm.org/pubs/reports/detail.asp?docid=196) · [ABS ocular plaque consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/eye/)

[← Breast APBI, IORT, and Surface Brachytherapy](week-06.md) · [All study topics](../5.11_Eight_Week_Brachytherapy_Curriculum.md) · [Radiopharmaceuticals and PET →](week-08.md)

### Detailed references and practicum { #detailed-references }

- [5.10 Radiation Safety](../5.10.%20Radiation%20Safety/index.md)

## 6. Radiation Safety Summary { #radiation-safety-summary }

- **Source accountability:** Track receipt, use, inventory, transfer and disposition under applicable license conditions.
- **Medical events:** Classify the administration before applying the rule. Permanent implant reporting is addressed separately.
- **Further reading:** [§35.3045](https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-M/section-35.3045) and [NUREG-1556 Volume 9 Revision 3](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/consolidated-guidance-about-materials-licenses-nureg-1556/v9).

## 7. Study Resources { #study-resources }

- <a href="/01.%20Therapy%20Physics%20Basics/Flashcards/">Flashcards</a>
- <a href="/01.%20Therapy%20Physics%20Basics/Question%20Bank/">ABR Part 2 Question Bank</a>

## 8. Questions for Understanding { #concept-check }

<details markdown="1">
<summary>1. What happens to the vessel-wall dose distribution if the source is off center?</summary>

- **Answer** The wall is closer on one side and farther away on the other. The near-wall and far-wall doses can differ substantially because dose changes steeply with distance.

</details>

<details markdown="1">
<summary>2. Why does a percentage deviation alone fail to establish whether a medical event is reportable?</summary>

- **Answer** The relevant rule depends on the administration and the criteria in its subsection. Permanent implant brachytherapy uses criteria that differ from other administrations, and some conditions involve quantities beyond a percentage.

</details>
