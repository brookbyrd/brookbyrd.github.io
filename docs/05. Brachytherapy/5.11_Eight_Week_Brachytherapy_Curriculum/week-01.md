# HDR Foundations and Vaginal Cylinders

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## Topic

Trace the HDR source from the afterloader to the applicator and explain how the plan, QA checks, and physical setup agree.

## Readings

- [AAPM MPPG 13.a Part A (2023)](https://doi.org/10.1002/acm2.13829)
- [AAPM MPPG 13.a Part B (2025)](https://doi.org/10.1002/acm2.70118)
- [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60)
- [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)
- [AAPM TG-43U1 brachytherapy dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=85)

### Additional reading

- AAPM MPPG 13.a, HDR brachytherapy, Part A (2023) and Part B (2025); AAPM TG-59.
- ABS guideline: Adjuvant Vaginal Cuff Brachytherapy after Hysterectomy; ABS Compendium of Fractionation Choices for Gynecologic HDR Brachytherapy.
- Khan, The Physics of Radiation Therapy, 5th ed., §§15.2, 15.8, and 23.1–23.2.
- AAPM TG-43U1 is the dose-calculation foundation used in conventional clinical planning; see also TG-186 and TG-372 for model-based dose calculation context.

## Practice

- Trace the treatment path on the diagram and identify where a wrong-channel error could enter the process.
- Using a training cylinder plan, distinguish applicator diameter, active length, treatment length, and prescription depth.
- Explain which independent checks would catch a mismatch between the plan and the afterloader setup.

## Study Summary

![An HDR source travels from a shielded afterloader through a transfer tube to dwell positions inside a vaginal cylinder.](../../assets/brachy-study/week-01.png)

*Conceptual diagram. Geometry is illustrative.*

### HDR treatment pathway and remote afterloader

- HDR brachytherapy places a high-activity sealed source near or within the target for a controlled dwell time.
- In a remote afterloader, the source remains shielded in the unit until a treatment command sends it through a transfer tube into a planned channel.
- The source advances through programmed dwell positions; dose at each position is proportional to source strength and dwell time, modified by source geometry and attenuation/scatter in the patient and applicator.
- After the final dwell, the source retracts into the shielded safe.
- A useful mental model is a chain of linked records and physical components: patient identity and written directive → applicator and channel map → image set and contours → plan and dwell positions → transfer tubes and afterloader channels → delivery record → post-treatment survey and documentation.
- A mismatch anywhere in that chain can cause a wrong-site, wrong-channel, or wrong-dose event.
- For Ir-192, the half-life is about 73.8 days, so source strength decreases continuously.
- The source date and expected activity must agree across the certificate, treatment-planning system, console, and treatment record.
- Clinical source exchange schedules and strength entries are unit-specific.

**Read alongside** [AAPM MPPG 13.a Part A (2023)](https://doi.org/10.1002/acm2.13829) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60) · [AAPM TG-43U1 brachytherapy dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=85)

### Daily QA and emergency readiness

- Daily QA is a risk-control layer before the first treatment.
- The local checklist should verify the correct source and source date, displayed activity or decay information, timer performance, source-position accuracy, channel identification, transfer-tube integrity, applicator compatibility, door and console interlocks, emergency stop/retract functions, audiovisual communication, and radiation monitor operation.
- Each test has a defined method, frequency, acceptance criterion, and record in the local procedure.
- Do not substitute a remembered tolerance for the current procedure or the current AAPM practice guideline.
- A failed check is a stop condition.
- Secure the room and notify the supervising physicist or RSO according to procedure.
- For a suspected failure to retract, use the facility’s written emergency procedure: protect staff and patient, call for assistance, use a survey meter from the prescribed location, and follow the approved recovery steps.
- Never improvise source handling.
- A source should be handled only by trained authorized personnel using the specified emergency tools and method.

**Read alongside** [AAPM MPPG 13.a Part B (2025)](https://doi.org/10.1002/acm2.70118) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60)

### Vaginal cylinder anatomy and planning

- A vaginal cylinder is most often used to treat the vaginal cuff or a superficial vaginal target.
- Cylinder diameter and seating are chosen to obtain stable, close contact without unacceptable discomfort or trauma.
- The treatment length, active length, prescription depth, and source path must be distinguished: the active source positions are the dwell region, while the clinical treatment length describes the intended treated segment.
- A common planning concept is to prescribe at a defined depth from the applicator surface, but the exact depth and fractionation are diagnosis- and protocol-specific.
- Planning checks include cylinder model and diameter, channel orientation, distal end and active length, applicator reconstruction, dwell positions and times, prescription point or surface, target coverage, bladder/rectum dose, prior radiation, and any gap or air pocket that could alter geometry.
- Compare the written directive, image set, applicator record, plan, and treatment console before delivery.
- Template plans are useful starting points; they must be checked against the actual applicator and patient anatomy.

**Read alongside** [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [AAPM TG-43U1 brachytherapy dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=85)

[All study topics](../5.11_Eight_Week_Brachytherapy_Curriculum.md) · [Cervical and Advanced GYN Brachytherapy →](week-02.md)
