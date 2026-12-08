
# ART AAPM Summer Course 

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#fundamentals-of-art">1 Fundamentals of ART</a></li>
<li><a href="#8-00-laura-ceverina-msk">1.1 8:00: Laura Ceverina - MSK</a></li>
<li><a href="#8-15-dandan-university-of-rochester">1.2 8:15: DanDan  - University of Rochester</a></li>
<li><a href="#8-30-heng-li-jhu">1.3 8:30: Heng Li - JHU</a></li>
<li><a href="#source-figure">1.4 Online adaptive radiotherapy workflow</a></li>
<li><a href="#cbct-based-workflow-ethos">2 CBCT-based Workflow (Ethos)</a></li>
<li><a href="#10-00-dennis-stanley">2.1 10:00 Dennis Stanley</a></li>
<li><a href="#sim-free-direct-to-unit-dtu">3 Sim-free Direct-to-Unit (DTU)</a></li>
<li><a href="#2-00-mu-hai-lin-direct-to-unit-sim-free">3.1 2:00 Mu-Hai Lin: Direct-to-Unit (Sim free)</a></li>
<li><a href="#mrgrt">4 MRgRT</a></li>
<li><a href="#10-30-mrgrt">4.1 10:30 MRgRT</a></li>
<li><a href="#mrgrt-overview">4.1.1 MRgRT Overview</a></li>
<li><a href="#physics-principles">4.1.2 Physics Principles</a></li>
<li><a href="#electron-return-effect">4.1.2.1 Electron-return effect</a></li>
<li><a href="#mri-artifacts">4.1.2.2 MRI artifacts</a></li>
<li><a href="#spatial-distortion">4.1.2.3 Spatial distortion</a></li>
<li><a href="#mridiean-specific-terminology">4.1.2.4 MRidiean specific terminology</a></li>
<li><a href="#workflow">4.1.3 Workflow</a></li>
<li><a href="#key-takeaways">4.1.4 Key Takeaways</a></li>
<li><a href="#questions">4.1.5 Questions</a></li>
<li><a href="#proton-adaptive-rt">5 Proton Adaptive RT</a></li>
<li><a href="#proton-basics">5.1 Proton Basics</a></li>
<li><a href="#planning-uncertainties">5.2 Planning Uncertainties</a></li>
<li><a href="#planning-degrees-of-freedom">5.3 Planning Degrees of Freedom</a></li>
<li><a href="#pet-real-time-adaptive-therapy">6 PET real-time adaptive therapy</a></li>
<li><a href="#2-30-pet-adaptive-therapy-with-reflexion-yale">6.1 2:30: PET-adaptive therapy with Reflexion (Yale)</a></li>
<li><a href="#clinical-quantitative-pet-metrics">6.1.1 Clinical Quantitative PET metrics</a></li>
<li><a href="#reflexion">6.1.2 RefleXion</a></li>
<li><a href="#workflow-metrics">6.1.3 Workflow metrics</a></li>
<li><a href="#biological-guided-art">7 Biological-guided ART</a></li>
<li><a href="#image-registration-and-segmentation-emory-xiaofeng">8 Image Registration and Segmentation - Emory, Xiaofeng</a></li>
<li><a href="#ai-that-enables-fast-radiotherapy">8.1 AI that enables fast radiotherapy</a></li>
<li><a href="#art-requires-autosegmentation">8.1.1 ART requires autosegmentation</a></li>
<li><a href="#segmentation-and-evaluation-of-autocontours">8.1.2 Segmentation and Evaluation of Autocontours</a></li>
<li><a href="#dose-accumulation-in-adaptive-radiotherapy">9 Dose Accumulation in Adaptive Radiotherapy</a></li>
<li><a href="#dose-accumulation-mihaela-vcu">9.1 Dose Accumulation, Mihaela, VCU</a></li>
<li><a href="#what-is-dose-accumulation-trying-to-answer">9.1.1 What is dose accumulation trying to answer?</a></li>
<li><a href="#cbct-vs-mri">9.1.2 CBCT vs. MRI</a></li>
<li><a href="#uncertainties-in-deformable-registration">9.1.3 Uncertainties in Deformable Registration</a></li>
<li><a href="#how-is-real-time-dose-accumulation-used">9.1.4 How is real-time dose accumulation used.</a></li>
<li><a href="#uncertainty-reporting-template">9.1.5 Uncertainty reporting template</a></li>
<li><a href="#re-irradiation-rachel-girr-mgh">10 Re-irradiation - Rachel Girr (MGH)</a></li>
<li><a href="#how-can-art-help-address-reirradiation">10.1 How can ART help address reirradiation?</a></li>
<li><a href="#steps-for-reirradiation">10.1.1 Steps for Reirradiation</a></li>
<li><a href="#challenges-in-re-irradiation">10.1.2 Challenges in re-irradiation</a></li>
<li><a href="#key-take-aways">10.1.3 Key take-aways</a></li>
<li><a href="#workflow-challenges-maita-utsw">11 [Workflow Challenges:  MaiTa UTSW]()</a></li>
<li><a href="#synthetic-imaging-with-jess-scholey-ucsf">12 Synthetic Imaging with Jess Scholey - UCSF</a></li>
<li><a href="#what-are-the-areas-that-require-imaging">12.1 What are the areas that require imaging?</a></li>
<li><a href="#mri-imaging">12.1.1 MRI Imaging</a></li>
<li><a href="#interactive-debates">13 Interactive Debates</a></li>
<li><a href="#jeopardy">14 Jeopardy</a></li>
<li><a href="#chapter-practice">15 ABR-style practice questions</a></li>
</ol>





