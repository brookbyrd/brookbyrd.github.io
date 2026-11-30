# 5.2 Brachy QA

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## Topic

Follow the HDR treatment chain and explain what each layer of QA can detect.

## Readings

- [AAPM MPPG 13.a Part A](https://www.aapm.org/pubs/mppg/detail.asp?docid=266)
- [AAPM MPPG 13.a Part B](https://www.aapm.org/pubs/mppg/detail.asp?docid=304)
- [AAPM TG-59](https://www.aapm.org/pubs/reports/detail.asp?docid=60)

## Practice

- Trace a wrong-channel scenario from plan export to the room setup. Identify two checks that could detect it.
- Explain what a timer check and a source-position check each measure.
- Compare a machine QA record with an independent patient-plan check.

## Study Summary

![HDR afterloader, transfer tube, and planned dwell positions.](../../assets/brachy-study/week-01.png)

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

**Read alongside** [AAPM MPPG 13.a Part A (2023)](https://www.aapm.org/pubs/mppg/detail.asp?docid=266) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60) · [AAPM TG-43U1 brachytherapy dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=85)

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

**Read alongside** [AAPM MPPG 13.a Part B (2025)](https://www.aapm.org/pubs/mppg/detail.asp?docid=304) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60)

## Related study pages

- <a href="Daily,%20Monthly,%20and%20Annual%20QA/">Daily, monthly, and annual QA</a>
- <a href="Planning%20Chart%20Check/">Planning chart check</a>
