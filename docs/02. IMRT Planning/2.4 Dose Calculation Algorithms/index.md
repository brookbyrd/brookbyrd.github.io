# 2.4 Dose Calculation Algorithms

## 1. Topic

- **Convolution and superposition.** Estimate energy released by photon interactions and distribute the deposited energy using kernels. Lung and interfaces challenge models that simplify transport.
- **Transport methods.** Monte Carlo samples particle histories. Deterministic transport solves a discretized transport equation. Both depend on the beam model and material assignment.
- **Reporting.** Record calculation grid, statistical uncertainty where applicable, and dose reporting medium. Dose-to-water and dose-to-medium conventions affect comparisons.

## 2. Essential Readings

- [AAPM TG-65 — Tissue inhomogeneity corrections](https://www.aapm.org/pubs/reports/detail.asp?docid=86)

## 3. Additional Readings

- [AAPM TG-119 — IMRT commissioning](https://www.aapm.org/pubs/reports/detail.asp?docid=112)

## 4. Practice

- Recalculate the same phantom plan in homogeneous and lung-equivalent media. Compare profiles near the interface and explain the model assumptions.

## 5. Study Resources

- [Flashcards](/01.%20Therapy%20Physics%20Basics/Flashcards/)
- [ABR Part 2 Question Bank](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

## 6. Questions for Understanding

<details>
<summary>Why might dose differ at a lung–tissue boundary even with the same beam fluence?</summary>
<p>Secondary-electron transport and lateral equilibrium change at the interface. Algorithms differ in how they model that transport.</p>
</details>
