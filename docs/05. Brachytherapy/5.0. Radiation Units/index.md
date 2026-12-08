# 5.0 Radiation Units

<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>

## Original Radiation Units Notes { #detailed-derivations }

<details open>
<summary>Original radiation-units notes</summary>
<h3 id="activity">Activity</h3>
<p>For a single radionuclide decaying without replenishment, the activity equals the decay constant times the number of radioactive nuclei. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup>

</p><div class="arithmatex">\[
Activity {\,} (A) = -\frac{dN}{dt}
= \lambda N 
\tag{1}
\]</div> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup>

Where:<p></p><ul><li>(A) = Activity</li><li>(dN) = number of particles to decay.</li><li>(dt) = over time</li></ul><p>Units of Activity are the following:

</p><div class="arithmatex">\[
\begin{aligned}
1\,\mathrm{Bq} &amp;= 1\, \mathrm{disintegration\,  per\,  second\, }(\mathrm{dps})\\[4pt]
1\,\mathrm{Ci} &amp;= 3.7\times10^{10}\,\mathrm{Bq}
\end{aligned}
\]</div> <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup>
<p></p>
<p>Activity is the rate of nuclear transformations. One becquerel equals one transformation per second. One curie equals 3.7 × 10¹⁰ Bq. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup></p>
<p>Source activity (<span class="arithmatex">\(A\)</span>) decays as an exponential function of time (<span class="arithmatex">\(t\)</span>) and the decay constant (<span class="arithmatex">\(\lambda\)</span>), using Equation 2:  <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></p>

<div class="arithmatex">\[
A(t)=A_0e^{-\lambda t}
\tag{2}
\]</div> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup>

<p>The derivation of Equation (2) from Equation (1) is shown below:

</p><div class="arithmatex">\[
\begin{aligned}
A &amp;= -\frac{dN}{dt} \\
\frac{dN}{dt} &amp;= -\lambda N \\
\frac{dN}{N} &amp;= -\lambda\,dt \\
\int \frac{1}{N}\,dN &amp;= \int -\lambda\,dt \\
\ln N &amp;= -\lambda t + C \\
N(t) &amp;= N_0 e^{-\lambda t} \\
A &amp;= \lambda N \\
A &amp;= \lambda N_0 e^{-\lambda t} \\
A &amp;= A_0 e^{-\lambda t}
\end{aligned}
\tag{3}
\]</div> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup>
<p></p>
<hr/>
<h3 id="exposure">Exposure</h3>
<p>Exposure measures the charge of one sign produced in air per unit mass by photon interactions. Multiplying exposure by the mean energy expended per unit charge gives the collision kerma in air. <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup></p><div class="arithmatex">\[
\begin{aligned}
X &amp;= \frac{dQ}{dm} = \frac{\mathrm{C}}{\mathrm{kg}}
\end{aligned}
\tag{4}
\]</div> <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>

Where:<p></p><ul><li>(X) = exposure</li><li>(dQ) = total charge of one sign produced in air</li><li>(dm) = mass of dry air</li></ul><p>Units of Exposure (X) are the following:

</p><div class="arithmatex">\[
\begin{aligned}1\,\mathrm{C/kg} &amp;= 3.876\times10^{3}\,\mathrm{R} \\[4pt]1\,\mathrm{R} &amp;= 2.58\times10^{-4}\,\mathrm{C/kg} \\[4pt]\,\end{aligned}
\]</div> <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>
<p></p>
<h4 id="to-go-from-activity-a-rightarrow-exposure-x">To go from Activity (<span class="arithmatex">\(A\)</span>) <span class="arithmatex">\(\rightarrow\)</span> Exposure (<span class="arithmatex">\(X\)</span>):</h4>

<div class="arithmatex">\[
X = \frac{\Gamma A \, t}{r^2 }
\tag{5}
\]</div> <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup>

<p>For a point source in free space, exposure rate is proportional to activity and inversely proportional to distance squared. Multiplying by time assumes approximately constant activity over that interval. <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup></p>

