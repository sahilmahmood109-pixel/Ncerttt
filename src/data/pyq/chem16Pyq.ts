import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Consider the following statements about the solutions formed by mixing two liquids.\nA. An ideal solution thus formed obeys Raoult's law throughout the composition range.\nB. Mixture of chloroform and acetone shows negative deviation from Raoult's law.\nC. Mixture of aniline and phenol shows positive deviation from Raoult's law.\nChoose the correct statements from the options given below:",
    [
      "A and C only",
      "A and B only",
      "B and C only",
      "A only"
    ],
    2,
    "RE-NEET 2026 · Relative Lowering Of Vapour Pressure And Roults Law",
    "In the case of phenol and aniline solution, the intermolecular hydrogen bonding between phenolic proton and lone pair on nitrogen atom of aniline is stronger than the respective intermolecular hydrogen bonding between similar molecules. Therefore it shows negative deviation."
  ],
  [
    "Assertion A: For an ideal solution formed by mixing liquids $\\mathbf{P}$ and $\\mathbf{Q},\\Delta _{\\text{mix }}H=0$ and $\\Delta _{\\text{mix }}V=0$\nReason R: No interactions occur between P and Q\nIn the light of the above statements, choose the most appropriate answer from the options given below.",
    [
      "$\\mathbf{A}$ is not correct but $\\mathbf{R}$ is correct",
      "Both $\\mathbf{A}$ and $\\mathbf{R}$ are correct and $\\mathbf{R}$ is the correct explanation of $\\mathbf{A}$",
      "Both $\\mathbf{A}$ and $\\mathbf{R}$ are correct but $\\mathbf{R}$ is NOT the correct explanation of $\\mathbf{A}$",
      "$\\mathbf{A}$ is correct but $\\mathbf{R}$ is not correct"
    ],
    4,
    "RE-NEET 2026 · Relative Lowering Of Vapour Pressure And Roults Law",
    "For ideal solution, $\\Delta _{\\text{mix }}\\mathrm{H}=0$ and $\\Delta _{\\text{mix }}\\mathrm{V}=0$\nIn Ideal solution energy required to break interaction between P-P and Q-Q will be same as the energy released on the interaction of P-Q."
  ],
  [
    "Identify the correct statements :\n(A) The molality of 2.5 g of ethanoic acid (Molar mass : $60\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$ ) in 75 g of benzene solution is 0.556 m .\n(B) The molarity of a solution containing 5 g of NaOH (molar mass : $40\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$ ) in 450 mL of solution is 0.278 M at 298 K .\n(C) Aquatic species are more comfortable in cold water.\n(D) The solubility of gas increases with decrease in pressure.\n(E) For a binary mixture of $A$ and $B$, the number of moles of $A$ and $B$ are $n_{A}$ and $n_{B}$ respectively. The mole fraction of $B$ will be $x_{B}=\\frac{n_{A}}{n_{A}+n_{B}}$.\nChoose the correct answer from the options given below :",
    [
      "A, B and C only",
      "A and B only",
      "A and C only",
      "A, D and E only"
    ],
    1,
    "NEET 2026 · Henrys Law",
    "(A) To calculate molality, we use the formula:\n$\\text{Molality}=\\frac{\\text{moles of solute}}{\\text{mass of solvent (in kg)}}$\nMoles of ethanoic acid $=\\frac{2.5}{60}$ and mass of benzene $=75\\text{ g}=0.075\\text{ kg}$.\nSo, $\\text{Molality}=\\frac{2.5/60}{0.075}=0.556\\ \\text{molal}$\nTherefore, statement (A) is correct.\n(B) To calculate molarity, we use the formula:\n$\\text{Molarity}=\\frac{\\text{moles of solute}}{\\text{volume of solution (in L)}}$\nMoles of NaOH $=\\frac{5}{40}$ and volume $=450\\text{ mL}=0.45\\text{ L}$.\nSo, $\\text{Molarity}=\\frac{5/40}{0.45}=0.278\\ \\text{M}$\nHence, statement (B) is also correct.\n(C) Aquatic animals find cold water more suitable because the solubility of gases increases when temperature decreases. From Henry’s law:\n$K_{H}\\propto \\text{Temperature}\\ \\text{and}\\ K_{H}\\propto \\frac{1}{\\text{Solubility}}$\nThis means higher temperature reduces gas solubility. So, statement (C) is correct.\n(D) According to Henry’s law, the relationship between pressure and solubility is given by:\n$P=K_{H}X$\nHere, $P\\propto X$, i.e., solubility increases with an increase in pressure. So, the statement “solubility decreases with pressure” is incorrect.\n(E) The mole fraction of component B in a binary mixture is given by:\n$x_{B}=\\frac{n_{B}}{n_{A}+n_{B}}$\nThe given statement uses $n_{A}$ in the numerator, which is wrong. Hence, (E) is incorrect."
  ],
  [
    "Mixture of chloroform and acetone forms a solution with negative deviation from Raoult's law due to :",
    [
      "Increase in escaping tendency of molecules of each component.",
      "Formation of hydrogen bonding between acetone and chloroform",
      "Stronger intermolecular forces between chloroform molecules than those between chloroform and acetone molecules.",
      "Repulsive forces."
    ],
    2,
    "NEET 2026 · Relative Lowering Of Vapour Pressure And Roults Law",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1iky/6b9720f4-8bcf-4365-8fad-8ffa220b6259/471b0320-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1ikz.png]]\n\nAcetone and chloroform show negative deviation from Raoult's law due to stronger H-bonding between acetone and chloroform mixture.\nHence, escaping tendency decreases\n∴ Vapour pressure decreases\n∴ Boiling point increases."
  ],
  [
    "Match List-I with List-II\n\n[[TABLE]]\n[[TH]] || List - I (Example) || || List - II (Type of Solution)\nA || Humidity || I || Solid in solid\nB || Alloys || II || Liquid in gas\nC || Amalgams || III || Solid in gas\nD || Smoke || IV || Liquid in solid\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-III, B-I, C-IV, D-II",
      "A-III, B-II, C-I, D-IV",
      "A-II, B-IV, C-I,D-III",
      "A-II, B-I, C-IV, D-III"
    ],
    4,
    "NEET 2025 · Depression In Freezing Point",
    "$\\cdot$ Humidity is a solution of liquid in gas\n$\\cdot$ Alloy is a solution of solid in solid\n$\\cdot$ Amalgam is a solution of liquid in solid\n$\\cdot$ Smoke is a solution of solid in gas"
  ],
  [
    "5 moles of liquid X and 10 moles of liquid Y make a solution having a vapour pressure of 70 torr. The vapour pressures of pure $X$ and $Y$ are 63 torr and 78 torr respectively. Which of the following is true regarding the described solution?",
    [
      "The solution is ideal.",
      "The solution has volume greater than the sum of individual volumes.",
      "The solution shows positive deviation.",
      "The solution shows negative deviation."
    ],
    4,
    "NEET 2025 · Relative Lowering Of Vapour Pressure And Roults Law",
    "Given:\n5 moles of liquid X\n10 moles of liquid Y\nThe total moles in the solution are 15 (5 moles X + 10 moles Y).\nThe mole fraction of X ($X_{x}$) is:\n$\\frac{5}{15}=\\frac{1}{3}$\nThe mole fraction of Y ($X_{y}$) is:\n$\\frac{10}{15}=\\frac{2}{3}$\nThe vapor pressures of pure liquids are:\n$P^{\\circ }_{x}=63$ torr for liquid X\n$P^{\\circ }_{y}=78$ torr for liquid Y\nUsing Raoult's Law for an ideal solution, the total vapor pressure ($P_{\\text{total}}$) is calculated as:\n$P_{\\text{total}}=X_{x}\\cdot P^{\\circ }_{x}+X_{y}\\cdot P^{\\circ }_{y}$\nSubstitute the values:\n$P_{\\text{total}}=(\\frac{1}{3}\\times 63)+(\\frac{2}{3}\\times 78)$\nCalculate each term:\n$=21+52$\n$=73\\text{ torr}$\nThe observed vapor pressure of the solution is 70 torr, which is lower than the calculated ideal pressure of 73 torr. This indicates a negative deviation from Raoult's Law because the observed vapor pressure is less than expected for an ideal solution. Therefore, the solution exhibits stronger intermolecular attractions than those in an ideal solution, leading to a lower vapor pressure."
  ],
  [
    "Mass of glucose $(\\mathrm{C}_{6}\\mathrm{H}_{12}\\mathrm{O}_{6})$ required to be dissolved to prepare one litre of its solution which is isotonic with $15\\ \\mathrm{g}\\ \\mathrm{L}^{-1}$ solution of urea $(\\mathrm{NH}_{2}\\mathrm{CONH}_{2})$ is (Given: Molar mass in $\\mathrm{g}\\mathrm{mol}^{-1}\\mathrm{C}:12,\\mathrm{H}:1,\\mathrm{O}:16,\\ \\mathrm{N}:14$)",
    [
      "55 g",
      "15 g",
      "30 g",
      "45 g"
    ],
    4,
    "NEET 2024 (Re-Examination) · Osmotic Pressure",
    "For isotonic solutions [osmotic pressure must be equal]\n\n$\\pi _{1}=\\pi _{2}$\n$C_{1}RT=C_{2}RT$\n$C_{1}=C_{2}$\n$\\frac{\\mathrm{m}}{180\\times 1}=\\frac{15}{60\\times 1}\\ \\text{ ( }\\mathrm{m}\\text{ is the mass of glucose) }$\n$\\mathrm{m}=\\frac{180}{4}=45\\ \\mathrm{g}$"
  ],
  [
    "The Henry's law constant $(\\mathrm{K}_{\\mathrm{H}})$ values of three gases $(\\mathrm{A},\\mathrm{B},\\mathrm{C})$ in water are $145,2\\times 10^{-5}$ and $35\\ \\mathrm{kbar}$ respectively. The solubility of these gases in water follows the order:",
    [
      "B > A > C",
      "B > C > A",
      "A > C > B",
      "A > B > C"
    ],
    2,
    "NEET 2024 · Henrys Law",
    "According to Henry's law, the solubility of a gas in a liquid under constant temperature is directly proportional to the partial pressure of the gas above the liquid but is inversely proportional to the Henry's law constant $(\\mathrm{K}_{\\mathrm{H}})$ for the gas. Henry's law can be expressed as:\n$\\mathrm{c}=\\frac{\\mathrm{P}}{\\mathrm{K}_{\\mathrm{H}}}$\nwhere $\\mathrm{c}$ is the concentration (or solubility) of the gas in the liquid, $\\mathrm{P}$ is the partial pressure of the gas, and $\\mathrm{K}_{\\mathrm{H}}$ is Henry's law constant.\nFrom the equation, it is clear that the solubility of the gas is inversely related to $\\mathrm{K}_{\\mathrm{H}}$; if $\\mathrm{K}_{\\mathrm{H}}$ increases, the solubility decreases, and vice versa.\nIn the given problem, you have the $\\mathrm{K}_{\\mathrm{H}}$ values of the gases A, B, and C as follows:\n\n• A: 145 kbar\n\n• B: $2\\times 10^{-5}\\ \\mathrm{kbar}$\n\n• C: 35 kbar\n\nComparing the $\\mathrm{K}_{\\mathrm{H}}$ values:\n\n• Gas B has the lowest $\\mathrm{K}_{\\mathrm{H}}$ and hence the highest solubility.\n\n• Gas A, with the highest $\\mathrm{K}_{\\mathrm{H}}$ among the three, will have the lowest solubility.\n\n• Gas C has a $\\mathrm{K}_{\\mathrm{H}}$ value less than A but greater than B, so its solubility will be lower than B but higher than A.\n\nTherefore, the order of solubility of the gases in water from the highest to the lowest is:\nB > C > A\nThus, the correct option is:\nOption B: B > C > A"
  ],
  [
    "The plot of osmotic pressure (П) vs concentration $(\\mathrm{mol}\\ \\mathrm{L}^{-1})$ for a solution gives a straight line with slope $25.73\\ \\mathrm{L}\\ \\mathrm{bar}\\ \\mathrm{mol}^{-1}$. The temperature at which the osmotic pressure measurement is done is\n(Use $\\mathrm{R}=0.083\\ \\mathrm{L}\\ \\mathrm{bar}\\ \\mathrm{mol}^{-1}\\ \\mathrm{K}^{-1}$)",
    [
      "$37^{\\circ }\\mathrm{C}$",
      "$310^{\\circ }\\mathrm{C}$",
      "$25.73^{\\circ }\\mathrm{C}$",
      "$12.05^{\\circ }\\mathrm{C}$"
    ],
    1,
    "NEET 2024 · Osmotic Pressure",
    "The relationship between the osmotic pressure $(\\Pi )$ of a solution and its concentration $(c)$ can be derived from the van't Hoff equation for dilute solutions, which is given by:\n$\\Pi =cRT$\nwhere:\n\n• $\\Pi$ is the osmotic pressure,\n\n• $c$ is the concentration of the solution in moles per liter,\n\n• $R$ is the ideal gas constant in appropriate units, and\n\n• $T$ is the temperature in Kelvin.\n\nAccording to the problem, the slope of the $\\Pi$ vs $c$ plot is given as $25.73\\ \\mathrm{L}\\ \\mathrm{bar}\\ \\mathrm{mol}^{-1}$ which corresponds to the product $RT$ from the van't Hoff equation. We are provided with the value of the gas constant $R=0.083\\ \\mathrm{L}\\ \\mathrm{bar}\\ \\mathrm{mol}^{-1}\\ \\mathrm{K}^{-1}$.\nTo find the temperature $T$, we use the following equation derived from the slope of the line:\n$RT=25.73\\ \\mathrm{L}\\ \\mathrm{bar}\\ \\mathrm{mol}^{-1}$\nTo isolate $T$, we rearrange the equation:\n$T=\\frac{25.73\\ \\mathrm{L}\\ \\mathrm{bar}\\ \\mathrm{mol}^{-1}}{0.083\\ \\mathrm{L}\\ \\mathrm{bar}\\ \\mathrm{mol}^{-1}\\ \\mathrm{K}^{-1}}\\approx 310\\ \\mathrm{K}$\nTo convert this temperature from Kelvin to Celsius, we use the conversion formula:\n$T_{\\text{Celsius}}=T_{\\text{Kelvin}}-273.15$\n$T_{\\text{Celsius}}=310\\ \\mathrm{K}-273.15\\approx 36.85^{\\circ }\\mathrm{C}$\nThis value is closest to $37^{\\circ }\\mathrm{C}$, which corresponds to Option A. Therefore, the temperature at which the osmotic pressure measurement is done is approximately $37^{\\circ }\\mathrm{C}$."
  ],
  [
    "Which amongst the following aqueous solution of electrolytes will have minimum elevation in boiling point? Choose the correct option :-",
    [
      "0.05 M NaCl",
      "0.1 M KCl",
      "0.1 M MgSO${}_{4}$",
      "1 M NaCl"
    ],
    1,
    "NEET 2023 Manipur · Elevation In Boiling Point",
    "$\\mathrm{i}\\times \\mathrm{M}\\downarrow \\Rightarrow \\Delta \\mathrm{T}_{\\mathrm{b}}\\downarrow$\n\n[[TABLE]]\n[[TH]]Electrolyte || $\\mathrm{i}\\times \\mathrm{M}$\n$\\mathrm{NaCl}$ || $2\\times 0.05=0.1$\n$\\mathrm{KCl}$ || $2\\times 0.1=0.2$\n$\\mathrm{MgSO}_{4}$ || $2\\times 0.1=0.2$\n$\\mathrm{NaCl}$ || $2\\times 1=2$\n[[/TABLE]]"
  ],
  [
    "K[[SUB:H]] value for some gases at the same temperature 'T' are given :\n\n[[TABLE]]\n[[TH]]Gas || K${}_{H}$/k bar\nAr || 40.3\nCO${}_{2}$ || 1.67\nHCHO || 1.83 $\\times$ 10${}^{-5}$\nCH${}_{4}$ || 0.413\n[[/TABLE]]\n\nwhere K[[SUB:H]] is Henry's Law constant in water. The order of their solubility in water is :",
    [
      "HCHO < CH[[SUB:4]] < CO[[SUB:2]] < Ar",
      "Ar < CO[[SUB:2]] < CH[[SUB:4]] < HCHO",
      "Ar < CH[[SUB:4]] < CO[[SUB:2]] < HCHO",
      "HCHO < CO[[SUB:2]] < CH[[SUB:4]] < Ar"
    ],
    2,
    "NEET 2022 Phase 2 · Henrys Law",
    "According to Henry's Law,\np = K[[SUB:H]]x\nWhere 'p' is partial pressure of gas in vapour phase.\nK[[SUB:H]] is Henry's Law constant.\n'x' is mole fraction of gas in liquid.\nHigher the value of K[[SUB:H]] at a given pressure, lower is the solubility of the gas in the liquid.\n$\\therefore$ Solubility : Ar < CO[[SUB:2]] < CH[[SUB:4]] < HCHO"
  ],
  [
    "The following solutions were prepared by dissolving 10 g of glucose (C[[SUB:6]]H[[SUB:12]]O[[SUB:6]]) in 250 ml of water (P[[SUB:1]]), 10 g of urea (CH[[SUB:4]]N[[SUB:2]]O) in 250 ml of water (P[[SUB:2]]) and 10 g of sucrose (C[[SUB:12]]H[[SUB:22]]O[[SUB:11]]) in 250 ml of water (P[[SUB:3]]). The right option for the decreasing order of osmotic pressure of these solutions is :",
    [
      "P[[SUB:3]] > P[[SUB:1]] > P[[SUB:2]]",
      "P[[SUB:2]] > P[[SUB:1]] > P[[SUB:3]]",
      "P[[SUB:1]] > P[[SUB:2]] > P[[SUB:3]]",
      "P[[SUB:2]] > P[[SUB:3]] > P[[SUB:1]]"
    ],
    2,
    "NEET 2021 · Osmotic Pressure",
    "For a dilute solution, osmotic pressure is given by\n$\\pi =CRT=\\frac{w}{MV}RT,$\nwhere $w$ is the mass of solute, $M$ is its molar mass, and $V$ is the volume of the solution.\nGlucose, urea, and sucrose are non-electrolytes, so they do not dissociate into ions in water. At the same temperature, taking the solution volumes as approximately equal, the solute masses and volumes are the same. Hence,\n$\\pi \\propto \\frac{1}{M}.$\nTheir molar masses are:\n\n• Glucose: $M_{1}=180\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$\n\n• Urea: $M_{2}=60\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$\n\n• Sucrose: $M_{3}=342\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$\n\nUrea has the lowest molar mass, so $10\\ \\mathrm{g}$ of urea gives the greatest number of solute particles and the highest osmotic pressure. Sucrose has the highest molar mass and the lowest osmotic pressure.\nThus, the decreasing order is\n$P_{2}>P_{1}>P_{3}.$\nOption B is correct."
  ],
  [
    "The correct option for the value of vapour pressure of a solution at 45${}^{\\circ }$C with benzene to octane in molar ratio 3 : 2 is :\n\n[At 45${}^{\\circ }$C vapour pressure of benzene is 280 mm Hg and that of octane is 420 mm Hg. Assume Ideal gas]",
    [
      "350 mm of Hg",
      "160 mm of Hg",
      "168 mm of Hg",
      "336 mm of Hg"
    ],
    4,
    "NEET 2021 · Relative Lowering Of Vapour Pressure And Roults Law",
    "Given : $n_{C_{6}H_{6}}:n_{C_{8}H_{18}}=3:2$\n\nSo, $\\chi _{C_{6}H_{6}}=\\frac{3}{5},\\chi _{C_{8}H_{18}}=\\frac{2}{5}$\n\nTotal vapour pressure of solution,\n\n$p_{s}=p_{C_{6}H_{6}}^{o}\\chi _{C_{6}H_{6}}+p_{C_{8}H_{18}}^{o}\\chi _{C_{8}H_{18}}$\n\n$=280\\times \\frac{3}{5}+420\\times \\frac{2}{5}$\n\n$=168+168$\n\n$=336$ mm of Hg"
  ],
  [
    "If 8 g of a non-electrolyte solute is dissolved in 114 g of n-octane to reduce its vapour pressure to 80%, the molar mass (in $\\mathrm{g}\\ \\mathrm{mol}^{-1}$) of the solute is\n[Given that molar mass of n-octane is $114\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$]",
    [
      "20",
      "40",
      "60",
      "80"
    ],
    2,
    "NEET 2020 Phase 2 · Relative Lowering Of Vapour Pressure And Roults Law",
    "Given: $w_{B}=8\\ \\mathrm{g}$, $w_{A}=114\\ \\mathrm{g}$, $M_{A}=114\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$, $p_{s}=0.80\\ p^{\\circ }$, so $\\frac{p^{\\circ }-p_{s}}{p^{\\circ }}=0.20$.\nFor a dilute solution, $\\frac{p^{\\circ }-p_{s}}{p^{\\circ }}\\approx \\frac{n_{B}}{n_{A}}=\\frac{w_{B}\\ M_{A}}{M_{B}\\ w_{A}}$.\n$0.20=\\frac{8\\times 114}{M_{B}\\times 114}\\Rightarrow M_{B}=\\frac{8}{0.20}=40\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$\n(The exact form $x_{B}=0.20$ would give $32\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$, which is not offered; the intended answer uses the dilute-solution approximation.)"
  ],
  [
    "Isotonic solutions have same",
    [
      "boiling temperature",
      "vapour pressure",
      "freezing temperature",
      "osmotic pressure"
    ],
    4,
    "NEET 2020 Phase 2 · Osmotic Pressure",
    "Solutions having the same osmotic pressure at a given temperature are called isotonic solutions.\nSince $\\pi =CRT$, isotonic solutions have the same molar concentration of solute particles; no osmosis occurs when they are separated by a semipermeable membrane.\nExample: 0.9% (mass/volume) NaCl solution is isotonic with blood plasma."
  ],
  [
    "The freezing point depression constant (K[[SUB:f]]) of benzene is 5.12 K kg mol[[SUP:-1]]. The freezing point depression for the solution of molality 0.078 m containing a non-electrolyte solute in benzene is rounded off upto two decimal places :",
    [
      "0.80 K",
      "0.40 K",
      "0.60 K",
      "0.20 K"
    ],
    2,
    "NEET 2020 Phase 1 · Depression In Freezing Point",
    "$\\Delta T_{f}=k_{f}m$\n\n= 5.12 $\\times$ 0.078\n= 0.399 K = 0.4 K"
  ],
  [
    "The mixture which shows positive deviation from Raoult's law is :",
    [
      "Benzene + Toluene",
      "Acetone + Chloroform",
      "Chloroethane + Bromoethane",
      "Ethanol + Acetone"
    ],
    4,
    "NEET 2020 Phase 1 · Relative Lowering Of Vapour Pressure And Roults Law",
    "Pure ethanol molecules are hydrogen bonded. On adding acetone, its molecules get in between the ethanol molecules and break some of the hydrogen bonds between them. This weakness the intermolecular attractive interactions and the solution shows positive deviation from Raoult's law."
  ],
  [
    "Which of the following statements is correct regarding a solution of two components A and B exhibiting positive deviation from ideal behaviour?",
    [
      "Intermolecular attractive forces between A-A and B-B are equal to those between A-B.",
      "Intermolecular attractive forces between A-A and B-B are stronger than those between A-B.",
      "$\\Delta _{\\mathrm{mix}}H=0$ at constant T and P.",
      "$\\Delta _{\\mathrm{mix}}V=0$ at constant T and P."
    ],
    2,
    "NEET 2019 (Odisha) · Relative Lowering Of Vapour Pressure And Roults Law",
    "In positive deviation the A–B attractions are weaker than the A–A and B–B attractions, so molecules escape more easily and the vapour pressure is higher than Raoult's law predicts.\nSo statement 2 is correct; statement 1 (equal forces) describes an ideal solution.\nMixing in such solutions is endothermic and accompanied by expansion: $\\Delta _{\\mathrm{mix}}H>0$ and $\\Delta _{\\mathrm{mix}}V>0$, so statements 3 and 4 (true only for ideal solutions) are wrong."
  ],
  [
    "For an ideal solution, the correct option is :",
    [
      "$\\Delta$[[SUB:mix]]H = 0 at constant T and P",
      "$\\Delta$[[SUB:mix]]G = 0 at constant T and P",
      "$\\Delta$[[SUB:mix]]S = 0 at constant T and P",
      "$\\Delta$[[SUB:mix]]V $\\neq$ 0 at constant T and P"
    ],
    1,
    "NEET 2019 · Relative Lowering Of Vapour Pressure And Roults Law",
    "For an ideal solution at constant T and P,\n\n$\\Delta$[[SUB:mix]]H = 0, $\\Delta$[[SUB:mix]]S > 0, $\\Delta$[[SUB:mix]]G < 0 and $\\Delta$[[SUB:mix]]V = 0."
  ],
  [
    "The mixture that forms maximum boiling\nazeotrope is :",
    [
      "Ethanol + Water",
      "Acetone + Carbon disulphide",
      "Heptane + Octane",
      "Water + Nitric acid"
    ],
    4,
    "NEET 2019 · Relative Lowering Of Vapour Pressure And Roults Law",
    "Maximum boiling azeotrope is shown by\nsolution which shows negative deviation from\nRaoult's law. Except water + Nitric acid, all other\nmixtures show positive deviation (heptane + octane is nearly ideal)."
  ],
  [
    "If molality of the dilute solution is doubled, the value of molal depression constant (K[[SUB:f]]) will be",
    [
      "halved",
      "tripled",
      "unchanged",
      "doubled."
    ],
    3,
    "NEET 2017 · Depression In Freezing Point",
    "The value of molal depression constant,\nK[[SUB:f]]\nis constant for a particular solvent, thus, it will be\nunchanged when molality of the dilute solution is\ndoubled."
  ],
  [
    "The van't Hoff factor (i) for a dilute aqueous solution of the strong electrolyte barium hydroxide is",
    [
      "0",
      "1",
      "2",
      "3"
    ],
    4,
    "NEET 2016 Phase 2 · Abnormal Colligative Property And Vant Hoff Factor",
    "Ba(OH)[[SUB:2]] is a strong electrolyte and undergoes\ncent percent dissociation in a dilute aqueous\nsolution.\n\nBa(OH)[[SUB:2(aq)]] $\\rightarrow$ Ba[[SUP:2+]][[SUB:(aq)]]\n+ 2OH[[SUP:–]][[SUB:(aq)]]\n\nThus, van’t Hoff factor i = 3."
  ],
  [
    "Which one of the following is incorrect for ideal solution?",
    [
      "$\\Delta H_{mix}=0$",
      "$\\Delta U_{mix}=0$",
      "$\\Delta P=P_{obs}-P$[[SUB:calculated by Raoult's law]]",
      "$\\Delta G_{mix}=0$"
    ],
    4,
    "NEET 2016 Phase 2 · Relative Lowering Of Vapour Pressure And Roults Law",
    "For ideal solution, we have\n\n$\\Delta$H[[SUB:mix]] = 0, $\\Delta$V[[SUB:mix]] = 0\n\nNow U[[SUB:mix]] = ∆H[[SUB:mix]] – P$\\Delta$V[[SUB:mix]]\n\n$\\therefore$ $\\Delta$U[[SUB:mix]] = 0\n\nAlso, for an ideal solution,\n\np[[SUB:A]] = x[[SUB:A]]p[[SUB:A]][[SUP:o]], p[[SUB:B]] = x[[SUB:B]]p[[SUB:B]][[SUP:o]]\n\n$\\therefore$ $\\Delta$p = p[[SUB:observed]] – p[[SUB:calculated]] = 0\n\n$\\Delta$G[[SUB:mix]] = $\\Delta$H[[SUB:mix]] – T$\\Delta$S[[SUB:mix]]\n\nFor an ideal solution, $\\Delta$S[[SUB:mix]] $\\neq$ 0\n\n$\\therefore$ $\\Delta$G[[SUB:mix]] $\\neq$ 0"
  ],
  [
    "Which of the following statements about the composition of the vapour over an ideal 1 : 1 molar mixture of benzene and toluene is correct? Assume that the temperature is constant at 25[[SUP:o]]C. (Given, vapour pressure data at 25[[SUP:o]]C, benzene = 12.8 kPa, toluene = 3.85 kPa)",
    [
      "The vapour will contain equal amounts of benzene and toluene.",
      "Not enough information is given to make a prediction.",
      "The vapour will contain a higher percentage of benzene.",
      "The vapour will contain a higher percentage of toluene"
    ],
    3,
    "NEET 2016 Phase 1 · Relative Lowering Of Vapour Pressure And Roults Law",
    "p[[SUB:Benzene]] = x[[SUB:Benzene]]. p[[SUP:o]][[SUB:Benzene]]\n\np[[SUB:Toluene]] = x[[SUB:Toluene]]. p[[SUP:o]][[SUB:Toluene]]\n\nFor an ideal 1 : 1 molar mixture of benzene and\ntoluene\n\nx[[SUB:Benzene]] = $\\frac{1}{2}$ and x[[SUB:Toluene]] = $\\frac{1}{2}$\n\np[[SUB:Benzene]] = $\\frac{1}{2}$p[[SUP:o]][[SUB:Benzene]] = $\\frac{1}{2}\\times 12.8$ = 6.4 kPa\n\np[[SUB:Toluene]] = $\\frac{1}{2}$p[[SUP:o]][[SUB:Toluene]] = $\\frac{1}{2}\\times 3.85$ = 1.925 kPa\n\nThus, the vapour will contain a high percentage of\nbenzene as the partial vapour pressure of benzene\nis higher as compared to that of toluene."
  ],
  [
    "At 100[[SUP:o]]C the vapour pressure of a solution of 6.5 g of a solute in 100 g water is 732 mm. If K[[SUB:b]] = 0.52, the boiling point of this solution will be",
    [
      "102[[SUP:o]]C",
      "103[[SUP:o]]C",
      "101[[SUP:o]]C",
      "100[[SUP:o]]C"
    ],
    3,
    "NEET 2016 Phase 1 · Elevation In Boiling Point",
    "Given that\n\nw[[SUB:s]] = 6.5 g, w[[SUB:A]] = 100 g\n\np[[SUB:s]] = 732 mm of Hg\n\nk[[SUB:b]] = 0.52, T[[SUP:o]][[SUB:b]] = 100[[SUP:o]]C\n\np[[SUP:o]] = 760 mm of Hg\n\n$\\frac{p^{o}-p_{s}}{p^{o}}=\\frac{n_{2}}{n_{1}}$\n\n$\\Rightarrow$ $\\frac{760-732}{760}=\\frac{n_{2}}{\\frac{100}{18}}$\n\n$\\Rightarrow$ n[[SUB:2]] = 0.2046 mol\n\n$\\Delta$T[[SUB:b]]\n= K[[SUB:b]]\n× m\n\nT[[SUB:b]] - T[[SUP:o]][[SUB:b]] = $k_{b}\\times \\frac{n_{2}\\times 1000}{w_{A(g)}}$\n\n$\\Rightarrow$ T[[SUB:b]] - 100[[SUP:o]]C = $\\frac{0.52\\times 0.2046\\times 1000}{100}$ = 1.06\n\n$\\Rightarrow$ T[[SUB:b]] = 101.06 [[SUP:o]]C"
  ],
  [
    "The boiling point of 0.2 mol kg[[SUP:$-$1]] solution of X in water is greater than equimolal solution of Y in water. Which one of the following statements is true in this case?",
    [
      "Molecular mass of X is less than the molecular mass of Y.",
      "Y is undergoing dissociation in water while X undergoes no change.",
      "X is undergoing dissociation in water.",
      "Molecular mass of X is greater than the molecular mass of Y."
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Abnormal Colligative Property And Vant Hoff Factor",
    "$\\Delta$T[[SUB:b]] = iK[[SUB:b]]m\n\nGiven, ($\\Delta$T[[SUB:b]])[[SUB:x]] > ($\\Delta$T[[SUB:b]])[[SUB:y]]\n\n$\\therefore$ i[[SUB:x]]K[[SUB:b]]m > i[[SUB:y]]K[[SUB:b]]m\n\n$\\Rightarrow$ i[[SUB:x]] > i[[SUB:y]]\n\n(K[[SUB:b]] is same for same solvent)\n\nSo, x is undergoing dissociation in water."
  ],
  [
    "Which one of the following electrolytes has the same value of van't Hoff factor (i) as that of Al[[SUB:2]](SO[[SUB:4]])[[SUB:3]] (if all are 100% ionised)?",
    [
      "Al(NO[[SUB:3]])[[SUB:3]]",
      "K[[SUB:4]][Fe(CN)[[SUB:6]]]",
      "K[[SUB:2]]SO[[SUB:4]]",
      "K[[SUB:3]][Fe(CN)[[SUB:6]]]"
    ],
    2,
    "AIPMT 2015 Cancelled Paper · Abnormal Colligative Property And Vant Hoff Factor",
    "Al[[SUB:2]](SO[[SUB:4]])[[SUB:3]] ⇌ 2Al[[SUP:+3]] + 3SO[[SUB:4]][[SUP:2–]]\n\nvan't Hoff factor, i = 5\n\nK[[SUB:2]]SO[[SUB:4]] ⇌ 2K[[SUP:+]] + SO[[SUB:4]][[SUP:2–]]\n\nvan't Hoff factor, i = 3\n\nK[[SUB:3]][Fe(CN)[[SUB:6]]] ⇌ 3K[[SUP:+]] + [Fe(CN)[[SUB:6]]][[SUP:3–]]\n\nvan't Hoff factor, i = 4\n\nAl(NO[[SUB:3]])[[SUB:3]] ⇌ Al[[SUP:3+]] + 3NO[[SUB:3]][[SUP:–]]\n\nvan't Hoff factor, i = 4\n\nK[[SUB:4]][Fe(CN)[[SUB:6]]] ⇌ 4K[[SUP:+]] + [Fe(CN)[[SUB:6]]][[SUP:4–]]\n\nvan't Hoff factor, i = 5"
  ],
  [
    "Which of them is not equal to zero for an ideal solution?",
    [
      "$\\Delta V_{mix}$",
      "$\\Delta P=P_{observed}-P_{Raoult}$",
      "$\\Delta H_{mix}$",
      "$\\Delta S_{mix}$"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Relative Lowering Of Vapour Pressure And Roults Law",
    "For an ideal solution, $\\Delta$S[[SUB:mix]] > 0 while $\\Delta$H[[SUB:mix]], $\\Delta$V[[SUB:mix]] and $\\Delta$P all are 0."
  ],
  [
    "Of the following 0.10 m aqueous solutions, which one will exhibit the largest freezing point depression?",
    [
      "KCl",
      "C[[SUB:6]]H[[SUB:12]]O[[SUB:6]]",
      "Al[[SUB:2]](SO[[SUB:4]])[[SUB:3]]",
      "K[[SUB:2]]SO[[SUB:4]]"
    ],
    3,
    "AIPMT 2014 · Abnormal Colligative Property And Vant Hoff Factor",
    "We know that depression in freezing point\n($\\Delta$T[[SUB:f]]\n) is given as\n\n$\\Delta$T[[SUB:f]] = iK[[SUB:f]]m\n\nSo, $\\Delta$T[[SUB:f]] $\\propto$ i\n\nThus, more value of i (Van’t Hoff factor), more will\nbe depression in freezing point.\n\nAl[[SUB:2]](SO[[SUB:4]])[[SUB:3]] ⇌ 2Al[[SUP:+3]] + 3SO[[SUB:4]][[SUP:2–]]\n\ni is maximum i.e., 5 for Al[[SUB:2]](SO[[SUB:4]])[[SUB:3]].\n."
  ],
  [
    "Which condition is not satisfied by an ideal solution?",
    [
      "$\\Delta _{mix}\\ V=0$",
      "$\\Delta _{mix}\\ S=0$",
      "Obeyance to Raoult's Law",
      "$\\Delta _{mix}\\ H=0$"
    ],
    2,
    "NEET 2013 (Karnataka) · Relative Lowering Of Vapour Pressure And Roults Law",
    "An ideal solution is follow:\n\n1. Volume change ($\\Delta$V) of mixing should be zero\n\n2. Heat change ($\\Delta$H) on mixing should be zero.\n\n3. Obey Raoult’s law at every range of concentration."
  ],
  [
    "Vapour pressure of chloroform (CHCl[[SUB:3]]) and dichloromethane (CH[[SUB:2]]Cl[[SUB:2]]) at 25[[SUP:o]]C are 200 mm Hg and 41.5 mm Hg respectively. Vapour pressure of the solution obtained by mixing 25.5 g of CHCl[[SUB:3]] and 40 g of CH[[SUB:2]]Cl[[SUB:2]] at the same temperature will be\n\n(Molecular mass of CHCl[[SUB:3]] = 119.5 u and molecular mass of CH[[SUB:2]]Cl[[SUB:2]] = 85 u)",
    [
      "173.9 mm Hg",
      "615.0 mm Hg",
      "90.6 mm Hg",
      "285.5 mm Hg"
    ],
    3,
    "AIPMT 2012 Mains · Relative Lowering Of Vapour Pressure And Roults Law",
    "n[[SUB:CHCl3]] = $\\frac{25.5}{119.5}$ = 0.213\n\nn[[SUB:CH2]]Cl[[SUB:2]] = $\\frac{40}{85}$ = 0.47\n\nP[[SUB:T]] = P[[SUP:o]][[SUB:A]]X[[SUB:A]] + P[[SUP:o]][[SUB:B]]X[[SUB:B]]\n\n= $200\\times \\frac{0.213}{0.683}+41.5\\times \\frac{0.47}{0.683}$\n\n= 62 + 28.55\n\n= 90.63"
  ],
  [
    "p[[SUB:A]] and p[[SUB:B]] are the vapour pressure of pure liquid components, A and B, respectively of an ideal binary solution. If x[[SUB:A]] represents the mole fraction of component A, the total pressure of the solution will be",
    [
      "$p_{A}+x_{A}(p_{B}-p_{A})$",
      "$p_{A}+x_{A}(p_{A}-p_{B})$",
      "$p_{B}+x_{A}(p_{B}-p_{A})$",
      "$p_{B}+x_{A}(p_{A}-p_{B})$"
    ],
    4,
    "AIPMT 2012 Prelims · Relative Lowering Of Vapour Pressure And Roults Law",
    "p = p[[SUB:A]]x[[SUB:A]] + p[[SUB:B]]x[[SUB:B]]\n\n= p[[SUB:A]]x[[SUB:A]] + p[[SUB:B]](1 – x[[SUB:A]])\n\n(As for binary solution x[[SUB:A]] + x[[SUB:B]] = 1)\n\n= p[[SUB:A]]x[[SUB:A]] + p[[SUB:B]] – p[[SUB:B]]x[[SUB:A]]\n\n= p[[SUB:B]] + x[[SUB:A]](p[[SUB:A]] – p[[SUB:B]])"
  ],
  [
    "A 0.1 molal aqueous solution of a weak acid is 30% ionized. If K[[SUB:f]] for water is 1.86[[SUP:o]]C/m, the freezing point of the solution will be",
    [
      "$-$0.18[[SUP:o]]C",
      "$-$0.54[[SUP:o]]C",
      "$-$0.36[[SUP:o]]C",
      "$-$0.24[[SUP:o]]C"
    ],
    4,
    "AIPMT 2011 Mains · Abnormal Colligative Property And Vant Hoff Factor",
    "We know that $\\Delta$T[[SUB:f]]\n= i × K[[SUB:f]] × m\n\nHere i is van’t Hoff’s factor.\n\ni for weak acid is 1 + $\\alpha$.\n\nHere $\\alpha$ is degree of dissociation i.e., 30/100 = 0.3\n\n$\\therefore$ i = 1 + $\\alpha$ = 1 + 0.3 = 1.3\n\n$\\therefore$ T[[SUB:f]]\n= i × K[[SUB:f]]\n× m = 1.3 × 1.86 × 0.1 = 0.24\n\n$\\therefore$ Freezing point = – 0.24"
  ],
  [
    "200 mL of an aqueous solution of a protein contains its 1.26 g. The osmotic pressure of this solution at 300 K is found to be 2.57 $\\times$ 10[[SUP:$-$3]] bar. The molar mass of protein will be (R = 0.083 L bar mol[[SUP:$-$1]] K[[SUP:$-$1]])",
    [
      "51022 g mol[[SUP:$-$1]]",
      "122044 g mol[[SUP:$-$1]]",
      "31011 g mol[[SUP:$-$1]]",
      "61038 g mol[[SUP:$-$1]]"
    ],
    4,
    "AIPMT 2011 Mains · Osmotic Pressure",
    "Osmotic pressure, $\\pi$ = CRT\n\n$\\Rightarrow$ $\\pi$ = $\\frac{n}{V}$RT\n\n$\\Rightarrow$ $\\pi$V = $\\frac{w}{M}$RT\n\nM = $\\frac{wRT}{\\pi V}$\n\n= $\\frac{1.26\\times 0.083\\times 300}{2.57\\times 10^{-3}\\times \\frac{200}{1000}}$\n\n= $\\frac{1.26\\times 0.083\\times 300}{2.57\\times 10^{-3}\\times 0.2}$\n\n= 61038 g mol[[SUP:–1]]"
  ],
  [
    "The freezing point depression constant for water is $-$1.86[[SUP:o]] C m[[SUP:$-$1]]. If 5.00 g Na[[SUB:2]]SO[[SUB:4]] is dissolved in 45.0 g H[[SUB:2]]O, the freezing point is changed by $-$3.82[[SUP:o]]C. Calculate the van't Hoff factor for Na[[SUB:2]]SO[[SUB:4]].",
    [
      "2.05",
      "2.63",
      "3.11",
      "0.381"
    ],
    2,
    "AIPMT 2011 Prelims · Abnormal Colligative Property And Vant Hoff Factor",
    "According to depression in freezing point,\n\n$\\Delta$T[[SUB:f]] = i $\\times$ K[[SUB:f]] $\\times$ m\n\n= i $\\times$ K[[SUB:f]] $\\times$ $\\frac{w_{B}\\times 1000}{m_{B}\\times w_{A}}$\n\nGiven : $\\Delta$T[[SUB:f]]\n= 3.82, K[[SUB:f]]\n= 1.86,\n\nw[[SUB:B]] = 5, m[[SUB:B]] = 142, w[[SUB:A]] = 45\n\ni = $\\frac{\\Delta T\\times m_{B}\\times w_{A}}{K_{f}\\times w_{B}\\times 1000}$\n\n= $\\frac{3.82\\times 142\\times 45}{1.86\\times 5\\times 1000}$\n\n= 2.63"
  ],
  [
    "The van't Hoff factor $i$ for a compound which undergoes dissociation in one solvent and association in other solvent is respectively",
    [
      "less than one and greater than one",
      "less than one and less than one",
      "greater than one and less than one",
      "greater than one and greater than one."
    ],
    3,
    "AIPMT 2011 Prelims · Abnormal Colligative Property And Vant Hoff Factor",
    "From the value of van’t Hoff factor i it is\npossible to determine the degree of dissociation\nor association. In case of dissociation, i is greater\nthan 1 and in case of association i is less than 1."
  ],
  [
    "An aqueous solution is 1.00 molal in KI. Which change will cause the vapour pressure of the solution to increase?",
    [
      "Addition of NaCl",
      "Addition of Na[[SUB:2]]SO[[SUB:4]]",
      "Addition of 1.00 molal KI",
      "Addition of water"
    ],
    4,
    "AIPMT 2010 Prelims · Relative Lowering Of Vapour Pressure And Roults Law",
    "Addition of solute decreases the vapour\npressure as some sites of the surface are occupied by\nsolute particles resulting in decreased surface area.\nHowever, addition of solvent, i.e., dilution increases\nthe surface area of the liquid surface, thus results\nin increased vapour pressure. Hence, addition of\nwater to the aqueous solution of (1 molal) KI results\nin increased vapour pressure."
  ],
  [
    "A solution of sucrose (molar mass = 342 g mol[[SUP:$-$1]]) has been prepared by dissolving 68.5 g of sucrose in 1000 g of water. The freezing point of the solution obtained will be (K[[SUB:f]] for water = 1.86 K kg mol[[SUP:$-$1]])",
    [
      "$-$ 0.372[[SUP:o]]C",
      "$-$ 0.520[[SUP:o]]C",
      "+ 0.372[[SUP:o]]C",
      "$-$ 0.570[[SUP:o]]C"
    ],
    1,
    "AIPMT 2010 Prelims · Depression In Freezing Point",
    "Depression in freezing point,\n\n$\\Delta$T[[SUB:f]]\n= K[[SUB:f]] $\\times$ m\n\nm = $\\frac{w_{B}}{M_{B}}\\times \\frac{1000}{W_{A}}$\n\n= $\\frac{68.5\\times 1000}{342\\times 1000}$\n\n$\\Delta$T[[SUB:f]] = 1.86 $\\times$ $\\frac{68.5}{342}$\n\n= 0.372 [[SUP:o]]C\n\n$\\therefore$ T[[SUB:f]] = 0 - 0.372 [[SUP:o]]C = - 0.372 [[SUP:o]]C"
  ],
  [
    "A 0.0020 m aqueous solution of an ionic compound [Co(NH[[SUB:3]])[[SUB:5]](NO[[SUB:2]])]Cl freezes at $-$ 0.00732[[SUP:o]]C. Number of moles of ions which 1 mol of ionic compound produces on being dissolved in water will be (K[[SUB:f]] = $-$1.86[[SUP:o]]C/m)",
    [
      "3",
      "4",
      "1",
      "2"
    ],
    4,
    "AIPMT 2009 · Abnormal Colligative Property And Vant Hoff Factor",
    "The number of moles of ions produced\nby 1 mol of ionic compound = i\n\nGiven, m = 0.0020 m\n\n$\\Delta$T[[SUB:f]] = 0[[SUP:o]]C – 0.00732[[SUP:o]]C = – 0.00732[[SUP:o]]C\n\nK[[SUB:f]] = – 1.86 [[SUP:o]]C\n\n$\\Delta$T[[SUB:f]] = ik[[SUB:f]]m\n\n$\\Rightarrow$ i = $\\frac{0.00732}{1.86\\times 0.0020}$ = 2"
  ],
  [
    "0.5 molal aqueous solution of a weak acid (HX) is 20% ionised. If K[[SUB:f]] for water is 1.86 K kg mol[[SUP:$-$1]], the lowering in freezing point of the solution is",
    [
      "0.56 K",
      "1.12 K",
      "$-$ 0.56 K",
      "$-$ 1.12 K"
    ],
    2,
    "AIPMT 2007 · Abnormal Colligative Property And Vant Hoff Factor",
    "[[TABLE]]\n[[TH]] || HX || ⇌ || H[[SUP:+]] || + || X[[SUP:-]]\nInitially || 1 || || 0 || || 0\nAt equilibrium || 1 - $\\alpha$ || || $\\alpha$ || || $\\alpha$\n[[/TABLE]]\n\nTotal moles = 1 – $\\alpha$ + $\\alpha$ + $\\alpha$ = 1 + $\\alpha$\n\n$\\therefore$ i = $\\frac{1+\\alpha}{1}$\n\nGiven, $\\alpha$ = 20% = 0.2\n\n$\\therefore$ i = 1 + $\\alpha$ = 1 + 0.2 = 1.2\n\n$\\Delta$T[[SUB:f]] = ik[[SUB:f]]\nm = 1.2 × 1.86 × 0.5 = 1.12 K"
  ],
  [
    "During osmosis, flow of water through a semipermeable membrane is",
    [
      "from solution having lower concentration only",
      "from solution having higher concentration only",
      "from both sides of semipermeable membrane with equal flow rates",
      "from both sides of semipermeable membrane with unequal flow rates."
    ],
    4,
    "AIPMT 2006 · Osmotic Pressure",
    "The correct answer is Option D: from both sides of semipermeable membrane with unequal flow rates.\nIn osmosis, water (or any solvent) moves through a semipermeable membrane from a region of lower solute concentration to a region of higher solute concentration. This semipermeable membrane allows the passage of solvent molecules but not solute molecules. The primary aim of this process is to equalize the solute concentrations on both sides of the membrane. However, it is essential to note that while water molecules predominantly move from the area of lower concentration to the area of higher concentration, there is still some movement of water from the higher concentration to the lower concentration side as well. This bidirectional movement occurs because water molecules are constantly in motion, but the net flow results in a higher volume of water moving to the side with higher solute concentration.\nThis process does not occur with equal flow rates because the driving force of osmosis is to reduce the concentration gradient between the two sides. Therefore, the flow rate is predominantly higher from the lower solute concentration side to the higher solute concentration side until an equilibrium is reached, at which point the net flow of water equalizes, but does not necessarily stop. This imbalance in flow rates demonstrates why Option D is the most accurate description of osmotic flow through a semipermeable membrane."
  ],
  [
    "A solution of acetone in ethanol",
    [
      "obeys Raoult's law",
      "shows a negative deviation from Raoult's law",
      "shows a positive deviation from Raoult's law",
      "behaves like a near ideal solution."
    ],
    3,
    "AIPMT 2006 · Relative Lowering Of Vapour Pressure And Roults Law",
    "A solution of acetone in ethanol shows\npositive deviation from Raoult's law. It is because\nethanol molecules are strongly hydrogen\nbonded. When acetone is added, these\nmolecules break the hydrogen bonds and\nethanol becomes more volatile. Therefore its\nvapour pressure is increased."
  ],
  [
    "1.00 g of a non-electrolyte solute (molar mass 250 g mol[[SUP:$-$1]]) was dissolved in 51.2 g of benzene. If the freezing point depression constant, K[[SUB:f]] of benzene is 5.12 K kg mol[[SUP:$-$1]], the freezing point of benzene will be lowered by",
    [
      "0.2 K",
      "0.4 K",
      "0.3 K",
      "0.5 K"
    ],
    2,
    "AIPMT 2006 · Depression In Freezing Point",
    "Molality of non-electrolyte solute\n\n= $\\frac{1}{250\\times 0.0512}$ = 0.0781 m\n\n$\\Delta$T[[SUB:f]] = k[[SUB:f]]\nm\n\n= 5.12 × 0.0781 = 0.4 K"
  ],
  [
    "A solution containing 10 g per dm[[SUP:3]] of urea (molecular mass = 60 g mol[[SUP:$-$1]]) is isotonic with a 5% solution of a nonvolatile solute. The molecular mass of this nonvolatile solute is",
    [
      "200 g mol[[SUP:$-$1]]",
      "250 g mol[[SUP:$-$1]]",
      "300 g mol[[SUP:$-$1]]",
      "350 g mol[[SUP:$-$1]]"
    ],
    3,
    "AIPMT 2006 · Osmotic Pressure",
    "For isotonic solution,\n\nosmotic pressure of urea = osmotic pressure of nonvolatile solute\n\n$\\frac{10}{60\\times 1000}$ = $\\frac{5}{m\\times 100}$\n\n$\\Rightarrow$ m = 300 g mol[[SUP:–1]]"
  ],
  [
    "The vapour pressure of two liquids P and Q are 80 and 60 torr, respectively. The total vapour pressure of solution obtained by mixing 3 mole of P and 2 mole of Q would be",
    [
      "72 torr",
      "140 torr",
      "68 torr",
      "20 torr"
    ],
    1,
    "AIPMT 2005 · Relative Lowering Of Vapour Pressure And Roults Law",
    "Hence total vapour pressure\n\n= [(Mole fraction of P) × (Vapour pressure of P)]\n+ [(Mole fraction of Q) × Vapour pressure of Q)]\n\n= $(\\frac{3}{5}\\times 80+\\frac{2}{5}\\times 60)$\n\n= 48 + 24 = 72 torr"
  ],
  [
    "A solution has a 1 : 4 mole ratio of pentane to hexane. The vapour pressures of the pure hydrocarbons at 20[[SUP:o]]C are 440 mm Hg for pentane and 120 mm Hg for hexane. The mole fraction of pentane in the vapour phase would be",
    [
      "0.200",
      "0.549",
      "0.786",
      "0.478"
    ],
    4,
    "AIPMT 2005 · Relative Lowering Of Vapour Pressure And Roults Law",
    "As the ratio of pentane to hexane = 1 : 4\n\n$\\therefore$ Mole fraction of pentane = 1/5\n\nMole fraction of hexane = 4/5\n\nTotal vapour pressure\n\n= $(\\frac{1}{5}\\times 440+\\frac{4}{5}\\times 120)$\n\n= 184 mm of Hg\n\n$\\therefore$ Vapour pressure of pentane in mixture\n\n= (Vapour pressure\nof mixture $\\times$ Mole fraction of pentane in vapour phase)\n\n$\\Rightarrow$ 88 = 184 × mole fraction of pentane in vapour phase\n\n$\\Rightarrow$ Mole fraction of pentane in vapour phase\n\n= $\\frac{88}{184}$ = 0.478"
  ],
  [
    "A solution of urea (mol. mass 56 g mol[[SUP:$-$1]]) boils at 100.18[[SUP:o]]C at the atmospheric pressure. If K[[SUB:f]] and K[[SUB:b]] for water are 1.86 and 0.512 K kg mol[[SUP:$-$1]] respectively, the above solution will freeze at",
    [
      "0.654[[SUP:o]]C",
      "$-$ 0.654[[SUP:o]]C",
      "6.54[[SUP:o]]C",
      "$-$6.54[[SUP:o]]C"
    ],
    2,
    "AIPMT 2005 · Depression In Freezing Point",
    "$\\Delta$T[[SUB:f]] = K[[SUB:f]]m ......(1)\n\n$\\Delta$T[[SUB:b]] = K[[SUB:b]]m ......(2)\n\n$\\Rightarrow$ $\\frac{\\Delta T_{f}}{\\Delta T_{b}}=\\frac{K_{f}}{K_{b}}$ .....(3)\n\n$\\Delta$T[[SUB:b]] = T[[SUB:2]] – T[[SUB:1]] = 100.18 – 100 = 0.18\n\nk[[SUB:f]]\nfor water = 1.86 K kg mol[[SUP:–1]]\n\nk[[SUB:b]] for water = 0.512 K kg mol[[SUP:–1]]\n\n$\\frac{\\Delta T_{f}}{0.18}=\\frac{1.86}{0.512}$\n\n$\\Rightarrow$ $\\Delta T_{f}$ = 0.654\n\n$\\Delta$T[[SUB:f]] = T[[SUB:1]] – T[[SUB:2]]\n\n$\\Rightarrow$ 0.654 = 0 – T[[SUB:2]]\n\n$\\Rightarrow$ T[[SUB:2]] = $-$ 0.654[[SUP:o]]C"
  ],
  [
    "Camphor is often used in molecular mass determination because",
    [
      "it is readily available",
      "it has a very high cryoscopic constant",
      "it is volatile",
      "it is solvent for organic substances"
    ],
    2,
    "AIPMT 2004 · Depression In Freezing Point",
    "In Rast's method camphor is the solvent and the depression in its freezing (melting) point is measured.\n$\\Delta T_{f}=K_{f}\\ m$; for camphor $K_{f}\\approx 39.7\\ \\mathrm{K}\\ \\mathrm{kg}\\ \\mathrm{mol}^{-1}$, compared with $1.86\\ \\mathrm{K}\\ \\mathrm{kg}\\ \\mathrm{mol}^{-1}$ for water.\nSo even a small amount of solute gives a large depression that an ordinary thermometer can read. Volatility or availability is not the reason."
  ],
  [
    "A solution containing components A and B follows Raoult's law",
    [
      "A - B attraction force is greater than A - A and B - B",
      "A - B attraction force is less than A - A and B - B",
      "A - B attraction force remains same as A - A and B - B",
      "volume of solution is different from sum of volume of solute and solvent."
    ],
    3,
    "AIPMT 2002 · Relative Lowering Of Vapour Pressure And Roults Law",
    "These two components A and B follow the\ncondition of Raoult’s law if the force of attraction\nbetween A and B is equal to the force of attraction\nbetween A and A or B and B."
  ],
  [
    "A solution contains non volatile solute of molecular mass M[[SUB:2]]. Which of the following can be used to calculate the molecular mass of solute in terms of osmotic pressure?",
    [
      "$M_{2}=(\\frac{m_{2}}{\\pi})VRT$",
      "$M_{2}=(\\frac{m_{2}}{V})\\frac{RT}{\\pi}$",
      "$M_{2}=(\\frac{m_{2}}{V})\\pi RT$",
      "$M_{2}=(\\frac{m_{2}}{V})\\frac{\\pi}{RT}$"
    ],
    2,
    "AIPMT 2002 · Osmotic Pressure",
    "For dilute solution, the van’t Hoff equation is\n\n$\\pi =\\frac{n}{V}RT$\n\n$\\Rightarrow$ $\\pi V=nRT$\n\n$\\Rightarrow$ $\\pi V=\\frac{m_{2}}{M}RT$\n\n$\\Rightarrow$ $M_{2}=(\\frac{m_{2}}{V})\\frac{RT}{\\pi}$"
  ],
  [
    "Pure water can be obtained from sea water by",
    [
      "centrifugation",
      "plasmolysis",
      "reverse osmosis",
      "sedimentation"
    ],
    3,
    "AIPMT 2001 · Osmotic Pressure",
    "The osmotic pressure of sea water is 25 atm at\n15°C. When pressure greater than 26 atm is applied\non sea water separated by a rigid semipermeable\nmembrane. Pure water is obtained. This is also\ncalled desalination of sea water."
  ],
  [
    "From the colligative properties of solution, which one is the best method for the determination of molecular weight of proteins and polymers?",
    [
      "Osmotic pressure",
      "Lowering in vapour pressure",
      "Lowering in freezing point",
      "Elevation in boiling point"
    ],
    1,
    "AIPMT 2000 · Osmotic Pressure",
    "Molecular masses of polymers are best\ndetermined by osmotic pressure method . Firstly\nbecause other colligative properties give so low\nvalues that they cannot be measured accurately\nand secondly, osmotic pressure measurements\ncan be made at room temperature and do not\nrequire heating which may change the nature of\nthe polymer."
  ],
  [
    "The vapour pressure of benzene at a certain temperature is $640\\ \\mathrm{mm}$ of Hg. A non-volatile and non-electrolyte solid, weighing $2.175\\ \\mathrm{g}$ is added to $39.08\\ \\mathrm{g}$ of benzene. If the vapour pressure of the solution is $600\\ \\mathrm{mm}$ of Hg, what is the molecular weight of solid substance?",
    [
      "49.50",
      "59.60",
      "69.40",
      "79.82"
    ],
    3,
    "AIPMT 1999 · Relative Lowering Of Vapour Pressure And Roults Law",
    "Given: $p^{0}=640\\ \\mathrm{mm}$, $p=600\\ \\mathrm{mm}$, $w_{2}=2.175\\ \\mathrm{g}$, $w_{1}=39.08\\ \\mathrm{g}$, $M_{1}=78$ ($\\mathrm{C}_{6}\\mathrm{H}_{6}$).\nRaoult's law for a dilute solution: $\\frac{p^{0}-p}{p^{0}}=\\frac{n_{2}}{n_{1}}=\\frac{w_{2}\\times M_{1}}{M_{2}\\times w_{1}}$\n$\\frac{640-600}{640}=\\frac{2.175\\times 78}{M_{2}\\times 39.08}$\n$M_{2}=\\frac{2.175\\times 78\\times 640}{40\\times 39.08}=\\frac{108576}{1563.2}\\approx 69.4$"
  ],
  [
    "If $0.15\\ \\mathrm{g}$ of solute, dissolved in $15\\ \\mathrm{g}$ of solvent, is boiled at a temperature higher by $0.216^{\\circ }\\mathrm{C}$, than that of the pure solvent, the molecular weight of the substance is (molal elevation constant for the solvent is $2.16^{\\circ }\\mathrm{C}$)",
    [
      "1.01",
      "10",
      "10.1",
      "100"
    ],
    4,
    "AIPMT 1999 · Elevation In Boiling Point",
    "Given: $w_{2}=0.15\\ \\mathrm{g}$, $w_{1}=15\\ \\mathrm{g}$, $\\Delta T_{b}=0.216^{\\circ }\\mathrm{C}$, $K_{b}=2.16\\ \\mathrm{K}\\ \\mathrm{kg}\\ \\mathrm{mol}^{-1}$.\n$\\Delta T_{b}=K_{b}m=\\frac{K_{b}\\times w_{2}\\times 1000}{M_{2}\\times w_{1}}$\n$M_{2}=\\frac{K_{b}\\times w_{2}\\times 1000}{\\Delta T_{b}\\times w_{1}}=\\frac{2.16\\times 0.15\\times 1000}{0.216\\times 15}=\\frac{324}{3.24}=100$"
  ],
  [
    "The vapour pressure of a solvent decreased by $10\\ \\mathrm{mm}$ of mercury when a non-volatile solute was added to the solvent. The mole fraction of the solute in the solution is 0.2. What should be the mole fraction of the solvent if the decrease in the vapour pressure is to be $20\\ \\mathrm{mm}$ of mercury?",
    [
      "0.8",
      "0.6",
      "0.4",
      "0.2"
    ],
    2,
    "AIPMT 1998 · Relative Lowering Of Vapour Pressure And Roults Law",
    "Raoult's law for a non-volatile solute: $\\frac{\\Delta P}{P^{\\circ }}=x_{\\text{solute}}$.\nFirst case: $\\frac{10}{P^{\\circ }}=0.2\\Rightarrow P^{\\circ }=50\\ \\mathrm{mm}$.\nSecond case: $x_{\\text{solute}}=\\frac{20}{50}=0.4$\n$x_{\\text{solvent}}=1-0.4=0.6$"
  ],
  [
    "A $5\\%$ solution of cane sugar (mol. wt. = 342) is isotonic with $1\\%$ solution of a substance $X$. The molecular weight of $X$ is",
    [
      "34.2",
      "171.2",
      "68.4",
      "136.8"
    ],
    3,
    "AIPMT 1998 · Osmotic Pressure",
    "Isotonic solutions have equal osmotic pressure, $\\pi =CRT$, so at the same temperature their molar concentrations are equal.\nBoth solutions contain their solute in $100\\ \\mathrm{mL}$: $\\frac{5}{342}=\\frac{1}{M}$\n$M=\\frac{342}{5}=68.4$"
  ],
  [
    "Which of the following $0.10\\ \\mathrm{m}$ aqueous solution will have the lowest freezing point?",
    [
      "$\\mathrm{KI}$",
      "$\\mathrm{C}_{12}\\mathrm{H}_{22}\\mathrm{O}_{11}$",
      "$\\mathrm{Al}_{2}(\\mathrm{SO}_{4})_{3}$",
      "$\\mathrm{C}_{5}\\mathrm{H}_{10}\\mathrm{O}_{5}$"
    ],
    3,
    "AIPMT 1997 · Abnormal Colligative Property And Vant Hoff Factor",
    "For equal molality, $\\Delta T_{f}=iK_{f}m$, so the lowest freezing point belongs to the solute with the largest van't Hoff factor $i$.\n$\\mathrm{KI}\\rightarrow \\mathrm{K}^{+}+\\mathrm{I}^{-}$: $i=2$; $\\mathrm{C}_{12}\\mathrm{H}_{22}\\mathrm{O}_{11}$ and $\\mathrm{C}_{5}\\mathrm{H}_{10}\\mathrm{O}_{5}$ are non-electrolytes: $i=1$.\n$\\mathrm{Al}_{2}(\\mathrm{SO}_{4})_{3}\\rightarrow 2\\mathrm{Al}^{3+}+3\\mathrm{SO}_{4}^{2-}$: $i=5$, the largest, so this solution shows the greatest depression."
  ],
  [
    "The vapour pressure of $\\mathrm{CCl}_{4}$ at $25\\ ^{\\circ }\\mathrm{C}$ is $143\\ \\mathrm{mm}\\ \\mathrm{Hg}$. If $0.5\\ \\mathrm{g}$ of a non-volatile solute (mol. weight $=65$) is dissolved in $100\\ \\mathrm{mL}$ $\\mathrm{CCl}_{4}$, the vapour pressure of the solution will be",
    [
      "$199.34\\ \\mathrm{mm}\\ \\mathrm{Hg}$",
      "$143.99\\ \\mathrm{mm}\\ \\mathrm{Hg}$",
      "$141.43\\ \\mathrm{mm}\\ \\mathrm{Hg}$",
      "$94.39\\ \\mathrm{mm}\\ \\mathrm{Hg}$"
    ],
    3,
    "AIPMT 1996 · Relative Lowering Of Vapour Pressure And Roults Law",
    "Taking the density of $\\mathrm{CCl}_{4}$ as $1.58\\ \\mathrm{g}\\ \\mathrm{mL}^{-1}$: mass of solvent $=158\\ \\mathrm{g}$, moles $=\\frac{158}{154}=1.026$.\nMoles of solute $=\\frac{0.5}{65}=7.69\\times 10^{-3}$.\nRaoult's law (dilute solution): $\\frac{p^{\\circ }-p}{p^{\\circ }}\\approx \\frac{n_{2}}{n_{1}}=\\frac{7.69\\times 10^{-3}}{1.026}=7.5\\times 10^{-3}$.\n$p^{\\circ }-p=143\\times 7.5\\times 10^{-3}\\approx 1.07\\ \\mathrm{mm}\\ \\mathrm{Hg}$, so $p\\approx 141.9\\ \\mathrm{mm}\\ \\mathrm{Hg}$.\nA non-volatile solute lowers the vapour pressure only slightly below $143\\ \\mathrm{mm}\\ \\mathrm{Hg}$; the only such option is $141.43\\ \\mathrm{mm}\\ \\mathrm{Hg}$."
  ],
  [
    "The relationship between osmotic pressure at $273\\ \\mathrm{K}$ when 10 g glucose $(p_{1})$, 10 g urea $(p_{2})$, and 10 g sucrose $(p_{3})$ are dissolved in 250 mL of water is",
    [
      "$p_{2}>p_{1}>p_{3}$",
      "$p_{2}>p_{3}>p_{1}$",
      "$p_{1}>p_{2}>p_{3}$",
      "$p_{3}>p_{1}>p_{2}$"
    ],
    1,
    "AIPMT 1996 · Osmotic Pressure",
    "$\\pi =\\frac{n}{V}RT$; with the same mass (10 g), volume (250 mL) and temperature, $\\pi \\propto n=\\frac{10}{M}$.\nMolar masses: urea $60$, glucose $180$, sucrose $342\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$.\nThe smallest molar mass gives the most moles, so $p_{2}>p_{1}>p_{3}$."
  ],
  [
    "According to Raoult's law, the relative lowering of vapour pressure for a solution is equal to",
    [
      "mole fraction of solute",
      "mole fraction of solvent",
      "moles of solute",
      "moles of solvent"
    ],
    1,
    "AIPMT 1995 · Relative Lowering Of Vapour Pressure And Roults Law",
    "For a solution of a non-volatile solute, Raoult's law gives $p=x_{1}p^{\\circ }$ ($x_{1}$ = mole fraction of solvent).\n$\\frac{p^{\\circ }-p}{p^{\\circ }}=1-x_{1}=x_{2}$\nSo the relative lowering of vapour pressure equals the mole fraction of the solute, $x_{2}$."
  ],
  [
    "At $25\\ ^{\\circ }\\mathrm{C}$, the highest osmotic pressure is exhibited by 0.1 M solution of",
    [
      "glucose",
      "urea",
      "$\\mathrm{CaCl}_{2}$",
      "KCl"
    ],
    3,
    "AIPMT 1994 · Abnormal Colligative Property And Vant Hoff Factor",
    "$\\pi =iCRT$; at the same concentration and temperature, $\\pi \\propto i$.\nGlucose and urea are non-electrolytes: $i=1$. $\\mathrm{KCl}\\rightarrow \\mathrm{K}^{+}+\\mathrm{Cl}^{-}$: $i=2$.\n$\\mathrm{CaCl}_{2}\\rightarrow \\mathrm{Ca}^{2+}+2\\mathrm{Cl}^{-}$: $i=3$, so 0.1 M $\\mathrm{CaCl}_{2}$ has the highest osmotic pressure."
  ],
  [
    "Which of the following salt has the same value of vant's Hoff factor $(i)$ as that of $\\mathrm{K}_{3}[\\mathrm{Fe}(\\mathrm{CN})_{6}]$?",
    [
      "$\\mathrm{Na}_{2}\\mathrm{SO}_{4}$",
      "$\\mathrm{Al}(\\mathrm{NO}_{3})_{3}$",
      "$\\mathrm{Al}_{2}(\\mathrm{SO}_{4})_{3}$",
      "NaCl"
    ],
    2,
    "AIPMT 1994 · Abnormal Colligative Property And Vant Hoff Factor",
    "$\\mathrm{K}_{3}[\\mathrm{Fe}(\\mathrm{CN})_{6}]\\rightarrow 3\\mathrm{K}^{+}+[\\mathrm{Fe}(\\mathrm{CN})_{6}]^{3-}$: 4 ions, so $i=4$ (complete dissociation).\n$\\mathrm{Na}_{2}\\mathrm{SO}_{4}$: 3 ions; $\\mathrm{Al}_{2}(\\mathrm{SO}_{4})_{3}$: 5 ions; $\\mathrm{NaCl}$: 2 ions.\n$\\mathrm{Al}(\\mathrm{NO}_{3})_{3}\\rightarrow \\mathrm{Al}^{3+}+3\\mathrm{NO}_{3}^{-}$: 4 ions, $i=4$, the same as $\\mathrm{K}_{3}[\\mathrm{Fe}(\\mathrm{CN})_{6}]$."
  ],
  [
    "If 0.1 M solution of glucose and 0.1 M solution of urea are placed on two sides of the semipermeable membrane to equal heights, then it will be correct to say that",
    [
      "there will be no net movement across the membrane",
      "glucose will flow towards glucose solution",
      "urea will flow towards glucose solution",
      "water will flow from urea solution to glucose"
    ],
    1,
    "AIPMT 1992 · Osmotic Pressure",
    "Osmotic pressure $\\pi =CRT$ depends only on the molar concentration of solute particles, not on their nature.\nGlucose and urea are both non-electrolytes, so their 0.1 M solutions have equal osmotic pressure, i.e. they are isotonic.\nWith no osmotic pressure difference, there is no net flow of solvent across the membrane (and the solutes cannot pass through it)."
  ],
  [
    "Which one is a colligative property?",
    [
      "Boiling point",
      "Vapour pressure",
      "Osmotic pressure",
      "Freezing point"
    ],
    3,
    "AIPMT 1992 · Osmotic Pressure",
    "A colligative property depends only on the number of solute particles in a solution, not on their nature.\nThe four colligative properties are relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure.\nBoiling point, vapour pressure and freezing point themselves are properties of any liquid; only their changes caused by a solute are colligative, whereas osmotic pressure is itself colligative."
  ],
  [
    "Blood cells retain their normal shape in solution which are",
    [
      "hypotonic to blood",
      "isotonic to blood",
      "hypertonic to blood",
      "equinormal to blood"
    ],
    2,
    "AIPMT 1991 · Osmotic Pressure",
    "An isotonic solution (e.g. 0.9% NaCl) has the same osmotic pressure as the fluid inside the blood cells, so there is no net flow of water into or out of the cells and they keep their shape.\nIn a hypotonic solution water enters the cells, which swell and may burst; in a hypertonic solution water leaves and the cells shrink.\nEquinormality is not the deciding factor; equal osmotic pressure is."
  ],
  [
    "Which of the following aqueous solution has minimum freezing point?",
    [
      "$0.01\\ \\mathrm{m}$ NaCl",
      "$0.005\\ \\mathrm{m}$ $\\mathrm{C}_{2}\\mathrm{H}_{5}\\mathrm{OH}$",
      "$0.005\\ \\mathrm{m}$ $\\mathrm{MgI}_{2}$",
      "$0.005\\ \\mathrm{m}$ $\\mathrm{MgSO}_{4}$"
    ],
    1,
    "AIPMT 1991 · Abnormal Colligative Property And Vant Hoff Factor",
    "$\\Delta T_{f}=iK_{f}m$, so the solution with the largest value of $i\\times m$ has the minimum freezing point.\nNaCl: $2\\times 0.01=0.020$; $\\mathrm{C}_{2}\\mathrm{H}_{5}\\mathrm{OH}$: $1\\times 0.005=0.005$\n$\\mathrm{MgI}_{2}$: $3\\times 0.005=0.015$; $\\mathrm{MgSO}_{4}$: $2\\times 0.005=0.010$\nThe largest value, 0.020, is for 0.01 m NaCl, so it freezes at the lowest temperature."
  ],
  [
    "The relative lowering of the vapour pressure is equal to the ratio between the number of",
    [
      "solute molecules to the solvent molecules",
      "solute molecules to the total molecules in the solution",
      "solvent molecules to the total molecules in the solution",
      "solvent molecules to the total number of ions of the solute"
    ],
    2,
    "AIPMT 1991 · Relative Lowering Of Vapour Pressure And Roults Law",
    "Raoult's law: $\\frac{p^{\\circ }-p}{p^{\\circ }}=x_{2}=\\frac{n_{2}}{n_{1}+n_{2}}$, where $n_{2}$ and $n_{1}$ are the numbers of solute and solvent molecules.\nSo the relative lowering equals the ratio of the number of solute molecules to the total number of molecules in the solution.\nOnly for a very dilute solution ($n_{2}\\ll n_{1}$) does it reduce to the approximation $\\frac{n_{2}}{n_{1}}$ (solute to solvent molecules)."
  ],
  [
    "All form ideal solution except",
    [
      "$\\mathrm{C}_{6}\\mathrm{H}_{6}$ and $\\mathrm{C}_{6}\\mathrm{H}_{5}\\mathrm{CH}_{3}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{6}$ and $\\mathrm{C}_{2}\\mathrm{H}_{5}\\mathrm{I}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\mathrm{Cl}$ and $\\mathrm{C}_{6}\\mathrm{H}_{5}\\mathrm{Br}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\mathrm{I}$ and $\\mathrm{C}_{2}\\mathrm{H}_{5}\\mathrm{OH}$"
    ],
    4,
    "AIPMT 1988 · Relative Lowering Of Vapour Pressure And Roults Law",
    "An ideal solution is formed by components of similar structure and polarity, for which the A–B attractions equal the A–A and B–B attractions (e.g. benzene–toluene, chlorobenzene–bromobenzene).\nEthanol molecules are associated through hydrogen bonds, which are broken when ethyl iodide is mixed in, while ethyl iodide cannot form such bonds.\nSo the A–B attractions are weaker and $\\mathrm{C}_{2}\\mathrm{H}_{5}\\mathrm{I}$ with $\\mathrm{C}_{2}\\mathrm{H}_{5}\\mathrm{OH}$ forms a non-ideal solution (positive deviation)."
  ],
  [
    "An ideal solution is formed when its components",
    [
      "have no volume change on mixing",
      "have no enthalpy change on mixing",
      "have both the above characteristics",
      "have high solubility"
    ],
    3,
    "AIPMT 1988 · Relative Lowering Of Vapour Pressure And Roults Law",
    "An ideal solution obeys Raoult's law over the entire range of concentration.\nFor such a solution $\\Delta _{\\text{mix}}V=0$ and $\\Delta _{\\text{mix}}H=0$; both follow from the A–B interactions being the same as the A–A and B–B interactions.\nHigh solubility alone does not make a solution ideal."
  ],
  [
    "Which of the following aqueous solution will exhibit highest boiling point?",
    [
      "$0.01\\ \\mathrm{M}\\ \\mathrm{Na}_{2}\\mathrm{SO}_{4}$",
      "$0.015\\ \\mathrm{M}\\ \\mathrm{C}_{6}\\mathrm{H}_{12}\\mathrm{O}_{6}$",
      "0.01 M Urea",
      "$0.01\\mathrm{M}\\ \\mathrm{KNO}_{3}$"
    ],
    1,
    "NEET 2025 · Elevation In Boiling Point",
    "The boiling point elevation of an aqueous solution can be determined using the formula:\n$\\Delta \\mathrm{T}_{\\mathrm{b}}=i\\ \\mathrm{K}_{\\mathrm{b}}\\times \\mathrm{m}$\nWhere:\n$\\Delta \\mathrm{T}_{\\mathrm{b}}$ is the change in boiling point.\n$i$ is the van’t Hoff factor (number of particles the solute breaks into).\n$\\mathrm{K}_{\\mathrm{b}}$ is the ebullioscopic constant of the solvent.\n$\\mathrm{m}$ is the molality of the solution.\nFor simplicity, we'll assume molarity equals molality. Here's the calculation for each solution:\n0.01 M Na${}_{2}$SO${}_{4}$:\n$i=3$ (Na${}_{2}$SO${}_{4}$ dissociates into 2 Na${}^{+}$ and 1 SO${}_{4}^{2-}$)\n$i\\times m=3\\times 0.01=0.03$\n0.015 M C${}_{6}$H${}_{12}$O${}_{6}$ (glucose):\n$i=1$ (glucose does not dissociate)\n$i\\times m=1\\times 0.015=0.015$\n0.01 M Urea:\n$i=1$ (urea does not dissociate)\n$i\\times m=1\\times 0.01=0.01$\n0.01 M KNO${}_{3}$:\n$i=2$ (KNO${}_{3}$ dissociates into 1 K${}^{+}$ and 1 NO${}_{3}^{-}$)\n$i\\times m=2\\times 0.01=0.02$\nThe boiling point elevation is directly proportional to $i\\times m$. Thus, the solution with the highest $i\\times m$ value will have the highest boiling point.\nTherefore, the 0.01 M Na${}_{2}$SO${}_{4}$ solution, with an $i\\times m$ value of 0.03, will have the highest boiling point."
  ]
];

export const chem16Pyqs: Question[] = buildChapterPyqs('chem-ch16', RAW_PYQS);
