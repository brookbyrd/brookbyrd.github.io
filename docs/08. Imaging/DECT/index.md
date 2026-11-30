# 8.2 DECT

## 1. Topic

- **Material separation.** Two X-ray spectra sample different energy-dependent attenuation. Decomposition can estimate material properties such as electron density and effective atomic number.
- **Proton planning.** Relative stopping power depends on material properties. Validate the conversion with tissue-equivalent inserts and confirm range performance with representative samples.
- **Protocol dependence.** Spectra, scanner reconstruction, artifacts, and patient or phantom size can affect the result. Check which image series is exported for calculation.

## 2. Essential Readings

- [AAPM TG-291 — Multi-energy CT](https://www.aapm.org/pubs/reports/detail.asp?docid=201)

## 3. Additional Readings

- [AAPM TG-66 — CT simulation QA](https://www.aapm.org/pubs/reports/detail.asp?docid=83)

- [Xie et al. — Ex vivo validation of DECT stopping-power calibration](https://pubmed.ncbi.nlm.nih.gov/29513647/)
- [Ainsley and Yeager — CT scanner calibration for proton therapy](https://doi.org/10.1120/jacmp.v15i3.4721)

## 4. Practice

- Compare a teaching scanner’s single-energy and dual-energy calibrations on known inserts. Trace how a stopping-power discrepancy changes water-equivalent thickness.

## 5. Study Resources

### 🧠 Flashcards { #flashcards }

<details>
<summary>Why acquire two energy spectra?</summary>
<p>Different materials can have similar attenuation at one spectrum and different energy dependence. The second measurement helps distinguish them.</p>
</details>

<details>
<summary>What is a virtual monoenergetic image?</summary>
<p>A reconstructed estimate of how attenuation would appear at one selected photon energy.</p>
</details>

<details>
<summary>How do electron density and proton stopping-power ratio differ?</summary>
<p>Electron density counts electrons per unit volume. Stopping-power ratio compares proton energy loss per unit path length with water and also depends on material properties.</p>
</details>

<details>
<summary>What is water-equivalent path length?</summary>
<p>The integral of relative stopping power along the beam path. A physical path through different materials can have the same water-equivalent length.</p>
</details>

<details>
<summary>Why validate DECT on multiple materials and sizes?</summary>
<p>The accuracy of decomposition can vary with composition, object size, beam hardening, and the scanner protocol.</p>
</details>

## 6. ❓ Questions for Understanding { #6-questions-for-understanding }

<details>
<summary>Why can equal CT numbers in one spectrum correspond to different stopping powers?</summary>
<p>A single CT number combines multiple attenuation mechanisms and can represent materials with different composition.</p>
</details>