The exposure rate <span class="arithmatex">\(\dot{X}\)</span> can be defined as the following:

<div class="arithmatex">\[
\dot{X}=\frac{\Gamma A}{r^2}
\tag{6}
\]</div> <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup>

<p>where <span class="arithmatex">\(\Gamma\)</span> is the exposure rate constant, with units of <span class="arithmatex">\(\frac{\mathrm{R}\cdot\mathrm{cm^2}}{\mathrm{mCi}\cdot\mathrm{hr}}\)</span> or <span class="arithmatex">\(\frac{\mathrm{R}\cdot\mathrm{m^2}}{\mathrm{Ci}\cdot\mathrm{hr}}\)</span>. <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup></p>
<h4 id="to-go-from-exposure-x-rightarrow-air-kerma-k_mathrmair">To go from Exposure (<span class="arithmatex">\(X\)</span>) <span class="arithmatex">\(\rightarrow\)</span> Air collision kerma (<span class="arithmatex">\(K_{\mathrm{col,air}}\)</span>):</h4>

<div class="arithmatex">\[
K_{\mathrm{col,air}}
=
X\left(\frac{W}{e}\right)
\tag{7}
\]</div> <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>

<p>where:

</p><div class="arithmatex">\[
\begin{aligned}
X
&amp;=
\frac{\mathrm{C}}{\mathrm{kg}}
\\[6pt]
\frac{W}{e}
&amp;=
33.97\,\frac{\mathrm{J}}{\mathrm{C}}
\\[6pt]
\end{aligned}
\]</div> <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>
 Substituting in units:

<div class="arithmatex">\[
\begin{aligned}
K_{\mathrm{col,air}}
&amp;=
\left(
\frac{\mathrm{C}}{\mathrm{kg}}
\right)
\left(
\frac{\mathrm{J}}{\mathrm{C}}
\right)
\\[6pt]
&amp;K_{\mathrm{col,air}}=
\frac{\mathrm{J}}{\mathrm{kg}}
\\[6pt]
&amp;K_{\mathrm{col,air}}=
\mathrm{Gy}
\end{aligned}
\]</div> <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>
<p></p>
<p>Finally, using Equation (5) and Equation (7), we are able to go from source activity (<span class="arithmatex">\(A\)</span>) to air collision kerma (<span class="arithmatex">\(K_{\mathrm{col,air}}\)</span>). <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup></p>

<div class="arithmatex">\[
\begin{aligned}
\dot{K}_{\mathrm{col,air}}_{\mathrm{air}}
&amp;=
\dot{X}\left(\frac{W}{e}\right)
\\[6pt]
&amp;=
\dot{X}
\left(
2.58\times10^{-4}\,\frac{\mathrm{C}}{\mathrm{kg}\cdot\mathrm{R}}
\right)
\left(
33.97\,\frac{\mathrm{J}}{\mathrm{C}}
\right)
\\[6pt]
&amp;=
\dot{X}
\left(
8.76\times10^{-3}\,\frac{\mathrm{J}}{\mathrm{kg}\cdot\mathrm{R}}
\right)
\\[6pt]
&amp;=
\dot{X}
\left(
8.76\times10^{-3}\,\frac{\mathrm{Gy}}{\mathrm{R}}
\right)
\\[6pt]
&amp;=
\dot{X}
\left(
0.876\,\frac{\mathrm{cGy}}{\mathrm{R}}
\right)
\\[6pt]
&amp;=
0.876\,\dot{X}
\qquad
(\mathrm{cGy/hr})
\end{aligned}
\tag{8}
\]</div> <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>


<div class="arithmatex">\[
\dot{K}_{\mathrm{col,air}}= 0.876 \dot{X}
\tag{9}
\]</div> <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>

