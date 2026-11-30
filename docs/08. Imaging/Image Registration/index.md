# 8.8 Image Registration

## 1. Topic

- **Imaging metrics.** Contrast describes signal separation, resolution describes spatial detail, MTF describes transfer of contrast by spatial frequency, and DQE describes preservation of signal-to-noise performance.
- **Rigid and deformable registration.** A rigid transform uses translations and rotations. A deformable mapping allows local changes. Similarity metrics and constraints determine which transformations are favored.
- **Validation.** Check landmarks, target-region alignment, and deformation plausibility. Commission with known transformations and use evaluation criteria matched to the intended task.

## 2. Essential Readings

- [AAPM TG-132 — Image registration](https://www.aapm.org/pubs/reports/detail.asp?docid=164)

## 3. Additional Readings

- [AAPM TG-179 — CT-based image guidance QA](https://www.aapm.org/pubs/reports/detail.asp?docid=136)

- [AAPM TG-132 — Registration datasets](https://www.aapm.org/pubs/reports/report132.asp)
- [AAPM TG-201 — External beam therapy data transfer](https://www.aapm.org/pubs/reports/detail.asp?docid=213)
- [AAPM TG-284 — MRI simulation](https://www.aapm.org/pubs/reports/detail.asp?docid=211)

## 4. Practice

- Estimate an MTF from a teaching edge profile. Perform a CT–MR or CT–PET fusion and compare landmarks used by the optimizer with landmarks near the target.

## 5. Study Resources

### 🧠 Flashcards { #flashcards }

<details>
<summary>What is the difference between registration and fusion?</summary>
<p>Registration calculates a spatial mapping. Fusion displays information from images brought into correspondence.</p>
</details>

<details>
<summary>What changes when moving from rigid to deformable registration?</summary>
<p>Rigid transforms preserve distances. Deformable transforms permit local displacement and can change shape.</p>
</details>

<details>
<summary>Why use mutual information for multimodality registration?</summary>
<p>It measures statistical dependence between image intensities without requiring equal intensities for corresponding tissue.</p>
</details>

<details>
<summary>What does MTF represent?</summary>
<p>The fraction of contrast an imaging system transfers as a function of spatial frequency.</p>
</details>

<details>
<summary>Why check landmarks near the target after automatic registration?</summary>
<p>A global similarity score can look good even when the clinically relevant local anatomy is misaligned.</p>
</details>

## 6. ❓ Questions for Understanding { #6-questions-for-understanding }

<details>
<summary>Why can a high similarity score fail to detect a clinically meaningful mismatch?</summary>
<p>A global score can be dominated by anatomy outside the target region.</p>
</details>