## 1 Fundamentals of ART { #fundamentals-of-art }

### 1.1 8:00: Laura Ceverina - MSK { #8-00-laura-ceverina-msk }
Overview of ART Workflows: 
- Offline -> Days
- Online -> Minutes
- Real-time ART -> Seconds

> [!NOTE]
> RTOG1106 showed 2.8% improvement in toxicity.
> - Stage III NSCLC
>- Mid-treatment FDG-PET performed during chemoradiation
>- Radiation plan adapted to boost persistent metabolically active tumor
>- First randomized multicenter trial demonstrating the feasibility and safety of biologically adaptive RT escalation.
> 
> 

**Key Workflow Pieces**: 
- Imaging
- Autosegmentation
- Evaluation & Decision Making
- Planning 

Challenges: 
- Operational demands
- Ethical and equity concerns
- Training and workforce development
- Infrastructure.


### 1.2 8:15: DanDan  - University of Rochester { #8-15-dandan-university-of-rochester }

### 1.3 8:30: Heng Li - JHU { #8-30-heng-li-jhu }



<figure id="source-figure" class="chapter-figure"><a href="/assets/chapter-figures/figure-511.webp"><img src="/assets/chapter-figures/figure-511.webp" loading="lazy" alt="Online adaptive radiotherapy workflow"></a><figcaption><strong>1.4 Online adaptive radiotherapy workflow</strong><br><a href="/Adaptive%20RT%20Summer%20Course/LectureSlides/14_ImageQualityConsiderations_JScholey.pdf#page=10">J. Scholey, Image Quality Considerations, Figure 2, PDF p. 10</a></figcaption></figure>

## 2 CBCT-based Workflow (Ethos) { #cbct-based-workflow-ethos }

### 2.1 10:00 Dennis Stanley { #10-00-dennis-stanley }
Real-patient case: 
- IDENTIFY 
- CBCT using Pelvis Large and iCBCT Acuros 
- RTT Co-pilot: Refining ROI and monitoring patient. 
- Influence structures: 
	- Bladder overlaps with normal tissue, is that okay?
	- Bowel contour toors. 
- Verifications structures: What you can't change
	- Body
	- High density.
 - Report only structures: No optimization on these. 

> [!QUOTE]
>  > How long have we been contouring? : > 5 min 
> 


- Target Review:
	- Check derivation recipe for each target. 
	- Co-register images. 
	- "Chase target" to follow target all the way the way soon. 
	- Look at target vs. bowel extent. 
	- Calling out the structures to RTTs. 

> [!QUOTE]
> > MD contouring is "High-stakes coloring" is accessible under the right educational teaching. 

- Plan Review:
	-  Goals are things we meet or exceed. 
	-  DVH review 
- Plan Sign off:
	-  Technical and MD review
- Confirmation CBCT:
	- TG-395 recommendation. 
	- IDENTIFY- gated CBCT
	- Are targets still within margins?
- IDENTIFY-gated beam delivery
	- IDENTIFY5 is autogated. 
-  EOT
	- Image quality
	- Contouring
	- Plan selection
	- Feedback


> [!QUOTE] 
> Check your ego at the door and act as if every patient is treating your mom.  s this PTV hill a hill that you want to die on? Someone is going to die on this hill.
> 