<hr/>
<h3 id="airkermastrength">Air-Kerma Strength</h3>
<p>Air-kerma strength is the air-kerma rate in vacuo, for photons above the specified energy cutoff, multiplied by the square of the measurement distance. Its unit U is equivalent to 1 μGy m² per hour. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup></p><div class="arithmatex">\[
S_K = \dot{K} \times  {d^2}
\tag{10}
\]</div> <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup>

Where:

<div class="arithmatex">\[
\begin{aligned}
\mathrm{Air \, Kerma \, Strength}  = S_K
&amp;=
\mathrm{U}
=
\mu\mathrm{Gy}\cdot\mathrm{m^2}/\mathrm{hr}
=
\mathrm{cGy}\cdot\mathrm{cm^2}/\mathrm{hr}
\\[6pt]
\mathrm{Air \, Kerma \, Rate}  =  \dot{K}_{\mathrm{air}}
&amp;=
\frac{\mathrm{cGy}}{\mathrm{hr}}
\\[6pt]
\mathrm{Distance \, from \, source}  = d
&amp;=
\mathrm{cm}
\end{aligned}
\]</div> <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup>
<p></p>
<h4 id="to-calculate-the-total-reference-air-kerma-trak">To calculate the total reference air kerma  (TRAK):</h4>

<p>TG-59 defines integrated reference air kerma as the sum of air-kerma strength times dwell time over the dwell positions. The product has units of dose times area. <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup></p>
<div class="arithmatex">\[
TRAK = \sum S_k \times t
\tag{11}
\]</div> <sup><a href="#source-6" aria-label="Reference 6">[6]</a></sup>

<h4 id="to-go-from-s_k-rightarrow-dose-rate-dotd">To go from  (<span class="arithmatex">\(S_k\)</span>) <span class="arithmatex">\(\rightarrow\)</span> Dose Rate (<span class="arithmatex">\(\dot{D}\)</span>):</h4>
<p>Air-kerma strength multiplied by the dose-rate constant gives the dose rate in water at the reference point. Away from that point the normalized geometry factor, radial dose function and anisotropy function account for geometry, attenuation and scatter, and angular variation. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup></p>
<div class="arithmatex">\[\dot D(r_0,\theta_0)=S_K\Lambda \tag{12}\]</div> <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup>
<hr/>
<h3 id="piecing-it-all-together">Piecing it all together:</h3>
<p>The exposure-rate constant relates activity to exposure rate in air. The TG-43 dose-rate constant relates air-kerma strength to absorbed dose rate in water at the reference point. <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup><sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup></p>
<h4 id="exposure-rate-gamma-and-dose-rate-lambda-constants-for-common-sources">Exposure-rate constants for common sources</h4>
<table><thead><tr><th>Source</th><th>Exposure-rate constant (R cm² mCi⁻¹ h⁻¹)</th></tr></thead><tbody><tr><td>Cesium-137</td><td>3.26 <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup></td></tr><tr><td>Iodine-125</td><td>1.46 <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup></td></tr><tr><td>Palladium-103</td><td>1.48 <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup></td></tr></tbody></table>
</details>

## 1. Topic { #topic }



## 2. Readings { #readings }

<a download href="/assets/chapter-references/5-0-radiation-units-19d45c.ris">Download reference library (.ris)</a>

