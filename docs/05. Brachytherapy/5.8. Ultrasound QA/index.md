# 5.8 Ultrasound QA

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## Topic

Explain how TRUS image geometry, volume accuracy, and needle-grid alignment affect prostate planning.

## Readings

- [AAPM TG-128 prostate ultrasound QA](https://aapm.org/pubs/reports/detail.asp?docid=117)

## Practice

- Sketch how image coordinates map to the needle grid.
- Describe how a phantom can reveal distance or volume errors.
- Explain how an incorrect grid overlay can propagate into the implant geometry.

## Study Summary

![Image coordinates must align with the needle grid.](../../assets/brachy-study/week-03.png)

### Ultrasound image formation and QA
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