- IMRT or VMAT? 
	- VMAT: Breast and Abdominal: 
	- IMRT or VMAT
- How do you deal with tumors that aren't easily circumsribed?
	- Excessive notes
	- Rigidly propagate over target. 

> [!Questions:]
> Questions: How do you deal with kidney lesions where it's not easy to see them? Even for physicians.


___





## 3 Sim-free Direct-to-Unit (DTU) { #sim-free-direct-to-unit-dtu }

### 3.1 2:00 Mu-Hai Lin: Direct-to-Unit (Sim free) { #2-00-mu-hai-lin-direct-to-unit-sim-free }
What is direct-to-unit (DTU)? 
- DTU is sim-free to reduce the workload and shrink the amount of time that the patient is going to be at the hospital. 

Real-time oncouch planning:
- Require pre-planning
- CBCT on the couch.
- Commissioning of DTU workflow is necessary using an E2E phantom. 

## 4 MRgRT { #mrgrt }

### 4.1 10:30 MRgRT { #10-30-mrgrt }

#### 4.1.1 MRgRT Overview { #mrgrt-overview }
Key notes: 
- NRG GU-015 requires adaptive for bladder (ARCHER)

History: 
- MRiDIAN came out in 2017
- Unity came out in 2018
- A3I
- Aurora 2022
- Elekta Unity Motion Management: 2022

Why is online adaptive necessary? 
- Accurate targeting
- Safe dose escalation
- Decrease OAR dose.

Clinical trials: Long list of MRI-guided adaptive trials
- MIRAGE trial: Phase 3 RCT between CT vs. 
	- Urinary bowel toxicity with smaller 
- Pancreas trial: 
- MARGE trial: Rectum
- Smart1: Multi-site UW trial with safe single fraction. 
- UNITED: H&N

Abdominal Immobilization: 
- Not necessary and reduces image quality. 

Breath-hold Immobilization:
- Helps with reducing uncertainty and allows us to reduce margins, and isonormalize to OARs.

MRI-Linacs: 
- MRidean: 0.35T field is perpendicular and linac inside B-field.
- Unity: 1.5T field is perpendicular and linac outside B-field.
- Aurora: 0.5T field parallel to linac.


#### 4.1.2 Physics Principles { #physics-principles }

##### 4.1.2.1 Electron-return effect { #electron-return-effect }
- Electron-return effect from perpendicular fields, which is less of a problem for parallel B-fields. 
$$  F_{Lorentz}  = q v \times  B 
$$
- Radius of curvature for MRIdean ~4cm. 
- LINAC is shielded around magnetic field for MRidean


##### 4.1.2.2 MRI artifacts { #mri-artifacts }
- RF artifacts
- Aliasing and Wrap around.
- Susceptibility
- Chemical Shift
- Motion artifacts


##### 4.1.2.3 Spatial distortion { #spatial-distortion }
- TG-284 has recommendations to account for spatial distortion.
- 10 cm is 1 mm, 20 cm is 2mm 
- Improve mag-field with shim, rotational shims, and superconducting shims.
- B-field isocenter has a walkout 


##### 4.1.2.4 MRidiean specific terminology { #mridiean-specific-terminology }
- ATS - Adapt to shape. 
- OAR of the day



#### 4.1.3 Workflow { #workflow }
- Contouring 2-3 within PTV
- Adaptive reoptimization, MRidean allows full reoptimization control. 
- Plan quality review is important. 
- Call outs occur during review. 
- 2D sine-MRI or 3D MRI then 2D sine-MRI

> [!NOTE]
> Full access to optimization objectives sets the MRidean apart.
> >


#### 4.1.4 Key Takeaways { #key-takeaways }
Key Takeaways: 
- MRgRT started in 2014. 
- TG-442 is in development for MRgRT


> [!NOTE]
> Nuggets of MRgRT: 
> - Keep conformality in mind with close segmentation. 
> - VMAT is of interest in the future. 
> - MR-fingerprinting - using biological adaptive for treatment planning. 
> 
> 



#### 4.1.5 Questions { #questions }
1) What sequences do we use for: Fast, spatial fidelity, tumor-to-contrast, distortion. 

___ 


## 5 Proton Adaptive RT { #proton-adaptive-rt }

### 5.1 Proton Basics { #proton-basics }
- Inelastic Coloumbic collisions with outer electrons.  $\rightarrow$ Bragg peak
- Elastic Coloumbic scatter $\rightarrow$ Multiple Columb scattering $\rightarrow$ Lateral scatter
- Nuetron interaction -> Bremsstrahlung tail


