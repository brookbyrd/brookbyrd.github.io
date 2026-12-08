# Cavity Theory

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#learning-goals">1 Learning Goals</a></li>
<li><a href="#source-figure">1.1 Gas cavity and collecting electrode</a></li>
<li><a href="#physical-meaning">2 Physical Meaning</a></li>
<li><a href="#when-cpe-fails">3 When CPE Fails</a></li>
<li><a href="#assumptions">3.1 Assumptions</a></li>
<li><a href="#core-concept">4 Core Concept</a></li>
<li><a href="#bragg-gray-relationship">5 Bragg-Gray Relationship</a></li>
<li><a href="#clinical-meaning">6 Clinical Meaning</a></li>
<li><a href="#why-it-was-needed">7 Why It Was Needed</a></li>
<li><a href="#delta-cutoff">8 Delta Cutoff</a></li>
<li><a href="#clinical-importance">9 Clinical Importance</a></li>
<li><a href="#why-burlin-exists">10 Why Burlin Exists</a></li>
<li><a href="#concept">11 Concept</a></li>
<li><a href="#why-must-a-bragg-gray-cavity-be-small">11.1 Why must a Bragg-Gray cavity be small?</a></li>
<li><a href="#why-was-spencer-attix-developed">11.2 Why was Spencer-Attix developed?</a></li>
<li><a href="#what-theory-is-used-in-tg-51">11.3 What theory is used in TG-51?</a></li>
<li><a href="#what-happens-if-the-cavity-becomes-too-large">11.4 What happens if the cavity becomes too large?</a></li>
<li><a href="#why-do-we-care-about-stopping-power-ratios">11.5 Why do we care about stopping power ratios?</a></li>
<li><a href="#bragg-gray">11.6 Bragg-Gray</a></li>
<li><a href="#spencer-attix">11.7 Spencer-Attix</a></li>
<li><a href="#burlin">11.8 Burlin</a></li>
<li><a href="#large-cavity">11.9 Large Cavity</a></li>
<li><a href="#chapter-practice">12 ABR-style practice questions</a></li>
</ol>




> **Big idea:** Cavity theory allows us to relate the dose measured inside a detector cavity to the dose that would have existed in the surrounding medium.

---


## 1 Learning Goals { #learning-goals }
By the end of this section you should be able to:

- Define a cavity detector.
- Explain charged particle equilibrium (CPE).
- Describe Bragg-Gray cavity theory.
- Explain Spencer-Attix cavity theory.
- Describe Burlin cavity theory.
- Understand why TG-51 is based on cavity theory.
- Relate ion chamber measurements to absorbed dose.

---

# Why Cavity Theory Exists

When we place an ion chamber into a phantom:

- The chamber replaces some volume of water.
    
- The detector changes the medium.
    
- We no longer directly measure dose to water.
    
- We measure ionization inside the chamber cavity.
    

The question becomes:

> How do we convert ionization inside the cavity into dose to the surrounding medium?

That is the purpose of cavity theory.

---

# What is a Cavity?

A cavity is a small region embedded inside another medium.

Examples include:

|Detector|Cavity|
|---|---|
|Farmer chamber|Air|
|Parallel plate chamber|Air|
|Exradin chamber|Air|
|Microchamber|Air|
|Calorimeter|Different material|

The surrounding medium may be:

- Water
- Plastic
- Tissue
- Solid water
- Other detector materials
    

---

# Charged Particle Equilibrium (CPE)

Charged particle equilibrium exists when:

```text
Energy entering
=
Energy leaving
```

through charged particles.

In this situation:

```text
Kerma ≈ Dose
```

---




<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.1 Gas cavity and collecting electrode</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=115">IAEA, Radiation Oncology Physics, FIG. 3.2, PDF p. 115</a></figcaption><a href="/assets/chapter-figures/figure-29.webp"><img src="/assets/chapter-figures/figure-29.webp" loading="lazy" alt="Gas cavity and collecting electrode"></a></figure>

## 2 Physical Meaning { #physical-meaning }
For every electron leaving a volume:

