# 6.4 Proton Dosimetry and Dose Calculation

## 1. Topic

- **Analytical pencil-beam models.** Combine parameterized depth-dose and lateral-spread contributions from modeled spots. Abrupt lateral heterogeneities can challenge their scattering approximations.
- **Monte Carlo.** Sample proton transport and interactions in the assigned materials. Assess statistical uncertainty separately from uncertainty in the nozzle model and CT-to-material conversion.
- **Commissioning.** Compare measured range, spot profiles, and output across energies. Include range shifters and heterogeneous geometries in model validation.

## 2. Essential Readings

- [Characterizing a scanned proton beam for Monte Carlo dose calculation](https://pubmed.ncbi.nlm.nih.gov/25549079/)

## 3. Additional Readings

- [AAPM TG-224 — Proton machine QA](https://www.aapm.org/pubs/reports/detail.asp?docid=187)

## 4. Practice

- Compare analytical and Monte Carlo profiles in a phantom with a lateral lung-equivalent insert. Identify differences near the interface and distal edge.

## 5. Study Resources

- [Flashcards](/01.%20Therapy%20Physics%20Basics/Flashcards/)
- [ABR Part 2 Question Bank](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

## 6. Questions for Understanding

<details>
<summary>Why can a noisy Monte Carlo result improve with more histories while a systematic range discrepancy remains?</summary>
<p>Additional histories reduce sampling noise. Errors in material assignment or beam modeling require independent investigation.</p>
</details>