### 5.2 Planning Uncertainties { #planning-uncertainties }
Uncertainties involved: 
- Anatomy changes
- Imaging (SPR)
- Fluid and air filling
- Respiratory Motion
- Expected anatomic changes



### 5.3 Planning Degrees of Freedom { #planning-degrees-of-freedom }
- Field angle
- Beam specific target 
- Air gap
- Range shifter
- Spot size and shaping
- MFO vs. SFO




___

## 6 PET real-time adaptive therapy { #pet-real-time-adaptive-therapy }

### 6.1 2:30: PET-adaptive therapy with Reflexion (Yale) { #2-30-pet-adaptive-therapy-with-reflexion-yale }

#### 6.1.1 Clinical Quantitative PET metrics { #clinical-quantitative-pet-metrics }
- Diagnostic: 
	- SUV: Standard Uptake Value
	- Max SUV: Maximum Standard Uptake Value.
	- MTV: mean tumor volume. 
	- TLG: total lesion glycoloysis.

- Radiotherapy:
	- AS: Activity concentration, 
	- NTS: Normalized target signal.


#### 6.1.2 RefleXion { #reflexion }
- Has PET inside linac bore. 
- Requires fast moving bore?
- BgRT workflow: 
	1. sim and plan
	2. planning PET
	3. plan optimization and eval
	4. pre-scan pet
	5. PET guided beam delivery. 


#### 6.1.3 Workflow metrics { #workflow-metrics }
- Activity Concentration (AC) & Normalized Target Signal (NTS) are the whats used to figure out where to target the beam. 

$$ NTS = \frac{AC^{target} - AC^{background}}{\sigma_{background}}$$

- TC_FM: target concentration at functional modeling.
- TCR:  target concentration during radiotherapy.



## 7 Biological-guided ART { #biological-guided-art }
**Bin Cai, PhD**,

Anatomy accounts for: 
- Size, shape, position, and body difference.
- Limitations: Not reflecting tumor/tissue biology/physiology. 
- Volume change is often the late response.

Biological Information to adapt: 
- Timing
- Scale of functional adaptive
- Tumor vs. normal tissue functional adaptation. 

What Bio-informed RT can help with? 
- Patient selection
- Dose escalation/de-escalation
- Boost volumes. 

Clinical example: 
- Lung NSCLC boosting to improve local control, while keeping lung dose the same. 
- Hypoxia-directed H&N treatment (dose-deescalation).
	- If persistent hypoxia 70 Gy, otherwise if not hypoxic, use 30 Gy. 
- Functional liver avoidance planning (FLAP):
	- Functional liver volume (FLV) taken from SPECT. 
	- FLAP constraint: V16Gy < 12%. 
- Functional lung avoidance and response-adaptive escalation (FLARE):
	- PET for target discretization.
	- SPECT for functional lung volume. 
	- Contours from PET propogated over to sim CT.
- PULSAR: 
	1. Use high dose to half tumor for months of control. 
	2. Stop and monitor biological progress
	3. Plan the next pulse to patient with biological information. 


**Pros:** Allows for boosting and dropping toxicity. 
**Cons:** Uncertain benefit and incomplete outcome data available. 
___


## 8 Image Registration and Segmentation - Emory, Xiaofeng { #image-registration-and-segmentation-emory-xiaofeng }

### 8.1 AI that enables fast radiotherapy { #ai-that-enables-fast-radiotherapy }
- AI-based image segmentation & AI-based image registration.


#### 8.1.1 ART requires autosegmentation { #art-requires-autosegmentation }
- Precision should be structure specific based on location and dosimetric impact. 
- Autosegmentation models: 
	- Patch-based CNN:
		- Traditional neural network.
	- U-Net
		- Most commonly used. 
		- Decoder and encoder
		- Balance global context with what local detail requires
	- Attention cascaded models
		- Region--based/cascaded networks localize structures, then refein each organ in a targeted ROI. 
	- GAN/synthetic models 
		- Shape plausibility and complimentary contrast can help with difficult segmentation. 
		- Generates predicted shape, then corrects for it.
		- Challenges by CBCT image quality, so <u>synthetic CT</u> can greatly assist with GAN-based segmentation. 
	
- Mutliorgan segmentation introduces class imbalance. 
	- Small organs dominate clinical risk. 
	- Voxel count is not clinically important, so volumetric correction is needed. 
	- Region--based/cascaded networks localize structures, then refein each organ in a targeted ROI. 