- another electron enters,
    
- energy balance is maintained,
    
- absorbed dose becomes stable.
    

---


## 3 When CPE Fails { #when-cpe-fails }
Examples:

- Surface dose
- Buildup region
- Small fields
- Tissue interfaces
- Air cavities
    

In these situations:

```text
Kerma ≠ Dose
```

---

# Electronic Equilibrium

Electronic equilibrium is closely related to CPE.

It occurs when:

- secondary electron fluence entering a region
    
- equals
    
- secondary electron fluence leaving the region.
    

This assumption is fundamental to most cavity theories.

---

# Bragg-Gray Cavity Theory

The Bragg-Gray model is the foundation of modern cavity theory.


### 3.1 Assumptions { #assumptions }
The cavity must be:

- Small enough to not disturb electron fluence.
    
- Traversed by electrons generated in the surrounding medium.
    

The cavity itself should not create significant electrons.

---


## 4 Core Concept { #core-concept }
The cavity acts as a passive observer.

Electrons are generated in the surrounding medium and simply pass through the cavity.

---


## 5 Bragg-Gray Relationship { #bragg-gray-relationship }
Dose to medium is related to dose in the cavity through stopping power ratios.

D_m = D_{gas}\left(\frac{S}{\rho}\right)_{m,gas}

Where:

- (D_m) = dose to medium
    
- (D_{gas}) = dose in cavity gas
    
- ((S/\rho)) = mass stopping power ratio
    

---


## 6 Clinical Meaning { #clinical-meaning }
Bragg-Gray forms the basis for:

- Ion chamber dosimetry
    
- TG-21
    
- TG-51 concepts
    
- Reference dosimetry
    

---

# Small Cavity Requirement

A Bragg-Gray cavity must be:

```text
Much smaller than electron range
```

If the cavity becomes large:

- electrons stop inside the cavity,
    
- assumptions break down,
    
- Bragg-Gray is no longer valid.
    

---

# Spencer-Attix Cavity Theory

Spencer-Attix improved Bragg-Gray theory.

---


## 7 Why It Was Needed { #why-it-was-needed }
Bragg-Gray assumes:

- all electrons contribute equally.
    

Reality:

- many low-energy electrons stop locally.
    

These electrons complicate dose calculations.

---


## 8 Delta Cutoff { #delta-cutoff }
Spencer-Attix introduces:

```text
Δ (delta cutoff)
```

Electrons below Δ:

- deposit energy locally.
    

Electrons above Δ:

- contribute to stopping power calculations.
    

---


## 9 Clinical Importance { #clinical-importance }
Modern protocols including TG-51 use:

- Spencer-Attix stopping power ratios
    

rather than pure Bragg-Gray stopping powers.

---

# Burlin Cavity Theory

Burlin theory bridges:

- Bragg-Gray cavities
    
- Large cavity theory
    

---


## 10 Why Burlin Exists { #why-burlin-exists }
Some detectors are:

- too large for Bragg-Gray,
    
- too small for large cavity assumptions.
    

Burlin provides an intermediate solution.

---


## 11 Concept { #concept }
Dose comes from:

1. electrons crossing the cavity
    
2. photon interactions occurring within the cavity
    

with weighting between the two.

---

# Large Cavity Theory

For large cavities:

```text
Electron equilibrium no longer dominates.
```

Instead:

- photon interactions inside the cavity become important.
    

Large cavity theory becomes more appropriate.

---

# Cavity Theory Family Tree

|Theory|Best For|
|---|---|
|Bragg-Gray|Small cavities|
|Spencer-Attix|Small cavities with realistic electron transport|
|Burlin|Intermediate cavities|
|Large cavity theory|Large cavities|

---

# Ion Chambers and Cavity Theory

The Farmer chamber is essentially:

- an air cavity
    
- inside a wall material
    
- embedded in water
    

Cavity theory provides the framework to convert:

```text
Collected charge
→ Ionization
→ Dose to gas
→ Dose to water
```

