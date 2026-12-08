

# TERMA vs. KERMA vs. Dose

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#terma-total-energy-released-per-unit-mass">1 TERMA (Total Energy Released per Unit MAss)</a></li>
<li><a href="#source-figure">1.1 Collision kerma and absorbed dose with depth</a></li>
<li><a href="#kerma-kinetic-energy-released-per-unit-mass">2 KERMA (Kinetic Energy Released per Unit MAss)</a></li>
<li><a href="#dose">3 Dose</a></li>
<li><a href="#summary">4 Summary</a></li>
<li><a href="#chapter-practice">5 ABR-style practice questions</a></li>
</ol>



<p><img alt="Relationship between TERMA, KERMA and Dose" src="TermaKermaDose_Example.jpg"/></p>


## 1 TERMA (Total Energy Released per Unit MAss) { #terma-total-energy-released-per-unit-mass }
<p><strong>Definition:</strong> TERMA is the total energy transferred from indirectly ionizing radiation (e.g., photons or neutrons) to all charged secondary particles in a unit mass.</p>
<div class="arithmatex">\[  
\boxed{\mathrm{TERMA}=K_{\mathrm{total}}+E_{\mathrm{Bremsstrahlung}}}  
\tag{1}  
\]</div>
<p>where:
- <strong>TERMA</strong> = Total Energy Released per Unit MAss
- <span class="arithmatex">\(K_{\mathrm{total}}\)</span> = Total kerma
- <span class="arithmatex">\(E_{\mathrm{Bremsstrahlung}}\)</span> = Energy lost to radiative processes (bremsstrahlung)</p>
<hr/>




<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.1 Collision kerma and absorbed dose with depth</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=97">IAEA, Radiation Oncology Physics, FIG. 2.3, PDF p. 97</a></figcaption><a href="/assets/chapter-figures/figure-24.webp"><img src="/assets/chapter-figures/figure-24.webp" loading="lazy" alt="Collision kerma and absorbed dose with depth"></a></figure>

## 2 KERMA (Kinetic Energy Released per Unit MAss) { #kerma-kinetic-energy-released-per-unit-mass }
<p><strong>Definition:</strong> KERMA is the kinetic energy transferred from indirectly ionizing radiation to charged particles per unit mass.</p>
<p>Equivalently, $$<br/>
\boxed{K_{\mathrm{total}}= \mathrm{TERMA} - E_{\mathrm{Bremsstrahlung}}<br/>
}
\tag{2}</p>
<p>$$</p>
<p>KERMA consists of two components:</p>
<div class="arithmatex">\[  
\boxed{  
K_{\mathrm{total}} = 
K_{\mathrm{col}}  
+  
K_{\mathrm{rad}}  
}  
\tag{3}
\]</div>
<p>where
$$<br/>
{<br/>
K_{\mathrm{rad}} = \text{Energy lost to radiative interaction i.e. Bremsstrahlung}<br/>
}<br/>
\tag{4}<br/>
$$
 and $$ {<br/>
K_{\mathrm{col}} = \text{Energy lost through collisional interactions (ionization and excitation, NOT Bremstrahlung)}<br/>
}
\tag{5}<br/>
$$</p>
<hr/>


## 3 Dose { #dose }
<p><strong>Definition:</strong> Dose is the energy <strong>actually absorbed locally</strong> by the medium:</p>
<div class="arithmatex">\[  
D=\frac{d\varepsilon}{dm}  
\tag{6}  
\]</div>
<p>where</p>
<ul>
<li><span class="arithmatex">\(D\)</span> = absorbed dose</li>
<li><span class="arithmatex">\(d\varepsilon\)</span> = mean energy imparted</li>
<li><span class="arithmatex">\(dm\)</span> = mass</li>
</ul>
<p>Under <strong>charged particle equilibrium (CPE)</strong>
$$<br/>
\boxed{<br/>
D = K_{\mathrm{col}}<br/>
}<br/>
\tag{7}<br/>
$$
because the energy carried into a volume by charged particles equals the energy carried out.</p>
<p>![[Pasted image 20260628205143.png]]</p>
<hr/>


## 4 Summary { #summary }
<table>
<thead>
<tr>
<th>Quantity</th>
<th>What it Represents</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>TERMA</strong></td>
<td>Total energy transferred from photons to charged particles</td>
</tr>
<tr>
<td><strong>KERMA</strong></td>
<td>Kinetic energy transferred to charged particles</td>
</tr>
<tr>
<td><strong>Radiative Kerma (<span class="arithmatex">\(K_{\mathrm{rad}}\)</span>)</strong></td>
<td>Portion of KERMA lost as bremsstrahlung.</td>
</tr>
<tr>
<td><strong>Collisional Kerma (<span class="arithmatex">\(K_{\mathrm{col}}\)</span>)</strong></td>
<td>Portion of KERMA deposited through ionization and excitation.</td>
</tr>
<tr>
<td><strong>Dose (<span class="arithmatex">\(D\)</span>)</strong></td>
<td>Energy actually absorbed locally in the medium</td>
</tr>
</tbody>
</table>
<div class="admonition tip">
<p class="admonition-title">ABR Pearl</p>
<p>For megavoltage photon beams:</p>
<div class="arithmatex">\[
\boxed{
\mathrm{TERMA}
&gt;
K_{\mathrm{total}}
&gt;
K_{\mathrm{col}}
\approx D
\qquad (\text{under CPE})
}
\]</div>
<p><strong>High-yield relationship:</strong></p>
<p>TERMA &gt; Total KERMA &gt; Collisional KERMA ≈ Dose (under CPE).---</p>
</div>

## 5 ABR-style practice questions { #chapter-practice }

<details><summary>Why can collision kerma exceed dose near the entrance of a megavoltage photon beam?</summary><p>Photons transfer energy to electrons locally, but some electrons carry it deeper before depositing it.</p></details>

<details><summary>Which quantity describes initial kinetic energy transferred to charged particles per unit mass?</summary><p>Kerma.</p></details>

<details><summary>Under charged-particle equilibrium, which component of kerma equals absorbed dose?</summary><p>Collision kerma. Energy carried into the volume by charged particles balances energy carried out.</p></details>
