# 5.0 Radiation Units

<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>

## Original Radiation Units Notes { #detailed-derivations }

<details open>
<summary>Original radiation-units notes</summary>
<h3 id="activity">Activity</h3>
<p>Activity (<span class="arithmatex">\(A\)</span>) represents the number of particles (<span class="arithmatex">\(dN\)</span>) which decay over time (<span class="arithmatex">\(dt\)</span>) for a given radioactive source:

</p><div class="arithmatex">\[
Activity {\,} (A) = -\frac{dN}{dt}
= \lambda N 
\tag{1}
\]</div>

Where:<p></p><ul><li>(A) = Activity</li><li>(dN) = number of particles to decay.</li><li>(dt) = over time</li></ul><p>Units of Activity are the following:

</p><div class="arithmatex">\[
\begin{aligned}
1\,\mathrm{Bq} &amp;= 1\, \mathrm{disintegration\,  per\,  second\, }(\mathrm{dps})\\[4pt]
1\,\mathrm{Ci} &amp;= 3.7\times10^{10}\,\mathrm{Bq} \\[4pt]
1\,\mathrm{mg\,Ra\,eq} &amp;= 8.25\,\mathrm{mCi} \\[4pt]
&amp;= 3.05\times10^{8}\,\mathrm{Bq}
\end{aligned}
\]</div>
<p></p>
<blockquote>
<p>The <strong>SI unit</strong> of activity is the <strong>becquerel (Bq)</strong>. The <strong>curie (Ci)</strong> is still widely used in nuclear medicine and brachytherapy in the United States. <strong>Milligram radium equivalent (mg Ra eq)</strong> is a <strong>historical brachytherapy unit</strong> that has largely been replaced by <strong>air-kerma strength (<span class="arithmatex">\(S_K\)</span>)</strong> in modern dosimetry (TG-43).
</p>
</blockquote>
<p>Source activity (<span class="arithmatex">\(A\)</span>) decays as an exponential function of time (<span class="arithmatex">\(t\)</span>) and the decay constant (<span class="arithmatex">\(\lambda\)</span>), using Equation 2: </p>

<div class="arithmatex">\[
A(t)=A_0e^{-\lambda t}
\tag{2}
\]</div>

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
\]</div>
<p></p>
<hr/>
<h3 id="exposure">Exposure</h3>
<p id="exposure-x-describes-the-electric-charge-dq-per-mass-in-dry-air-dm">Exposure (<span class="arithmatex">\(X\)</span>) describes the electric charge (<span class="arithmatex">\(dQ\)</span>) per mass in dry air (<span class="arithmatex">\(dm\)</span>):

</p><div class="arithmatex">\[
\begin{aligned}
X &amp;= \frac{dQ}{dm} = \frac{\mathrm{C}}{\mathrm{kg}}
\end{aligned}
\tag{4}
\]</div>

Where:<p></p><ul><li>(X) = exposure</li><li>(dQ) = total charge of one sign produced in air</li><li>(dm) = mass of dry air</li></ul><p>Units of Exposure (X) are the following:

</p><div class="arithmatex">\[
\begin{aligned}1\,\mathrm{C/kg} &amp;= 3.876\times10^{3}\,\mathrm{R} \\[4pt]1\,\mathrm{R} &amp;= 2.58\times10^{-4}\,\mathrm{C/kg} \\[4pt]\,\end{aligned}
\]</div>
<p></p>
<h4 id="to-go-from-activity-a-rightarrow-exposure-x">To go from Activity (<span class="arithmatex">\(A\)</span>) <span class="arithmatex">\(\rightarrow\)</span> Exposure (<span class="arithmatex">\(X\)</span>):</h4>

<div class="arithmatex">\[
X = \frac{\Gamma A \, t}{r^2 }
\tag{5}
\]</div>

And exposure rate <span class="arithmatex">\(\dot{X}\)</span> can be defined as the following:

<div class="arithmatex">\[
\dot{X}=\frac{\Gamma A}{r^2}
\tag{6}
\]</div>

<p>where <span class="arithmatex">\(\Gamma\)</span> is the exposure rate constant, with units of <span class="arithmatex">\(\frac{\mathrm{R}\cdot\mathrm{cm^2}}{\mathrm{mCi}\cdot\mathrm{hr}}\)</span> or <span class="arithmatex">\(\frac{\mathrm{R}\cdot\mathrm{m^2}}{\mathrm{Ci}\cdot\mathrm{hr}}\)</span>.</p>
<h4 id="to-go-from-exposure-x-rightarrow-air-kerma-k_mathrmair">To go from Exposure (<span class="arithmatex">\(X\)</span>) <span class="arithmatex">\(\rightarrow\)</span> Air KERMA (<span class="arithmatex">\(K_{\mathrm{air}}\)</span>):</h4>

