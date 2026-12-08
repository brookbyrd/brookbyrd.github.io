---
title: SRS / SBRT Guidance
tags:
  - radiation-oncology
  - medical-physics
  - srs
  - sbrt
---

# SRS / SBRT Guidance

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#navigation">1 Navigation</a></li>
<li><a href="#related-topics">1.1 Related Topics</a></li>
<li><a href="#resident-resources">1.2 Resident Resources</a></li>
<li><a href="#source-figure">1.3 Linac stereotactic irradiation</a></li>
<li><a href="#overview">2 Overview</a></li>
<li><a href="#key-characteristics">2.1 Key Characteristics</a></li>
<li><a href="#clinical-workflow">3 Clinical Workflow</a></li>
<li><a href="#example-images">4 Example Images</a></li>
<li><a href="#frameless-srs-setup">4.1 Frameless SRS Setup</a></li>
<li><a href="#vmat-dose-distribution">4.2 VMAT Dose Distribution</a></li>
<li><a href="#winston-lutz-analysis">4.3 Winston-Lutz Analysis</a></li>
<li><a href="#important-tolerances">5 Important Tolerances</a></li>
<li><a href="#commissioning">6 Commissioning</a></li>
<li><a href="#required-measurements">6.1 Required Measurements</a></li>
<li><a href="#common-equipment">6.2 Common Equipment</a></li>
<li><a href="#quality-assurance">7 Quality Assurance</a></li>
<li><a href="#daily">7.1 Daily</a></li>
<li><a href="#monthly">7.2 Monthly</a></li>
<li><a href="#annual">7.3 Annual</a></li>
<li><a href="#videos-lectures">8 Videos &amp; Lectures</a></li>
<li><a href="#embedded-powerpoint">9 Embedded PowerPoint</a></li>
<li><a href="#embedded-pdf">10 Embedded PDF</a></li>
<li><a href="#helpful-external-references">11 Helpful External References</a></li>
<li><a href="#frequently-asked-questions">12 Frequently Asked Questions</a></li>
<li><a href="#what-is-the-purpose-of-a-winston-lutz-test">12.1 What is the purpose of a Winston-Lutz test?</a></li>
<li><a href="#why-are-small-field-measurements-challenging">12.2 Why are small field measurements challenging?</a></li>
<li><a href="#what-report-should-i-read-first">12.3 What report should I read first?</a></li>
<li><a href="#resident-checklist">13 Resident Checklist</a></li>
<li><a href="#references">14 References</a></li>
<li><a href="#last-updated">15 Last Updated</a></li>
<li><a href="#chapter-practice">16 ABR-style practice questions</a></li>
</ol>



> [!info]
> This page serves as a central resource for stereotactic radiosurgery (SRS) and stereotactic body radiation therapy (SBRT) commissioning, QA, treatment planning, and clinical implementation.

---


## 1 Navigation { #navigation }

### 1.1 Related Topics { #related-topics }
- [[Linac Anatomy]]
- [[docs/03. Quality Assurance/3.3 Machine QA/index]]
- [[Small Field Dosimetry]]
- [[Gamma Knife]]
- [[TG-51 Dosimetry]]
- [[IMRT Planning]]
- [[Proton Therapy]]


### 1.2 Resident Resources { #resident-resources }
- [[ABR Study Guide]]
- [[Commissioning Reports]]
- [[Clinical Competencies]]

---




<figure id="source-figure" class="chapter-figure"><a href="/assets/chapter-figures/figure-193.webp"><img src="/assets/chapter-figures/figure-193.webp" loading="lazy" alt="Linac stereotactic irradiation"></a><figcaption><strong>1.3 Linac stereotactic irradiation</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=549">IAEA, Radiation Oncology Physics, FIG. 15.2, PDF p. 549</a></figcaption></figure>

## 2 Overview { #overview }
SRS and SBRT are highly conformal treatment techniques that deliver large doses per fraction with steep dose gradients and tight geometric tolerances.


### 2.1 Key Characteristics { #key-characteristics }
| Feature | SRS | SBRT |
|---|---|---|
| Treatment Site | Intracranial | Extracranial |
| Fractions | 1-5 | 1-5 |
| Accuracy Requirement | Sub-mm | ~1 mm |
| Motion Management | Usually None | Often Required |

---