#### 8.1.2 Segmentation and Evaluation of Autocontours { #segmentation-and-evaluation-of-autocontours }
- Segmentation Eval and QA
	- Overlap statics
		- - <span style="color: yellow;">What exact statistics are you using?</span>
	- DVF plausibility 
	- Dosimetric relevance.

- Evaluation Metrics: 
	- Workflow
	- Geometric Metris 
	- Clinical Metrics
	- Failure Checks
	
- Failure modes
	- Unusual anatomy
	- FOV issues
	- Pelvic filling/gas
	- Hallucinations
	- Image artifacts


## 9 Dose Accumulation in Adaptive Radiotherapy { #dose-accumulation-in-adaptive-radiotherapy }

### 9.1 Dose Accumulation, Mihaela, VCU { #dose-accumulation-mihaela-vcu }

#### 9.1.1 What is dose accumulation trying to answer? { #what-is-dose-accumulation-trying-to-answer }
- OAR and target coverages over time, i.e. treatment efficacy and toxicity. 
- We use EQD2 for OAR assessment, not target coverage.
- <span style="color: yellow;">Will we use EQD2 when combining radiopharmaceuticals + EBRT ?</span>

#### 9.1.2 CBCT vs. MRI { #cbct-vs-mri }
- Are they solving the same problem for dose accumulation?
	- Mihaela says yes, I would say no because MRI captures the change throughout the fraction, not just at the start. 


#### 9.1.3 Uncertainties in Deformable Registration { #uncertainties-in-deformable-registration }
- How to report uncertainties
- DIR plausability
- HU/density and accuracy


#### 9.1.4 How is real-time dose accumulation used. { #how-is-real-time-dose-accumulation-used }
- Majority is off-line analysis or just research. 


#### 9.1.5 Uncertainty reporting template { #uncertainty-reporting-template }
- <span style="color: yellow;">How do we characterize uncertainty?</span>

> [!NOTE]
> What we see on paper is not what's happening in real-time.
> 
> 


____


## 10 Re-irradiation - Rachel Girr (MGH) { #re-irradiation-rachel-girr-mgh }
Patients are living longer. 
By 2030, over 4 million US survivors will have prior RT. 

### 10.1 How can ART help address reirradiation? { #how-can-art-help-address-reirradiation }
- Precise dose sculpting
- Dynamic adaption
- Safer reirradiation


#### 10.1.1 Steps for Reirradiation { #steps-for-reirradiation }
1. Prior data
2. Adaptive contour
3. Cumulative risk


#### 10.1.2 Challenges in re-irradiation { #challenges-in-re-irradiation }
- Deformable Image Registration
- Dose accumulation is inconsistent methods, with interpolation and replanning adding compounding error. 
	-  <span style="color: yellow;">How do we minimize these inconsistencies?</span>
- Imaging Modality (CBCT vs. MRgRT).
- Radiobiological modeling (EQD2 and BED missing prior subclinical toxicity).
- Tolerance doses - QUANTEC, HyTEC, TG-101, disease specific re-RT trials. 
- Lacking clinical trials.


#### 10.1.3 Key take-aways { #key-take-aways }
- Retrieve prior plans with proper registration and dose accumulation.
- Consider proton-based ART. 
- Adapt when it matters. 
- Build the evidence (ReCOG, E2-RADIe/ReCare).

![CourseNotes — supplied notes](/assets/chapter-figures/Pasted%20image%2020260618093443.png)

> [!LOOK OUT FOR]
> - NRG reports on Dose Accumulation - Mihaela ()
> - NRG reports on ReRT - Martha (Michigan)

____



## 11 [Workflow Challenges:  MaiTa UTSW]() { #workflow-challenges-maita-utsw }
<u>Major shared challenges:</u>
- Staffing and MD time
- Chicken and egg problem with patient enrollment/reimbursement.
![CourseNotes — supplied notes](/assets/chapter-figures/Pasted%20image%2020260618101618.png)

<u>TG-395 Structuring:</u>
- TG-395 tells us that we need restructure the workflow demands (advanced RT and physics contouring) to be able to scale the adaptive workflow. 

![CourseNotes — supplied notes](/assets/chapter-figures/Pasted%20image%2020260618101242.png)

![CourseNotes — supplied notes](/assets/chapter-figures/Pasted%20image%2020260618101900.png)


<u>New Workflow demands:</u>
- Imaging
	- Accurate and appropriate fusion.