1. [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure)
1. [AAPM TG-43U1](https://www.aapm.org/pubs/reports/detail.asp?docid=85)
1. [10 CFR Part 20 definitions and units](https://www.ecfr.gov/current/title-10/chapter-I/part-20/subpart-A)
1. [AAPM Report 229 — High-energy source dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=148)
1. [AAPM TG-138 — Source-strength and dosimetry uncertainty](https://www.aapm.org/pubs/reports/detail.asp?docid=123)
1. [NIST XCOM — Photon cross-section data](https://www.nist.gov/pml/xcom-photon-cross-sections-database)
1. [AAPM MPPG 13.a Part A — Calibration and units](https://www.aapm.org/pubs/mppg/detail.asp?docid=266)



## 4. Study Summary { #study-summary }

- **Related references** See [TG-43U1, source-strength definition and Appendix E](https://www.aapm.org/pubs/reports/detail.asp?docid=85) and [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure). <sup><a href="#source-8" aria-label="Reference 8">[8]</a></sup><sup><a href="#source-9" aria-label="Reference 9">[9]</a></sup>

### 4.1 Quantities and units { #quantities-and-units }

| Quantity | Unit | Meaning |
| --- | --- | --- |
| Activity | Bq | Nuclear transformations per second. One curie equals 3.7 × 10¹⁰ Bq. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup> |
| Exposure | C/kg | Charge produced per mass of air by photons under the exposure definition. The roentgen is a legacy unit. <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup> |
| Kerma | Gy | Kinetic energy transferred to charged particles per unit mass. State the medium, such as air. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup> |
| Absorbed dose | Gy | Energy imparted per unit mass. One Gy equals 100 cGy or 100 rad. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup> |
| Equivalent and effective dose | Sv | Radiation-protection quantities that use weighting factors. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup> |

### 4.2 From source calibration to a plan { #from-source-calibration-to-a-plan }

- **Air-kerma strength, Sₖ:** Air-kerma rate in vacuo multiplied by the square of the distance, with the low-energy cutoff specified by the protocol. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup>
- **Source-strength unit:** 1 U = 1 cGy·cm²/h = 1 μGy·m²/h. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup>
- **Dose-rate constant, Λ:** Converts source strength to reference absorbed dose rate in water for a particular source model. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup>


### 4.3 Calibration quantities and legacy notation { #calibration-quantities-and-legacy-notation }

- **Source strength versus reference dose rate:** The source certificate reports Sₖ. The treatment-planning dataset supplies Λ for the specific source. Their product gives the absorbed dose rate in water at the TG-43 reference point. <sup><a href="#source-7" aria-label="Reference 7">[7]</a></sup>
- **Decay calculation:** For an elapsed interval Δt, multiply the reference value by 2 raised to −Δt divided by the half-life. Use the same time units and a consistent reference time. <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup>
- **Historical notation:** The exposure-rate constant Γ, apparent activity, and mg-radium-equivalent appear in older publications. Identify the quantity and reference convention before comparing numbers across sources. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup>
- **Worked unit check:** 2 Gy = 200 cGy = 200 rad. A value in U cannot be substituted for a dose in Gy or an activity in Bq. <sup><a href="#source-10" aria-label="Reference 10">[10]</a></sup>

---

## 5. Study Resources { #study-resources }

- <a href="/05.%20Brachytherapy/Flashcards/#5.0-cards">Flashcards</a>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=54">IAEA, Radiation Oncology Physics: A Handbook for Teachers and Students, §1.5, PDF p. 54</a></li>
<li id="source-2">Brachytherapy Dosimetry, supplied notes, PDF p. 1</li>
<li id="source-3"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=98">IAEA, Radiation Oncology Physics: A Handbook for Teachers and Students, §2.8, PDF p. 98</a></li>
<li id="source-4"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=496">IAEA, Radiation Oncology Physics: A Handbook for Teachers and Students, §13.2, PDF p. 496</a></li>
<li id="source-5"><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf#page=5">AAPM TG-43U1, §III.A.1, PDF p. 5</a></li>
<li id="source-6"><a href="/assets/brachy-readings/week-1-tg-59-hdr-brachytherapy-treatment-delivery.pdf#page=6">AAPM TG-59, integrated reference air kerma, PDF p. 6</a></li>
<li id="source-7"><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf#page=5">AAPM TG-43U1, §III.A, PDF pp. 5–7</a></li>
<li id="source-8"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">TG-43U1, air kerma strength and Appendix E</a></li>
<li id="source-9"><a href="https://www.bipm.org/en/publications/si-brochure">BIPM, The International System of Units (SI)</a></li>
<li id="source-10"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=46">IAEA, Radiation Oncology Physics: A Handbook for Teachers and Students, Table 1.1, PDF p. 46</a></li>
</ol>