<div class="arithmatex">\[
K_{\mathrm{air}}
=
X\left(\frac{W}{e}\right)
\tag{7}
\]</div>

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
\]</div>
 Substituting in units:

<div class="arithmatex">\[
\begin{aligned}
K_{\mathrm{air}}
&amp;=
\left(
\frac{\mathrm{C}}{\mathrm{kg}}
\right)
\left(
\frac{\mathrm{J}}{\mathrm{C}}
\right)
\\[6pt]
&amp;K_{\mathrm{air}}=
\frac{\mathrm{J}}{\mathrm{kg}}
\\[6pt]
&amp;K_{\mathrm{air}}=
\mathrm{Gy}
\end{aligned}
\]</div>
<p></p>
<p>Finally, using Equation (5) and Equation (7), we are able to go from source activity (<span class="arithmatex">\(A\)</span>) to air KERMA (<span class="arithmatex">\(K_{\mathrm{air}}\)</span>).</p>

<div class="arithmatex">\[
\begin{aligned}
\dot{K}_{\mathrm{air}}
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
\]</div>


<div class="arithmatex">\[
\dot{K}= 0.876 \dot{X}
\tag{9}
\]</div>

<hr/>
<h3 id="airkermastrength">Air-Kerma Strength</h3>
<p>TG-43 using the convention of <strong>Air Kerma Strength (<span class="arithmatex">\(S_K\)</span>)</strong> to describe the source strength, rather than activity. 

</p><div class="arithmatex">\[
S_K = \dot{K} \times  {d^2}
\tag{10}
\]</div>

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
\mathrm{Kerma \, Dose \, Rate}  =  \dot{K}_{\mathrm{air}}
&amp;=
\frac{\mathrm{cGy}}{\mathrm{hr}}
\\[6pt]
\mathrm{Distance \, from \, source}  = d
&amp;=
\mathrm{cm}
\end{aligned}
\]</div>
<p></p>
<h4 id="to-calculate-the-total-reference-air-kerma-trak">To calculate the total reference air kerma  (TRAK):</h4>

<div class="arithmatex">\[
TRAK = \sum S_k \times t
\tag{11}
\]</div>

<h4 id="to-go-from-s_k-rightarrow-dose-rate-dotd">To go from  (<span class="arithmatex">\(S_k\)</span>) <span class="arithmatex">\(\rightarrow\)</span> Dose Rate (<span class="arithmatex">\(\dot{D}\)</span>):</h4>
<p>
</p><div class="arithmatex">\[
\dot{D} = S_k \times \Lambda = \dot{K} \frac{\mu_{en}}{\rho}
\tag{12}
\]</div>
Where:

