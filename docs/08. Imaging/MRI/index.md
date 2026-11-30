# 8.4 MRI

## 1. Topic

- **Contrast.** Radiofrequency excitation tips net magnetization. Timing and sequence design determine sensitivity to relaxation and other tissue properties.
- **Spatial accuracy.** Gradient nonlinearity and field inhomogeneity can distort anatomy. Review the scan protocol, field of view, correction settings, and spatial accuracy across the region used for planning.
- **Simulation and safety.** Validate coils and immobilization in treatment position. Include device screening, geometry checks, and registration to planning CT when used.

## 2. Essential Readings

- [AAPM TG-284 — MRI simulation for radiotherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=211)

## 3. Additional Readings

- [AAPM TG-132 — Image registration](https://www.aapm.org/pubs/reports/detail.asp?docid=164)

- [AAPM Report 100 — MRI acceptance testing and QA](https://www.aapm.org/pubs/reports/rpt_100.pdf)
- [AAPM TG-325 — Static magnetic field homogeneity](https://www.aapm.org/pubs/reports/detail.asp?docid=289)

## 4. Practice

- Compare T1- and T2-weighted images on a teaching dataset, then review distortion near the edge of a phantom’s field of view.

## 5. Study Resources

### 🧠 Flashcards { #flashcards }

<details>
<summary>What do T1 and T2 describe?</summary>
<p>T1 describes longitudinal recovery. T2 describes decay of transverse coherence from spin interactions.</p>
</details>

<details>
<summary>Why can MRI geometric distortion increase away from isocenter?</summary>
<p>Gradient nonlinearities generally grow with distance from the scanner’s center.</p>
</details>

<details>
<summary>How do field inhomogeneity and gradient nonlinearity differ?</summary>
<p>Field inhomogeneity shifts local resonance frequencies. Gradient nonlinearity changes the relationship between applied gradients and spatial position.</p>
</details>

<details>
<summary>Why use a study phantom over the full planning field of view?</summary>
<p>Spatial accuracy near the center does not establish accuracy at peripheral anatomy or large targets.</p>
</details>

<details>
<summary>Why evaluate MRI in treatment position?</summary>
<p>Immobilization and coil choices affect image quality and geometry. Differences in position can also complicate CT–MR registration.</p>
</details>

## 6. ❓ Questions for Understanding { #6-questions-for-understanding }

<details>
<summary>Why does a high-contrast MR image still require geometric QA for planning?</summary>
<p>Contrast supports delineation, while geometric accuracy controls whether those contours map to the intended treatment coordinates.</p>
</details>