## 3 Clinical Workflow { #clinical-workflow }
1. Patient Simulation
2. Immobilization
3. Image Registration
4. Target Delineation
5. Treatment Planning
6. Physics QA
7. Treatment Delivery
8. Follow-up

---


## 4 Example Images { #example-images }

### 4.1 Frameless SRS Setup { #frameless-srs-setup }
![[frameless_srs_setup.jpg]]

*Figure 1. Example frameless SRS immobilization setup.*


### 4.2 VMAT Dose Distribution { #vmat-dose-distribution }
![[srs_vmat_plan.png]]

*Figure 2. Example VMAT dose distribution demonstrating conformal target coverage.*


### 4.3 Winston-Lutz Analysis { #winston-lutz-analysis }
![[winston_lutz_example.png]]

*Figure 3. Example Winston-Lutz isocenter verification.*

---


## 5 Important Tolerances { #important-tolerances }
> [!warning]
> High-dose-per-fraction treatments require tighter tolerances than conventional radiotherapy.

| Test | Typical Tolerance |
|---|---|
| Winston-Lutz | ≤ 1 mm |
| CBCT Coincidence | ≤ 1 mm |
| Couch Walkout | ≤ 1 mm |
| End-to-End Test | ≤ 1 mm |

---


## 6 Commissioning { #commissioning }

### 6.1 Required Measurements { #required-measurements }
- Small field output factors
- Beam profile measurements
- End-to-end testing
- Winston-Lutz testing
- Imaging coincidence verification
- Couch modeling validation


### 6.2 Common Equipment { #common-equipment }
- SRS phantom
- Film dosimetry
- Small-volume ion chamber
- Diode detector
- EPID

---


## 7 Quality Assurance { #quality-assurance }

### 7.1 Daily { #daily }
- [ ] Imaging functionality
- [ ] Laser verification
- [ ] Output constancy


### 7.2 Monthly { #monthly }
- [ ] Imaging coincidence
- [ ] Couch accuracy
- [ ] Winston-Lutz


### 7.3 Annual { #annual }
- [ ] End-to-end testing
- [ ] Full mechanical evaluation
- [ ] Comprehensive imaging QA

---


## 8 Videos & Lectures { #videos-lectures }
- [[SRS Commissioning Lecture]]
- [[Winston-Lutz Tutorial]]
- [[Gamma Knife Training]]
- [[TG-101 Review]]

---


## 9 Embedded PowerPoint { #embedded-powerpoint }
![[SRS Commissioning Presentation.pptx]]

---


## 10 Embedded PDF { #embedded-pdf }
![[AAPM_TG101.pdf]]

---


## 11 Helpful External References { #helpful-external-references }
- [AAPM Website](https://www.aapm.org)
- [ASTRO Clinical Guidance](https://www.astro.org)
- [Medical Physics Journal](https://aapm.onlinelibrary.wiley.com)

---


## 12 Frequently Asked Questions { #frequently-asked-questions }

### 12.1 What is the purpose of a Winston-Lutz test? { #what-is-the-purpose-of-a-winston-lutz-test }
To verify coincidence of the radiation isocenter and mechanical isocenter.


### 12.2 Why are small field measurements challenging? { #why-are-small-field-measurements-challenging }
Detector volume averaging and loss of charged particle equilibrium.


### 12.3 What report should I read first? { #what-report-should-i-read-first }
AAPM TG-101.

---


## 13 Resident Checklist { #resident-checklist }
- [ ] Read TG-101
- [ ] Review MPPG 9.a
- [ ] Review MPPG 9.b
- [ ] Observe Winston-Lutz testing
- [ ] Perform end-to-end testing
- [ ] Review SRS treatment planning workflow

---


## 14 References { #references }
1. AAPM TG-101
2. MPPG 9.a
3. MPPG 9.b
4. TG-142
5. ASTRO SRS/SBRT Guidance

---


## 15 Last Updated { #last-updated }
June 2026

## 16 ABR-style practice questions { #chapter-practice }

<details><summary>Which test measures the spatial relationship between a small radiation field and a target as the gantry rotates?</summary><p>A Winston–Lutz test uses images of a radiopaque target and the radiation field at multiple angles.</p></details>

<details><summary>Why can a large chamber underestimate the peak of a narrow beam profile?</summary><p>It averages dose over the detector’s sensitive volume.</p></details>

<details><summary>Why add an end-to-end phantom test after individual components pass?</summary><p>It tests the combined imaging, localization, planning, and delivery coordinate chain.</p></details>
