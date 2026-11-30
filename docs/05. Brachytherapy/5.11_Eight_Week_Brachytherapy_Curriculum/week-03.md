# Prostate HDR and LDR and Ultrasound QA

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## 1. Topic { #topic }

Compare prostate HDR and permanent seeds and explain how TRUS geometry and QA affect implant accuracy.

## 2. Readings { #readings }

- [ABS prostate consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/prostate/)
- [AAPM TG-128, Prostate Brachytherapy Ultrasound QA](https://aapm.org/pubs/reports/detail.asp?docid=117)
- [AAPM TG-64, Permanent Prostate Seed Implant Brachytherapy](https://www.aapm.org/pubs/reports/default.asp?s=Prostate+Seed)
- [AAPM TG-137, Dose Prescription and Reporting for Permanent Prostate Implants](https://aapm.org/pubs/reports/default.asp?s=Dose+Prescription)

### 2.1 Additional linked reports

1. [ABS HDR prostate consensus](https://cancer.ucsf.edu/node/64981)
1. [ABS TRUS-guided permanent prostate implants](https://doi.org/10.1016/j.brachy.2011.07.005)
1. [AAPM TG-64 — Permanent prostate seed implant physics](https://www.aapm.org/pubs/reports/detail.asp?docid=67)
1. [AAPM TG-137 — Postimplant dose prescription and reporting](https://www.aapm.org/pubs/reports/detail.asp?docid=122)
1. [AAPM TG-128 — Prostate ultrasound QA](https://www.aapm.org/pubs/reports/detail.asp?docid=117)
1. [AAPM TG-192 — Image-guided robotic brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=139)

### 2.2 Additional reading

- ABS consensus statements for HDR prostate brachytherapy and TRUS-guided permanent prostate seed implants.
- AAPM TG-128, Quality Assurance Tests for Prostate Brachytherapy Ultrasound Systems; TG-64, Permanent Prostate Seed Implant Brachytherapy; TG-137, Dose Prescription for Permanent Interstitial Prostate Brachytherapy.
- Khan, 5th ed., Ch. 24.

## 3. Practicum { #practice }

1. Observe or plan two to four supervised HDR prostate cases or use de-identified library cases.
1. Copy one training plan, re-optimize it, and compare the original and revised target and OAR DVHs. Record what changed in the dwell weighting and why.

## 4. Study Summary { #study-summary }

![The TRUS probe supplies the image coordinate system and the template grid guides the needle paths.](../../assets/brachy-study/week-03.png)

*Conceptual diagram. Geometry is illustrative.*

### 4.1 HDR and permanent seed pathways

- HDR prostate brachytherapy uses temporary catheters or needles connected to a remote afterloader.
- The patient is positioned, the prostate and nearby structures are imaged, catheters are inserted through a template or freehand approach, and the applicator geometry is reconstructed for planning.
- The physicist checks catheter identity, tip locations, dwell positions, channel assignments, target/OAR contours, optimization, and delivery parameters.
- Each insertion and image set creates a geometry-specific plan; if the applicators are repositioned, the prior plan cannot simply be reused without verifying the geometry.
- Permanent seed implants use many low-activity sources left in the prostate.
- Isotope choice affects half-life, photon energy, dose-rate history, implant workflow, and follow-up.
- Common sources include I-125, Pd-103, and Cs-131.
- Source strength and dosimetry parameters must match the seed model and calibration convention.
- Post-implant imaging and dosimetry assess the delivered implant; ultrasound-based intraoperative planning and CT-based post-implant analysis answer different questions.
- HDR and LDR prescriptions, margins, and constraints are guideline- and protocol-specific.
- Avoid transplanting a numeric constraint from one regimen to another.
- Review the physician’s written prescription, risk group, prior treatment, target definition, urethra, rectum, bladder, and any relevant treatment history.

**Read alongside** [ABS prostate consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/prostate/) · [AAPM TG-64, Permanent Prostate Seed Implant Brachytherapy](https://www.aapm.org/pubs/reports/default.asp?s=Prostate+Seed) · [AAPM TG-137, Dose Prescription and Reporting for Permanent Prostate Implants](https://aapm.org/pubs/reports/default.asp?s=Dose+Prescription)

### 4.2 Ultrasound image formation and QA

- Ultrasound images result from transmitted pulses and echoes at tissue boundaries.
- Acoustic impedance is Z = density × speed of sound.
- Reflection is stronger when adjacent tissues have different impedances.
- In soft tissue, systems commonly assume a sound speed near 1540 m/s; the assumption can produce range error when actual tissue properties differ.
- Higher frequency generally improves spatial resolution but reduces penetration.
- TG-128 describes QA for prostate brachytherapy ultrasound systems.
- Tests should be performed in the clinical configuration and include image uniformity/grayscale, penetration depth, axial and lateral resolution, distance and area/volume accuracy, probe characterization, grid alignment, and needle visibility.
- A physical needle or a suitable phantom test can reveal misregistration between the electronic grid and the actual needle path.
- Artifacts such as reverberation or ringdown around needles can obscure the needle tip or distort apparent anatomy.
- The imaging QA program is useful only if its results are tied to an action: identify the affected probe or system, determine whether data transfer or planning is affected, document the deviation, and obtain physicist approval before clinical use.

**Read alongside** [AAPM TG-128, Prostate Brachytherapy Ultrasound QA](https://aapm.org/pubs/reports/detail.asp?docid=117)

[← Cervical and Advanced GYN Brachytherapy](week-02.md) · [All study topics](../5.11_Eight_Week_Brachytherapy_Curriculum.md) · [Source Exchange, QA, Risk Analysis, and Shielding →](week-04.md)

## 5. Detailed references and practicum { #detailed-references }

- [5.7 Prostate Brachy](../5.7.%20Prostate%20Brachy/index.md)
- [5.8 Ultrasound QA](../5.8.%20Ultrasound%20QA/index.md)

## 6. Concept Check { #concept-check }

<details markdown="1">
<summary>1. Why can the postimplant DVH differ from the preimplant DVH for permanent seeds?</summary>

- **Answer** The postimplant image reflects actual seed placement, anatomy and edema at the imaging time. Contour and seed localization uncertainty also influence the reported metrics.

</details>

<details markdown="1">
<summary>2. How can an ultrasound image look geometrically reasonable while the needle placement is wrong?</summary>

- **Answer** An incorrect template or electronic grid registration can shift predicted needle coordinates even when the ultrasound image and distance measurements look acceptable.

</details>