<div class="arithmatex">\[
\begin{aligned}
\mathrm{Dose \, Rate \, to \, Water}
= \dot{D}
&amp;=
\frac{\mathrm{cGy}}{\mathrm{hr}}
\\[6pt]
\mathrm{Air \, Kerma \, Strength}
= S_K
&amp;=
\mathrm{U}
=
\mu\mathrm{Gy}\cdot\mathrm{m^2}/\mathrm{hr}
=
\mathrm{cGy}\cdot\mathrm{cm^2}/\mathrm{hr}
\\[6pt]
\mathrm{Dose \, Rate \, Constant}
= \Lambda
&amp;=
\frac{\mathrm{cGy/hr}}{\mathrm{U}}
\\[6pt]
\mathrm{Air \, Kerma \, Rate}
= \dot{K}_{\mathrm{air}}
&amp;=
\frac{\mathrm{cGy}}{\mathrm{hr}}
\\[6pt]
\mathrm{Mass \, Energy\text{-}Absorption \, Coefficient}
\frac{\mu_{\mathrm{en}}}{\rho}
&amp;=
\frac{\mathrm{cm^2}}{\mathrm{g}}
\end{aligned}
\]</div>
<p></p>
<hr/>
<h3 id="piecing-it-all-together">Piecing it all together:</h3>
<h4 id="overarching-connections-to-remember">Overarching connections to remember:</h4>
<p>
</p><div class="arithmatex">\[
\boxed{
A
\;\xrightarrow{\Gamma}\;
\dot{X}
\;\xrightarrow{W/e}\;
\dot{K}_{\mathrm{air}}
\;\xrightarrow{\times d^2}\;
S_K
\;\xrightarrow{\Lambda}\;
\dot{D}_{\mathrm{water}}
}
\]</div>
<p></p>
<ol>
<li>Activity to exposure rate (6): <span class="arithmatex">\(\dot X=\Gamma A/r^2\)</span></li>
<li>Exposure rate to air-kerma rate (9): <span class="arithmatex">\(\dot K=0.876\,\dot X\)</span> for R/h and cGy/h.</li>
<li>Air-kerma rate to source strength (10): <span class="arithmatex">\(S_K=\dot K\,d^2\)</span></li>
<li>Source strength to reference dose rate (12): <span class="arithmatex">\(\dot D=\Lambda S_K\)</span></li>
</ol>
<h4 id="table-of-radiation-constants-to-know">Table of Radiation Constants  to Know:</h4>
<table>
<thead>
<tr>
<th>Constant</th>
<th>Converts</th>
<th>Equation</th>
<th>Units</th>
<th>Depends mainly on</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Exposure rate constant</strong> (<span class="arithmatex">\(\Gamma\)</span>)</td>
<td>Activity <span class="arithmatex">\(\rightarrow\)</span> Exposure rate</td>
<td><span class="arithmatex">\(\displaystyle \dot{X}=\frac{\Gamma A}{r^2}\)</span></td>
<td><span class="arithmatex">\(\displaystyle \frac{\mathrm{R}\cdot\mathrm{cm^2}}{\mathrm{mCi}\cdot\mathrm{hr}}\)</span> or <span class="arithmatex">\(\displaystyle \frac{\mathrm{R}\cdot\mathrm{m^2}}{\mathrm{Ci}\cdot\mathrm{hr}}\)</span></td>
<td>Radionuclide photon energies, photon yield, source encapsulation, and self-attenuation</td>
</tr>
<tr>
<td><strong>Mean ionization energy</strong> (<span class="arithmatex">\(W/e\)</span>)</td>
<td>Exposure rate <span class="arithmatex">\(\rightarrow\)</span> Air kerma rate</td>
<td><span class="arithmatex">\(\displaystyle \dot{K}_{\mathrm{air}}=\dot{X}\left(\frac{W}{e}\right)\)</span></td>
<td><span class="arithmatex">\(\displaystyle \frac{W}{e}=33.97\,\mathrm{J/C}\)</span>, equivalently <span class="arithmatex">\(0.876\,\mathrm{cGy/R}\)</span></td>
<td>Physical constant for dry air</td>
</tr>
<tr>
<td><strong>Air Kerma Strength</strong> (<span class="arithmatex">\(S_K\)</span>)</td>
<td>Air kerma rate <span class="arithmatex">\(\rightarrow\)</span> Air kerma strength</td>
<td><span class="arithmatex">\(\displaystyle S_K=\dot{K}_{\mathrm{air}}\,d^2\)</span></td>
<td><span class="arithmatex">\(\mathrm{U}=\mu\mathrm{Gy}\cdot\mathrm{m^2}/\mathrm{hr}=\mathrm{cGy}\cdot\mathrm{cm^2}/\mathrm{hr}\)</span></td>
<td>Measured source output in free space (independent of distance after multiplying by <span class="arithmatex">\(d^2\)</span>)</td>
</tr>
<tr>
<td><strong>Dose rate constant</strong> (<span class="arithmatex">\(\Lambda\)</span>)</td>
<td>Air-kerma strength <span class="arithmatex">\(\rightarrow\)</span> Dose rate to water</td>
<td><span class="arithmatex">\(\displaystyle \dot{D}(r_0,\theta_0)=\Lambda S_K\)</span></td>
<td><span class="arithmatex">\(\displaystyle \frac{\mathrm{cGy/hr}}{\mathrm{U}}\)</span></td>
<td>Radionuclide, source geometry, encapsulation, attenuation, and scatter in water</td>
</tr>
</tbody>
</table>
<h4 id="exposure-rate-gamma-and-dose-rate-lambda-constants-for-common-sources">Exposure Rate (<span class="arithmatex">\(\Gamma\)</span>) and Dose Rate (<span class="arithmatex">\(\Lambda\)</span>) Constants for Common Sources:</h4>
<table>
<thead>
<tr>
<th>Source</th>
<th>Primary Application</th>
<th>Main Decay Particle</th>
<th style="text-align: right;">Mean Decay Energy (MeV)</th>
<th style="text-align: right;">Half-Life</th>
<th style="text-align: right;">Exposure Rate Constant (<span class="arithmatex">\(\Gamma\)</span>)</th>
<th style="text-align: right;">Dose Rate Constant (<span class="arithmatex">\(\Lambda\)</span>)</th>
</tr>
</thead>
<tbody>
<tr>
<td>Ra-226</td>
<td>Historical brachytherapy</td>
<td><span class="arithmatex">\(\gamma\)</span></td>
<td style="text-align: right;">4.87</td>
<td style="text-align: right;">1600 y</td>
<td style="text-align: right;"><span class="arithmatex">\(\approx8.25\;\frac{\mathrm{R\cdot cm^2}}{\mathrm{mCi\cdot hr}}\)</span></td>
<td style="text-align: right;">N/A (historical)</td>
</tr>
<tr>
<td>Cs-137</td>
<td>Blood irradiator</td>
<td><span class="arithmatex">\(\gamma\)</span></td>
<td style="text-align: right;">0.662</td>
<td style="text-align: right;">30.17 y</td>
<td style="text-align: right;"><span class="arithmatex">\(\approx3.3\;\frac{\mathrm{R\cdot cm^2}}{\mathrm{mCi\cdot hr}}\)</span></td>
<td style="text-align: right;"><span class="arithmatex">\(\approx1.05\;\frac{\mathrm{cGy/hr}}{\mathrm{U}}\)</span></td>
</tr>
<tr>
<td>Co-60</td>
<td>Gamma Knife (18-21 Gy @ 50% IDL)</td>
<td><span class="arithmatex">\(\gamma\)</span></td>
<td style="text-align: right;">2.50</td>
<td style="text-align: right;">5.27 y</td>
<td style="text-align: right;"><span class="arithmatex">\(\approx13.2\;\frac{\mathrm{R\cdot cm^2}}{\mathrm{mCi\cdot hr}}\)</span></td>
<td style="text-align: right;"><span class="arithmatex">\(\approx1.08\;\frac{\mathrm{cGy/hr}}{\mathrm{U}}\)</span></td>
</tr>
<tr>
<td>==Ir-192==</td>
<td>==HDR brachytherapy (10 Ci source)==</td>
<td>==<span class="arithmatex">\(\gamma\)</span>==</td>
<td style="text-align: right;">==0.38==</td>
<td style="text-align: right;">==73.8 d==</td>
<td style="text-align: right;">==<span class="arithmatex">\(\approx4.69\;\frac{\mathrm{R\cdot cm^2}}{\mathrm{mCi\cdot hr}}\)</span>==</td>
<td style="text-align: right;">==<span class="arithmatex">\(\approx1.11\;\frac{\mathrm{cGy/hr}}{\mathrm{U}}\)</span>==</td>
</tr>
<tr>
<td>I-125</td>
<td>Permanent prostate  (145 Gy) &amp; eye plaque brachytherapy (85 Gy to 0.5mm)</td>
<td><span class="arithmatex">\(\gamma\)</span></td>
<td style="text-align: right;">0.028</td>
<td style="text-align: right;">59.4 d</td>
<td style="text-align: right;"><span class="arithmatex">\(\approx1.46\;\frac{\mathrm{R\cdot cm^2}}{\mathrm{mCi\cdot hr}}\)</span></td>
<td style="text-align: right;"><span class="arithmatex">\(\approx0.98\;\frac{\mathrm{cGy/hr}}{\mathrm{U}}\)</span></td>
</tr>
<tr>
<td>Pd-103</td>
<td>Permanent prostate brachytherapy (125 Gy)</td>
<td><span class="arithmatex">\(\gamma\)</span></td>
<td style="text-align: right;">0.021</td>
<td style="text-align: right;">17.0 d</td>
<td style="text-align: right;"><span class="arithmatex">\(\approx1.48\;\frac{\mathrm{R\cdot cm^2}}{\mathrm{mCi\cdot hr}}\)</span></td>
<td style="text-align: right;"><span class="arithmatex">\(\approx0.69\;\frac{\mathrm{cGy/hr}}{\mathrm{U}}\)</span></td>
</tr>
<tr>
<td>Cs-131</td>
<td>Permanent prostate (115 Gy) &amp; brain brachytherapy (Gamma Tile)</td>
<td><span class="arithmatex">\(\gamma\)</span></td>
<td style="text-align: right;">0.030</td>
<td style="text-align: right;">9.69 d</td>
<td style="text-align: right;"><span class="arithmatex">\(\approx3.0\;\frac{\mathrm{R\cdot cm^2}}{\mathrm{mCi\cdot hr}}\)</span></td>
<td style="text-align: right;"><span class="arithmatex">\(\approx1.05\;\frac{\mathrm{cGy/hr}}{\mathrm{U}}\)</span></td>
</tr>
<tr>
<td>Ra-223</td>
<td>Bone metastases (Xofigo®) (1.5 uCi/kg)</td>
<td><span class="arithmatex">\(\alpha\)</span></td>
<td style="text-align: right;">5.7</td>
<td style="text-align: right;">11.4 d</td>
<td style="text-align: right;">N/A</td>
<td style="text-align: right;">N/A</td>
</tr>
<tr>
<td>I-131</td>
<td>Thyroid ablation &amp; hyperthyroidism (30-200 mCi)</td>
<td><span class="arithmatex">\(\beta + \gamma\)</span></td>
<td style="text-align: right;">0.61</td>
<td style="text-align: right;">8.02 d</td>
<td style="text-align: right;"><span class="arithmatex">\(\approx2.2\;\frac{\mathrm{R\cdot cm^2}}{\mathrm{mCi\cdot hr}}\)</span></td>
<td style="text-align: right;">N/A</td>
</tr>
<tr>
<td>Y-90</td>
<td><strong>Liver radioembolization (SIRT/TARE)</strong> (70-80 Gy)</td>
<td><span class="arithmatex">\(\beta\)</span></td>
<td style="text-align: right;">0.934</td>
<td style="text-align: right;">64.1 h</td>
<td style="text-align: right;"><span class="arithmatex">\(\approx0\)</span> (pure <span class="arithmatex">\(\beta\)</span> emitter)</td>
<td style="text-align: right;">N/A</td>
</tr>
<tr>
<td>Lu-177</td>
<td>PSMA &amp; NET therapy (200 mCi)</td>
<td><span class="arithmatex">\(\beta\)</span></td>
<td style="text-align: right;">0.149</td>
<td style="text-align: right;">6.65 d</td>
<td style="text-align: right;"><span class="arithmatex">\(\approx0.35\;\frac{\mathrm{R\cdot cm^2}}{\mathrm{mCi\cdot hr}}\)</span></td>
<td style="text-align: right;">N/A</td>
</tr>
<tr>
<td></td>
<td></td>
<td></td>
<td style="text-align: right;"></td>
<td style="text-align: right;"></td>
<td style="text-align: right;"></td>
<td style="text-align: right;"></td>
</tr>
</tbody>
</table>
</details>

