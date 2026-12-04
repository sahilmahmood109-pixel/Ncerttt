import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "The standard electrode potential ( $\\mathrm{E}^{\\circ }$ ) for the half-cell reaction $\\mathrm{Fe}^{3+}+\\mathrm{e}^{-}\\rightarrow \\mathrm{Fe}^{2+}$ at 298 K is (Given : $\\mathrm{E}^{\\circ }(\\mathrm{Fe}^{3+}/\\mathrm{Fe})=-0.04\\ \\mathrm{V}$ and $\\mathrm{E}^{\\circ }(\\mathrm{Fe}^{2+}/\\mathrm{Fe})=-0.44\\ \\mathrm{V}$ at 298 K )",
    [
      "+0.92 V",
      "+0.40 V",
      "+0.76 V",
      "-0.48 V"
    ],
    3,
    "RE-NEET 2026 · Electrochemical Series Cell And Their Emf",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fpof/71e1cda1-1882-416e-89b3-e81bc6e45155/54a894f0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fpog.png]]\n\n$\\Delta \\mathrm{G}^{\\circ }\\mathrm{Fe}^{3+}/\\mathrm{Fe}=\\Delta \\mathrm{G}^{\\circ }\\mathrm{Fe}^{3+}/\\mathrm{Fe}^{2+}+\\Delta \\mathrm{G}^{\\circ }\\mathrm{Fe}^{2+}/\\mathrm{Fe}$\n$-\\mathrm{nFE}\\mathrm{E}^{\\circ }=-\\mathrm{nFE}\\mathrm{E}^{\\circ }+-\\mathrm{nFE}\\ \\mathrm{F}^{\\circ }$\n$-3\\ \\mathrm{F}(-0.04)=-1\\mathrm{FE}^{\\circ }+2\\ \\mathrm{F}(0.44)$\n$3\\ \\mathrm{F}(0.04)=-\\mathrm{Fe}^{\\circ }+0.88\\ \\mathrm{F}$\n$0.12=-\\mathrm{E}^{\\circ }+0.88$\n$0.12-0.88=-\\mathrm{E}^{\\circ }$\n$-0.76=-\\mathrm{E}^{\\circ }$\n$\\mathrm{E}^{\\circ }=0.76\\ \\mathrm{V}$"
  ],
  [
    "For a salt XY, which is a strong electrolyte, the plot of $\\Lambda _{\\mathrm{m}}$ versus $\\sqrt{\\mathrm{c}}$ has a slope of $-90.0\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-3/2}\\mathrm{L}^{1/2}$ at 298 K . At 0.01 M concentration of $\\mathbf{X}\\mathbf{Y}$, the value of $\\Lambda _{\\mathrm{m}}$ is $145.0\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$. The limiting molar conductivity of $\\mathbf{Y}^{-}$ion $(\\lambda _{\\mathbf{Y}^{-}}^{0}$, in $\\ \\mathrm{S}\\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1})$ at 298 K will be\n(Given : $\\lambda _{\\mathrm{X}^{+}}^{0}=74.0\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$ )",
    [
      "76.0",
      "80.0",
      "100.0",
      "90.0"
    ],
    2,
    "RE-NEET 2026 · Conductance And Electrolysis",
    "$y=mx+c$\n$\\text{ slope }=-90$\n$\\text{ According to }\\lambda _{\\mathrm{m}}=\\lambda _{\\mathrm{m}}^{0}-\\mathrm{A}\\sqrt{\\mathrm{c}}$\n$145=\\lambda _{\\mathrm{m}}^{0}-90\\times 0.1$\n$\\lambda _{\\mathrm{m}}^{\\circ }=154\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$\n$\\lambda _{\\mathrm{m}(\\mathrm{XY})}^{\\circ }=\\lambda _{\\mathrm{X}^{+}}^{\\circ }+\\lambda _{\\mathrm{Y}^{-}}^{\\circ }$\n$154=74+\\lambda _{\\mathrm{Y}^{-}}^{\\circ }$\n$\\lambda _{\\mathrm{Y}^{-}}^{\\circ }=80\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$"
  ],
  [
    "A solution of copper sulphate is electrolysed for 10 minutes with a current of 1.5 amperes. The mass of copper deposited at cathode is :\n(Given : Molar mass of $\\mathrm{Cu}=63\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$;\n$\\ 1\\ \\mathrm{F}=96487\\mathrm{C}\\ \\mathrm{mol}^{-1})$",
    [
      "1.7018 g",
      "0.2938 g",
      "2.4036 g",
      "0.5876 g"
    ],
    2,
    "NEET 2026 · Conductance And Electrolysis",
    "When copper sulphate ($\\mathrm{CuSO}_{4}$) is dissolved in water, it splits into ions as follows:\n$\\mathrm{CuSO}_{4}\\longrightarrow \\mathrm{Cu}^{2+}+\\mathrm{SO}_{4}^{2-}$\nDuring electrolysis, copper ions move towards the cathode (negative electrode) where they gain electrons and get deposited as solid copper metal:\n$\\mathrm{Cu}^{2+}+2e^{-}\\longrightarrow \\mathrm{Cu}(\\mathrm{s})$\nAccording to Faraday’s laws of electrolysis, the mass of a substance deposited is directly proportional to the quantity of charge passed. The mathematical form is:\n$W=\\frac{E\\times I\\times t}{96500}$\nwhere,\n$W$ = mass of substance deposited,\n\n$E$ = electrochemical equivalent (equal to molar mass / number of electrons involved),\n\n$I$ = current in amperes,\n\n$t$ = time in seconds,\n\nand $96500\\ \\mathrm{C}/\\mathrm{mol}$ = 1 Faraday.\nFor copper, one atom needs 2 electrons, so $E=\\frac{63}{2}$.\nNow substituting the given values:\n\n$I=1.5\\ \\mathrm{A}$, $t=10\\times 60=600\\ \\mathrm{s}$\n$W=\\frac{63\\times 1.5\\times 600}{2\\times 96500}$\nSimplifying,\n$W=\\frac{56,700}{193000}=0.2938\\ \\mathrm{g}$\nHence, the mass of copper deposited on the cathode is $0.2938\\ \\mathrm{g}\\approx 0.29\\ \\mathrm{g}$."
  ],
  [
    "Calculate emf of the half cell given below :\n\n$\\mathrm{Pt}(\\ \\mathrm{s})|\\mathrm{H}_{2}(\\ \\mathrm{g},2\\ \\mathrm{atm})|\\mathrm{HCl}(\\mathrm{aq},0.02\\mathrm{M})$\n$\\mathrm{E}_{\\mathrm{H}_{2}/\\mathrm{H}^{+}}^{\\circ }=0\\ \\mathrm{V}$\n\n(Given: $\\frac{2.303RT}{F}=0.059,\\log 2=0.3010$ )",
    [
      "-0.109 V",
      "0.035 V",
      "-0.035 V",
      "0.109 V"
    ],
    4,
    "NEET 2026 · Electrochemical Series Cell And Their Emf",
    "$\\ \\mathrm{H}_{2}(\\ \\mathrm{g})\\longrightarrow 2\\mathrm{H}^{\\oplus }(\\mathrm{aq})+2\\mathrm{e}^{\\ominus }$\n$\\because E=\\mathrm{E}^{\\circ }-\\frac{2.303R\\ \\mathrm{T}}{\\mathrm{nF}}\\log \\frac{[\\mathrm{H}^{+}]^{2}}{\\mathrm{P}_{\\mathrm{H}_{2}}}$\n$[\\mathrm{H}^{+}]=0.02\\mathrm{M}(\\text{ from }\\mathrm{HCl})$\n$P_{\\mathrm{H}_{2}}=2\\ \\mathrm{atm}$\n$\\frac{2.303R\\ \\mathrm{T}}{\\ \\mathrm{F}}=0.059$\n$\\mathrm{E}=0-\\frac{0.059}{2}\\log \\frac{(0.02)^{2}}{2}$\n$=-0.0295\\log (\\frac{0.0004}{2})$\n$\\mathrm{E}=-0.0295\\log (2\\times 10^{-4})$\n$=-0.0295(\\log 2+\\log 10^{-4})$\n$=-0.0295[0.301-4]=0.109\\ \\mathrm{V}$"
  ],
  [
    "If the molar conductivity $(\\Lambda _{\\mathrm{m}})$ of a $0.050\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$ solution of a monobasic weak acid is $90\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$, its extent (degree) of dissociation will be\n[Assume $\\Lambda _{+}^{\\circ }=349.6\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$ and $\\Lambda _{-}^{\\circ }=50.4\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$.]",
    [
      "0.225",
      "0.215",
      "0.115",
      "0.125"
    ],
    1,
    "NEET 2025 · Conductance And Electrolysis",
    "To determine the degree of dissociation (α) of a weak acid, we use the formula:\n$\\alpha =\\frac{\\Lambda _{\\mathrm{m}}}{\\Lambda _{\\mathrm{m}}^{\\circ }}$\nwhere:\n$\\Lambda _{\\mathrm{m}}$ is the molar conductivity of the solution, provided as $90\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$.\n$\\Lambda _{\\mathrm{m}}^{\\circ }$ is the limiting molar conductivity of the acid, calculated as the sum of the limiting molar conductivities of its ions.\nGiven:\n$\\Lambda _{+}^{\\circ }=349.6\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$ (cation)\n$\\Lambda _{-}^{\\circ }=50.4\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$ (anion)\nFirst, calculate $\\Lambda _{\\mathrm{m}}^{\\circ }$:\n$\\Lambda _{\\mathrm{m}}^{\\circ }=\\Lambda _{+}^{\\circ }+\\Lambda _{-}^{\\circ }=349.6+50.4=400\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$\nNext, use the given values to find the degree of dissociation:\n$\\alpha =\\frac{90}{400}=0.225$\nTherefore, the degree of dissociation of the acid is 0.225."
  ],
  [
    "From the following select the one which is not an example of corrosion.",
    [
      "Rusting of iron object",
      "Production of hydrogen by electrolysis of water",
      "Tarnishing of silver",
      "Development of green coating on copper and bronze ornaments"
    ],
    2,
    "NEET 2024 (Re-Examination) · Batteries Fuel Cells And Corrosion",
    "Corrosion slowly coats the surfaces of metallic objects with oxides or other salts of the metal. The rusting of iron, tarnishing of silver, development of green coating on copper and bronze are some of\nthe examples of corrosion.\n$\\cdot$ Production of H${}_{2}$ by electrolysis of water is an example of electrolytic cell."
  ],
  [
    "The standard cell potential of the following cell $\\mathrm{Zn}\\mid \\mathrm{Zn}^{2+}(\\mathrm{aq})\\mid \\mathrm{Fe}^{2+}(\\mathrm{aq})\\mid \\mathrm{Fe}$ is $0.32\\ \\mathrm{V}$. Calculate the standard Gibbs energy change for the reaction:\n$\\mathrm{Zn}(\\mathrm{s})+\\mathrm{Fe}^{2+}(\\mathrm{aq})\\rightarrow \\mathrm{Zn}^{2+}(\\mathrm{aq})+\\mathrm{Fe}(\\mathrm{s})$\n(Given : $1\\ \\mathrm{F}=96487\\mathrm{C}$)",
    [
      "$-61.75\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$",
      "$+5.006\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$",
      "$-5.006\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$",
      "$+61.75\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$"
    ],
    1,
    "NEET 2024 (Re-Examination) · Electrochemical Series Cell And Their Emf",
    "To find the standard Gibbs energy change for the reaction, we can use the relationship between the standard Gibbs free energy change ($\\Delta G^{\\circ }$) and the standard cell potential ($E^{\\circ }$) given by the following equation:\n$\\Delta G^{\\circ }=-nFE^{\\circ }$\nWhere:\n\n• $n$ is the number of moles of electrons transferred in the reaction.\n\n• $F$ is the Faraday constant ($1\\ \\mathrm{F}=96487\\ \\mathrm{C}\\cdot \\mathrm{mol}^{-1}$).\n\n• $E^{\\circ }$ is the standard cell potential.\n\nFrom the given reaction:\n$\\mathrm{Zn}(\\mathrm{s})+\\mathrm{Fe}^{2+}(\\mathrm{aq})\\rightarrow \\mathrm{Zn}^{2+}(\\mathrm{aq})+\\mathrm{Fe}(\\mathrm{s})$\nIt can be observed that $n=2$ because two electrons are transferred from zinc to iron.\nGiven data:\n\n• $E^{\\circ }=0.32\\ \\mathrm{V}$\n\n• $1\\ \\mathrm{F}=96487\\mathrm{C}/\\mathrm{mol}$\n\nNow, substitute the values into the equation:\n$\\Delta G^{\\circ }=-nFE^{\\circ }$\n$\\Delta G^{\\circ }=-2\\times 96487\\ \\mathrm{C}/\\mathrm{mol}\\times 0.32\\ \\mathrm{V}$\nCalculate the value:\n$\\Delta G^{\\circ }=-2\\times 96487\\ \\mathrm{C}/\\mathrm{mol}\\times 0.32\\ \\mathrm{V}$\n$\\Delta G^{\\circ }=-2\\times 30875.84\\ \\mathrm{J}/\\mathrm{mol}$\n$\\Delta G^{\\circ }=-61751.68\\ \\mathrm{J}/\\mathrm{mol}$\nConverting the units to kJ/mol:\n$\\Delta G^{\\circ }=-61.75168\\ \\mathrm{kJ}/\\mathrm{mol}$\nThe closest answer, when rounded to two decimal places, is:\n$\\Delta G^{\\circ }=-61.75\\ \\mathrm{kJ}/\\mathrm{mol}$\nTherefore, the correct option is:\nOption A: $-61.75\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$"
  ],
  [
    "Match List I with List II.\n\n[[TABLE]]\n[[TH]] || List I (Conversion) || || List II (Number of Faraday required)\nA. || 1 mole of H${}_{2}$O to O${}_{2}$ || I. || 3F\nB. || 1 mol of MnO${}_{4}^{-}$ to Mn${}^{2+}$ || II. || 2F\nC. || 1.5 mol of Ca from molten CaCl${}_{2}$ || III. || 1F\nD. || 1 mol of FeO to Fe${}_{2}$O${}_{3}$ || IV. || 5F\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "A-II, B-IV, C-I, D-III",
      "A-III, B-IV, C-I, D-II",
      "A-II, B-III, C-I, D-IV",
      "A-III, B-IV, C-II, D-I"
    ],
    1,
    "NEET 2024 · Conductance And Electrolysis",
    "To answer this question, we need to calculate the number of Faraday's required for each of the reactions in List I.\nReaction A: Conversion of H[[SUB:2]]O to O[[SUB:2]]\nThe reaction for electrolysis of water to produce oxygen can be written as:\n$\\text{2H}_{2}\\text{O (l)}\\rightarrow \\text{O}_{2}\\text{(g)}+4\\text{H}^{+}+4\\text{e}^{-}$\nEach mole of O[[SUB:2]] requires the transfer of 4 moles of electrons. Therefore, to produce 1 mole of O[[SUB:2]], you need 4 Faraday's of charge. However, since the reaction shown in the table suggests the production of only 1 mole, it would require 2 Faraday's. This is because we are dealing with a half reaction in which only 2 moles of electrons are required for every mole of O[[SUB:2]] produced from 1 mole of H[[SUB:2]]O.\nReaction B: Conversion of MnO[[SUB:4]][[SUP:-]] to Mn[[SUP:2+]]\nThe reduction reaction for permanganate to manganese ion is:\n$\\text{MnO}_{4}^{-}+8\\text{H}^{+}+5\\text{e}^{-}\\rightarrow \\text{Mn}^{2+}+4\\text{H}_{2}\\text{O}$\nThis reaction indicates that 5 moles of electrons are involved in the reduction of 1 mole of MnO[[SUB:4]][[SUP:-]] to Mn[[SUP:2+]]. Therefore, 5 Faraday's are required.\nReaction C: Production of 1.5 moles of Ca from molten CaCl[[SUB:2]]\nThe electrolytic production of calcium from its chloride can be illustrated as follows:\n$\\text{Ca}^{2+}+2\\text{e}^{-}\\rightarrow \\text{Ca}$\nEach mole of Ca produced requires 2 Faraday's of electrons considering the transfer of 2 moles of electrons. For 1.5 moles of Ca, the total Faraday's required would be 3 Faraday's, because, 1.5 * 2 = 3F.\nReaction D: Oxidation of FeO to Fe[[SUB:2]]O[[SUB:3]]\nThe reaction can be considered in terms of iron oxidation states:\n$\\text{4FeO}\\rightarrow \\text{2Fe}_{2}\\text{O}_{3}+\\text{O}_{2}+4\\text{e}^{-}$\nEach mole of O[[SUB:2]] requires 2 Faraday's of charge. If the products include 2 moles of Fe[[SUB:2]]O[[SUB:3]] and 1 mole of O[[SUB:2]], thus, only 2 Faraday's will be required for 1 mole of FeO to react (considering FeO as just a part of the full reaction).\nCorrect Matching:\nA-II, B-IV, C-I, D-III\nThe mappings are A-II (2F for H[[SUB:2]]O to O[[SUB:2]]), B-IV (5F for MnO[[SUB:4]][[SUP:-]] to Mn[[SUP:2+]]), C-I (3F for 1.5 mol of Ca from CaCl[[SUB:2]]), and D-III (1F for FeO to Fe[[SUB:2]]O[[SUB:3]]).\nTherefore, the correct answer is Option A:\n\nA-II, B-IV, C-I, D-III."
  ],
  [
    "Mass in grams of copper deposited by passing 9.6487 A current through a voltmeter containing copper sulphate solution for 100 seconds is (Given : Molar mass of $\\mathrm{Cu}:63\\ \\mathrm{g}\\ \\mathrm{mol}^{-1},1\\ \\mathrm{F}=96487\\mathrm{C}$)",
    [
      "3.15 g",
      "0.315 g",
      "31.5 g",
      "0.0315 g"
    ],
    2,
    "NEET 2024 · Conductance And Electrolysis",
    "The mass of copper deposited when passing an electric current through a copper sulphate solution can be calculated using Faraday's laws of electrolysis. The first law states that the amount of a substance deposited or liberated at an electrode during electrolysis is proportional to the amount of electricity (charge) passed through the electrolyte.\nTo find the mass of copper deposited, we use the formula:\n$m=\\frac{M\\times I\\times t}{n\\times F}$\nWhere:\n\n• $m$ is the mass of the substance deposited (in grams),\n\n• $M$ is the molar mass of the substance (in g/mol),\n\n• $I$ is the current (in amperes, A),\n\n• $t$ is the time electricity is passed through the solution (in seconds),\n\n• $n$ is the number of moles of electrons required to deposit or dissolve 1 mole of the substance (valence number, which is 2 for copper in copper sulphate solution as copper ions are $\\mathrm{Cu}^{2+}$),\n\n• $F$ is the Faraday constant, approximately $96487\\mathrm{C}/\\mathrm{mol}$ of electrons.\n\nGiven:\n\n• $M=63\\ \\mathrm{g}/\\mathrm{mol}$\n\n• $I=9.6487\\ \\mathrm{A}$\n\n• $t=100\\ \\mathrm{s}$\n\n• $n=2$\n\n• $F=96487\\ \\mathrm{C}/\\mathrm{mol}$\n\nSubstitute these values into the formula:\n$m=\\frac{63\\ \\mathrm{g}/\\mathrm{mol}\\times 9.6487\\ \\mathrm{A}\\times 100\\ \\mathrm{s}}{2\\times 96487\\ \\mathrm{C}/\\mathrm{mol}}$\nCalculate the value of $m$:\n$m=\\frac{63\\times 9.6487\\times 100}{2\\times 96487}$\n$m=\\frac{60828.21}{192974}$\n$m\\approx 0.315\\ \\mathrm{g}$\nHence, the mass of copper deposited is approximately 0.315 g, making Option B the correct answer."
  ],
  [
    "The $\\mathrm{E}^{\\Theta }$ values for\n\n$\\mathrm{Al}^{+}/\\mathrm{Al}=+0.55\\ \\mathrm{V}\\text{ and }\\mathrm{Tl}^{+}/\\mathrm{Tl}=-0.34\\ \\mathrm{V}$\n$\\mathrm{Al}^{3+}/\\mathrm{Al}=-1.66\\ \\mathrm{V}\\text{ and }\\mathrm{Tl}^{3+}/\\mathrm{Tl}=+1.26\\ \\mathrm{V}$\n\nIdentify the incorrect statement",
    [
      "$\\mathrm{Al}$ is more electropositive than $\\mathrm{Tl}$",
      "$\\mathrm{Tl}^{3+}$ is a better reducing agent than $\\mathrm{Tl}^{1+}$",
      "$\\mathrm{Al}^{+}$ is unstable in solution",
      "$\\mathrm{Tl}$ can be easily oxidised to $\\mathrm{Tl}^{+}$ than $\\mathrm{Tl}^{3+}$"
    ],
    2,
    "NEET 2023 Manipur · Electrochemical Series Cell And Their Emf",
    "$\\mathrm{Tl}^{3+}$ acts as an oxidising agent not reducing agent."
  ],
  [
    "Molar conductance of an electrolyte increases with dilution according to the equation:\n$\\Lambda _{\\mathrm{m}}=\\Lambda _{\\mathrm{m}}^{\\circ }-\\mathrm{A}\\sqrt{\\mathrm{c}}$\nWhich of the following statements are true?\n(A) This equation applies to both strong and weak electrolytes.\n(B) Value of the constant $\\mathrm{A}$ depends upon the nature of the solvent.\n(C) Value of constant $\\mathrm{A}$ is same for both $\\mathrm{BaCl}_{2}$ and $\\mathrm{MgSO}_{4}$\n(D) Value of constant $\\mathrm{A}$ is same for both $\\mathrm{BaCl}_{2}$ and $\\mathrm{Mg}(\\mathrm{OH})_{2}$\nChoose the most appropriate answer from the options given below:",
    [
      "(A) and (B) only",
      "(A), (B) and (C) only",
      "(B) and (C) only",
      "(B) and (D) only"
    ],
    4,
    "NEET 2023 Manipur · Conductance And Electrolysis",
    "B and D statement are correct."
  ],
  [
    "The correct value of cell potential in volt for the reaction that occurs when the following two half cells are connected, is\n\n$\\mathrm{Fe}_{(\\mathrm{aq})}^{2+}+2\\mathrm{e}^{-}\\rightarrow \\mathrm{Fe}(\\mathrm{s}),\\mathrm{E}^{\\circ }=-0.44\\ \\mathrm{V}$\n$\\mathrm{Cr}_{2}\\mathrm{O}_{7}^{2-}\\text{ (aq) }+14\\mathrm{H}^{+}+6e^{-}\\rightarrow 2\\mathrm{Cr}^{3+}+7\\mathrm{H}_{2}\\mathrm{O}$\n$\\mathrm{E}^{\\circ }=+1.33\\ \\mathrm{V}$",
    [
      "$+1.77\\ \\mathrm{V}$",
      "$+2.65\\ \\mathrm{V}$",
      "$+0.01\\ \\mathrm{V}$",
      "$+0.89\\ \\mathrm{V}$"
    ],
    1,
    "NEET 2023 Manipur · Electrochemical Series Cell And Their Emf",
    "$\\mathrm{E}_{\\text{cell }}^{\\circ }=\\mathrm{E}_{\\mathrm{C}}^{\\mathrm{o}}-\\mathrm{E}_{\\mathrm{A}}^{\\mathrm{o}}$\n$\\ =(1.33)-(-0.44)$\n$\\ =+1.77\\ \\mathrm{V}$"
  ],
  [
    "The conductivity of centimolar solution of $\\mathrm{KCl}$ at $25^{\\circ }\\mathrm{C}$ is $0.0210\\ \\mathrm{ohm}^{-1}\\ \\mathrm{cm}^{-1}$ and the resistance of the cell containing the solution at $25^{\\circ }\\mathrm{C}$ is $60\\ \\mathrm{ohm}$. The value of cell constant is -",
    [
      "$3.28\\ \\mathrm{cm}^{-1}$",
      "$1.26\\ \\mathrm{cm}^{-1}$",
      "$3.34\\ \\mathrm{cm}^{-1}$",
      "$1.34\\ \\mathrm{cm}^{-1}$"
    ],
    2,
    "NEET 2023 · Conductance And Electrolysis",
    "Centimolar solution $=\\frac{1}{100}\\mathrm{M}=0.01\\ \\mathrm{M}$\nConductivity $(k)=0.0210\\ \\mathrm{ohm}^{-1}\\ \\mathrm{cm}^{-1}$\nResistance $(\\mathrm{R})=60\\ \\mathrm{ohm}$\n$k=\\frac{1}{\\mathrm{R}}(\\frac{\\ell}{\\mathrm{A}})$\n$\\Rightarrow 0.0210=\\frac{1}{60}(\\frac{\\ell}{\\mathrm{A}})\\Rightarrow \\frac{\\ell}{\\mathrm{A}}=1.26\\ \\mathrm{cm}^{-1}$"
  ],
  [
    "Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R:\nAssertion A : In equation $\\Delta _{\\mathrm{rG}}=-\\mathrm{nFE}_{\\mathrm{cell}}$, value of $\\Delta _{\\mathrm{rG}}$ depends on n.\nReason R : $\\mathrm{E}_{\\mathrm{cell}}$ is an intensive property and $\\Delta _{\\mathrm{rG}}$ is an extensive property.\nIn the light of the above statements, choose the correct answer from the options given below:",
    [
      "Both A and R are true but R is NOT the correct explanation of A.",
      "A is true but R is false.",
      "A is false but R is true.",
      "Both A and R are true and R is the correct explanation of A."
    ],
    4,
    "NEET 2023 · Electrochemical Series Cell And Their Emf",
    "$\\Delta _{\\mathrm{rG}}=-\\mathrm{nFE}_{\\mathrm{cell}}$\n$\\mathrm{E}_{\\mathrm{cell}}$ is an intensive property and $\\Delta _{\\mathrm{r}}\\mathrm{G}$ is an extensive property as it depends on number of $\\mathrm{e}^{\\Theta }$ transferred in cell reaction."
  ],
  [
    "Two half cell reactions are given below.\n$Co^{3+}+e^{-}\\rightarrow Co^{2+},\\ \\ \\ \\ \\ \\ \\ \\ \\ E^{0}_{Co^{2+}/Co^{3+}}=-1.81\\ V$\n$2Al^{3+}+6e^{-}\\rightarrow 2Al(s),\\ \\ \\ E^{0}_{Al/Al^{3+}}=+1.66\\ V$\nThe standard EMF of a cell with feasible redox reaction will be :",
    [
      "$-$3.47 V",
      "+7.09 V",
      "+0.15 V",
      "+3.47 V"
    ],
    4,
    "NEET 2022 Phase 2 · Electrochemical Series Cell And Their Emf",
    "Since $E^{0}_{OP}$ of Al is more than Co[[SUP:2+]], so at anode Al will oxidise and at cathode Co[[SUP:3+]] will reduce.\n$E^{0}_{Cell}=(E^{0}_{Cathode})_{RP}-(E^{0}_{Anode})_{RP}$\n$=E^{0}_{Co^{3+}/Co^{2+}}-E^{0}_{Al^{3+}/Al}$\n$=(1.81)-(-1.66)$\n$=+3.47\\ V$"
  ],
  [
    "Standard electrode potential for the cell with cell reaction\nZn(s) + Cu[[SUP:2+]](aq) $\\rightarrow$ Zn[[SUP:2+]](aq) + Cu(s)\nis 1.1 V. Calculate the standard Gibbs energy change for the cell reaction. (Given F = 96487 C mol[[SUP:$-$1]])",
    [
      "$-$200.27 J mol[[SUP:$-$1]]",
      "$-$200.27 kJ mol[[SUP:$-$1]]",
      "$-$212.27 kJ mol[[SUP:$-$1]]",
      "$-$212.27 J mol[[SUP:$-$1]]"
    ],
    3,
    "NEET 2022 Phase 2 · Electrochemical Series Cell And Their Emf",
    "Zn(s) + Cu[[SUP:2+]](aq) $\\rightarrow$ Zn[[SUP:2+]](aq) + Cu(s)\nE${}_{cell}^{0}$ = 1.1 V\n$\\Delta$G${}^{\\circ }$ = $-$nFE${}_{cell}^{0}$\n$\\therefore$ n = 2\n$\\Delta$G${}^{\\circ }$ = $-$2 $\\times$ 96487 $\\times$ 1.1\n$\\Delta$G${}^{\\circ }$ = $-$212271.4 J mol[[SUP:$-$1]]\n$\\Delta$G${}^{\\circ }$ = $-$212.27 kJ mol[[SUP:$-$1]]"
  ],
  [
    "At 298 K, the standard electrode potentials of Cu[[SUP:2+]] / Cu, Zn[[SUP:2+]] / Zn, Fe[[SUP:2+]] / Fe and Ag[[SUP:+]] / Ag are 0.34 V, $-$0.76 V, $-$0.44 V and 0.80 V, respectively.\nOn the basis of standard electrode potential, predict which of the following reaction cannot occur?",
    [
      "CuSO[[SUB:4]](aq) + Zn(s) $\\rightarrow$ ZnSO[[SUB:4]](aq) + Cu(s)",
      "CuSO[[SUB:4]](aq) + Fe(s) $\\rightarrow$ FeSO[[SUB:4]](aq) + Cu(s)",
      "FeSO[[SUB:4]](aq) + Zn(s) $\\rightarrow$ ZnSO[[SUB:4]](aq) + Fe(s)",
      "2CuSO[[SUB:4]](aq) + 2Ag(s) $\\rightarrow$ 2Cu(s) + Ag[[SUB:2]]SO[[SUB:4]](aq)"
    ],
    4,
    "NEET 2022 Phase 1 · Electrochemical Series Cell And Their Emf",
    "For a reaction to be spontaneous, E${}_{cell}^{o}$ must be positive.\n$\\cdot$ For, FeSO[[SUB:4]](aq) + Zn(s) $\\rightarrow$ ZnSO[[SUB:4]](aq) + Fe(s)\nE${}_{cell}^{o}$ = E${}_{cathode}^{o}$ $-$ E${}_{anode}^{o}$\n= $-$0.44 V $-$ ($-$0.76 V)\n= 0.32 V\n$\\cdot$ For, 2CuSO[[SUB:4]](aq) + 2Ag(s) $\\rightarrow$ 2Cu(s) + Ag[[SUB:2]]SO[[SUB:4]](aq)\nE${}_{cell}^{o}$ = 0.34 V $-$ 0.80 V\n= $-$0.46 V\n$\\cdot$ For, CuSO[[SUB:4]](aq) + Zn(s) $\\rightarrow$ ZnSO[[SUB:4]](aq) + Cu(s)\nE${}_{cell}^{o}$ = 0.34 V $-$ ($-$0.76 V)\n= 1.1 V\n$\\cdot$ For, CuSO[[SUB:4]](aq) + Fe(s) $\\rightarrow$ FeSO[[SUB:4]](aq) + Cu(s)\nE${}_{cell}^{o}$ = 0.34 V $-$ ($-$0.44 V)\n= 0.78 V"
  ],
  [
    "Given below are half cell reactions:\n$MnO_{4}^{-}+8H^{+}+5e^{-}\\rightarrow Mn^{2+}+4H_{2}O$,\n$E^{o}_{Mn^{2+}/MnO_{4}^{-}}=-1.510\\ V$\n$\\frac{1}{2}O_{2}+2H^{+}+2e^{-}\\rightarrow H_{2}O$\n$E^{o}_{O_{2}/H_{2}O}=+1.223\\ V$\nWill the permanganate ion, $MnO_{4}^{-}$ liberate O[[SUB:2]] from water in the presence of an acid?",
    [
      "Yes, because $E^{o}_{cell}$ = + 0.287 V",
      "No, because $E^{o}_{cell}$ = $-$0.287 V",
      "Yes, because $E^{o}_{cell}$ = + 2.733 V",
      "No, because $E^{o}_{cell}$ = $-$ 2.733 V"
    ],
    1,
    "NEET 2022 Phase 1 · Electrochemical Series Cell And Their Emf",
    "$\\cdot$ $MnO_{4}^{-}+8H^{+}+5e^{-}\\rightarrow Mn^{2+}+4H_{2}O$ ..... (i)\n$E^{o}_{MnO_{4}^{-}/Mn^{2+}}=-E^{o}_{Mn^{2+}/MnO_{4}^{-}}=1.51\\ V$\n$\\cdot$ $H_{2}O\\rightarrow \\frac{1}{2}O_{2}+2H^{+}+2e^{-}$ ..... (ii)\n$E^{o}_{O_{2}/H_{2}O}=1.223\\ V$\nUsing 2 $\\times$ (i) + 5 $\\times$ (ii), net cell reaction is\n$2MnO_{4}^{-}+6H^{+}\\rightarrow 2Mn^{2+}+\\frac{5}{2}O_{2}+3H_{2}O$\n$E^{o}_{cell}=E^{o}_{C}-E^{o}_{A}=E^{o}_{MnO_{4}^{-}/Mn^{2+}}-E^{o}_{O_{2}/H_{2}O}=1.51-1.223=0.287\\ V$\nSince $E^{o}_{cell}>0$, therefore net cell reaction is spontaneous and so $MnO_{4}^{-}$ liberate O[[SUB:2]] from H[[SUB:2]]O in presence of an acid."
  ],
  [
    "Find the emf of the cell in which the following reaction takes place at 298 K\nNi(s) + 2Ag[[SUP:+]] (0.001 M) $\\rightarrow$ Ni[[SUP:2+]] (0.001 M) + 2Ag(s)\n(Given that E${}_{cell}^{o}$ = 10.5 V, $\\frac{2.303RT}{F}=0.059$ at 298 K)",
    [
      "10.4115 V",
      "10.385 V",
      "0.9615 V",
      "10.05 V"
    ],
    1,
    "NEET 2022 Phase 1 · Electrochemical Series Cell And Their Emf",
    "To determine the electromotive force (EMF) of the given cell reaction at 298 K:\nReaction: Ni(s) + 2Ag[[SUP:+]] (0.001 M) → Ni[[SUP:2+]] (0.001 M) + 2Ag(s)\nGiven data:\nStandard cell potential, E°[[SUB:cell]] = 10.5 V\nValue at 298 K, $\\frac{2.303RT}{F}$ = 0.059\nUsing the Nernst equation to find the cell potential, E[[SUB:cell]]:\n$E_{cell}=E^{o}_{cell}-\\frac{0.059}{n}\\log \\frac{[\\text{Ni}^{2+}]}{[\\text{Ag}^{+}]^{2}}$\nWhere:\n\n• n = number of moles of electrons transferred = 2\n\n• $[\\text{Ni}^{2+}]=0.001\\ \\text{M}$\n\n• $[\\text{Ag}^{+}]=0.001\\ \\text{M}$\n\nSubstituting the values:\n$E_{cell}=10.5-\\frac{0.059}{2}\\log \\frac{(10^{-3})}{(10^{-3})^{2}}$\n$=10.5-0.0295\\log (10^{3})$\n$=10.5-0.0295\\times 3$\n$=10.5-0.0885$\n$=10.4115\\ \\text{V}$\nTherefore, the EMF of the cell is 10.4115 V."
  ],
  [
    "The molar conductance of NaCl, HCl and CH[[SUB:3]]COONa at infinite dilution are 126.45, 426.16 and 91.0 S cm[[SUP:2]] mol[[SUP:$-$1]] respectively. The molar conductance of CH[[SUB:3]]COOH at infinite dilution is. Choose the right option for your answer.",
    [
      "540.48 S cm[[SUP:2]] mol[[SUP:$-$1]]",
      "201.28 S cm[[SUP:2]] mol[[SUP:$-$1]]",
      "390.71 S cm[[SUP:2]] mol[[SUP:$-$1]]",
      "698.28 S cm[[SUP:2]] mol[[SUP:$-$1]]"
    ],
    3,
    "NEET 2021 · Conductance And Electrolysis",
    "According to Kohlrausch law of independent migration of ions.\n\n$\\Lambda _{m}^{o}(CH_{3}COOH)$\n\n$=\\Lambda _{m}^{o}(CH_{3}COONa)+\\Lambda _{m}^{o}(HCl)-\\Lambda _{m}^{o}(NaCl)$\n\n= 91.0 S cm[[SUP:2]] mol[[SUP:$-$1]] + 426.16 S cm[[SUP:2]] mol[[SUP:$-$1]] $-$ 126.45 S cm[[SUP:2]] mol[[SUP:$-$1]]\n\n= 390.71 S cm[[SUP:2]] mol[[SUP:$-$1]]"
  ],
  [
    "The molar conductivity of 0.007 M acetic acid is 20 S cm[[SUP:2]] mol[[SUP:$-$1]]. What is the dissociation constant of acetic acid? Choose the correct option.\n\n[$\\Lambda _{H^{+}}^{o}$ = 350 S cm[[SUP:2]] mol[[SUP:$-$1]]\n\n$\\Lambda _{CH_{3}COO^{-}}^{o}$ = 50 S cm[[SUP:2]] mol[[SUP:$-$1]]]",
    [
      "2.50 $\\times$ 10[[SUP:$-$5]] mol L[[SUP:$-$1]]",
      "1.75 $\\times$ 10[[SUP:$-$4]] mol L[[SUP:$-$1]]",
      "2.50 $\\times$ 10[[SUP:$-$4]] mol L[[SUP:$-$1]]",
      "1.75 $\\times$ 10[[SUP:$-$5]] mol L[[SUP:$-$1]]"
    ],
    4,
    "NEET 2021 · Conductance And Electrolysis",
    "$\\Lambda _{m}$ = 20 S cm[[SUP:2]] mol[[SUP:$-$1]]\n\nAccording to Kohlrausch’s law,\n\n$\\Lambda _{mCH_{3}COOH}^{o}=\\Lambda _{CH_{3}COO^{-}}^{o}+\\Lambda _{mH^{+}}^{o}$\n\n= 50 + 350 = 400 S cm[[SUP:2]] mol[[SUP:$-$1]]\n\nDegree of dissociation,\n\n$\\alpha =\\frac{\\Lambda _{m}}{\\Lambda _{m}^{o}}=\\frac{20}{400}=\\frac{1}{20}$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwr6sgdo/030f75d9-01ff-45a8-aa8f-b2dff20f65a3/780f72c0-54a8-11ec-8b23-1f92a292dda0/file-1kwr6sgdp.png]]\n\n$K_{a}=\\frac{C\\alpha ^{2}}{1-\\alpha}\\simeq C\\alpha ^{2}$\n\nAs $\\alpha$ << 1 so 1 - $\\alpha$ $\\approx$ 1\n\n$=7\\times 10^{-3}\\times (\\frac{1}{20})^{2}$\n\n$=7\\times 10^{-3}\\times \\frac{1}{4}\\times 10^{-2}$\n\n$=1.75\\times 10^{-5}$ mol L[[SUP:-1]]"
  ],
  [
    "In a typical fuel cell, the reactants (R) and product (P) are",
    [
      "$\\mathrm{R}=\\mathrm{H}_{2(\\mathrm{g})},\\ \\mathrm{N}_{2(\\mathrm{g})};\\ \\mathrm{P}=\\mathrm{NH}_{3(\\mathrm{aq})}$",
      "$\\mathrm{R}=\\mathrm{H}_{2(\\mathrm{g})},\\ \\mathrm{O}_{2(\\mathrm{g})};\\ \\mathrm{P}=\\mathrm{H}_{2}\\mathrm{O}_{2(\\ell )}$",
      "$\\mathrm{R}=\\mathrm{H}_{2(\\mathrm{g})},\\ \\mathrm{O}_{2(\\mathrm{g})};\\ \\mathrm{P}=\\mathrm{H}_{2}\\mathrm{O}_{(\\ell )}$",
      "$\\mathrm{R}=\\mathrm{H}_{2(\\mathrm{g})},\\ \\mathrm{O}_{2(\\mathrm{g})},\\ \\mathrm{Cl}_{2(\\mathrm{g})};\\ \\mathrm{P}=\\mathrm{HClO}_{4(\\mathrm{aq})}$"
    ],
    3,
    "NEET 2020 Phase 2 · Batteries Fuel Cells And Corrosion",
    "The typical fuel cell is the hydrogen–oxygen fuel cell (used in the Apollo space programme).\nAnode: $2\\mathrm{H}_{2}(\\mathrm{g})+4\\mathrm{OH}^{-}(\\mathrm{aq})\\rightarrow 4\\mathrm{H}_{2}\\mathrm{O}(\\ell )+4\\mathrm{e}^{-}$\nCathode: $\\mathrm{O}_{2}(\\mathrm{g})+2\\mathrm{H}_{2}\\mathrm{O}(\\ell )+4\\mathrm{e}^{-}\\rightarrow 4\\mathrm{OH}^{-}(\\mathrm{aq})$\nOverall: $2\\mathrm{H}_{2}(\\mathrm{g})+\\mathrm{O}_{2}(\\mathrm{g})\\rightarrow 2\\mathrm{H}_{2}\\mathrm{O}(\\ell )$, so R = $\\mathrm{H}_{2}$, $\\mathrm{O}_{2}$ and P = $\\mathrm{H}_{2}\\mathrm{O}(\\ell )$."
  ],
  [
    "Identify the reaction from following having top position in EMF series (Std. red. potential) according to their electrode potential at $298\\ \\mathrm{K}$.",
    [
      "$\\mathrm{K}^{+}+1\\mathrm{e}^{-}\\rightarrow \\mathrm{K}_{(\\mathrm{s})}$",
      "$\\mathrm{Mg}^{2+}+2\\mathrm{e}^{-}\\rightarrow \\mathrm{Mg}_{(\\mathrm{s})}$",
      "$\\mathrm{Fe}^{2+}+2\\mathrm{e}^{-}\\rightarrow \\mathrm{Fe}_{(\\mathrm{s})}$",
      "$\\mathrm{Au}^{3+}+3\\mathrm{e}^{-}\\rightarrow \\mathrm{Au}_{(\\mathrm{s})}$"
    ],
    4,
    "NEET 2020 Phase 2 · Electrochemical Series Cell And Their Emf",
    "In the electrochemical series the half-reactions are arranged in decreasing order of standard reduction potential; the most positive $E^{\\circ }$ is at the top.\n$E^{\\circ }$ at 298 K: $\\mathrm{Au}^{3+}/\\mathrm{Au}=+1.40\\ \\mathrm{V}$, $\\mathrm{Fe}^{2+}/\\mathrm{Fe}=-0.44\\ \\mathrm{V}$, $\\mathrm{Mg}^{2+}/\\mathrm{Mg}=-2.36\\ \\mathrm{V}$, $\\mathrm{K}^{+}/\\mathrm{K}=-2.93\\ \\mathrm{V}$.\nThe highest value belongs to $\\mathrm{Au}^{3+}+3\\mathrm{e}^{-}\\rightarrow \\mathrm{Au}_{(\\mathrm{s})}$, so it is at the top."
  ],
  [
    "On electrolysis of dil. sulphuric acid using Platinum (Pt) electrode, the product obtained at anode will be :",
    [
      "Oxygen gas",
      "H[[SUB:2]]S gas",
      "SO[[SUB:2]] gas",
      "Hydrogen gas"
    ],
    1,
    "NEET 2020 Phase 1 · Conductance And Electrolysis",
    "During the electrolysis of dil. sulphuric acid using Pt electrodes following reaction will take place.\nAt cathode :\n$4H^{+}_{(aq)}+4e^{-}\\rightarrow 2H_{2(g)}$\n\nAt anode :\n$2H_{2}O_{(I)}\\rightarrow O_{2(g)}+4H^{+}_{(aq)}+4e^{-}$\n\nAt the anode oxygen gas will be released."
  ],
  [
    "The number of Faradays(F) required to produce 20 g of calcium from molten CaCl[[SUB:2]] (Atomic mass of Ca = 40 g mol[[SUP:-1]]) is :",
    [
      "2",
      "3",
      "4",
      "1"
    ],
    4,
    "NEET 2020 Phase 1 · Conductance And Electrolysis",
    "1 equivalent of any substance is deposited by 1F of charge.\nWe have 20g calcium.\nNo. of equivalent = $\\frac{givenmass}{equivalentmass}$\n\nCa[[SUP:2+]] + 2e[[SUP:$-$]] $\\rightarrow$ Ca(s)\nv.f. = 2\nAccording to Faraday's 1st law\nCharge passed in Faraday = g. equivalent of product\n= $\\frac{20}{40}\\times 2$ = 1 F\nSo, 1 F of charge is required."
  ],
  [
    "Following limiting molar conductivities are given as\n$\\lambda _{m}^{\\circ }(\\mathrm{H}_{2}\\mathrm{SO}_{4})=x\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$\n$\\lambda _{m}^{\\circ }(\\mathrm{K}_{2}\\mathrm{SO}_{4})=y\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$\n$\\lambda _{m}^{\\circ }(\\mathrm{CH}_{3}\\mathrm{COOK})=z\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$\n$\\lambda _{m}^{\\circ }$ (in $\\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$) for $\\mathrm{CH}_{3}\\mathrm{COOH}$ will be",
    [
      "$\\frac{(x-y)}{2}+z$",
      "$x-y+2z$",
      "$x+y+z$",
      "$x-y+z$"
    ],
    1,
    "NEET 2019 (Odisha) · Conductance And Electrolysis",
    "By Kohlrausch's law, the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its ions.\n$\\lambda _{m}^{\\circ }(\\mathrm{CH}_{3}\\mathrm{COOH})=\\lambda _{\\mathrm{CH}_{3}\\mathrm{COO}^{-}}^{\\circ }+\\lambda _{\\mathrm{H}^{+}}^{\\circ }$\nSince $\\frac{1}{2}[\\lambda _{m}^{\\circ }(\\mathrm{H}_{2}\\mathrm{SO}_{4})-\\lambda _{m}^{\\circ }(\\mathrm{K}_{2}\\mathrm{SO}_{4})]=\\lambda _{\\mathrm{H}^{+}}^{\\circ }-\\lambda _{\\mathrm{K}^{+}}^{\\circ }$,\n$\\lambda _{m}^{\\circ }(\\mathrm{CH}_{3}\\mathrm{COOH})=\\lambda _{m}^{\\circ }(\\mathrm{CH}_{3}\\mathrm{COOK})+\\frac{1}{2}\\lambda _{m}^{\\circ }(\\mathrm{H}_{2}\\mathrm{SO}_{4})-\\frac{1}{2}\\lambda _{m}^{\\circ }(\\mathrm{K}_{2}\\mathrm{SO}_{4})$\n$=z+\\frac{x-y}{2}\\ \\mathrm{S}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$"
  ],
  [
    "The standard electrode potential $(E^{\\ominus })$ values of $\\mathrm{Al}^{3+}/\\mathrm{Al}$, $\\mathrm{Ag}^{+}/\\mathrm{Ag}$, $\\mathrm{K}^{+}/\\mathrm{K}$ and $\\mathrm{Cr}^{3+}/\\mathrm{Cr}$ are $-1.66\\ \\mathrm{V}$, $0.80\\ \\mathrm{V}$, $-2.93\\ \\mathrm{V}$ and $-0.74\\ \\mathrm{V}$, respectively. The correct decreasing order of reducing power of the metal is",
    [
      "$\\mathrm{Al}>\\mathrm{K}>\\mathrm{Ag}>\\mathrm{Cr}$",
      "$\\mathrm{Ag}>\\mathrm{Cr}>\\mathrm{Al}>\\mathrm{K}$",
      "$\\mathrm{K}>\\mathrm{Al}>\\mathrm{Cr}>\\mathrm{Ag}$",
      "$\\mathrm{K}>\\mathrm{Al}>\\mathrm{Ag}>\\mathrm{Cr}$"
    ],
    3,
    "NEET 2019 (Odisha) · Electrochemical Series Cell And Their Emf",
    "The lower (more negative) the standard reduction potential, the more easily the metal loses electrons, i.e. the stronger it is as a reducing agent.\n$E^{\\ominus }$: $\\mathrm{K}\\ (-2.93\\ \\mathrm{V})<\\mathrm{Al}\\ (-1.66\\ \\mathrm{V})<\\mathrm{Cr}\\ (-0.74\\ \\mathrm{V})<\\mathrm{Ag}\\ (+0.80\\ \\mathrm{V})$\nSo reducing power decreases in the order $\\mathrm{K}>\\mathrm{Al}>\\mathrm{Cr}>\\mathrm{Ag}$."
  ],
  [
    "For a cell involving one electron $E^{\\Theta }_{cell}$ = 0.59 V at 298 K, the equilibrium constant for the cell reaction is :\n\n[Given that $\\frac{2.303RT}{F}$ = 0.059 V at T = 298 K ]",
    [
      "1.0 $\\times$ 10[[SUP:30]]",
      "1.0 $\\times$ 10[[SUP:10]]",
      "1.0 $\\times$ 10[[SUP:2]]",
      "1.0 $\\times$ 10[[SUP:5]]"
    ],
    2,
    "NEET 2019 · Electrochemical Series Cell And Their Emf",
    "We know,\n\nE[[SUB:cell]] = $E^{\\Theta }_{cell}$ - $\\frac{2.303RT}{nF}\\log Q$\n\n$\\Rightarrow$ E[[SUB:cell]] = $E^{\\Theta }_{cell}$ - $\\frac{0.059}{n}\\log Q$\n\n(At equilibrium, E[[SUB:cell]] = 0 and Q = K[[SUB:eq]])\n\n$\\Rightarrow$ 0 = $E^{\\Theta }_{cell}$ - $\\frac{0.059}{1}\\log K_{eq}$\n\n$\\Rightarrow$ $\\log K_{eq}=\\frac{E^{\\Theta }_{cell}}{0.059}$ = $\\frac{0.59}{0.059}$ = 10\n\n$\\Rightarrow$ K[[SUB:eq]] = 10[[SUP:10]]"
  ],
  [
    "For the cell reaction\n\n2Fe[[SUP:3+]](aq) + 2I[[SUP:–]]\n(aq) $\\rightarrow$ 2Fe[[SUP:2+]](aq) + I[[SUB:2]](aq)\n\n$E^{\\Theta }_{cell}$ = 0.24 V at 298 K. The standard Gibbs energy ($\\Delta$[[SUB:r]]G[[SUP:o]]) of the cell reaction is :\n\n[Given that Faraday constant F = 96500 C mol[[SUP:–1]]]",
    [
      "46.32 kJ mol[[SUP:–1]]",
      "23.16 kJ mol[[SUP:–1]]",
      "–46.32 kJ mol[[SUP:–1]]",
      "–23.16 kJ mol[[SUP:–1]]"
    ],
    3,
    "NEET 2019 · Electrochemical Series Cell And Their Emf",
    "Here, n = 2\n\n$\\Delta$G[[SUP:o]] = -nFE[[SUP:o]]\n\n= – 2 × 96500 × 0.24\n\n= – 46320 J mol[[SUP:–1]]\n\n= – 46.32 kJ mol[[SUP:–1]]"
  ],
  [
    "Consider the change in oxidation state of\nbromine corresponding to different emf values\nas shown in the given diagram :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9zzuvru/b2007310-dfad-4ea1-9647-e2486348cce8/6fcbaba0-9227-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9zzuvrv-500w.png]]\n\nThen the species undergoing disproportionation\nis :",
    [
      "BrO[[SUB:4]][[SUP:–]]",
      "BrO[[SUB:3]][[SUP:–]]",
      "Br[[SUB:2]]",
      "HBrO"
    ],
    4,
    "NEET 2018 · Electrochemical Series Cell And Their Emf",
    "Calculate E[[SUP:o]][[SUB:cell]] corresponding to each\ncompound undergoing disproportionation\nreaction. The reaction for which E[[SUP:o]][[SUB:cell]] comes\nout + ve is spontaneous.\n\nHBrO $\\rightarrow$ Br[[SUB:2]], E[[SUP:o]][[SUB:HBrO/Br2]] = 1.595 V\n\nHBrO $\\rightarrow$ BrO[[SUB:3]][[SUP:–]], E[[SUP:o]][[SUB:BrO3]][[SUP:-]]/HBrO = 1.5 V\n\nE[[SUP:o]][[SUB:cell]] for the disproportionation of HBrO,\n\nE[[SUP:o]][[SUB:cell]] = E[[SUP:o]][[SUB:HBrO/Br2]] - E[[SUP:o]][[SUB:BrO3]][[SUP:-]]/HBrO\n\n= 1.595 - 1.5\n\n= 0.095 V = + ve\n\nSo, E[[SUP:o]][[SUB:cell]] > 0\n\nSo, $\\Delta$G[[SUP:o]] < 0 (Spontaneous)"
  ],
  [
    "In the electrochemical cell :\n\n$Zn|ZnSO_{4}(0.01\\ M)|$$|CuSO_{4}(1.0M)|Cu,$\n\nthe emf of this Daniell cell is E[[SUB:1]]. When the concentration of ZnSO[[SUB:4]] is changed to 1.0 M and that of CuSO4 changed to 0.01 M, the emf changes to E[[SUB:2]]. From the followings, which one is the relationship between E[[SUB:1]] and E[[SUB:2]]? (Given, RT/F = 0.059)",
    [
      "E[[SUB:1]] < E[[SUB:2]]",
      "E[[SUB:1]] > E[[SUB:2]]",
      "E[[SUB:2]] = 0[[SUP:1]]E[[SUB:1]]",
      "E[[SUB:1]] = E[[SUB:2]]"
    ],
    2,
    "NEET 2017 · Electrochemical Series Cell And Their Emf",
    "E[[SUB:cell]] = E[[SUP:o]] - $\\frac{0.059}{n}\\log \\frac{[Zn^{2+}]}{[Cu^{2+}]}$\n\nE[[SUB:1]] = E[[SUP:o]] - $\\frac{0.059}{2}\\log \\frac{0.01}{1}$\n\n= E[[SUP:o]] - $\\frac{0.059}{2}(-2)\\log 10$\n\nE[[SUB:1]] = E[[SUP:o]] + 0.059\n\nE[[SUB:2]] = E[[SUP:o]] - $\\frac{0.059}{2}\\log \\frac{1}{0.01}$\n\n$\\Rightarrow$ E[[SUB:2]] = E[[SUP:o]] - $\\frac{0.059}{2}\\log 100$\n\n$\\Rightarrow$ E[[SUB:2]] = E[[SUP:o]] - 0.059\n\n$\\therefore$ E[[SUB:1]] > E[[SUB:2]]"
  ],
  [
    "The molar conductivity of a 0.5 mol/dm[[SUP:3]] solution of AgNO[[SUB:3]] with electrolytic conductivity of 5.76 $\\times$ 10[[SUP:$-$3]] S cm[[SUP:$-$1]] at 298 K is",
    [
      "2.88 S cm[[SUP:2]]/mol",
      "11.52 S cm[[SUP:2]]/mol",
      "0.086 S cm[[SUP:2]]/mol",
      "28.8 S cm[[SUP:2]]/mol"
    ],
    2,
    "NEET 2016 Phase 2 · Conductance And Electrolysis",
    "$\\Lambda _{m}=\\frac{\\kappa \\times 1000}{Molality}$\n\n= $\\frac{5.76\\times 10^{-3}\\times 1000}{0.5}$\n\n= 11.52 S cm[[SUP:2]]/mol"
  ],
  [
    "During the electrolysis of molten sodium chloride, the time required to produce 0.10 mol of chlorine gas using a current of 3 amperes is",
    [
      "55 minutes",
      "110 minutes",
      "220 minutes",
      "330 minutes"
    ],
    2,
    "NEET 2016 Phase 2 · Conductance And Electrolysis",
    "At cathode : 2Na[[SUP:+]]\n+ 2e[[SUP:–]]\n$\\rightarrow$ 2Na\n\nAt anode : 2Cl[[SUP:–]] $\\rightarrow$\nCl[[SUB:2]]\n+ 2e[[SUP:–]]\n\n----------------------------------------------\n\nNet reaction: 2Na[[SUP:+]]\n+ 2Cl[[SUP:–]] $\\rightarrow$ 2Na + Cl[[SUB:2]]\n\nFrom Faraday’s first law of electrolysis,\n\nw = Z$\\times$I$\\times$t\n\n= $\\frac{E}{96500}$$\\times$I$\\times$t\n\nNo. of moles of Cl[[SUB:2]]\ngas × Mol. wt. of Cl[[SUB:2]]\ngas\n\n= $\\frac{Eq.wt.ofCl_{2}gas\\times I\\times t}{96500}$\n\n$\\Rightarrow$ 0.10 $\\times$ 71 = $\\frac{35.5\\times 3\\times t}{96500}$\n\n$\\Rightarrow$ t = $\\frac{0.10\\times 71\\times 96500}{35.5\\times 3}$\n\n= 6433.33 sec\n\n= 107.22 min $\\simeq$ 110 min"
  ],
  [
    "If the E[[SUP:o]][[SUB:cell]] for a given reaction has a negative value, which of the following gives the correct relationships for the values of $\\Delta$G[[SUP:o]] and K[[SUB:eq]] ?",
    [
      "$\\Delta$G[[SUP:o]] > 0;   K[[SUB:eq]] < 1",
      "$\\Delta$G[[SUP:o]] > 0;   K[[SUB:eq]] > 1",
      "$\\Delta$G[[SUP:o]] < 0;   K[[SUB:eq]] > 1",
      "$\\Delta$G[[SUP:o]] < 0;   K[[SUB:eq]] < 1"
    ],
    1,
    "NEET 2016 Phase 2 · Electrochemical Series Cell And Their Emf",
    "We know that\n\n$\\Delta$G[[SUP:o]] = –nFE[[SUP:o]][[SUB:cell]]\n\nE[[SUP:o]][[SUB:cell]] = -ve then $\\Delta$G[[SUP:o]] = +ve or $\\Delta$G[[SUP:o]] > 0\n\n$\\Delta$G[[SUP:o]] = -2.303 RT log K[[SUB:eq]]\n\nFor $\\Delta$G[[SUP:o]] = +ve, log K[[SUB:eq]] is negative, so K[[SUB:eq]] < 1."
  ],
  [
    "The number of electrons delivered at the cathode during electrolysis by a current of 1 ampere in 60 seconds is (charge on electron = 1.60 $\\times$ 10[[SUP:$-$19]]C)",
    [
      "6 $\\times$ 10[[SUP:23]]",
      "6 $\\times$ 10[[SUP:20]]",
      "3.75 $\\times$ 10[[SUP:20]]",
      "7.48 $\\times$ 10[[SUP:23]]"
    ],
    3,
    "NEET 2016 Phase 2 · Conductance And Electrolysis",
    "Q = I × t\n\nQ = 1 × 60 = 60 C\n\nNow, 1.60 × 10[[SUP:–19]] C $\\equiv$ 1 electron\n\n$\\therefore$ 60 C $\\equiv$ $\\frac{60}{1.6\\times 10^{-19}}$\n\n= 3.75 $\\times$ 10[[SUP:20]] electrons"
  ],
  [
    "Zinc can be coated on iron to produce galvanized iron but the reverse is not possible. It is because",
    [
      "zinc is lighter than iron",
      "zinc has lower melting point than iron",
      "zinc has lower negative electrode potential than iron",
      "zinc has higher negative electrode potential than iron"
    ],
    4,
    "NEET 2016 Phase 2 · Electrochemical Series Cell And Their Emf",
    "The reduction potential values are\n\nE°[[SUB:Zn2+]]/Zn = – 0.76 V\n\nE°[[SUB:Fe2+]]/Fe = – 0.44 V\n\nThus, due to higher negative electro potential value\nof zinc than iron, iron cannot be coated on zinc."
  ],
  [
    "The pressure of H[[SUB:2]] required to make the potential of H[[SUB:2]]-electrode zero in pure water at 298 K is",
    [
      "10[[SUP:$-$10]] atm",
      "10[[SUP:$-$4]] atm",
      "10[[SUP:$-$14]] atm",
      "10[[SUP:$-$12]] atm"
    ],
    3,
    "NEET 2016 Phase 1 · Electrochemical Series Cell And Their Emf",
    "2H[[SUP:+]]\n(aq)\n+ 2e[[SUP:–]] $\\rightarrow$ H[[SUB:2]](g)\n\nE[[SUB:cell]] = E[[SUP:o]][[SUB:cell]] - $\\frac{0.0591}{2}\\log \\frac{p_{H2}}{[H^{+}]^{2}}$\n\n$\\Rightarrow$ 0 = 0 - $\\frac{0.0591}{2}\\log \\frac{p_{H2}}{[10^{-7}]^{2}}$\n\n$\\Rightarrow$ $\\frac{p_{H2}}{[10^{-7}]^{2}}=1$\n\n$\\Rightarrow$ P[[SUB:H2]] = 10[[SUP:–14]] atm"
  ],
  [
    "Aqueous solution of which of the following compounds is the best conductor of electric current ?",
    [
      "Hydrochloric acid, HCl",
      "Ammonia, NH[[SUB:3]]",
      "Fructose, C[[SUB:6]]H[[SUB:12]]O[[SUB:6]]",
      "Acetic acid, C[[SUB:2]]H[[SUB:4]]O[[SUB:2]]"
    ],
    1,
    "AIPMT 2015 · Conductance And Electrolysis",
    "HCl completely dissociates to give H[[SUP:+]] and\nCl[[SUP:-]] ions, hence act as very good electrolyte.\nWhile others are non- electrolytes."
  ],
  [
    "A device that converts energy of combustion of fuels like hydrogen and methane, directly into electrical energy is known as",
    [
      "dynamo",
      "Ni-Cd cell",
      "fuel cell",
      "electrolytic cell"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Batteries Fuel Cells And Corrosion",
    "A device that converts energy of\ncombustion of fuels, directly into electrical\nenergy is known as fuel cell."
  ],
  [
    "When 0.1 mol MnO${}_{4}^{2-}$ is oxidised the quantity of electricity required to completely oxidise MnO${}_{4}^{2-}$ to MnO${}_{4}^{-}$ is",
    [
      "96500 C",
      "2 $\\times$ 96500 C",
      "9650 C",
      "96.50 C"
    ],
    3,
    "AIPMT 2014 · Conductance And Electrolysis",
    "$MnO{_{4}^{2-}}_{0.1mole}^{+6}$ $\\rightarrow$ $MnO_{4}{^{-}}^{+7}$ + e[[SUP:-]]\n\nQuantity of electricity required = 0.1F\n\n= 0.1 × 96500 = 9650 C"
  ],
  [
    "The weight of silver (at. wt. = 108) displaced by a quantity of electricity which displaces 5600 mL of O[[SUB:2]] at STP will be",
    [
      "5.4 g",
      "10.8 g",
      "54.0 g",
      "108.0 g"
    ],
    4,
    "AIPMT 2014 · Conductance And Electrolysis",
    "We know, from Faraday’s second law\n\n$\\frac{W_{Ag}}{E_{Ag}}=\\frac{W_{O2}}{E_{O2}}$\n\n$\\Rightarrow$ $\\frac{W_{Ag}}{108}=\\frac{\\frac{5600}{22400}\\times 32}{8}$\n\n$\\Rightarrow$ $\\frac{W_{Ag}}{108}=\\frac{8}{8}$\n\n$\\Rightarrow$ $W_{Ag}=108$ g"
  ],
  [
    "Consider the half-cell reduction reaction\n\nMn[[SUP:2+]] + 2e[[SUP:$-$]] $\\rightarrow$ Mn, E[[SUP:o]] = $-$1.18 V\n\nMn[[SUP:2+]] $\\rightarrow$ Mn[[SUP:3+]] + e[[SUP:$-$]], E[[SUP:o]] = $-$ 1.51 V\n\nThe $E$[[SUP:o]] for the reaction 3 Mn[[SUP:2+]] $\\rightarrow$ Mn[[SUP:o]] + 2Mn[[SUP:3+]], and possibility of the forward reaction are respectively",
    [
      "$-$ 4.18 V and yes",
      "+ 0.33 V and yes",
      "+ 2.69 V and no",
      "$-$ 2.69 V and no"
    ],
    4,
    "NEET 2013 (Karnataka) · Electrochemical Series Cell And Their Emf",
    "Mn[[SUP:2+]] + 2e[[SUP:$-$]] $\\rightarrow$ Mn, E[[SUP:o]] = $-$1.18 V\n\nMn[[SUP:2+]] $\\rightarrow$ Mn[[SUP:3+]] + e[[SUP:$-$]], E[[SUP:o]] = $-$ 1.51 V\n\n3Mn[[SUP:2+]] $\\rightarrow$ Mn[[SUP:o]] + 2Mn[[SUP:3+]], $\\Delta$E[[SUP:o]] = - 1.18 - 1.51 = $-$ 2.69 V\n\nSince $\\Delta$E° is negative,\n\n$\\therefore$ $\\Delta$G = –nFE°, $\\Delta$G will have positive value so,\nforward reaction is not possible."
  ],
  [
    "How many gram of cobalt metal will be deposited when a solution of cobalt (II) chloride is electrolyzed with a current of 10 amperes for 109 minutes (1 Faraday = 96,500 C; Atomic mass of Co = 59 u)",
    [
      "4.0",
      "20.0",
      "40.0",
      "0.66"
    ],
    2,
    "NEET 2013 (Karnataka) · Conductance And Electrolysis",
    "W = $\\frac{IEt}{96500}$\n\n= $\\frac{10\\times 109\\times 60\\times 59}{2\\times 96500}$\n\n= 20"
  ],
  [
    "At 25[[SUP:o]]C molar conductance of 0.1 molar aqueous solution of ammonium hydroxide is 9.54 ohm[[SUP:$-$1]] cm[[SUP:2]] mol[[SUP:$-$1]] and at infinite dilution its molar conductance is 238 ohm[[SUP:$-$1]] cm[[SUP:2]] mol[[SUP:$-$1]]. The degree of ionisation of ammonium hydroxide at the same concentration and temperature is",
    [
      "4.008%",
      "40.800%",
      "2.080%",
      "20.800%"
    ],
    1,
    "NEET 2013 · Conductance And Electrolysis",
    "Degree of dissociation($\\alpha$) = $\\frac{9.54}{238}$ = 0.04008 = 4.008%"
  ],
  [
    "A button cell used in watches function as following.\n\nZn[[SUB:(s)]] + Ag[[SUB:2]]O[[SUB:(s)]] + H[[SUB:2]]O[[SUB:(l)]] $\\rightleftharpoons$ 2Ag[[SUB:(s)]] + Zn[[SUP:2+]][[SUB:(aq)]] + 2OH[[SUP:$-$]][[SUB:(aq)]]\n\nIf half cell potentials are\n\nZn[[SUP:2+]][[SUB:(aq)]] + 2e[[SUP:$-$]] $\\rightarrow$ Zn[[SUB:(s)]];  E[[SUP:o]] = $-$0.76 V\n\nAg[[SUB:2]]O[[SUB:(s)]] + H[[SUB:2]]O[[SUB:(l)]] + 2e[[SUP:$-$]] $\\rightarrow$ 2Ag[[SUB:(s)]] + 2OH[[SUP:$-$]][[SUB:(aq),]] E[[SUP:o]] = 0.34 V\n\nThe cell potential will be",
    [
      "0.84 V",
      "1.34 V",
      "1.10 V",
      "0.42 V"
    ],
    3,
    "NEET 2013 · Batteries Fuel Cells And Corrosion",
    "At anode :Zn[[SUP:2+]][[SUB:(aq)]] + 2e[[SUP:$-$]] $\\rightarrow$ Zn[[SUB:(s)]];  E[[SUP:o]] = $-$0.76 V\n\nAt cathode : Ag[[SUB:2]]O[[SUB:(s)]] + H[[SUB:2]]O[[SUB:(l)]] + 2e[[SUP:$-$]] $\\rightarrow$ 2Ag[[SUB:(s)]] + 2OH[[SUP:$-$]][[SUB:(aq),]] E[[SUP:o]] = 0.34 V\n\nE°[[SUB:cell]] = E°[[SUB:cathode]] – E°[[SUB:anode]]\n\n= 0.34 – (–0.76) = 1.10 V"
  ],
  [
    "A hydrogen gas electrode is made by dipping platinum wire in a solution of HCl of pH = 10 and by passing hydrogen gas around the platinum wire at one atm pressure. The oxidation potential of electrode would be",
    [
      "0.118 V",
      "1.18 V",
      "0.059 V",
      "0.59 V"
    ],
    4,
    "NEET 2013 · Electrochemical Series Cell And Their Emf",
    "Oxidation half reaction is\n\nH[[SUB:2]] $\\rightarrow$ 2H[[SUP:+]] + 2e[[SUP:–]]\n\nIf pH = 10, [H[[SUP:+]]] = 10[[SUP:–10]]\n\nWe know, Nernst Equation\n\nE[[SUB:cell]] = E°[[SUB:cell]] - $\\frac{0.0591}{2}\\log \\frac{[H^{+}]^{2}}{P_{H2}}$\n\nFor hydrogen electrode E°[[SUB:cell]] = 0\n\nE[[SUB:cell]] = - $\\frac{0.0591}{2}\\log \\frac{(10^{-10})^{2}}{1}$\n\n= 0.0591log10[[SUP:10]]\n\nE[[SUB:cell]] = 0.591 V"
  ],
  [
    "Standard reduction potentials of the half reactions are given below :\n\nF[[SUB:2(g)]] + 2e[[SUP:$-$]] $\\rightarrow$ 2F[[SUP:$-$]][[SUB:(aq)]] ;   E[[SUP:o]] = + 2.85 V\n\nCl[[SUB:2(g)]] + 2e[[SUP:$-$]] $\\rightarrow$ 2Cl[[SUP:$-$]][[SUB:(aq)]] ;   E[[SUP:o]] = + 1.36 V\n\nBr[[SUB:2(l)]] + 2e[[SUP:$-$]] $\\rightarrow$ 2Br[[SUP:$-$]][[SUB:(aq)]] ;   E[[SUP:o]] = + 1.06 V\n\nI[[SUB:2(s)]] + 2e[[SUP:$-$]] $\\rightarrow$ 2I[[SUP:$-$]][[SUB:(aq)]] ;  E[[SUP:o]] = + 0.53 V\n\nThe strongest oxidising and reducing agents respectively are",
    [
      "F[[SUB:2]] and I[[SUP:$-$]]",
      "Br[[SUB:2]] and Cl[[SUP:$-$]]",
      "Cl[[SUB:2]] and Br[[SUP:$-$]]",
      "Cl[[SUB:2]] and I[[SUB:2]]"
    ],
    1,
    "AIPMT 2012 Mains · Electrochemical Series Cell And Their Emf",
    "Higher the value of reduction potential\nhigher will be the oxidising power whereas the\nlower the value of reduction potential higher will\nbe the reducing power."
  ],
  [
    "Molar conductivities $(\\Lambda _{m}^{o})$ at infinite dilution of NaCl, Hcl and CH[[SUB:3]]COONa are 126.4, 425.9 and 91.0 S cm[[SUP:2]] mol[[SUP:$-$1]] respectively. $(\\Lambda _{m}^{o})$ for CH[[SUB:3]]COOH will be",
    [
      "425.5 S cm[[SUP:2]] mol[[SUP:$-$1]]",
      "180.5 S cm[[SUP:2]] mol[[SUP:$-$1]]",
      "290.8 S cm[[SUP:2]] mol[[SUP:$-$1]]",
      "390.5 S cm[[SUP:2]] mol[[SUP:$-$1]]"
    ],
    4,
    "AIPMT 2012 Mains · Conductance And Electrolysis",
    "$\\Lambda$[[SUP:o]][[SUB:CH3]]COOH = $\\Lambda$[[SUP:o]][[SUB:CH3]]COONa + $\\Lambda$[[SUP:o]][[SUB:HCl]] - $\\Lambda$[[SUP:o]][[SUB:NaCl]]\n\n= = 91 + 425.9 – 126.4 = 390.5"
  ],
  [
    "The Gibb's energy for the decomposition of Al[[SUB:2]]O[[SUB:3]] at 500[[SUP:o]]C is as follows\n\n$\\frac{2}{3}$ Al[[SUB:2]]O[[SUB:3]] $\\rightarrow$ $\\frac{4}{3}$ Al + O[[SUB:2]]\n\n$\\Delta$[[SUB:r]]G = +960 kJ mol[[SUP:$-$1]]\n\nThe potential difference needed for the electrolytic reduction of aluminium oxide (Al[[SUB:2]]O[[SUB:3]]) at 500[[SUP:o]]C is at least",
    [
      "4.5 V",
      "3.0 V",
      "2.5 V",
      "5.0 V"
    ],
    3,
    "AIPMT 2012 Mains · Conductance And Electrolysis",
    "We know,\n\n$\\Delta$G[[SUP:o]] = – nFE[[SUP:o]]\n\n$\\frac{2}{3}$ Al[[SUB:2]]O[[SUB:3]] $\\rightarrow$ $\\frac{4}{3}$ Al + O[[SUB:2]]\n\nTotal number of Al atoms in Al[[SUB:2]]O[[SUB:3]]\n\n= $\\frac{2}{3}\\times 2=\\frac{4}{3}$\n\nAl[[SUP:3+]] + 3e[[SUP:–]] $\\rightarrow$ Al\n\nAs 3e[[SUP:–]] change occur for each Al atom\n\n$\\therefore$ n = $\\frac{4}{3}\\times 3=4$\n\nE[[SUP:o]] = - $\\frac{\\Delta G^{\\circ }}{nF}$\n\n= - $\\frac{960\\times 1000}{4\\times 96500}$\n\n= - 2.5 V"
  ],
  [
    "Limiting molar conductivity of NH[[SUB:4]]OH\n\n$[$i.e.  $\\Lambda _{m(NH_{4}OH)}^{0}$$\\ \\ ]$ is equal to",
    [
      "$\\Lambda _{m(NH_{4}OH)}^{0}+\\Lambda _{m(NaCl)}^{0}-\\Lambda _{m(NaOH)}^{0}$",
      "$\\Lambda _{m(NaOH)}^{0}+\\Lambda _{m(NaCl)}^{0}-\\Lambda _{m(NH_{4}Cl)}^{0}$",
      "$\\Lambda _{m(NH_{4}OH)}^{0}+\\Lambda _{m(NH_{4}Cl)}^{0}-\\Lambda _{m(HCl)}^{0}$",
      "$\\Lambda _{m(NH_{4}Cl)}^{0}+\\Lambda _{m(NaOH)}^{0}-\\Lambda _{m(NaCl)}^{0}$"
    ],
    4,
    "AIPMT 2012 Prelims · Conductance And Electrolysis",
    "According to Kohlrausch’s law, the molar\nconductivity of NH[[SUB:4]]OH\n\n$\\Lambda _{m(NH_{4}OH)}^{0}$ = $\\Lambda _{m(NH_{4}Cl)}^{0}+\\Lambda _{m(NaOH)}^{0}-\\Lambda _{m(NaCl)}^{0}$"
  ],
  [
    "A solution contains Fe[[SUP:2+]], Fe[[SUP:3+]] and I[[SUP:$-$]] ions. This solution was treated with iodine at 35[[SUP:o]]C. E[[SUP:o]] for Fe[[SUP:3+]]/Fe[[SUP:2+]] is + 0.77 V and E[[SUP:o]] for I[[SUB:2]]/2I[[SUP:$-$]] = 0.536 V.\n\nThe favourable redox reaction is",
    [
      "I[[SUB:2]] will be reduced to I[[SUP:$-$]]",
      "there will be no redox reaction",
      "I[[SUP:$-$]] will be oxidised to I[[SUB:2]]",
      "Fe[[SUP:2+]] will be oxidised to Fe[[SUP:3+]]"
    ],
    3,
    "AIPMT 2011 Mains · Electrochemical Series Cell And Their Emf",
    "Since the reduction potential of Fe[[SUP:3+]]/Fe[[SUP:2+]]\nis greater than that of I[[SUB:2]]\n/I[[SUP:–]]\n, Fe[[SUP:3+]] will be reduced\nand I[[SUP:–]]\nwill be oxidised.\n\n2Fe[[SUP:3+]] + 2I[[SUP:–]] $\\rightarrow$ 2Fe[[SUP:2+]] + I[[SUB:2]]"
  ],
  [
    "Standard electrode potential of three metals X, Y and Z are $-$1.2 V, + 0.5 V and $-$ 3.0 V respectively. The reducing power of these metals will be",
    [
      "Y > Z > X",
      "Y > X > Z",
      "Z > X > Y",
      "X > Y > Z"
    ],
    3,
    "AIPMT 2011 Prelims · Electrochemical Series Cell And Their Emf",
    "As the electrode potential drops, reducing\npower increases.\n\nSo, Z (–3.0 V) > X (–1.2 V) > Y (+ 0.5 V)"
  ],
  [
    "The electrode potentials for Cu[[SUP:2+]][[SUB:(aq)]] + e[[SUP:$-$]] $\\rightarrow$ Cu[[SUP:+]][[SUB:(aq)]]\nand Cu[[SUP:+]][[SUB:(aq)]] + e[[SUP:$-$]] $\\rightarrow$ Cu[[SUB:(s)]] are + 0.15 V and + 0.50 V respectively.\n\nThe value of E[[SUP:o]][[SUB:cu2+/cu]] will be",
    [
      "0.500 V",
      "0.325 V",
      "0.650 V",
      "0.150 V"
    ],
    2,
    "AIPMT 2011 Prelims · Electrochemical Series Cell And Their Emf",
    "Cu[[SUP:2+]][[SUB:(aq)]] + e[[SUP:$-$]] $\\rightarrow$ Cu[[SUP:+]][[SUB:(aq)]] ; E[[SUB:1]][[SUP:o]] = 0.15 V\n\nCu[[SUP:+]][[SUB:(aq)]] + e[[SUP:$-$]] $\\rightarrow$ Cu[[SUB:(s)]] ; E[[SUB:2]][[SUP:o]] = 0.50 V\n\nCu[[SUP:2+]] + 2e[[SUP:–]] $\\rightarrow$ Cu ; E[[SUP:o]] = ?\n\n$\\Delta$G[[SUP:o]] = $\\Delta$G[[SUB:1]]° + $\\Delta$G[[SUB:2]]°\n\n$\\Rightarrow$ – nFE° = – n[[SUB:1]]FE[[SUB:1]]° – n[[SUB:2]]FE[[SUB:2]]°\n\n$\\Rightarrow$ E[[SUP:o]] = $\\frac{1\\times 0.15+1\\times 0.50}{2}$ = 0.325 V"
  ],
  [
    "Standard electrode potential for Sn[[SUP:4+]]/Sn[[SUP:2+]] couple is + 0.15 V and that for the Cr[[SUP:3+]]/Cr couple is $-$ 0.74 V. These two couples in their standard state are connected to make a cell. The cell potential will be",
    [
      "+ 1.19 V",
      "+ 0.89 V",
      "+ 0.18 V",
      "+ 1.83 V"
    ],
    2,
    "AIPMT 2011 Prelims · Electrochemical Series Cell And Their Emf",
    "E°[[SUB:Sn4+/Sn2+]] = 0.15 V\n\nE°[[SUB:Cr3+/Cr]] = –0.74 V\n\nE°[[SUB:cell]] = E°[[SUB:cathode]] – E°[[SUB:anode]]\n\n= 0.15 – (– 0.74) = 0.15 + 0.74 = 0.89 V"
  ],
  [
    "Which of the following expressions correctly represents the equivalent conductance at infinite dilution of Al[[SUB:2]](SO[[SUB:4]])[[SUB:3]]. Given that $\\Lambda ^{\\circ }$[[SUB:Al3+]] and $\\Lambda ^{\\circ }$[[SUB:SO${}_{4}^{2-}$]] are the equivalent conductances at infinite dilution of the respective ions?",
    [
      "$2\\Lambda ^{\\circ }$[[SUB:Al3+]]   +   $3\\Lambda ^{\\circ }$[[SUB:SO${}_{4}^{2-}$]]",
      "$\\Lambda ^{\\circ }$[[SUB:Al3+]]   +   $\\Lambda ^{\\circ }$[[SUB:SO${}_{4}^{2-}$]]",
      "($\\Lambda ^{\\circ }$[[SUB:Al3+]]   +   $\\Lambda ^{\\circ }$[[SUB:SO${}_{4}^{2-}$]]) $\\times$ 6",
      "$\\frac{1}{3}$$\\Lambda ^{\\circ }$[[SUB:Al3+]]   +   $\\frac{1}{2}$$\\Lambda ^{\\circ }$[[SUB:SO${}_{4}^{2-}$]]"
    ],
    2,
    "AIPMT 2010 Mains · Conductance And Electrolysis",
    "Equivalent conductance of an electrolyte\nat infinite dilution is given by the sum of\nequivalent conductances of the respective ions\nat infinite dilution."
  ],
  [
    "Consider the following relations for emf of an electrochemical cell\n\n(i)   EMF of cell = (Oxidation potential of anode) $-$ (Reduction potential of cathode)\n\n(ii)  EMF of cell = (Oxidation potential of anode) + (Reduction potential of cathode)\n\n(iii) EMF of cell = (Reductional potential of anode) + (Reduction potential of cathode)\n\n(iv) EMF of cell = (Oxidation potential of anode) $-$ (Oxidation potential of cathode)\n\nWhich of the above relations are correct?",
    [
      "(iii) and (i)",
      "(i) and (ii)",
      "(iii) and (iv)",
      "(ii) and (iv)"
    ],
    4,
    "AIPMT 2010 Mains · Electrochemical Series Cell And Their Emf",
    "EMF of a cell = Reduction potential of cathode\n– Reduction potential of anode\n\n= Reduction potential of cathode +\nOxidation potential of anode\n\n= Oxidation potential of anode –\nOxidation potential of cathode."
  ],
  [
    "For the reduction of silver ions with copper metal, the standard cell potential was found to be + 0.46 V at 25[[SUP:o]]C. The value of standard Gibb's energy, $\\Delta$G[[SUP:o]] will be\n\n(F = 96500 C mol[[SUP:$-$1]])",
    [
      "$-$ 89.0 kJ",
      "$-$ 89.0 J",
      "$-$ 44.5 kJ",
      "$-$ 98.0 kJ"
    ],
    1,
    "AIPMT 2010 Prelims · Electrochemical Series Cell And Their Emf",
    "The cell reaction\n\nCu + 2Ag[[SUP:+]] $\\rightarrow$ Cu[[SUP:2+]] + 2Ag\n\nWe know, $\\Delta$G° = – nFE°[[SUB:cell]]\n\n= – 2 × 96500 × 0.46 = – 88780 J\n\n= – 88.780 kJ = – 89 kJ"
  ],
  [
    "An increase in equivalent conductance of a strong electrolyte with dilution is mainly due to",
    [
      "increase in ionic mobility of ions",
      "100% ionisation of electrolyte at normal dilution",
      "increase in both i.e., number of ions and ionic mobility of ions",
      "increase in number of ions."
    ],
    1,
    "AIPMT 2010 Prelims · Conductance And Electrolysis",
    "Dilution of strong electrolytes increases\nionisation, hence ionic mobility of ions\nincreases which in turn increases equivalent\nconductance of the solution."
  ],
  [
    "Given :\n\n(i)   Cu[[SUP:2+]] + 2e[[SUP:$-$]] $\\rightarrow$ Cu,  E[[SUP:o]] = 0.337 V\n\n(ii)  Cu[[SUP:2+]] + e[[SUP:$-$]] $\\rightarrow$ Cu[[SUP:+]],  E[[SUP:o]] = 0.153 V\n\nElectrode potential, E[[SUP:o]] for the reaction,\n\nCu[[SUP:+]] + e[[SUP:$-$]] $\\rightarrow$ Cu,  will be",
    [
      "0.90 V",
      "0.30 V",
      "0.38 V",
      "0.52 V"
    ],
    4,
    "AIPMT 2009 · Electrochemical Series Cell And Their Emf",
    "For the reaction,\n\nCu[[SUP:2+]] + 2e[[SUP:$-$]] $\\rightarrow$ Cu,  E[[SUP:o]] = 0.337 V\n\n$\\Delta$G[[SUP:o]] = - nFE[[SUP:o]]\n\n= – 2 × F × 0.337\n\n= – 0.674 F ......(i)\n\nFor the reaction,\n\nCu[[SUP:2+]] + e[[SUP:$-$]] $\\rightarrow$ Cu[[SUP:+]],  E[[SUP:o]] = 0.153 V\n\n$\\Delta$G[[SUP:o]] = - nFE[[SUP:o]]\n\n= – 1 × F × – 0.153\n\n= 0.153 F\n\nOn adding eqn (i) & (ii)\n\nCu[[SUP:+]] + e[[SUP:$-$]] $\\rightarrow$ Cu\n\n$\\Delta$G[[SUP:o]] = –0.521 F = –nFE°\n\n$\\Rightarrow$ E° = 0.52 V"
  ],
  [
    "Al[[SUB:2]]O[[SUB:3]] is reduced by electrolysis at low potentials and high currents. If 4.0 $\\times$ 10[[SUP:4]] amperes of current is passed through molten Al[[SUB:2]]O[[SUB:3]] for 6 hours, what mass of aluminium is produced? (Assume 100% current efficiency, at. mass of Al = 27 g mol[[SUP:$-$1]]).",
    [
      "8.1 $\\times$ 10[[SUP:4]] g",
      "2.4 $\\times$ 10[[SUP:5]] g",
      "1.3 $\\times$ 10[[SUP:4]] g",
      "9.0 $\\times$ 10[[SUP:3]] g"
    ],
    1,
    "AIPMT 2009 · Conductance And Electrolysis",
    "E = Z × 96500\n\n$\\Rightarrow$ $\\frac{27}{3}$ = Z $\\times$ 96500\n\n$\\Rightarrow$ Z = $\\frac{9}{96500}$\n\nNow applying the formula, W = Z × I × t\n\nW = $\\frac{9}{96500}$ $\\times$ 4 $\\times$ 10[[SUP:4]] $\\times$ 6 $\\times$ 60 $\\times$ 60\n\n= 8.1 × 10[[SUP:4]] g"
  ],
  [
    "The equivalent conductance of M/32 solution of a weak monobasic acid is 8.0 mho cm[[SUP:2]] and at infinite dilution is 400 mho cm[[SUP:2]]. The dissociation constant of this acid is",
    [
      "1.25 $\\times$ 10[[SUP:$-$6]]",
      "6.25 $\\times$ 10[[SUP:$-$4]]",
      "1.25 $\\times$ 10[[SUP:$-$4]]",
      "1.25 $\\times$ 10[[SUP:$-$5]]"
    ],
    4,
    "AIPMT 2009 · Conductance And Electrolysis",
    "The degree of dissociation ($\\alpha$)\n\n$\\alpha$ = $\\frac{8}{400}$ = 2 $\\times$ 10[[SUP:-2]]\n\nFrom Ostwald’s dilution law for weak monobasic\nacid, we have\n\nk[[SUB:c]] = C$\\alpha$[[SUP:2]]\n\n= $\\frac{1}{32}\\times (2\\times 10^{-2})^{2}$\n\n= 1.25 $\\times$ 10[[SUP:-5]]"
  ],
  [
    "On the basis of the following E[[SUP:o]] values, the strongest oxidizing agent is\n\n[Fe(CN)[[SUB:6]]][[SUP:4$-$]] $\\rightarrow$ [Fe(CN)[[SUB:6]]][[SUP:3$-$]] + e[[SUP:$-$]];  E[[SUP:o]] = $-$0.35 V\n\nFe[[SUP:2+]] $\\rightarrow$ Fe[[SUP:3+]] + e[[SUP:$-$]];  E[[SUP:o]] = $-$0.77 V",
    [
      "Fe[[SUP:3+]]",
      "[Fe(CN)[[SUB:6]]][[SUP:3$-$]]",
      "[Fe(CN)[[SUB:6]]][[SUP:4$-$]]",
      "Fe[[SUP:2+]]"
    ],
    1,
    "AIPMT 2008 · Electrochemical Series Cell And Their Emf",
    "Substances which have higher reduction\npotential are stronger oxidizing agent.\n\n[Fe(CN)[[SUB:6]]][[SUP:4$-$]] $\\rightarrow$ [Fe(CN)[[SUB:6]]][[SUP:3$-$]] + e[[SUP:$-$]];  E[[SUP:o]] = $-$0.35 V\n\nFe[[SUP:2+]] $\\rightarrow$ Fe[[SUP:3+]] + e[[SUP:$-$]];  E[[SUP:o]] = $-$0.77 V\n\nHigher the +ve reduction potential, stronger will\nbe the oxidising agent. Oxidising agent oxidises\nother compounds and gets itself reduced easily."
  ],
  [
    "Kohlrausch's law states that at",
    [
      "Infinite dilution, each ion makes definite contribution to conductance of an electrolyte whatever be the nature of the other ion of the electrolyte",
      "Infinite dilution, each ion makes definite contribution to equivalent conductance of an electrolyte, whatever be the nature of the other ion of the electrolyte",
      "Finite dilution, each ion makes definite contribution to equivalent conductance of an electrolyte, whatever be the nature of the other ion of the electrolyte",
      "Infinite dilution each ion makes definite contribution to equivalent conductance of an electrolyte depending on the nature of the other ion of the electrolyte."
    ],
    2,
    "AIPMT 2008 · Conductance And Electrolysis",
    "Kohlrausch’s law states that the equivalent\nconductance of an electrolyte at infinite dilution is\nequal to the sum of the equivalent conductance of\nthe component ions.\n\n$\\lambda$[[SUB:$\\infty$]] = $\\lambda$[[SUB:a]] + $\\lambda$[[SUB:c]]\n\nwhere, $\\lambda$[[SUB:a]] = equivalent conductance of the anion\n\n$\\lambda$[[SUB:c]] = equivalent conductance of the cation.\n\nSo each ion makes a definite contribution to the equivalent conductance, whatever the other ion is, which is option (B). Plain conductance (option A) also depends on the cell and the concentration, so it is not a fixed contribution of the ion."
  ],
  [
    "Standard free energies of formation (in kJ/mol) at 298 K are $-$237.2, $-$ 394.4 and $-$8.2 for H[[SUB:2]]O[[SUB:(l)]], CO[[SUB:2(g)]] and pentane [[SUB:(g)]] respectively. The value of E[[SUP:o]][[SUB:cell]] for the pentane-oxygen fuel cell is",
    [
      "1.0968 V",
      "0.0968 V",
      "1.968 V",
      "2.0968 V"
    ],
    1,
    "AIPMT 2008 · Electrochemical Series Cell And Their Emf",
    "At Anode:\n\nC[[SUB:5]]H[[SUB:12]] + 10H[[SUB:2]]O $\\rightarrow$ 5CO[[SUB:2]] + 32H[[SUP:+]] + 32e[[SUP:-]]\n\nAt Cathode:\n\n8O[[SUB:2]] + 32H[[SUP:+]] + 32e[[SUP:-]] $\\rightarrow$ 16H[[SUB:2]]O\n\n-------------------------------------------------\n\nC[[SUB:5]]H[[SUB:12]](g)\n+ 8O[[SUB:2]](g) $\\rightarrow$ 5CO[[SUB:2]](g)\n+ 6H[[SUB:2]]O(l)\n\n$\\Delta$G = 5×$\\Delta$G[[SUB:CO2]]\n+ 6 $\\Delta$G[[SUB:(H2]]O) – [$\\Delta$G[[SUB:(C5]]H[[SUB:12]])\n+8 × $\\Delta$G[[SUB:O2]]\n]\n\n= 5 × (– 394.4) + 6 × (–237.2) – (– 8.2 + 0)\n\n= – 3387 kJ mol[[SUP:–1]]\n\n= – 3387 × 10[[SUP:3]] J mol[[SUP:–1]]\n\n$\\Delta$G = - nFE[[SUP:o]][[SUB:cell]]\n\nFrom the overall equation we find n = 32\n\n– 3387 × 10[[SUP:3]] = -32 $\\times$ 96500 $\\times$ E[[SUP:o]][[SUB:cell]]\n\nE[[SUP:o]][[SUB:cell]] = $\\frac{-3387\\times 10^{3}}{-32\\times 96500}$ = 1.0968 V"
  ],
  [
    "The equilibrium constant of the reaction:\n\nCu[[SUB:(s)]] + 2Ag[[SUP:+]][[SUB:(aq)]] $\\rightarrow$ Cu[[SUP:2+]][[SUB:(aq)]] + 2Ag[[SUB:(s)]];\n\nE[[SUP:o]] = 0.46 V at 298 K is",
    [
      "2.0 $\\times$ 10[[SUP:10]]",
      "4.0 $\\times$ 10[[SUP:10]]",
      "4.0 $\\times$ 10[[SUP:15]]",
      "2.4 $\\times$ 10[[SUP:10]]"
    ],
    3,
    "AIPMT 2007 · Electrochemical Series Cell And Their Emf",
    "At 298 K, E° = $\\frac{0.0591}{n}$ log K\n\nlog K = $\\frac{nE^{\\circ }}{0.0591}$\n\n= $\\frac{2\\times 0.46}{0.0591}$ = 15.6\n\n$\\Rightarrow$ K ≈ 4 $\\times$ 10[[SUP:15]]"
  ],
  [
    "The efficiency of a fuel cell is given by",
    [
      "$\\Delta$G/$\\Delta$S",
      "$\\Delta$G/$\\Delta$H",
      "$\\Delta$S/$\\Delta$G",
      "$\\Delta$H/$\\Delta$G"
    ],
    2,
    "AIPMT 2007 · Batteries Fuel Cells And Corrosion",
    "Efficiency of a fuel cell ($\\varphi$) = $\\frac{\\Delta G}{\\Delta H}\\times 100$\n\nGenerally, fuel cells are expected to have an\nefficiency of 100 percent."
  ],
  [
    "A hypothetical electrochemical cell is shown below.\n\n$A|A^{+}(xM)||B^{+}(yM)|B$\n\nThe emf measured is + 0.20 V. The cell reaction is",
    [
      "A + B[[SUP:+]] $\\rightarrow$ A[[SUP:+]] + B",
      "A[[SUP:+]] + B $\\rightarrow$ A + B[[SUP:+]]",
      "A[[SUP:+]] + e[[SUP:$-$]] $\\rightarrow$ A;  B[[SUP:+]] + e[[SUP:$-$]] $\\rightarrow$ B",
      "the cell reaction cannot be predicted."
    ],
    1,
    "AIPMT 2006 · Electrochemical Series Cell And Their Emf",
    "From the given expression:\n\nAt anode : A $\\rightarrow$ A[[SUP:+]]\n+ e[[SUP:–]]\n\nAt cathode : B[[SUP:+]]\n+ e[[SUP:–]] $\\rightarrow$ B\n\nOverall reaction is : A + B[[SUP:+]] $\\rightarrow$ A[[SUP:+]]\n+ B"
  ],
  [
    "E[[SUP:o]][[SUB:Fe2+/Fe]] = $-$ 0.441 V and E[[SUP:o]][[SUB:Fe3+/Fe2+]] = 0.771 V, the standard EMF of the reaction Fe + 2Fe[[SUP:3+]] $\\rightarrow$ 3Fe[[SUP:2+]] will be",
    [
      "0.111 V",
      "0.330 V",
      "1.653 V",
      "1.212 V"
    ],
    4,
    "AIPMT 2006 · Electrochemical Series Cell And Their Emf",
    "At anode : Fe $\\rightarrow$ Fe[[SUP:2+]] + 2e[[SUP:-]]; E[[SUP:o]] = -0.441 V\n\nAt cathode : Fe[[SUP:3+]] + e[[SUP:–]] $\\rightarrow$ Fe[[SUP:2+]]; E[[SUP:o]] = 0.771 V\n\nFe + 2Fe[[SUP:3+]] $\\rightarrow$ 3Fe[[SUP:2+]]; E[[SUP:o]] = ?\n\nTo get the above equation, (ii) × 2 – (i)\n\n2Fe[[SUP:3+]] + 2e[[SUP:–]] $\\rightarrow$ 2Fe[[SUP:2+]]; E[[SUP:o]] = 0.771 V\n\nFe $\\rightarrow$ Fe[[SUP:2+]] + 2e[[SUP:-]]; E[[SUP:o]] = - 0.441 V\n\n------------------------------------------------\n\nFe + 2Fe[[SUP:3+]] $\\rightarrow$ 3Fe[[SUP:2+]]\n\nE[[SUP:o]] = 0.771 + 0.441 = 1.212 V"
  ],
  [
    "4.5 g of aluminium (at. mass 27 amu) is deposited at cathode from Al[[SUP:3+]] solution by a certain quantity of electric charge. The volume of hydrogen produced at STP from H ions in solution by the same quantity of electric charge will be",
    [
      "44.8 L",
      "22.4 L",
      "11.2 L",
      "5.6 L"
    ],
    4,
    "AIPMT 2005 · Conductance And Electrolysis",
    "Faraday second law of electrolysis\n\n$\\frac{M_{Al}}{M_{H}}=\\frac{E_{Al}}{E_{H}}$\n\n$\\Rightarrow$ $\\frac{4.5}{M_{H}}=\\frac{\\frac{27}{3}}{1}$\n\n$\\Rightarrow$M[[SUB:H]] = 0.5 g\n\nWe know, Volume of 2 g H[[SUB:2]] at STP = 22.4 L\n\n$\\therefore$ Volume of 0.5 g H[[SUB:2]] at STP\n\n= $\\frac{22.4\\times 0.5}{2}$ = 5.6 L"
  ],
  [
    "The mass of carbon anode consumed (giving only carbon dioxide) in the production of 270 kg of aluminium metal from bauxite by the Hall process is\n\n(Atomic mass : Al = 27)",
    [
      "270 kg",
      "540 kg.",
      "90 kg",
      "180 kg"
    ],
    3,
    "AIPMT 2005 · Conductance And Electrolysis",
    "2Al[[SUB:2]]O[[SUB:3]] + 3C $\\rightarrow$ 4Al + 3CO[[SUB:2]]\n\nFrom the above equation,\n\n3 mol × 12 g mol[[SUP:–1]] = 36 g of carbon is consumed\n\nto give 4 mol × 27 g mol[[SUP:–1]] = 108 g of Al\n\nSo, 108 g of Al is produced by 36 g of carbon\n\n$\\therefore$ 270000 g of Al is produced by\n\n= $\\frac{36}{108}\\times 270000$ of C\n\n= 90000 g of C\n\n= 90 kg of C"
  ],
  [
    "The standard e.m.f. of a galvanic cell involving cell reaction with n = 2 is found to be 0.295 V at 25[[SUP:o]]C. The equilibrium constant of the reaction would be",
    [
      "2.0 $\\times$ 10[[SUP:11]]",
      "4.0 $\\times$ 10[[SUP:12]]",
      "1.0 $\\times$ 10[[SUP:2]]",
      "1.0 $\\times$ 10[[SUP:10]]"
    ],
    4,
    "AIPMT 2004 · Electrochemical Series Cell And Their Emf",
    "We know, from Nernst Equation\n\nE[[SUB:cell]] = E[[SUP:o]][[SUB:cell]] - $\\frac{2.303RT}{nF}\\log _{10}K$\n\nAt equilibrium E[[SUB:cell]] = 0\n\n$\\therefore$ 0 = E[[SUP:o]][[SUB:cell]] - $\\frac{2.303\\times 8.314\\times 298}{2\\times 96500}\\log _{10}K$\n\n$\\Rightarrow$ 0 = 0.295 - $\\frac{2.303\\times 8.314\\times 298}{2\\times 96500}\\log _{10}K$\n\n$\\Rightarrow$ 0.295 = $\\frac{0.0591}{2}\\log _{10}K$\n\n$\\Rightarrow$ $\\log _{10}K$ = 10\n\n$\\Rightarrow$ K = 1 $\\times$ 10[[SUP:10]]"
  ],
  [
    "The e.m.f. of a Daniell cell at 298 K is E[[SUB:1]].\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3utfcbx/ffcbd49e-3b7e-42dd-a1bd-35921eb9a63e/115854e0-1885-11ea-a7bc-b7b08ce8d541/file-7kejek3utfcby-426w.jpg]]\n\nWhen the concentration of ZnSO[[SUB:4]] is 1.0 M and that of CuSO[[SUB:4]] is 0.01 M, the e.m.f. changed to E[[SUB:2]]. What is the relationship between E[[SUB:1]] and E[[SUB:2]]?",
    [
      "E[[SUB:1]] > E[[SUB:2]]",
      "E[[SUB:1]] < E[[SUB:2]]",
      "E[[SUB:1]] = E[[SUB:2]]",
      "E[[SUB:2]] = 0 $\\neq$ E[[SUB:1]]"
    ],
    1,
    "AIPMT 2003 · Electrochemical Series Cell And Their Emf",
    "Cell reaction is,\n\nZn + Cu[[SUP:2+]] $\\rightarrow$ Zn[[SUP:2+]] + Cu\n\nE[[SUB:cell]] = E[[SUP:o]][[SUB:cell]] - $\\frac{RT}{nF}\\ln \\frac{[Zn^{2+}]}{[Cu^{2+}]}$\n\nGreater the factor $\\frac{[Zn^{2+}]}{[Cu^{2+}]}$, less is the EMF.\n\nHence E[[SUB:1]] > E[[SUB:2]]"
  ],
  [
    "On the basis of the information available from the reaction,\n\n4/3Al + O[[SUB:2]] $\\rightarrow$ 2/3Al[[SUB:2]]O[[SUB:3]],   $\\Delta$G = $-$ 827 kJ mol[[SUP:$-$1]] of O[[SUB:2]],\n\nthe minimum e.m.f. required to carry out an electrolysis of Al[[SUB:2]]O[[SUB:3]] is\n\n(F = 96500 C mol[[SUP:$-$1]])",
    [
      "2.14 V",
      "4.28 V",
      "6.42 V",
      "8.56 V"
    ],
    1,
    "AIPMT 2003 · Electrochemical Series Cell And Their Emf",
    "4/3Al + O[[SUB:2]] $\\rightarrow$ 2/3Al[[SUB:2]]O[[SUB:3]],   $\\Delta$G = $-$ 827 kJ mol[[SUP:$-$1]]\n\nFor 1 mol of Al, n = 3\n\n$\\therefore$ For $\\frac{4}{3}$\nmol of Al, n = $3\\times \\frac{4}{3}=4$\n\nAs $\\Delta$G = - nFE[[SUP:o]]\n\n$\\Rightarrow$ – 827 × 10[[SUP:3]] J = – 4 × E° × 96500\n\n$\\Rightarrow$ E[[SUP:o]] = $\\frac{827\\times 10^{3}}{4\\times 96500}$ = 2.14 V"
  ],
  [
    "Which reaction is not feasible?",
    [
      "2KI + Br[[SUB:2]] $\\rightarrow$ 2KBr + I[[SUB:2]]",
      "2KBr + I[[SUB:2]] $\\rightarrow$ 2KI + Br[[SUB:2]]",
      "2KBr + Cl[[SUB:2]] $\\rightarrow$ 2KCl + Br[[SUB:2]]",
      "2H[[SUB:2]]O + 2F[[SUB:2]] $\\rightarrow$ 4HF + O[[SUB:2]]"
    ],
    2,
    "AIPMT 2002 · Electrochemical Series Cell And Their Emf",
    "2KBr + I[[SUB:2]] $\\rightarrow$ 2KI + Br[[SUB:2]]\n\nreaction is not possible because Br[[SUP:–]] ion is not\noxidised in Br[[SUB:2]] with I[[SUB:2]] due to higher electrode\n(oxidation) potential of I[[SUB:2]] than bromine."
  ],
  [
    "In electrolysis of NaCl when Pt electrode is taken then H[[SUB:2]] is liberated at cathode while with Hg cathode it forms sodium amalgam",
    [
      "Hg is more inert than Pt",
      "More voltage is required to reduce H[[SUP:+]] at Hg than at Pt",
      "Na is dissolved in Hg while it does not dissolve in Pt",
      "Conc. of H[[SUP:+]] ions is larger when Pt electrode is taken."
    ],
    2,
    "AIPMT 2002 · Conductance And Electrolysis",
    "In electrolysis of NaCl when Pt electrode is\ntaken then H[[SUB:2]] liberated at cathode while with Hg\ncathode it forms sodium amalgam because more\nvoltage is required to reduce H[[SUP:+]] at Hg than Pt."
  ],
  [
    "Standard electrode potentials are\nFe[[SUP:2+]]/Fe [E[[SUP:o]] = $-$0.44] and\nFe[[SUP:3+]]/Fe[[SUP:2+]][ E[[SUP:o]] = 0.77];\nIf Fe[[SUP:2+]], Fe[[SUP:3+]] and Fe blocks are kept together, then",
    [
      "Fe[[SUP:3+]] increases",
      "Fe[[SUP:3+]] decreases",
      "Fe[[SUP:2+]]/Fe[[SUP:3+]] remains unchanged",
      "Fe[[SUP:2+]] decreases."
    ],
    2,
    "AIPMT 2001 · Electrochemical Series Cell And Their Emf",
    "The metals having higher negative values\nof their electrode potential can displace metals\nhaving lower values from their salt solutions."
  ],
  [
    "Cell reaction is spontaneous when",
    [
      "$\\Delta$G[[SUP:o]] is negative",
      "$\\Delta$G[[SUP:o]] is positive",
      "$\\Delta$E[[SUP:o]][[SUB:red]] is positive",
      "$\\Delta$E[[SUP:o]][[SUB:red]] is negative"
    ],
    1,
    "AIPMT 2000 · Electrochemical Series Cell And Their Emf",
    "For spontaneous reaction $\\Delta$G[[SUP:o]] = – ve and\n\nE[[SUP:o]][[SUB:cell]] = + ve\n\nas $\\Delta$G[[SUP:o]] = – nFE[[SUP:o]][[SUB:cell]]\n\nwhere, n = number of electrons taking part\n\nE[[SUP:o]] = emf of cell\n\nF = Faraday constant"
  ],
  [
    "Equivalent conductances of Ba[[SUP:2+]] and Cl[[SUP:$-$]] ions are 127 and 76 ohm[[SUP:$-$1]] cm[[SUP:$-$1]] eq[[SUP:$-$1]] respectively. Equivalent conductance of BaCl[[SUB:2]] at infinite dilution is",
    [
      "139.5",
      "101.5",
      "203",
      "279"
    ],
    1,
    "AIPMT 2000 · Conductance And Electrolysis",
    "According to Kohlrausch’s law, the equivalent\nconductance of BaCl[[SUB:2]] at infinite dilution,\n\n$\\lambda$[[SUB:$\\infty$]] of BaCl[[SUB:2]] = $\\frac{1}{2}$$\\lambda$[[SUB:$\\infty$]] of Ba[[SUP:2+]] + $\\lambda$[[SUB:$\\infty$]] of Cl[[SUP:-]]\n\n$\\Rightarrow$ $\\lambda$[[SUB:$\\infty$]] of BaCl[[SUB:2]] = $\\frac{1}{2}\\times 127+76$ = 139.5\n\nThe 127 is halved because it has to be taken as the molar conductance of Ba[[SUP:2+]]: its actual equivalent conductance is about 63.5."
  ],
  [
    "For the disproportionation of copper\n\n2Cu[[SUP:+]]  $\\rightarrow$ Cu[[SUP:2+]] + Cu, E[[SUP:o]] is\n\n(Given E[[SUP:o]] for Cu[[SUP:2+]]/Cu is 0.34 V and\n\nE[[SUP:o]] for Cu[[SUP:2+]]/Cu[[SUP:+]] is 0.15 V.)",
    [
      "0.49 V",
      "$-$ 0.19 V",
      "0.38 V",
      "$-$0.38 V"
    ],
    3,
    "AIPMT 2000 · Electrochemical Series Cell And Their Emf",
    "Cu[[SUP:2+]] + 2e[[SUP:–]] $\\rightarrow$ Cu; E°[[SUB:1]] = 0.34 V .....(1)\n\nCu[[SUP:2+]] + e[[SUP:–]] $\\rightarrow$ Cu[[SUP:+]]\n; E°[[SUB:2]] = 0.15 V.....(2)\n\nCu[[SUP:+]] + e[[SUP:–]] $\\rightarrow$ Cu; E°[[SUB:3]] = ? .....(3)\n\n$\\therefore$ $\\Delta$G[[SUP:o]][[SUB:1]] = -2$\\times$0.34$\\times$F\n\nand $\\Delta$G[[SUP:o]][[SUB:2]] = -1$\\times$0.15$\\times$F\n\nand $\\Delta$G[[SUP:o]][[SUB:3]] = -1$\\times$E°[[SUB:3]]$\\times$F\n\nAlso, $\\Delta$G[[SUP:o]][[SUB:1]] = $\\Delta$G[[SUP:o]][[SUB:2]] + $\\Delta$G[[SUP:o]][[SUB:3]]\n\n$\\Rightarrow$ -0.68F = -0.15F - E°[[SUB:3]] $\\times$ F\n\n$\\Rightarrow$ E°[[SUB:3]] = 0.68 - 0.15 = 0.53 V\n\n$\\therefore$ E°[[SUB:cell]] = 0.53 - 0.15 = 0.38 V"
  ],
  [
    "The specific conductance of a $0.1\\ \\mathrm{N}$ $\\mathrm{KCl}$ solution at $23^{\\circ }\\mathrm{C}$ is $0.012\\ \\mathrm{ohm}^{-1}\\ \\mathrm{cm}^{-1}$. The resistance of cell containing the solution at the same temperature was found to be $55\\ \\mathrm{ohm}$. The cell constant will be",
    [
      "$0.142\\ \\mathrm{cm}^{-1}$",
      "$0.66\\ \\mathrm{cm}^{-1}$",
      "$0.918\\ \\mathrm{cm}^{-1}$",
      "$1.12\\ \\mathrm{cm}^{-1}$"
    ],
    2,
    "AIPMT 1999 · Conductance And Electrolysis",
    "Given: $\\kappa =0.012\\ \\mathrm{ohm}^{-1}\\ \\mathrm{cm}^{-1}$, $R=55\\ \\mathrm{ohm}$.\n$\\kappa =\\frac{1}{R}\\times \\frac{l}{A}=\\frac{G^{*}}{R}$, where $G^{*}=\\frac{l}{A}$ is the cell constant.\n$G^{*}=\\kappa R=0.012\\times 55=0.66\\ \\mathrm{cm}^{-1}$"
  ],
  [
    "For the cell reaction\n$\\mathrm{Cu}^{2+}(C_{1}\\ \\mathrm{aq})+\\mathrm{Zn}(\\mathrm{s})\\rightleftharpoons \\mathrm{Zn}^{2+}(C_{2}\\ \\mathrm{aq})+\\mathrm{Cu}(\\mathrm{s})$\nof an electrochemical cell, the change in free energy ($\\Delta G$) at a given temperature is a function of",
    [
      "$\\ln (C_{1})$",
      "$\\ln (C_{2}/C_{1})$",
      "$\\ln (C_{2})$",
      "$\\ln (C_{1}+C_{2})$"
    ],
    2,
    "AIPMT 1998 · Electrochemical Series Cell And Their Emf",
    "$\\Delta G=\\Delta G^{\\circ }+RT\\ln Q$, where $Q$ is the reaction quotient.\nSolids are omitted from $Q$: $Q=\\frac{[\\mathrm{Zn}^{2+}]}{[\\mathrm{Cu}^{2+}]}=\\frac{C_{2}}{C_{1}}$\n$\\Delta G=\\Delta G^{\\circ }+RT\\ln \\frac{C_{2}}{C_{1}}$, so at a given temperature $\\Delta G$ is a function of $\\ln (C_{2}/C_{1})$."
  ],
  [
    "Without losing its concentration $\\mathrm{ZnCl}_{2}$ solution cannot be kept in contact with",
    [
      "Au",
      "Al",
      "Pb",
      "Ag"
    ],
    2,
    "AIPMT 1998 · Electrochemical Series Cell And Their Emf",
    "A metal placed above zinc in the electrochemical series (more negative $E^{\\circ }$) displaces $\\mathrm{Zn}^{2+}$ from solution.\n$E^{\\circ }(\\mathrm{Al}^{3+}/\\mathrm{Al})=-1.66\\ \\mathrm{V}$ is lower than $E^{\\circ }(\\mathrm{Zn}^{2+}/\\mathrm{Zn})=-0.76\\ \\mathrm{V}$: $2\\mathrm{Al}+3\\mathrm{ZnCl}_{2}\\rightarrow 2\\mathrm{AlCl}_{3}+3\\mathrm{Zn}$, so the $\\mathrm{ZnCl}_{2}$ concentration falls.\nAu, Pb and Ag lie below zinc and do not react with $\\mathrm{ZnCl}_{2}$."
  ],
  [
    "$E^{\\circ }$ for the cell, $\\mathrm{Zn}\\ |\\ \\mathrm{Zn}_{(\\mathrm{aq})}^{2+}\\ ||\\ \\mathrm{Cu}_{(\\mathrm{aq})}^{2+}\\ |\\ \\mathrm{Cu}$ is $1.10\\ \\mathrm{V}$ at $25\\ ^{\\circ }\\mathrm{C}$, the equilibrium constant for the reaction $\\mathrm{Zn}+\\mathrm{Cu}_{(\\mathrm{aq})}^{2+}\\rightleftharpoons \\mathrm{Cu}+\\mathrm{Zn}_{(\\mathrm{aq})}^{2+}$ is the order of",
    [
      "$10^{+18}$",
      "$10^{+17}$",
      "$10^{-28}$",
      "$10^{-37}$"
    ],
    4,
    "AIPMT 1997 · Electrochemical Series Cell And Their Emf",
    "At $298\\ \\mathrm{K}$, $\\log K=\\frac{nE^{\\circ }_{\\text{cell}}}{0.0591}$, with $n=2$ for this reaction.\n$\\log K=\\frac{2\\times 1.10}{0.0591}=37.2$\n$K\\approx 1.6\\times 10^{37}$, i.e. of the order of $10^{+37}$.\nA positive $E^{\\circ }_{\\text{cell}}$ always gives $K>1$, so a value with a negative exponent cannot be correct; none of the printed options equals $10^{+37}$."
  ],
  [
    "The molar conductances of NaCl, HCl and $\\mathrm{CH}_{3}\\mathrm{COONa}$ at infinite dilution are 126.45, 426.16 and $91\\ \\mathrm{ohm}^{-1}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$ respectively. The molar conductance of $\\mathrm{CH}_{3}\\mathrm{COOH}$ at infinite dilution $(\\Lambda _{m}^{\\infty })$ is",
    [
      "$698.28\\ \\mathrm{ohm}^{-1}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$",
      "$540.48\\ \\mathrm{ohm}^{-1}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$",
      "$201.28\\ \\mathrm{ohm}^{-1}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$",
      "$390.71\\ \\mathrm{ohm}^{-1}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$"
    ],
    4,
    "AIPMT 1997 · Conductance And Electrolysis",
    "By Kohlrausch's law, $\\Lambda _{m}^{\\infty }$ of an electrolyte is the sum of the limiting molar conductivities of its ions.\n$\\Lambda _{m}^{\\infty }(\\mathrm{CH}_{3}\\mathrm{COOH})=\\Lambda _{m}^{\\infty }(\\mathrm{CH}_{3}\\mathrm{COONa})+\\Lambda _{m}^{\\infty }(\\mathrm{HCl})-\\Lambda _{m}^{\\infty }(\\mathrm{NaCl})$\n$=91+426.16-126.45=390.71\\ \\mathrm{ohm}^{-1}\\ \\mathrm{cm}^{2}\\ \\mathrm{mol}^{-1}$"
  ],
  [
    "A 5 ampere current is passed through a solution of zinc sulphate for 40 minutes. The amount of zinc deposited at the cathode is",
    [
      "$0.4065\\ \\mathrm{g}$",
      "$65.04\\ \\mathrm{g}$",
      "$40.65\\ \\mathrm{g}$",
      "$4.065\\ \\mathrm{g}$"
    ],
    4,
    "AIPMT 1996 · Conductance And Electrolysis",
    "Charge passed: $Q=It=5\\times 40\\times 60=12000\\ \\mathrm{C}$.\n$\\mathrm{Zn}^{2+}+2e^{-}\\rightarrow \\mathrm{Zn}$: $2\\times 96500\\ \\mathrm{C}$ deposit 1 mol ($65.38\\ \\mathrm{g}$) of zinc.\nMass of Zn $=\\frac{65.38\\times 12000}{2\\times 96500}\\approx 4.065\\ \\mathrm{g}$"
  ],
  [
    "Reduction potential for the following half-cell reactions are\n$\\mathrm{Zn}=\\mathrm{Zn}^{2+}+2e^{-}$; $E^{\\circ }=+0.76\\ \\mathrm{V}$;\n$\\mathrm{Fe}=\\mathrm{Fe}^{2+}+2e^{-}$; $E^{\\circ }=+0.44\\ \\mathrm{V}$.\nThe EMF for the cell reaction\n$\\mathrm{Fe}^{2+}+\\mathrm{Zn}\\rightarrow \\mathrm{Zn}^{2+}+\\mathrm{Fe}$ will be",
    [
      "$-0.32\\ \\mathrm{V}$",
      "$+1.20\\ \\mathrm{V}$",
      "$-1.20\\ \\mathrm{V}$",
      "$+0.32\\ \\mathrm{V}$"
    ],
    4,
    "AIPMT 1996 · Electrochemical Series Cell And Their Emf",
    "The half-reactions are written as oxidations, so the given values are oxidation potentials: $E^{\\circ }_{\\text{ox}}(\\mathrm{Zn})=+0.76\\ \\mathrm{V}$, $E^{\\circ }_{\\text{ox}}(\\mathrm{Fe})=+0.44\\ \\mathrm{V}$.\nIn the cell reaction Zn is oxidised and $\\mathrm{Fe}^{2+}$ is reduced, for which $E^{\\circ }_{\\text{red}}(\\mathrm{Fe}^{2+}/\\mathrm{Fe})=-0.44\\ \\mathrm{V}$.\n$E^{\\circ }_{\\text{cell}}=E^{\\circ }_{\\text{ox}}(\\mathrm{Zn})+E^{\\circ }_{\\text{red}}(\\mathrm{Fe}^{2+}/\\mathrm{Fe})=0.76-0.44=+0.32\\ \\mathrm{V}$"
  ],
  [
    "An electrochemical cell is set up as : $\\mathrm{Pt};\\ \\mathrm{H}_{2}\\ (1\\ \\mathrm{atm})\\ |\\ \\mathrm{HCl}\\ (0.1\\ \\mathrm{M})\\ ||\\ \\mathrm{CH}_{3}\\mathrm{COOH}\\ (0.1\\ \\mathrm{M})\\ |\\ \\mathrm{H}_{2}\\ (1\\ \\mathrm{atm});\\ \\mathrm{Pt}$. The e.m.f. of this cell will not be zero, because",
    [
      "acids used in two compartments are different",
      "e.m.f. depends on molarities of acids used",
      "the temperature is constant",
      "pH of 0.1 M HCl and 0.1 M $\\mathrm{CH}_{3}\\mathrm{COOH}$ is not same"
    ],
    4,
    "AIPMT 1995 · Electrochemical Series Cell And Their Emf",
    "Both electrodes are hydrogen electrodes at 1 atm, so the emf arises only from the difference in $[\\mathrm{H}^{+}]$: $E=0.0591\\log \\frac{[\\mathrm{H}^{+}]_{\\text{right}}}{[\\mathrm{H}^{+}]_{\\text{left}}}$ at 298 K.\n0.1 M HCl is a strong acid, $[\\mathrm{H}^{+}]=0.1\\ \\mathrm{M}$ (pH 1); 0.1 M $\\mathrm{CH}_{3}\\mathrm{COOH}$ is a weak acid, $[\\mathrm{H}^{+}]\\approx 1.3\\times 10^{-3}\\ \\mathrm{M}$ (pH about 2.9).\nSince the pH ($[\\mathrm{H}^{+}]$) of the two solutions is different, the emf is not zero; equal molarity alone does not decide it."
  ],
  [
    "Standard reduction potentials at $25\\ ^{\\circ }\\mathrm{C}$ of $\\mathrm{Li}^{+}|\\mathrm{Li}$, $\\mathrm{Ba}^{2+}|\\mathrm{Ba}$, $\\mathrm{Na}^{+}|\\mathrm{Na}$ and $\\mathrm{Mg}^{2+}|\\mathrm{Mg}$ are $-3.05$, $-2.90$, $-2.71$ and $-2.37$ volt respectively. Which one of the following is the strongest oxidising agent?",
    [
      "$\\mathrm{Ba}^{2+}$",
      "$\\mathrm{Mg}^{2+}$",
      "$\\mathrm{Na}^{+}$",
      "$\\mathrm{Li}^{+}$"
    ],
    2,
    "AIPMT 1994 · Electrochemical Series Cell And Their Emf",
    "The higher (less negative) the standard reduction potential, the greater the tendency of the ion to gain electrons, i.e. the stronger it is as an oxidising agent.\nOrder of $E^{\\circ }$: $\\mathrm{Mg}^{2+}$ $(-2.37\\ \\mathrm{V})>\\mathrm{Na}^{+}$ $(-2.71\\ \\mathrm{V})>\\mathrm{Ba}^{2+}$ $(-2.90\\ \\mathrm{V})>\\mathrm{Li}^{+}$ $(-3.05\\ \\mathrm{V})$.\nSo $\\mathrm{Mg}^{2+}$ is the strongest oxidising agent among these ions."
  ],
  [
    "To protect iron against corrosion, the most durable metal plating on it, is",
    [
      "copper plating",
      "zinc plating",
      "nickel plating",
      "tin plating."
    ],
    3,
    "AIPMT 1994 · Batteries Fuel Cells And Corrosion",
    "Nickel is hard, wears slowly and becomes passive in air: a thin, adherent oxide film forms on its surface and stops further attack.\nA nickel coat therefore lasts long and keeps air and moisture away from the iron beneath it.\nCopper and tin coatings are softer, and once scratched they make the exposed iron corrode faster, since Fe is more active than Cu or Sn.\nZinc protects iron sacrificially even when scratched, but the zinc layer itself is slowly used up."
  ],
  [
    "When $\\mathrm{CuSO}_{4}$ is electrolysed using platinum electrodes,",
    [
      "copper is liberated at cathode, sulphur at anode",
      "copper is liberated at cathode, oxygen at anode",
      "sulphur is liberated at cathode, oxygen at anode",
      "oxygen is liberated at cathode, copper at anode."
    ],
    2,
    "AIPMT 1993 · Conductance And Electrolysis",
    "Cathode: $\\mathrm{Cu}^{2+}$ ($E^{\\circ }=+0.34\\ \\mathrm{V}$) is reduced far more easily than water, so $\\mathrm{Cu}^{2+}+2\\mathrm{e}^{-}\\rightarrow \\mathrm{Cu}$.\nAnode (inert Pt): $\\mathrm{SO}_{4}^{2-}$ is very hard to oxidise, so water is oxidised instead: $2\\mathrm{H}_{2}\\mathrm{O}\\rightarrow \\mathrm{O}_{2}+4\\mathrm{H}^{+}+4\\mathrm{e}^{-}$.\nSo copper is deposited at the cathode and oxygen is evolved at the anode (the solution becomes acidic)."
  ],
  [
    "On electrolysis of dilute sulphuric acid using platinum electrodes, the product obtained at the anode will be",
    [
      "hydrogen",
      "oxygen",
      "hydrogen sulphide",
      "sulphur dioxide"
    ],
    2,
    "AIPMT 1992 · Conductance And Electrolysis",
    "At the anode the competing species are $\\mathrm{SO}_{4}^{2-}$ ions and water; in dilute solution water is oxidised more easily.\nAnode: $2\\mathrm{H}_{2}\\mathrm{O}\\rightarrow \\mathrm{O}_{2}+4\\mathrm{H}^{+}+4e^{-}$\nCathode: $2\\mathrm{H}^{+}+2e^{-}\\rightarrow \\mathrm{H}_{2}$\nSo oxygen is obtained at the anode (and hydrogen at the cathode)."
  ]
];

export const chem17Pyqs: Question[] = buildChapterPyqs('chem-ch17', RAW_PYQS);