---

# TG-51 Connection

The entire TG-51 protocol depends on cavity theory.

Measurement chain:

```text
Raw Charge
↓
Corrected Charge
↓
M
↓
ND,w
↓
kQ
↓
Dose to Water
```

---

# Dose-To-Water Formalism

Modern reference dosimetry uses:

```text
Dose to Water
```

rather than exposure or air kerma.

TG-51 is fundamentally a dose-to-water protocol built on Spencer-Attix cavity theory.

---

# Common Oral Board Questions


### 11.1 Why must a Bragg-Gray cavity be small? { #why-must-a-bragg-gray-cavity-be-small }
Because it must not disturb electron fluence.

---


### 11.2 Why was Spencer-Attix developed? { #why-was-spencer-attix-developed }
To account for low-energy electrons that violate Bragg-Gray assumptions.

---


### 11.3 What theory is used in TG-51? { #what-theory-is-used-in-tg-51 }
Spencer-Attix cavity theory.

---


### 11.4 What happens if the cavity becomes too large? { #what-happens-if-the-cavity-becomes-too-large }
Bragg-Gray assumptions fail and photon interactions inside the cavity become important.

---


### 11.5 Why do we care about stopping power ratios? { #why-do-we-care-about-stopping-power-ratios }
They relate energy deposition in the gas cavity to energy deposition in the surrounding medium.

---

# Comparison Table

|Feature|Bragg-Gray|Spencer-Attix|Burlin|
|---|---|---|---|
|Small cavity required|Yes|Yes|Not strictly|
|Delta cutoff|No|Yes|Yes|
|Used in TG-51|Foundation|Yes|No|
|Modern reference dosimetry|Limited|Primary|Rare|

---

# Clinical Applications

Applications include:

- TG-51 calibration
    
- Reference dosimetry
    
- Farmer chambers
    
- Small-field dosimetry
    
- Chamber selection
    
- Proton dosimetry
    
- Electron dosimetry
    

---

# One-Page Summary


### 11.6 Bragg-Gray { #bragg-gray }
- Small cavity
    
- Electron fluence unchanged
    
- Stopping power ratio based
    


### 11.7 Spencer-Attix { #spencer-attix }
- Extension of Bragg-Gray
    
- Introduces Δ cutoff
    
- Used in TG-51
    


### 11.8 Burlin { #burlin }
- Intermediate cavity
    
- Mix of photon and electron contributions
    


### 11.9 Large Cavity { #large-cavity }
- Photon interactions inside cavity become important
    

---

# Check Yourself

1. Why does cavity theory exist?
    
2. What assumptions define Bragg-Gray theory?
    
3. What is charged particle equilibrium?
    
4. Why was Spencer-Attix developed?
    
5. What is Δ in Spencer-Attix theory?
    
6. Which cavity theory underlies TG-51?
    
7. When does Bragg-Gray fail?
    
8. What role does stopping power play?
    

---

# Key Takeaway

Cavity theory provides the mathematical bridge between ionization measured inside a detector cavity and absorbed dose in the surrounding medium. Modern clinical dosimetry, including TG-51, relies primarily on **Spencer-Attix cavity theory**, which extends the original Bragg-Gray framework to better describe real electron transport.

*Further reading: [IAEA Radiation Oncology Physics handbook, Chapters 1–2](https://www-pub.iaea.org/mtcd/publications/pdf/pub1196_web.pdf).*

## 12 ABR-style practice questions { #chapter-practice }

<details><summary>What quantity does an ion chamber measure directly?</summary><p>It collects charge from ionization in the gas. Converting that reading to dose in the surrounding medium requires a dosimetric relationship.</p></details>

<details><summary>Why must a Bragg–Gray cavity be small relative to electron ranges?</summary><p>The cavity should sample the charged-particle fluence without appreciably disturbing it.</p></details>

<details><summary>What relates cavity dose to medium dose in Bragg–Gray theory?</summary><p>The fluence-averaged mass collision stopping-power ratio of medium to cavity.</p></details>