## 1. Topic { #topic }

- Distinguish activity, air kerma, source strength, absorbed dose, and radiation protection quantities.

## 2. Readings { #readings }

1. [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure)
1. [AAPM TG-43U1](https://www.aapm.org/pubs/reports/detail.asp?docid=85)
1. [10 CFR Part 20 definitions and units](https://www.ecfr.gov/current/title-10/chapter-I/part-20/subpart-A)
1. [AAPM Report 229 — High-energy source dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=148)
1. [AAPM TG-138 — Source-strength and dosimetry uncertainty](https://www.aapm.org/pubs/reports/detail.asp?docid=123)
1. [NIST XCOM — Photon cross-section data](https://www.nist.gov/pml/xcom-photon-cross-sections-database)
1. [AAPM MPPG 13.a Part A — Calibration and units](https://www.aapm.org/pubs/mppg/detail.asp?docid=266)

## 3. Suggested Practicum: { #practice }

1. Use the schedule’s TG-43 calculation exercise to label the input and output units for a 1D and 2D calculation.
1. Keep the activity and source-strength values separate. Convert the final dose rate and dwell time to a consistent dose unit.

## 4. Study Summary { #study-summary }

- **Related references** See [TG-43U1, source-strength definition and Appendix E](https://www.aapm.org/pubs/reports/detail.asp?docid=85) and [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure).

### 4.1 Quantities and units { #quantities-and-units }

| Quantity | Unit | Meaning |
| --- | --- | --- |
| Activity | Bq | Nuclear transformations per second. One curie equals 3.7 × 10¹⁰ Bq. |
| Exposure | C/kg | Charge produced per mass of air by photons under the exposure definition. The roentgen is a legacy unit. |
| Kerma | Gy | Kinetic energy transferred to charged particles per unit mass. State the medium, such as air. |
| Absorbed dose | Gy | Energy imparted per unit mass. One Gy equals 100 cGy or 100 rad. |
| Equivalent and effective dose | Sv | Radiation-protection quantities that use weighting factors. |

### 4.2 From source calibration to a plan { #from-source-calibration-to-a-plan }

- **Air-kerma strength, Sₖ:** Air-kerma rate in vacuo multiplied by the square of the distance, with the low-energy cutoff specified by the protocol.
- **Source-strength unit:** 1 U = 1 cGy·cm²/h = 1 μGy·m²/h.
- **Dose-rate constant, Λ:** Converts source strength to reference absorbed dose rate in water for a particular source model.
- **Exam check:** Bq describes a rate of transformations. U characterizes radiation output from a source. Gy describes dose or kerma, depending on the quantity named.

### 4.3 Calibration quantities and legacy notation { #calibration-quantities-and-legacy-notation }

- **Source strength versus reference dose rate:** The source certificate reports Sₖ. The treatment-planning dataset supplies Λ for the specific source. Their product gives the absorbed dose rate in water at the TG-43 reference point.
- **Decay calculation:** For an elapsed interval Δt, multiply the reference value by 2 raised to −Δt divided by the half-life. Use the same time units and a consistent reference time.
- **Historical notation:** The exposure-rate constant Γ, apparent activity, and mg-radium-equivalent appear in older publications. Identify the quantity and reference convention before comparing numbers across sources.
- **Worked unit check:** 2 Gy = 200 cGy = 200 rad. A value in U cannot be substituted for a dose in Gy or an activity in Bq.

---

## 5. Study Resources { #study-resources }

- <a href="/05.%20Brachytherapy/Flashcards/#5.0-cards">Flashcards</a>
- <a href="/05.%20Brachytherapy/Flashcards/#5.0-questions">ABR Part 2 Question Bank</a>

## ABR-style practice questions { #questions-for-understanding }

<div data-prompt><p><strong>1. What does a becquerel count, and over what interval?</strong></p><details><summary>Show answer and source</summary><p>One nuclear disintegration per second. The becquerel measures source activity.</p><figure class="chapter-figure"><figcaption><a href="https://drive.google.com/file/d/1pAJ277RzpBZp7npF7VK5PZrxoLuG3PXb/view?usp=drivesdk">Megan’s Brachytherapy Dosimetry notes, PDF p. 1</a> · <a href="/assets/brachy-study/review/5-0-1.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-0-1.png"><img loading="lazy" src="/assets/brachy-study/review/5-0-1.png" alt="Source excerpt from Megan’s Brachytherapy Dosimetry notes, PDF p. 1"></a></figure></details></div>

<div data-prompt><p><strong>2. How would you express one curie in becquerels?</strong></p><details><summary>Show answer and source</summary><p>One curie equals 3.7 × 10¹⁰ Bq, or 37 GBq.</p><figure class="chapter-figure"><figcaption><a href="https://drive.google.com/file/d/1pAJ277RzpBZp7npF7VK5PZrxoLuG3PXb/view?usp=drivesdk">Megan’s Brachytherapy Dosimetry notes, PDF p. 1</a> · <a href="/assets/brachy-study/review/5-0-2.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-0-2.png"><img loading="lazy" src="/assets/brachy-study/review/5-0-2.png" alt="Source excerpt from Megan’s Brachytherapy Dosimetry notes, PDF p. 1"></a></figure></details></div>

<div data-prompt><p><strong>3. Which distance correction converts the in-vacuo air-kerma rate into air-kerma strength in the TG-43U1 definition?</strong></p><details><summary>Show answer and source</summary><p>Multiply the air-kerma rate for photons above the specified energy cutoff by the square of the source-to-measurement distance.</p><figure class="chapter-figure"><figcaption><a href="https://drive.google.com/file/d/1pAJ277RzpBZp7npF7VK5PZrxoLuG3PXb/view?usp=drivesdk">Megan’s Brachytherapy Dosimetry notes, PDF p. 1</a> · <a href="/assets/brachy-study/review/5-0-3.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-0-3.png"><img loading="lazy" src="/assets/brachy-study/review/5-0-3.png" alt="Source excerpt from Megan’s Brachytherapy Dosimetry notes, PDF p. 1"></a></figure></details></div>