- Contouring
	- Edit what matters
	- Judge the source
	- Co-pilot with MD
- Replan
	- How many things can you tweek in the optimization?

![CourseNotes — supplied notes](/assets/chapter-figures/Pasted%20image%2020260618102121.png)

<u>Build judgement *before* the first patient :</u>
- Site visits
- Emulators
- Retrospective case replays
- Phantom dry runs and E2E rehearsals. 
![CourseNotes — supplied notes](/assets/chapter-figures/Pasted%20image%2020260618102436.png)

<u>Credentialing:</u>
- Platform-specific trainings.
- Document who may do what. 
- Same discipline, different priveledges. 
- Re-train after any changes.

![CourseNotes — supplied notes](/assets/chapter-figures/Pasted%20image%2020260618102457.png)

<u>Example: Contour training:</u>
- Sent therapists to class and must learn platform-specific tools. 
![CourseNotes — supplied notes](/assets/chapter-figures/Pasted%20image%2020260618102555.png)
![CourseNotes — supplied notes](/assets/chapter-figures/Pasted%20image%2020260618102723.png)
___

## 12 Synthetic Imaging with Jess Scholey - UCSF { #synthetic-imaging-with-jess-scholey-ucsf }

### 12.1 **What are the areas that require imaging?** { #what-are-the-areas-that-require-imaging }
- Image generation
- Contour generation
- Dose reconstruction on new anatomy. 
- Dose optimization 
- Dose accumulation
- Geometric accuracy: 
	- 1mm for stereotactic.
	- 2mm for IMRT. 
- Motion artifacts
- Metal & air artifacts
![CourseNotes — supplied notes](/assets/chapter-figures/Pasted%20image%2020260618104033.png)



#### 12.1.1 MRI Imaging { #mri-imaging }

## 13 Interactive Debates { #interactive-debates }
1) H&N needing adaption. What would you do? 
	- Progressive external contour/weight loss change causing a need of offline review. 
	- $\Delta$ Anatomy change timeline may need to be considered for smarter future planning. 
	- ** Key takeaway**: Dosimetric eval important. 
	
2) Pancreatic SBRT with rectal filling. What would you do? (El Beard et al., 2019)
	- Adapt same day because its a bowel-filling problem. 
	- IGRT "Snapshot Fallacy" vs. controlling the low-dose spread.
	- What do you do with air-filling bowels? Does it matter that much for photon electron density?

> [!NOTE]
> 
> > We must "think in 4D" with Adaptive Planning Robustness: 	
>    - Tweeking anatomy and see if planning technique holds up. 
>  - "Physics has to be a good planner."
>  - Templates in Ethos is the one thing that allows us to standardize.

3) Prostate ART with bladder filling while planning. Do you treat? 
	- YES, the bowel is further away now. The reported dosimetrics are now the worst case scenarios.

4) Lung SBRT: 50 Gy in 5 Fx with 5cm respiratory motion
	- Re-sim with abdominal compression. 
	- Cyberknife with real-time tracking is much superior to an ITV. 
	- What is the latency in Cyberknife? $\rightarrow$ tracking and training on 4DCT for CK. 



## 14 Jeopardy { #jeopardy }
What is the effect of motion in blurring targets?
- Partial volume effect.

Type of planning that takes into account changes?
- Robust planning

Physical uncertainty based on imaging, anatomy, and modeling? 
- Range uncertainty

Whether adaption occurs before or at treatment unit. 
- Offline and online

Gain from adaptive benefit vs. risk? 
- Risk-benefit.

Ethics of access?
- Equity

Risk of reducing coverage for too tight of margin?
- Undercoverage

Adapting before seeing the 
- Predictive modeling. 

CTV estimation
- Van Herk CTV approximation.

Local anatomical deformation. 
- Deformable registration

Target that needs to be anatomically boosted. 
- Biological target volume (BTV)

## 15 ABR-style practice questions { #chapter-practice }

<details><summary>Why review propagated contours before optimizing an adaptive plan?</summary><p>Registration and contour propagation can misrepresent the anatomy of the day. The optimizer uses those contours to evaluate targets and organs.</p></details>

<details><summary>Which workflow changes a plan while the patient remains in the treatment position?</summary><p>Online adaptation.</p></details>

<details><summary>What risk arises when anatomy changes between adaptive imaging and delivery?</summary><p>The geometry used to optimize and approve the plan may no longer represent the anatomy at delivery.</p></details>
