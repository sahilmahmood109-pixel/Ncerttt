import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "The numbers 17.0145 and 21.0235 were rounded to three figures after the decimal point. The resulting numbers, respectively, are",
    [
      "17.015 and 21.024",
      "17.014 and 21.023",
      "17.015 and 21.023",
      "17.014 and 21.024"
    ],
    4,
    "RE-NEET 2026 · Significant Figures",
    "If the rightmost digit to be removed is 5 , then the preceding number is not changed if it is an even number, but it is increased by one if it is an odd number."
  ],
  [
    "The amount of carbon dioxide evolved upon complete combustion of $116g$ of $n$-butane is\n(Given: atomic mass in amu $\\mathrm{H}=1,\\mathrm{C}=12$ and $\\mathrm{O}=16$ )",
    [
      "362 g",
      "352 g",
      "322 g",
      "176 g"
    ],
    2,
    "RE-NEET 2026 · Quantitative Measures In Chemical Equations",
    "$\\mathrm{C}_{4}\\mathrm{H}_{10}+\\frac{13}{2}\\mathrm{O}_{2}\\rightarrow 4\\mathrm{CO}_{2}+5\\mathrm{H}_{2}\\mathrm{O}$\n$\\because 1$ mole $\\mathrm{C}_{4}\\mathrm{H}_{10}$ produces 4 mole $\\mathrm{CO}_{2}$\n\n$\\because 58\\ \\mathrm{g}\\mathrm{C}_{4}\\mathrm{H}_{10}\\equiv 4\\times 44\\ \\mathrm{g}\\mathrm{CO}_{2}$\n$\\therefore 116\\ \\mathrm{g}\\mathrm{C}_{4}\\mathrm{H}_{10}\\equiv \\frac{4\\times 44}{58}\\times 116=352\\ \\mathrm{g}$"
  ],
  [
    "The number of hydrogen atoms present in 5.4 g of urea is:\n(Given: Molar mass of urea : $60\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$\n$\\mathrm{N}_{\\mathrm{A}}:6.022\\times 10^{23}$ particles $\\mathrm{mol}^{-1}$ )",
    [
      "$1.084\\times 10^{23}$",
      "$1.084\\times 10^{22}$",
      "$2.168\\times 10^{22}$",
      "$2.168\\times 10^{23}$"
    ],
    4,
    "NEET 2026 · Mole Concept",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1596/ee8ea8d1-7ad3-407c-8508-0a47f635864b/3ccf83a0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1597.png]]\n\n$\\text{ Mole of urea }=\\frac{5.4}{60}=0.09$\n$\\text{ Number of hydrogen atoms }=0.09\\times 4\\times 6.022\\times 10^{23}$\n$\\ =2.1679\\times 10^{23}$\n$\\ \\simeq 2.168\\times 10^{23}$"
  ],
  [
    "When $1\\mathrm{dm}^{3}$ of CO[[SUB:2]] gas is passed over hot coke the volume of gaseous mixture after complete reaction at STP becomes $1.4\\mathrm{dm}^{3}$. The composition of the gaseous mixture at STP is :",
    [
      "$0.8\\mathrm{dm}^{3}$ of $\\mathrm{CO},0.8\\mathrm{dm}^{3}$ of $\\mathrm{CO}_{2}$",
      "$0.8\\mathrm{dm}^{3}$ of $\\mathrm{CO},0.6\\mathrm{dm}^{3}$ of $\\mathrm{CO}_{2}$",
      "$0.6\\mathrm{dm}^{3}$ of $\\mathrm{CO},0.8\\mathrm{dm}^{3}$ of $\\mathrm{CO}_{2}$",
      "$0.6\\mathrm{dm}^{3}$ of $\\mathrm{CO},0.4\\mathrm{dm}^{3}$ of $\\mathrm{CO}_{2}$"
    ],
    2,
    "NEET 2026 · Quantitative Measures In Chemical Equations",
    "The reaction of carbon dioxide with hot coke is:\n$\\mathrm{CO}_{2}+\\mathrm{C}\\rightarrow 2\\mathrm{CO}$\nAt the same temperature and pressure, volumes of gases are in the same ratio as the number of moles.\nLet $x\\ \\mathrm{dm}^{3}$ of $\\mathrm{CO}_{2}$ react.\nThen according to the equation:\n\n• $x\\ \\mathrm{dm}^{3}$ of $\\mathrm{CO}_{2}$ is consumed\n\n• $2x\\ \\mathrm{dm}^{3}$ of $\\mathrm{CO}$ is formed\n\nInitially, volume of $\\mathrm{CO}_{2}=1\\ \\mathrm{dm}^{3}$\nSo after reaction:\n\n• Unreacted $\\mathrm{CO}_{2}=(1-x)\\ \\mathrm{dm}^{3}$\n\n• Formed $\\mathrm{CO}=2x\\ \\mathrm{dm}^{3}$\n\nTotal final volume is given as $1.4\\ \\mathrm{dm}^{3}$\nSo,\n$(1-x)+2x=1.4$\n$1+x=1.4$\n$x=0.4$\nNow,\n$\\text{Volume of CO}=2x=0.8\\ \\mathrm{dm}^{3}$\n$\\text{Volume of CO}_{2} = 1 - x = 0.6 \\,\\mathrm{dm^3}$\nHence, the gaseous mixture contains:\n$0.8\\ \\mathrm{dm}^{3}\\ \\mathrm{of}\\ \\mathrm{CO}\\ \\text{and}\\ 0.6\\ \\mathrm{dm}^{3}\\ \\mathrm{of}\\ \\mathrm{CO}_{2}$\nSo the correct option is Option B."
  ],
  [
    "Among the following, choose the ones with equal number of atoms.\nA. 212 g of $\\mathrm{Na}_{2}\\mathrm{CO}_{3}(\\ \\mathrm{s})$ [molar mass $=106\\ \\mathrm{g}$ ]\nB. 248 g of $\\mathrm{Na}_{2}\\mathrm{O}(\\mathrm{s})$ [molar mass $=62\\ \\mathrm{g}$ ]\nC. 240 g of $\\mathrm{NaOH}(\\mathrm{s})$ [molar mass $=40\\ \\mathrm{g}$ ]\nD. 12 g of $\\mathrm{H}_{2}(\\ \\mathrm{g})$ [molar mass $=2\\ \\mathrm{g}$ ]\nE. 220 g of $\\mathrm{CO}_{2}(\\ \\mathrm{g})$ [molar mass $=44\\ \\mathrm{g}$ ]\nChoose the correct answer from the options given below:",
    [
      "B, C, and D only",
      "B, D, and E only",
      "A, B, and C only",
      "A, B, and D only"
    ],
    4,
    "NEET 2025 · Mole Concept",
    "Number of atoms $=\\frac{\\text{ given mass }}{\\text{ molar mass }}\\times$ atomicity $\\times \\mathrm{N}_{\\mathrm{A}}$\nA. $\\frac{212}{106}\\times 6\\times \\mathrm{N}_{\\mathrm{A}}=12\\ \\mathrm{N}_{\\mathrm{A}}$\nB. $\\frac{248}{62}\\times 3\\times \\mathrm{N}_{\\mathrm{A}}=12\\ \\mathrm{N}_{\\mathrm{A}}$\nC. $\\frac{240}{40}\\times 3\\times \\mathrm{N}_{\\mathrm{A}}=18\\ \\mathrm{N}_{\\mathrm{A}}$\nD. $\\frac{12}{2}\\times \\mathrm{N}_{\\mathrm{A}}\\times 2=12\\ \\mathrm{N}_{\\mathrm{A}}$\nE. $\\frac{220}{44}\\times \\mathrm{N}_{\\mathrm{A}}\\times 3=15\\ \\mathrm{N}_{\\mathrm{A}}$\nA, B and D have same number of atoms"
  ],
  [
    "Dalton's Atomic theory could not explain which of the following?",
    [
      "Law of multiple proportion",
      "Law of gaseous volume",
      "Law of conservation of mass",
      "Law of constant proportion"
    ],
    2,
    "NEET 2025 · Laws Of Chemical Combination",
    "Dalton's theory could explain the laws of chemical combination. However, it could not explain the laws of gaseous volumes."
  ],
  [
    "The amount of glucose required to prepare $250\\ \\mathrm{mL}$ of $\\frac{\\mathrm{M}}{20}$ aqueous solution is :\n(Molar mass of glucose : $180\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$)",
    [
      "2.25 g",
      "4.5 g",
      "0.44 g",
      "1.125 g"
    ],
    1,
    "NEET 2024 (Re-Examination) · Mole Concept",
    "To find the amount of glucose required to prepare $250\\ \\mathrm{mL}$ of a $\\frac{M}{20}$ aqueous solution, we need to follow these steps:\n1. Convert the volume from milliliters to liters, because molarity is expressed in moles per liter (M).\n2. Use the equation for molarity:\n$M=\\frac{n}{V}$\nwhere:\n\n• $M$ is the molarity (given as $\\frac{1}{20}\\ \\mathrm{M}$)\n\n• $n$ is the number of moles of solute\n\n• $V$ is the volume of the solution in liters\n\n3. Rearrange the equation to solve for the number of moles of glucose ($n$):\n$n=M\\times V$\n4. Convert the moles of glucose to grams using the molar mass of glucose.\nLet's proceed with the calculations:\n1. Convert the volume to liters:\n$250\\ \\mathrm{mL}=\\frac{250}{1000}\\ \\mathrm{L}=0.25\\ \\mathrm{L}$\n2. Calculate the moles of glucose:\n$n=(\\frac{1}{20})\\times 0.25\\ \\mathrm{L}=\\frac{0.25}{20}\\ \\mathrm{mol}=0.0125\\ \\mathrm{mol}$\n3. Convert the moles of glucose to grams using the molar mass of glucose:\n$\\text{mass}=n\\times \\text{molar mass}$\n$\\text{mass}=0.0125\\ \\mathrm{mol}\\times 180\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}=2.25\\ \\mathrm{g}$\nSo, the amount of glucose required is:\nOption A: 2.25 g"
  ],
  [
    "$1.0\\ \\mathrm{g}$ of $\\mathrm{H}_{2}$ has same number of molecules as in:",
    [
      "$14\\ \\mathrm{g}$ of $\\mathrm{N}_{2}$",
      "$18\\ \\mathrm{g}$ of $\\mathrm{H}_{2}\\mathrm{O}$",
      "$16\\ \\mathrm{g}$ of $\\mathrm{CO}$",
      "$28\\ \\mathrm{g}$ of $\\mathrm{N}_{2}$"
    ],
    1,
    "NEET 2024 (Re-Examination) · Mole Concept",
    "To determine which of the given options contains the same number of molecules as $1.0\\ \\mathrm{g}$ of $\\mathrm{H}_{2}$, we need to use the concept of moles and Avogadro's number. First, let's calculate the number of moles in $1.0\\ \\mathrm{g}$ of $\\mathrm{H}_{2}$.\nThe molar mass of $\\mathrm{H}_{2}$ is $2\\ \\mathrm{g}/\\mathrm{mol}$. Therefore, the number of moles of $\\mathrm{H}_{2}$ in $1.0\\ \\mathrm{g}$ can be calculated as:\n$\\text{Number of moles of }\\mathrm{H}_{2}=\\frac{\\text{Mass}}{\\text{Molar Mass}}=\\frac{1.0\\ \\mathrm{g}}{2\\ \\mathrm{g}/\\mathrm{mol}}=0.5\\ \\mathrm{mol}$\nNext, we need to find out which of the given options corresponds to the same number of moles. Let's calculate the number of moles for each option:\nOption A: $14\\ \\mathrm{g}\\text{ of }\\mathrm{N}_{2}$.\nThe molar mass of $\\mathrm{N}_{2}$ is $28\\ \\mathrm{g}/\\mathrm{mol}$. The number of moles of $\\mathrm{N}_{2}$ in $14\\ \\mathrm{g}$ is:\n$\\text{Number of moles of }\\mathrm{N}_{2}=\\frac{14\\ \\mathrm{g}}{28\\ \\mathrm{g}/\\mathrm{mol}}=0.5\\ \\mathrm{mol}$\nOption B: $18\\ \\mathrm{g}\\text{ of }\\mathrm{H}_{2}\\mathrm{O}$.\nThe molar mass of $\\mathrm{H}_{2}\\mathrm{O}$ is $18\\ \\mathrm{g}/\\mathrm{mol}$. The number of moles of $\\mathrm{H}_{2}\\mathrm{O}$ in $18\\ \\mathrm{g}$ is:\n$\\text{Number of moles of }\\mathrm{H}_{2}\\mathrm{O}=\\frac{18\\ \\mathrm{g}}{18\\ \\mathrm{g}/\\mathrm{mol}}=1\\ \\mathrm{mol}$\nOption C: $16\\ \\mathrm{g}\\text{ of }\\mathrm{CO}$.\nThe molar mass of $\\mathrm{CO}$ is $28\\ \\mathrm{g}/\\mathrm{mol}$. The number of moles of $\\mathrm{CO}$ in $16\\ \\mathrm{g}$ is:\n$\\text{Number of moles of }\\mathrm{CO}=\\frac{16\\ \\mathrm{g}}{28\\ \\mathrm{g}/\\mathrm{mol}}=0.571\\ \\mathrm{mol}$\nOption D: $28\\ \\mathrm{g}\\text{ of }\\mathrm{N}_{2}$.\nThe molar mass of $\\mathrm{N}_{2}$ is $28\\ \\mathrm{g}/\\mathrm{mol}$. The number of moles of $\\mathrm{N}_{2}$ in $28\\ \\mathrm{g}$ is:\n$\\text{Number of moles of }\\mathrm{N}_{2}=\\frac{28\\ \\mathrm{g}}{28\\ \\mathrm{g}/\\mathrm{mol}}=1\\ \\mathrm{mol}$\nComparing these calculated values, we can see that $0.5\\ \\mathrm{mol}$ of $\\mathrm{N}_{2}$ (Option A) is equal to $0.5\\ \\mathrm{mol}$ of $\\mathrm{H}_{2}$. Therefore, the correct answer is:\nOption A: $14\\ \\mathrm{g}$ of $\\mathrm{N}_{2}$."
  ],
  [
    "On complete combustion, 0.3 g of an organic compound gave 0.2 g of CO${}_{2}$ and 0.1 g of H${}_{2}$O. The percentage\ncomposition of carbon and hydrogen in the compound, respectively is:",
    [
      "4.07% and 15.02%",
      "18.18% and 3.70%",
      "15.02% and 4.07%",
      "3.70% and 18.18%"
    ],
    2,
    "NEET 2024 (Re-Examination) · Quantitative Measures In Chemical Equations",
    "To determine the percentage composition of carbon and hydrogen in the organic compound, we need to calculate the amounts of carbon in CO${}_{2}$ and hydrogen in H${}_{2}$O produced from the complete combustion of the compound.\nFirst, let's calculate the amount of carbon in CO${}_{2}$:\nThe molar mass of CO${}_{2}$ is 44 g/mol, and the molar mass of carbon (C) is 12 g/mol. Given that 0.2 g of CO${}_{2}$ is produced, we can use the following proportion to find the mass of carbon:\n$\\frac{12\\text{ g (C)}}{44\\text{ g (CO}_{2}\\text{)}}=\\frac{x}{0.2\\text{ g (CO}_{2}\\text{)}}$\nSolving for $x$ (mass of carbon):\n$x=\\frac{12\\times 0.2}{44}=\\frac{2.4}{44}=0.0545\\text{ g}$\nNext, let's calculate the amount of hydrogen in H${}_{2}$O:\nThe molar mass of H${}_{2}$O is 18 g/mol, and the molar mass of hydrogen (H) in a single H${}_{2}$O molecule is 2 g/mol. Given that 0.1 g of H${}_{2}$O is produced, we can use the following proportion to find the mass of hydrogen:\n$\\frac{2\\text{ g (H)}}{18\\text{ g (H}_{2}\\text{O})}=\\frac{y}{0.1\\text{ g (H}_{2}\\text{O})}$\nSolving for $y$ (mass of hydrogen):\n$y=\\frac{2\\times 0.1}{18}=\\frac{0.2}{18}=0.0111\\text{ g}$\nNow, we can calculate the percentage composition of carbon and hydrogen in the organic compound, which has a total mass of 0.3 g.\nPercentage of carbon:\n$\\%\\text{C}=(\\frac{0.0545\\text{ g}}{0.3\\text{ g}})\\times 100=18.18\\%$\nPercentage of hydrogen:\n$\\%\\text{H}=(\\frac{0.0111\\text{ g}}{0.3\\text{ g}})\\times 100=3.70\\%$\nTherefore, the correct answer is:\nOption B: 18.18% and 3.70%"
  ],
  [
    "1 gram of sodium hydroxide was treated with $25\\ \\mathrm{mL}$ of $0.75\\ \\mathrm{M}\\ \\mathrm{HCl}$ solution, the mass of sodium hydroxide left unreacted is equal to",
    [
      "750 mg",
      "250 mg",
      "Zero mg",
      "200 mg"
    ],
    2,
    "NEET 2024 · Mole Concept",
    "To find the mass of sodium hydroxide (NaOH) left unreacted, we first need to determine the moles of NaOH and HCl originally present and compare them to see which one is in excess.\nThe molar mass of NaOH is approximately $40\\text{ g/mol}$, so the number of moles of NaOH in 1 gram can be calculated as follows:\n$\\text{Moles of NaOH}=\\frac{\\text{Mass of NaOH}}{\\text{Molar mass of NaOH}}=\\frac{1\\text{ g}}{40\\text{ g/mol}}=0.025\\text{ moles}$\nNext, we calculate the number of moles of HCl using its concentration and the volume of the solution. Recall that concentration (Molarity, M) is defined as moles of solute per liter of solution. Given that the concentration of HCl is $0.75\\text{ M}$ and the volume of the solution is $25\\text{ mL}$ or $0.025\\text{ L}$, we can find the moles of HCl:\n$\\text{Moles of HCl}=\\text{Concentration}\\times \\text{Volume in liters}=0.75\\text{ M}\\times 0.025\\text{ L}=0.01875\\text{ moles}$\nNow, we compare the moles of NaOH and HCl. The stoichiometry of the reaction between NaOH and HCl is:\n$\\text{NaOH}+\\text{HCl}\\rightarrow \\text{NaCl}+\\text{H}_{2}\\text{O}$\nEach mole of NaOH reacts with one mole of HCl. Given that there are more moles of NaOH (0.025 moles) than HCl (0.01875 moles), HCl is the limiting reactant and will be completely consumed. The excess NaOH can be calculated:\n$\\text{Excess moles of NaOH}=\\text{Moles of NaOH}-\\text{Moles of HCl}=0.025\\text{ moles}-0.01875\\text{ moles}=0.00625\\text{ moles}$\nTo find the mass of the unreacted NaOH:\n$\\text{Mass of unreacted NaOH}=\\text{Moles of unreacted NaOH}\\times \\text{Molar mass of NaOH}=0.00625\\text{ moles}\\times 40\\text{ g/mol}=0.25\\text{ g}=250\\text{ mg}$\nTherefore, the mass of sodium hydroxide left unreacted is 250 mg, which corresponds to Option B."
  ],
  [
    "The highest number of helium atoms is in",
    [
      "$4\\ \\mathrm{mol}$ of helium",
      "$4\\mathrm{u}$ of helium",
      "$4\\ \\mathrm{g}$ of helium",
      "$2.271098\\ \\mathrm{L}$ of helium at STP"
    ],
    1,
    "NEET 2024 · Mole Concept",
    "To determine which option contains the highest number of helium atoms, we need to analyze each option based on the amount of helium it represents and apply Avogadro's Law as required.\nOption A: $4\\ \\text{mol}$ of helium\nUsing Avogadro's number, which is approximately $6.022\\times 10^{23}$ atoms per mole, the number of helium atoms in 4 moles can be calculated as:\n\n$4\\ \\text{mol}\\times 6.022\\times 10^{23}\\ \\text{atoms/mol}=24.088\\times 10^{23}\\ \\text{atoms}$\nOption B: $4\\ \\text{u}$ of helium\nThe atomic mass of helium is 4 u, i.e. 4 u is the mass of a single helium atom (1 u = $1.66\\times 10^{-24}$ g). Hence this option contains only 1 atom.\nOption C: $4\\ \\text{g}$ of helium\nSince the molar mass of helium is 4 g/mol, $4\\ \\text{g}$ of helium equates exactly to:\n\n$1\\ \\text{mol}\\times 6.022\\times 10^{23}\\ \\text{atoms/mol}=6.022\\times 10^{23}\\ \\text{atoms}$\nOption D: $2.271098\\ \\text{L}$ of helium at STP (Standard Temperature and Pressure)\nAt STP, one mole of any ideal gas occupies 22.4 L. Therefore, the amount of helium in moles for $2.271098\\ \\text{L}$ can be derived from:\n\n$\\frac{2.271098\\text{L}}{22.4\\text{L/mol}}\\approx 0.101\\ \\text{mole}$\nUsing this to find the number of atoms:\n$0.101\\ \\text{mol}\\times 6.022\\times 10^{23}\\ \\text{atoms/mol}\\approx 6.082\\times 10^{22}\\ \\text{atoms}$\nConclusion:\nComparing the numbers:\n\n• Option A: $24.088\\times 10^{23}\\ \\text{atoms}$\n\n• Option B: 1 atom\n\n• Option C: $6.022\\times 10^{23}\\ \\text{atoms}$\n\n• Option D: $6.082\\times 10^{22}\\ \\text{atoms}$\n\nOption A clearly contains the highest number of helium atoms, which is $24.088\\times 10^{23}\\ \\text{atoms}.$"
  ],
  [
    "A compound X contains $32\\%$ of A, $20\\%$ of B and remaining percentage of C. Then, the empirical formula of $\\mathrm{X}$ is :\n(Given atomic masses of A=64 ; B=40 ; C=32 u)",
    [
      "$\\mathrm{A}_{2}\\mathrm{BC}_{2}$",
      "$\\mathrm{ABC}_{3}$",
      "$\\mathrm{AB}_{2}\\mathrm{C}_{2}$",
      "$\\mathrm{ABC}_{4}$"
    ],
    2,
    "NEET 2024 · Quantitative Measures In Chemical Equations",
    "[[TABLE]]\n[[TH]]Element || Mass percentage % || No. of moles || No. of moles/Smallest number || Simplest whole number\nA || 32% || $\\frac{32}{64}=\\frac{1}{2}$ || $\\frac{1}{2}\\times 2$ || = 1\nB || 20% || $\\frac{20}{40}=\\frac{1}{2}$ || $\\frac{1}{2}\\times 2$ || = 1\nC || 48% || $\\frac{48}{32}=\\frac{3}{2}$ || $\\frac{3}{2}\\times 2$ || = 3\n[[/TABLE]]\n\nSo, empirical formula of\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvxdm5vz/13b0f776-95ca-45c6-8a99-73ffec243d46/6f29cdf0-0cfb-11ef-8086-578ef1b7ca01/file-1lvxdm5w0.png]]\n\n$\\therefore \\text{ The correct empirical formula of compound }\\mathrm{X}\\text{ is }\\mathrm{ABC}_{3}$"
  ],
  [
    "The density of 1 M solution of a compound 'X' is 1.25 g mL${}^{-1}$. The correct option for the molality of solution is (Molar mass of compound X = 85 g):",
    [
      "0.705 m",
      "1.208 m",
      "1.165 m",
      "0.858 m"
    ],
    4,
    "NEET 2023 Manipur · Concentration Terms",
    "$\\mathrm{m}=\\frac{1000\\times \\mathrm{M}}{1000\\times \\mathrm{d}-\\mathrm{MM}_{\\mathrm{w}}}$\n$\\mathrm{m}=\\frac{1000\\times 1}{1000\\times 1.25-1\\times 85}$\n$\\ \\mathrm{m}=\\frac{1000}{1165}=0.858$"
  ],
  [
    "The right option for the mass of $\\mathrm{CO}_{2}$ produced by heating $20\\ \\mathrm{g}$ of $20\\%$ pure limestone is\n(Atomic mass of $\\mathrm{Ca}=40$ )\n$[\\mathrm{CaCO}_{3}\\longrightarrow ^{1200\\ \\mathrm{K}}\\mathrm{CaO}+\\mathrm{CO}_{2}]$",
    [
      "1.76 g",
      "2.64 g",
      "1.32 g",
      "1.12 g"
    ],
    1,
    "NEET 2023 · Quantitative Measures In Chemical Equations",
    "Weight of impure limestone $=20\\ \\mathrm{g}$\nWeight of pure limestone $(\\mathrm{CaCO}_{3})=20\\%$ of $20\\ \\mathrm{g}$\n$=\\frac{20}{100}\\times 20$\n$=4\\ \\mathrm{g}$\n$\\mathrm{n}_{\\mathrm{CaCO}_{3}}=\\frac{4}{100}=0.04$\nImage\n$\\mathrm{n}_{\\mathrm{CO}_{2}}=0.04$\n$\\mathrm{W}_{\\mathrm{CO}_{2}}=0.04\\times 44$\n$=1.76\\ \\mathrm{g}$"
  ],
  [
    "The density of the solution is 2.15 g mL[[SUP:$-$1]], then mass of 2.5 mL solution in correct significant figures is :",
    [
      "53.75 g",
      "5375 $\\times$ 10[[SUP:$-$3]] g",
      "5.4 g",
      "5.38 g"
    ],
    3,
    "NEET 2022 Phase 2 · Significant Figures",
    "Mass = Volume $\\times$ Density\n= 2.5 $\\times$ 2.15\n= 5.375 g\nSince 2.5 has two significant figures, so the mass of solution in correct significant figures will be 5.4 g."
  ],
  [
    "In one molal solution that contains 0.5 mole of a solute, there is",
    [
      "500 mL of solvent",
      "500 g of solvent",
      "100 mL of solvent",
      "1000 g of solvent"
    ],
    2,
    "NEET 2022 Phase 1 · Concentration Terms",
    "Molality is the moles of solute dissolved per kg of solvent therefore 500 g, 1 molal solution contains 0.5 of solute, as\n$m=\\frac{Molesofsolute}{Massofsolvent(inkg)}$\n$1=\\frac{0.5}{Massofsolvent(inkg)}$\n$\\therefore$ Mass of solvent (in kg) = 0.5\n= 500 g"
  ],
  [
    "What mass of 95% pure CaCO[[SUB:3]] will be required to neutralise 50 mL of 0.5 M HCl solution according to the following reaction?\nCaCO[[SUB:3(s)]] + 2HCl[[SUB:(aq)]] $\\rightarrow$ CaCl[[SUB:2(aq)]] + CO[[SUB:2(g)]] + 2H[[SUB:2]]O[[SUB:(l)]]\n[Calculate upto second place of decimal point]",
    [
      "1.25 g",
      "1.32 g",
      "3.65 g",
      "9.50 g"
    ],
    2,
    "NEET 2022 Phase 1 · Quantitative Measures In Chemical Equations",
    "Let m gram mass of CaCO[[SUB:3]] is required\nPure CaCO[[SUB:3]] in m gram $=\\frac{95}{100}\\times m$\nMoles of CaCO[[SUB:3]] $=\\frac{95}{100}\\times \\frac{m}{100}$\nMoles of HCl required = 2 $\\times$ moles of CaCO[[SUB:3]]\n$=2\\times \\frac{95}{100}\\times \\frac{m}{100}$\n$2\\times \\frac{95}{100}\\times \\frac{m}{100}=\\frac{50}{1000}\\times 0.5$\n$m=1.315\\ g\\approx 1.32\\ g$"
  ],
  [
    "An organic compound contains 78% (by wt.) carbon and remaining percentage of hydrogen. The right option for the empirical formula of this compound is : [Atomic wt. of C is 12, H is 1]",
    [
      "CH[[SUB:4]]",
      "CH",
      "CH[[SUB:2]]",
      "CH[[SUB:3]]"
    ],
    4,
    "NEET 2021 · Mole Concept",
    "Based on above calculation, possible empirical formula is CH[[SUB:3]].\n[[IMG:https://app-content.cdn.examgoal.net/fly/1000/image/1kwkoyvgv/afab94f4-8b54-4555-9f36-6e55d47616f2/125985f0-5116-11ec-8b37-65948d6947dd/file-1kwkoyvgw.jpeg]]"
  ],
  [
    "One mole of carbon atom weighs $12\\ \\mathrm{g}$, the number of atoms in it is equal to, (Mass of carbon-12 is $1.9926\\times 10^{-23}\\ \\mathrm{g}$)",
    [
      "$6.022\\times 10^{23}$",
      "$1.2\\times 10^{23}$",
      "$6.022\\times 10^{22}$",
      "$12\\times 10^{22}$"
    ],
    1,
    "NEET 2020 Phase 2 · Mole Concept",
    "Given: mass of one mole of C atoms $=12\\ \\mathrm{g}$, mass of one ${}^{12}\\mathrm{C}$ atom $=1.9926\\times 10^{-23}\\ \\mathrm{g}$.\nNumber of atoms $=\\frac{12\\ \\mathrm{g}}{1.9926\\times 10^{-23}\\ \\mathrm{g}}$\n$=6.022\\times 10^{23}$ (the Avogadro constant)"
  ],
  [
    "Which one of the following has maximum number of atoms?",
    [
      "1 g of Mg(s) [Atomic mass of Mg = 24]",
      "1 g of O[[SUB:2]](g) [Atomic mass of O = 16]",
      "1 g of Li(s) [Atomic mass of Li = 7]",
      "1 g of Ag(s) [Atomic mass of Ag = 108]"
    ],
    3,
    "NEET 2020 Phase 1 · Mole Concept",
    "Number of atoms\n= $\\frac{w}{molarmass}\\times N_{A}\\times Atomicity$\n\nNumber of Mg atoms = $\\frac{1}{24}\\times N_{A}$\n\nNumber of O atoms = $\\frac{1}{32}\\times 2\\times N_{A}$\n\nNumber of Li atoms = $\\frac{1}{7}\\times N_{A}$\n\nNumber of Ag atoms = $\\frac{1}{108}\\times N_{A}$"
  ],
  [
    "The number of protons, neutrons and electrons in [[SUP:175]][[SUB:71]]Lu, respectively, are :",
    [
      "104, 71 and 71",
      "71, 71 and 104",
      "175, 104 and 71",
      "71, 104 and 71"
    ],
    4,
    "NEET 2020 Phase 1 · Laws Of Chemical Combination",
    "No. of Protons = 71 = No. of Electrons\nNo. of Neutrons = Mass No. $-$ No. of Protons\n= 175 $-$\n71 = 104"
  ],
  [
    "The density of 2 M aqueous solution of NaOH is $1.28\\ \\mathrm{g}/\\mathrm{cm}^{3}$. The molality of the solution is [Given that molecular mass of NaOH $=40\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$]",
    [
      "1.32 m",
      "1.20 m",
      "1.56 m",
      "1.67 m"
    ],
    4,
    "NEET 2019 (Odisha) · Concentration Terms",
    "Take 1 L (1000 mL) of solution: it contains 2 mol NaOH $=2\\times 40=80\\ \\mathrm{g}$.\nMass of solution $=1000\\times 1.28=1280\\ \\mathrm{g}$\nMass of water $=1280-80=1200\\ \\mathrm{g}=1.2\\ \\mathrm{kg}$\nMolality $=\\frac{2\\ \\mathrm{mol}}{1.2\\ \\mathrm{kg}}=1.67\\ \\mathrm{m}$"
  ],
  [
    "The number of moles of hydrogen molecules required to produce 20 moles of ammonia through Haber’s\nprocess is :",
    [
      "10",
      "20",
      "30",
      "40"
    ],
    3,
    "NEET 2019 · Mole Concept",
    "According to Haber's process,\n\nN[[SUB:2]](g) + 3H[[SUB:2]](g) ⇌ 2NH[[SUB:3]](g)\n\n2 moles of NH[[SUB:3]] uses 3 moles of H[[SUB:2]]\n\nSo, 20 moles of NH[[SUB:3]] will use $\\frac{3}{2}$ $\\times$ 20 moles of H[[SUB:2]]\n\n= 30 moles of H[[SUB:2]]"
  ],
  [
    "A mixture of 2.3 g formic acid and 4.5 g oxalic\nacid is treated with conc. H[[SUB:2]]SO[[SUB:4]]\n. The evolved\ngaseous mixture is passed through KOH\npellets. Weight (in g) of the remaining product\nat STP will be",
    [
      "1.4",
      "3.0",
      "2.8",
      "4.4"
    ],
    3,
    "NEET 2018 · Quantitative Measures In Chemical Equations",
    "[[TABLE]]\n[[TH]] || HCOOH || $\\longrightarrow ^{H_{2}SO_{4}}$ || H[[SUB:2]]O || + || CO\nInitial || $\\frac{2.3}{46}=\\frac{1}{20}$ || || 0 || || 0\nFinal || 0 || || $\\frac{1}{20}$ || || $\\frac{1}{20}$\n[[/TABLE]]\n\n[[TABLE]]\n[[TH]] || H[[SUB:2]]C[[SUB:2]]O[[SUB:4]] || $\\longrightarrow ^{H_{2}SO_{4}}$ || H[[SUB:2]]O || + || CO || + || CO[[SUB:2]]\nInitial || $\\frac{4.5}{90}=\\frac{1}{20}$ || || 0 || || 0 || || 0\nFinal || 0 || || $\\frac{1}{20}$ || || $\\frac{1}{20}$ || || $\\frac{1}{20}$\n[[/TABLE]]\n\nKOH will absorb CO[[SUB:2]] and conc. H[[SUB:2]]SO[[SUB:4]] will absorb the water obtained so in final solution only CO left.\n\nMoles of CO formed from both reactions,\n\n= $\\frac{1}{20}$ + $\\frac{1}{20}$ = $\\frac{1}{10}$\n\n$\\therefore$ Mass of CO = moles × molar mass = $\\frac{1}{10}\\times 28$ = 2.8 g"
  ],
  [
    "In which case is number of molecules of water\nmaximum?",
    [
      "18 mL of water",
      "0.18 g of water",
      "0.00224 L of water vapours at 1 atm and 273 K",
      "10[[SUP:–3]] mol of water"
    ],
    1,
    "NEET 2018 · Mole Concept",
    "(a) 18 mL water :\n\nSince, density of H[[SUB:2]]O = 1 g/mL\n\nMass of water = V × d = 18 × 1 = 18 g\n\nNo. of molecules of H[[SUB:2]]O = $\\frac{18}{18}\\times$ N[[SUB:A]] = 1 $\\times$ N[[SUB:A]]\n\n(b) 0.18 g of water :\n\nNo. of molecules of H[[SUB:2]]O = $\\frac{0.18}{18}\\times$ N[[SUB:A]] = 0.01$\\times$ N[[SUB:A]]\n\n(c) Volume of H[[SUB:2]]O(g) STP = 0.00224 L\n\nNo. of molecules of H[[SUB:2]]O = $\\frac{V}{22.4}$ $\\times$ N[[SUB:A]]\n\n= $\\frac{0.00224}{22.4}$ $\\times$ N[[SUB:A]] = 0.0001 $\\times$ N[[SUB:A]]\n\n(d) No of Molecules of water = mole × N[[SUB:A]] = 10[[SUP:–3]] N[[SUB:A]]"
  ],
  [
    "Which of the following is dependent on temperature?",
    [
      "Molarity",
      "Mole fraction",
      "Weight percentage",
      "Molality"
    ],
    1,
    "NEET 2017 · Concentration Terms",
    "Molarity =\nNumber of moles of solute\nVolume of solution (in L)\n\nMolality =\nNumber of moles of solute\nMass of solvent (in kg)\n\nMole fraction =\nNumber of moles of component\nTotal number of moles of all components\n\nWeight percentage =\nWeight of a component\nTotal weight of solution\n$\\times$ 100\n\nKEY Concept : Those units which are volume related will be affected by the change in temperature.\n\nThe definition of molarity is - Number of moles of solute present in one litre of solution. From definition you can see it is depends on volume which increases with increasing temperature\nand decreases with decreasing temperature.\n\nAll the other three options (Molality, Mole fraction, Weight fraction of solute) are mass related units and temperature has no effect on mass."
  ],
  [
    "Suppose the elements X and Y combine to form two compounds XY[[SUB:2]] and X[[SUB:3]]Y[[SUB:2]]. When 0.1 mole of XY[[SUB:2]] weighs 10 g and 0.05 mole of X[[SUB:3]]Y[[SUB:2]] weighs 9 g, the atomic weights of X and Y are",
    [
      "40, 30",
      "60, 40",
      "20, 30",
      "30, 20"
    ],
    1,
    "NEET 2016 Phase 2 · Mole Concept",
    "Assume the atomic weight of element X is x and element Y is y.\n\nFor XY[[SUB:2]], $n=\\frac{w}{Mol.wt.}$\n\n$0.1=\\frac{10}{x+2y}$\n\n$\\Rightarrow x+2y=\\frac{10}{0.1}=100$    ...(i)\n\nFor X[[SUB:3]]Y[[SUB:2]], $n=\\frac{w}{Mol.wt.}$\n\n$0.05=\\frac{9}{3x+2y}$\n\n$\\Rightarrow 3x+2y=\\frac{9}{0.05}=180$    ...(ii)\n\nOn solving equations (i) and (ii),\n\nwe get y = 30 g mol[[SUP:-1]]\n\nPut the value of y in equation. (i)\n\nx + 2(30) = 100\n\n$\\Rightarrow$ x = 100 - 60 = 40 g mol[[SUP:-1]]"
  ],
  [
    "What is the mass of the precipitate formed when 50 mL of 16.9% solution of AgNO[[SUB:3]] is mixed with 50 mL of 5.8% NaCl solution ? (Ag = 107.8, N = 14, O = 16, Na = 23, Cl = 35.5)",
    [
      "3.5 g",
      "7 g",
      "14 g",
      "28 g"
    ],
    2,
    "AIPMT 2015 · Quantitative Measures In Chemical Equations",
    "Mass of $\\mathrm{AgNO}_{3}$ in 50 mL of the 16.9% solution and its amount:\n$m=\\frac{16.9}{100}\\times 50=8.45\\ \\text{g},\\ n_{\\mathrm{AgNO}_{3}}=\\frac{8.45}{169.8}=0.0498\\ \\text{mol}$\nMass of $\\mathrm{NaCl}$ in 50 mL of the 5.8% solution and its amount:\n$m=\\frac{5.8}{100}\\times 50=2.9\\ \\text{g},\\ n_{\\mathrm{NaCl}}=\\frac{2.9}{58.5}=0.0496\\ \\text{mol}$\nThe reaction $\\mathrm{AgNO}_{3}\\ +\\ \\mathrm{NaCl}\\ \\ \\mathrm{AgCl}\\ +\\ \\mathrm{NaNO}_{3}$ occurs in a 1 : 1 mole ratio, so $\\mathrm{NaCl}$ is the limiting reagent and 0.0496 mol of $\\mathrm{AgCl}$ precipitates.\nMolar mass of $\\mathrm{AgCl}$ $=107.8+35.5=143.3\\ \\text{g mol}^{-1}$.\n$m_{\\mathrm{AgCl}}=0.0496\\times 143.3=7.1\\ \\text{g}\\approx 7\\ \\text{g}$\nHence, the correct option is (B)."
  ],
  [
    "If Avogadro number N[[SUB:A]], is changed from 6.022 $\\times$ 10[[SUP:23]] mol[[SUP:$-$1]] to 6.022 $\\times$ 10[[SUP:20]] mol[[SUP:$-$1]], this would change",
    [
      "the mass of one mole of carbon",
      "the ratio of chemical species to each other in a balanced equation",
      "the ratio of elements to each other in a compound",
      "the definition of mass in units of grams."
    ],
    1,
    "AIPMT 2015 · Laws Of Chemical Combination",
    "We know mass of 1 mol (6.022 $\\times$ 10[[SUP:23]]) atoms of carbon = 12 g\n\nIf Avogadro number is changed to 6.022 $\\times$ 10[[SUP:20]] then mass of 1 mol of cabon is\n\n= $\\frac{12\\times 6.022\\times 10^{20}}{6.022\\times 10^{23}}$ = $12\\times 10^{-3}\\ g$\n\n$\\therefore$ It would change the mass of one mole of carbon."
  ],
  [
    "The number of water molecules is maximum in",
    [
      "1.8 gram of water",
      "18 gram of water",
      "18 moles of water",
      "18 molecules of water"
    ],
    3,
    "AIPMT 2015 · Mole Concept",
    "1.8 g of water = $\\frac{6.023\\times 10^{23}}{18}\\times 1.8$\n\n= 6.023 $\\times$ 10[[SUP:22]] molecules\n\n$\\therefore$ 18 g of water = 6.023 $\\times$ 10[[SUP:23]] molecules = 1 mole of water\n\n$\\therefore$ 18 moles of water = 18 $\\times$ 6.023 $\\times$ 10[[SUP:23]] molecules"
  ],
  [
    "What is the mole fraction of the solute in a 1.00 m aqueous solution?",
    [
      "1.770",
      "0.0354",
      "0.0177",
      "0.177"
    ],
    3,
    "AIPMT 2015 · Concentration Terms",
    "Number of moles of water in 1000 g = $\\frac{1000}{18}$ = 55.56 mol\n\nThus, mole fraction of solute = $\\frac{1}{1+55.56}$ = 0.0177"
  ],
  [
    "A mixture of gases contains H[[SUB:2]] and O[[SUB:2]] gases in the ratio of 1 : 4 (w/w). What is the molar ratio of the two gases in the mixture ?",
    [
      "16 : 1",
      "2 : 1",
      "1 : 4",
      "4 : 1"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Mole Concept",
    "Ratio of weight of gases = w[[SUB:H2]] : w[[SUB:O2]] = 1 : 4\n\n$\\therefore$ Number of moles of H[[SUB:2]] = $\\frac{1}{2}$\n\n$\\therefore$ Number of moles of O[[SUB:2]] = $\\frac{4}{32}$\n\nRatio of moles of gases\n\n= n[[SUB:H2]] : n[[SUB:O2]]\n\n= $\\frac{1}{2}$ : $\\frac{4}{32}$\n\n= $\\frac{1}{2}$ $\\times$ $\\frac{32}{4}$ = 4 : 1"
  ],
  [
    "Equal masses of H[[SUB:2]], O[[SUB:2]] and methane have been taken in a container of volume V at temperature 27[[SUP:o]]C in identical conditions. The ratio of the volumes of gases H[[SUB:2]] : O[[SUB:2]] : methane would be",
    [
      "8 : 16 : 1",
      "16 : 8 : 1",
      "16 : 1 : 2",
      "8 : 1 : 2"
    ],
    3,
    "AIPMT 2014 · Mole Concept",
    "According to Avogadro's hypothesis ratio of the volumes of gases will be equal to the ratio of their no. of moles.\n\nSo, no of moles = $\\frac{Mass}{Mol.mass}$\n\nn[[SUB:H2]] = $\\frac{w}{2}$; n[[SUB:O2]] = $\\frac{w}{32}$; n[[SUB:CH4]] = $\\frac{w}{16}$\n\nSo, the ratio will be $\\frac{w}{2}$ : $\\frac{w}{32}$ : $\\frac{w}{16}$ or 16 : 1 : 2"
  ],
  [
    "When 22.4 liters of H[[SUB:2(g)]] is mixed with 11.2 litres of Cl[[SUB:2(g)]], each at S.T.P. the moles of HCl[[SUB:(g)]] formed is equal to",
    [
      "1 mol of HCl[[SUB:(g)]]",
      "2 mol of HCl[[SUB:(g)]]",
      "0.5 mol of HCl[[SUB:(g)]]",
      "1.5 mol of HCl[[SUB:(g)]]"
    ],
    1,
    "AIPMT 2014 · Mole Concept",
    "1 mole = 22.4 L at S.T.P\n\nn[[SUB:H2]] = $\\frac{22.4}{22.4}$ = 1 mole\n\nn[[SUB:Cl2]] = $\\frac{11.2}{22.4}$ = 0.5 mole\n\n[[TABLE]]\n[[TH]] || H[[SUB:2]] || + || Cl[[SUB:2]] || $\\Rightarrow$ || 2HCl[[SUB:(g)]]\nInitial || 1 mol || || 0.5 mol || || 0\nFinal || ( 1 - 0.5) = 0.5 mol || || (0.5 - 0.5) = 0 mol || || 2 x 0.5 1 mol\n[[/TABLE]]\n\nHere Cl[[SUB:2]] is limiting reagent. So 1 mole of HCl[[SUB:(g)]] is formed."
  ],
  [
    "1.0 g of magnesium is burnt with 0.56 g O[[SUB:2]] in a closed vessel, Which reactant is left in excess and how much ? (At. wt. Mg = 24, O = 16)",
    [
      "Mg. 0.16 g",
      "O[[SUB:2]], 0.16 g",
      "Mg, 0.44 g",
      "O[[SUB:2]] , 0.28 g"
    ],
    1,
    "AIPMT 2014 · Quantitative Measures In Chemical Equations",
    "n[[SUB:Mg]] = $\\frac{1}{24}$ = 0.0416 moles\n\nn[[SUB:O2]] = $\\frac{0.56}{32}$ = 0.0175 moles\n\n[[TABLE]]\n[[TH]] || Mg || + || $\\frac{1}{2}O_{2}$ || $\\Rightarrow$ || MgO\nInitial || 0.0416 moles || || 0.0175 moles || || 0\nFinal || ( 0.0416 - 2 x 0.0175) = 0.0066 moles || || 0 || || 2 x 0.0175\n[[/TABLE]]\n\n$\\because$ Mass of Mg left in excess = 0.0066 $\\times$ 24 = 0.16 g"
  ],
  [
    "In an experiment it showed that 10 mL of 0.05 M solution of chloride required 10 mL of 0.1 M solution of AgNO[[SUB:3]], which of the following will be the formula of the chloride (X stands for the symbol of the element other than chlorine)",
    [
      "X[[SUB:2]]Cl[[SUB:2]]",
      "XCl[[SUB:2]]",
      "XCl[[SUB:4]]",
      "X[[SUB:2]]Cl"
    ],
    2,
    "NEET 2013 (Karnataka) · Mole Concept",
    "Millimoles of solution of chloride = 0.05 $\\times$ 10 = 0.5\n\nMillimoles of AgNO[[SUB:3]] solution = 10 $\\times$ 0.1 = 1\n\nSo, the millimoles of AgNO[[SUB:3]] are double than the chloride solution.\n\n$\\therefore$ XCl[[SUB:2]] + 2AgNO[[SUB:3]] $\\rightarrow$ 2AgCl + X(NO[[SUB:3]])[[SUB:2]]"
  ],
  [
    "6.02 $\\times$ 10[[SUP:20]] molecules of urea are present in 100 mL of its solution. The concentration of solution is",
    [
      "0.001 M",
      "0.1 M",
      "0.02 M",
      "0.01 M"
    ],
    4,
    "NEET 2013 · Concentration Terms",
    "Moles of urea = $\\frac{6.02\\times 10^{20}}{6.02\\times 10^{23}}=0.001$\n\nConcentration of solution = $\\frac{0.001}{100}\\times 1000$ = 0.01 M"
  ],
  [
    "How many grams of concentrated nitric acid solution should be used to prepare 250 mL of 2.0 M HNO[[SUB:3]]? The concentrated acid is 70% HNO[[SUB:3]].",
    [
      "70.0 g conc. HNO[[SUB:3]]",
      "54.0 g conc. HNO[[SUB:3]]",
      "45.0 g conc. HNO[[SUB:3]]",
      "90.0 g conc. HNO[[SUB:3]]"
    ],
    3,
    "NEET 2013 · Concentration Terms",
    "$2=\\frac{m}{63\\times 0.25}$\n\n$\\Rightarrow$ m = 2 × 63 × 0.25 = 31.5 g\n\nNow, if concentrated HNO[[SUB:3]] is 100% then it requires\n31.5 g.\nBut the original solution of HNO[[SUB:3]] is 70%\nconcentrated.\n\nHence, the mass of HNO[[SUB:3]] required to\nproduce 2.0 M solution\n\n= $\\frac{100}{70}\\times 31.5$\n\n= 45 g of HNO[[SUB:3]]"
  ],
  [
    "Which has the maximum number of molecules among the following ?",
    [
      "44 g CO[[SUB:2]]",
      "48 g O[[SUB:3]]",
      "8 g H[[SUB:2]]",
      "64 g SO[[SUB:2]]"
    ],
    3,
    "AIPMT 2011 Mains · Mole Concept",
    "8 g H[[SUB:2]] has 4 moles while the others has 1 mole each."
  ],
  [
    "The number of atoms in 0.1 mol of a triatomic gas is (N[[SUB:A]] = 6.02 $\\times$ 10[[SUP:23]] mol[[SUP:$-$1]])",
    [
      "6.026 $\\times$ 10[[SUP:22]]",
      "1.806 $\\times$ 10[[SUP:23]]",
      "3.600 $\\times$ 10[[SUP:23]]",
      "1.800 $\\times$ 10[[SUP:22]]"
    ],
    2,
    "AIPMT 2010 Prelims · Mole Concept",
    "No. of atoms\n\n= N[[SUB:A]] $\\times$ No. of moles $\\times$ 3\n\n= 6.023 $\\times$ 10[[SUP:23]] $\\times$ 0.1 $\\times$ 3\n\n= 1.806 $\\times$ 10[[SUP:23]]"
  ],
  [
    "25.3 g of sodium carbonate, Na[[SUB:2]]CO[[SUB:3]] is dissolved in enough water to make 250 mL of solution. If sodium carbonate dissociates completely, molar concentration of sodium ion, Na[[SUP:+]] and carbonate ions, CO${}_{3}^{2-}$ are respectively (Molar mass of Na[[SUB:2]]CO[[SUB:3]] = 106 g mol[[SUP:$-$1]])",
    [
      "0.955 M and 1.910 M",
      "1.910 M and 0.955 M",
      "1.90 M and 1.910 M",
      "0.477 M and 0.477 M"
    ],
    2,
    "AIPMT 2010 Prelims · Concentration Terms",
    "Given in the question that molar mass of Na[[SUB:2]]CO[[SUB:3]] = 106 g\n\n$\\therefore$ Molarity of solution = $\\frac{25.3\\times 1000}{106\\times 250}$\n\n= 0.9547 M = 0.955 M\n\nNa[[SUB:2]]CO[[SUB:3]] $\\rightarrow$ 2Na[[SUP:+]] + $CO_{3}^{2-}$\n\n[Na[[SUP:+]]] = 2[Na[[SUB:2]]CO[[SUB:3]]] = 2 $\\times$ 0.955 = 1.910 M\n\n[$CO_{3}^{2-}$] = [Na[[SUB:2]]CO[[SUB:3]]] = 0.955 M"
  ],
  [
    "10 g of hydrogen and 64 g of oxygen were filled in a steel vessel and exploded. Amount of water produced in this reaction will be",
    [
      "3 mol",
      "4 mol",
      "1 mol",
      "2 mol"
    ],
    2,
    "AIPMT 2009 · Quantitative Measures In Chemical Equations",
    "[[TABLE]]\n[[TH]]H2 || + || 1/2O2 || $\\rightarrow$ || H2O\n2 g || || 16 g || || 18 g\n1 mol || || 0.5 mol || || 1 mol\n[[/TABLE]]\n\n10 g of H[[SUB:2]] = 5 mol and 64 g of O[[SUB:2]] = 2 mol\n\n$\\therefore$ In this reaction, oxygen is the limiting reagent so amount of H[[SUB:2]]O produced depends on that of O[[SUB:2]]\n\nSince 0.5 mol of O[[SUB:2]] gives 1 mol H[[SUB:2]]O\n\n$\\therefore$ 2 mol of O[[SUB:2]] will give 4 mol H[[SUB:2]]O"
  ],
  [
    "What volume of oxygen gas (O[[SUB:2]]) measuread at 0[[SUP:o]]C and 1 atm, is needed to burn completely 1 L of propane gas (C[[SUB:3]]H[[SUB:8]]) measured under the same conditions ?",
    [
      "5 L",
      "10 L",
      "7 L",
      "6 L"
    ],
    1,
    "AIPMT 2008 · Quantitative Measures In Chemical Equations",
    "[[TABLE]]\n[[TH]]C[[SUB:3]]H[[SUB:8]] || + || 5O[[SUB:2]] || $\\rightarrow$ || 3CO[[SUB:2]] || + || 4H[[SUB:2]]O || (balanced equation)\n1 vol. || || 5 vol. || || 3 vol. || || 4 vol. ||\n[[/TABLE]]\n\nAccording to the above equation 1 vol. or 1 litre of propane requires to 5 vol. or 5 litre of O[[SUB:2]] to burn completely."
  ],
  [
    "How many moles of lead (II) chloride will be formed from a reaction between 6.5 g of PbO and 3.2 g HCl ?",
    [
      "0.011",
      "0.029",
      "0.044",
      "0.333"
    ],
    2,
    "AIPMT 2008 · Quantitative Measures In Chemical Equations",
    "[[TABLE]]\n[[TH]]PbO || + || 2HCl || $\\rightarrow$ || PbCl[[SUB:2]] || + || H[[SUB:2]]O\nn mol || || 2n mol || || n mol || ||\n$\\frac{6.5}{224}$ mol || || $\\frac{3.2}{36.5}$ mol || || || ||\n0.029 mol || || 0.087 mol || || || ||\n[[/TABLE]]\n\nFormation of moles of lead(II) chloride depends upon the no. of moles of PbO which acts as a limiting reagent here. So no of moles of PbCl[[SUB:2]] formed will be equal to the no of PbO (i.e 0.029)"
  ],
  [
    "An organic compound contains carbon, hydrogen and oxygen. Its elemental analysis gave C, 38.71% and H, 9.67%. The empirical formula of the compound would be",
    [
      "CHO",
      "CH[[SUB:4]]O",
      "CH[[SUB:3]]O",
      "CH[[SUB:2]]O"
    ],
    3,
    "AIPMT 2008 · Mole Concept",
    "[[TABLE]]\n[[TH]]Element || % || Atomic mass || mole ratio || simple ratio\nC || 38.71 || 12 || $\\frac{38.71}{12}=3.22$ || $\\frac{3.22}{3.22}=1$\nH || 9.67 || 1 || $\\frac{9.67}{1}=9.67$ || $\\frac{9.67}{3.22}=3$\nO || 51.62 || 16 || $\\frac{51.62}{16}=3.22$ || $\\frac{3.22}{3.22}=1$\n[[/TABLE]]\n\nHence empirical formula of the compound would be CH[[SUB:3]]O"
  ],
  [
    "An element, X has the following isotopic composition:\n\n[[SUP:200]]X : 90% [[SUP:199]]X : 8.0% [[SUP:202]]X : 2.0%\n\nThe weighted average atomic mass of the naturally occurring element X is closest to",
    [
      "201 amu",
      "202 amu",
      "199 amu",
      "200 amu"
    ],
    4,
    "AIPMT 2007 · Mole Concept",
    "Average isotope mass of X\n\n= $\\frac{200\\times 90+199\\times 8+202\\times 2}{90+8+2}$\n\n= $\\frac{18000+1592+404}{100}$\n\n= 199.96 a.m.u $\\approx$ 200 a.m.u"
  ],
  [
    "Concentrated aqueous sulphuric acid is 98% H[[SUB:2]]SO[[SUB:4]] by mass and has a density of 1.80 g mL[[SUP:$-$1]]. Volume of acid required to make one litre of 0.1 M H[[SUB:2]]SO[[SUB:4]] solution is",
    [
      "16.65 mL",
      "22.20 mL",
      "5.55 mL",
      "11.10 mL"
    ],
    3,
    "AIPMT 2007 · Concentration Terms",
    "Normality = $\\frac{98\\times 1.8\\times 10}{49}$ = 36 N\n\nN[[SUB:2]] = 0.1 $\\times$ 2 = 0.2 N\n\nN[[SUB:2]]V[[SUB:2]] = N[[SUB:1]]V[[SUB:1]]\n\n$\\Rightarrow$ 36 $\\times$ V = 0.2 $\\times$ 1000\n\n$\\Rightarrow$ V = $\\frac{0.2\\times 1000}{36}$ = 5.55 mL"
  ],
  [
    "The mole fraction of the solute in one molal aqueous solution is",
    [
      "0.009",
      "0.018",
      "0.027",
      "0.036"
    ],
    2,
    "AIPMT 2005 · Concentration Terms",
    "One molal solution means one mole solute\npresent in 1 kg (1000 g) solvent.\n\n$\\therefore$ mole of solute = 1\n\nMole of solvent (H[[SUB:2]]O) = $\\frac{1000}{18}$\n\nX[[SUB:solute]] = $\\frac{1}{1+\\frac{1000}{18}}$ = 0.018"
  ],
  [
    "The maximum number of molecules is present in",
    [
      "15 L of H[[SUB:2]] gas at STP",
      "5 L of N[[SUB:2]] gas at STP",
      "0.5 g of H[[SUB:2]] gas",
      "10 g of O[[SUB:2]] gas"
    ],
    1,
    "AIPMT 2004 · Mole Concept",
    "At STP, 22.4 L H[[SUB:2]]\n\n= 6.023 $\\times$ 10[[SUP:23]] molecules\n\n15 L H[[SUB:2]] = $\\frac{6.023\\times 10^{23}\\times 15}{22.4}$ = $4.033\\times 10^{23}$\n\n5 L N[[SUB:2]] = $\\frac{6.023\\times 10^{23}\\times 5}{22.4}$ = 1.344 $\\times$ 10[[SUP:23]]\n\n2 g of H[[SUB:2]] = 6.023 $\\times$ 10[[SUP:23]]\n\n0.5 g H[[SUB:2]] = $\\frac{6.023\\times 10^{23}\\times 0.5}{2}$ = 1.505 $\\times$ 10[[SUP:23]]\n\n32 g O[[SUB:2]] = 6.023 $\\times$ 10[[SUP:23]]\n\n10 g O[[SUB:2]] = $\\frac{6.023\\times 10^{23}\\times 10}{32}$ = 1.882 $\\times$ 10[[SUP:23]]"
  ],
  [
    "Which has maximum molecules?",
    [
      "7 g N[[SUB:2]]",
      "2 g H[[SUB:2]]",
      "16 g NO[[SUB:2]]",
      "16 g O[[SUB:2]]"
    ],
    2,
    "AIPMT 2002 · Mole Concept",
    "1 mole = 6.023 $\\times$ 10[[SUP:23]] number of molecules.\n\n1 g mole of O[[SUB:2]] = 32 g of O[[SUB:2]]\n\n$\\Rightarrow$ 16 g of O[[SUB:2]] = 0.5 g mole of O[[SUB:2]]\n\n1 g mole of N[[SUB:2]] = 28 g of N[[SUB:2]]\n\n$\\Rightarrow$ 7 g of N[[SUB:2]] = 0.25 g mole of N[[SUB:2]]\n\n1 g mole of H[[SUB:2]] = 2 g of H[[SUB:2]]\n\n$\\Rightarrow$ 2 g of H[[SUB:2]] = 1 g mole of H[[SUB:2]]\n\n1 g of NO[[SUB:2]] = 14 + 16 $\\times$ 2 = 46\n\n$\\Rightarrow$ 16 g of NO[[SUB:2]] = 0.35 mole NO[[SUB:2]]"
  ],
  [
    "The percentage of C, H and N in an organic compound are 40%, 13.3% and 46.7% respectively then empirical formula is",
    [
      "C[[SUB:3]]H[[SUB:13]]N[[SUB:3]]",
      "CH[[SUB:2]]N",
      "CH[[SUB:4]]N",
      "CH[[SUB:6]]N"
    ],
    3,
    "AIPMT 2002 · Mole Concept",
    "[[TABLE]]\n[[TH]] || Element || % || Atomic mass || Relative no. of atoms || Simplest ratio of atoms\n1 || C || 40 || 12 || $\\frac{40}{12}$ = 3.33 || $\\frac{3.33}{3.3}$ = 1\n2 || H || 13.3 || 1 || $\\frac{13.3}{1}$ = 13.3 || $\\frac{13.3}{3.3}$ = 4\n3 || N || 46.7 || 14 || $\\frac{46.7}{14}$ = 3.3 || $\\frac{3.3}{3.3}$ = 1\n[[/TABLE]]\n\n$\\therefore$ The empirical formula is CH[[SUB:4]]N."
  ],
  [
    "2.5 litre of 1 M NaOH solution is mixed with another 3 litre of 0.5 M NaOH solution. Then find out molarity of resultant solution.",
    [
      "0.80 M",
      "1.0 M",
      "0.73 M",
      "0.50 M"
    ],
    3,
    "AIPMT 2002 · Concentration Terms",
    "From molarity equation\n\nM[[SUB:1]]V[[SUB:1]] + M[[SUB:2]]V[[SUB:2]] = MV\n\n$\\Rightarrow$ 1× 2.5 + 0.5 × 3 = M × 5.5\n\n$\\Rightarrow$ M = $\\frac{4}{5.5}$ = 0.73M"
  ],
  [
    "Percentage of Se in peroxidase anhydrous enzyme is 0.5% by weight (at. wt. = 78.4) then minimum molecular weight of peroxidase anhydrous enzyme is",
    [
      "1.568 $\\times$ 10[[SUP:4]]",
      "1.568 $\\times$ 10[[SUP:3]]",
      "15.68",
      "2.136 $\\times$ 10[[SUP:4]]"
    ],
    1,
    "AIPMT 2001 · Mole Concept",
    "$\\frac{100}{0.5}\\times 78.4=1.568\\times 10^{4}$"
  ],
  [
    "Molarity of liquid HCl, if density of solution is 1.17 g/cc is",
    [
      "36.5",
      "18.25",
      "32.05",
      "42.10"
    ],
    3,
    "AIPMT 2001 · Concentration Terms",
    "Molarity = $\\frac{1.17\\times 1000}{36.5\\times 1}=32.05$"
  ],
  [
    "Specific volume of cylindrical virus particle is 6.02 $\\times$ 10[[SUP:$-$2]] cc/g whose radius and length are 7 $A^{\\circ }$ and 10 $A^{\\circ }$ respectively. If N[[SUB:A]] = 6.02 $\\times$ 10[[SUP:23]], find molecular weight of virus.",
    [
      "15.4 kg/mol",
      "1.54 $\\times$ 10[[SUP:4]] kg/mol",
      "3.08 $\\times$ 10[[SUP:4]] kg/mol",
      "3.08 $\\times$ 10[[SUP:3]] kg/mol"
    ],
    1,
    "AIPMT 2001 · Mole Concept",
    "Specific volume ( vol. of 1 g) cylindrical virus particle\n\n= 6.02 $\\times$ 10[[SUP:-2]] cc/g\n\nRadius of virus, r = 7 Å = 7 $\\times$ 10[[SUP:-8]] cm\n\nVolume of virus = $\\pi r^{2}l$\n\n= $\\frac{22}{7}\\times (7\\times 10^{-8})^{2}\\times 10\\times 10^{-8}$\n\n= 154 $\\times$ 10[[SUP:-23]] cc\n\nwt. of one virus particle = $\\frac{Volume}{SpecificVolume}$\n\n$\\Rightarrow$ $\\frac{1.54\\times 10^{-21}}{6.02\\times 10^{-2}}g$\n\n$\\therefore$ Molecular wt of virus = wt. of N[[SUB:A]] particles\n\n= $\\frac{1.54\\times 10^{-21}}{6.02\\times 10^{-2}}\\times 6.02\\times 10^{23}\\ \\ g/mol$\n\n= 15400 g/mol = 15.4 kg/mol"
  ],
  [
    "Volume of CO[[SUB:2]] obtained by the complete decomposition of 9.85 g of BaCO[[SUB:3]] is",
    [
      "2.24 L",
      "1.118 L",
      "0.84 L",
      "0.56 L"
    ],
    2,
    "AIPMT 2000 · Quantitative Measures In Chemical Equations",
    "BaCO[[SUB:3]] $\\rightarrow$ BaO + CO[[SUB:2]]\n\n197.34 g $\\rightarrow$ 22.4 L at N.T.P\n\n9.85 g $\\rightarrow$ $\\frac{22.4}{197.34}\\times 9.85=1.118\\ L$"
  ],
  [
    "The number of atoms in $4.25\\ \\mathrm{g}$ of $\\mathrm{NH}_{3}$ is approximately",
    [
      "$1\\times 10^{23}$",
      "$2\\times 10^{23}$",
      "$4\\times 10^{23}$",
      "$6\\times 10^{23}$"
    ],
    4,
    "AIPMT 1999 · Mole Concept",
    "Molar mass of $\\mathrm{NH}_{3}=14+3=17\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$; moles $=\\frac{4.25}{17}=0.25\\ \\mathrm{mol}$.\nNumber of molecules $=0.25\\times 6.022\\times 10^{23}=1.5\\times 10^{23}$\nEach $\\mathrm{NH}_{3}$ molecule has 4 atoms: number of atoms $=4\\times 1.5\\times 10^{23}\\approx 6\\times 10^{23}$"
  ],
  [
    "An organic compound containing C, H and N gave the following analysis C = 40%, H = 13.33% and N = 46.67%. Its empirical formula would be",
    [
      "$\\mathrm{CHN}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{2}\\mathrm{N}$",
      "$\\mathrm{CH}_{4}\\mathrm{N}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{7}\\mathrm{N}$"
    ],
    3,
    "AIPMT 1999 · Mole Concept",
    "Relative number of moles of atoms (percentage ÷ atomic mass):\nC: $\\frac{40}{12}=3.33$, H: $\\frac{13.33}{1}=13.33$, N: $\\frac{46.67}{14}=3.33$\nDividing by the smallest value 3.33: C : H : N $=1:4:1$\nEmpirical formula $=\\mathrm{CH}_{4}\\mathrm{N}$"
  ],
  [
    "How many gram of dibasic acid (mol. wt. 200) should be present in $100\\ \\mathrm{mL}$ of the aqueous solution to give $0.1\\ \\mathrm{N}$?",
    [
      "$1\\ \\mathrm{g}$",
      "$2\\ \\mathrm{g}$",
      "$10\\ \\mathrm{g}$",
      "$20\\ \\mathrm{g}$"
    ],
    1,
    "AIPMT 1999 · Concentration Terms",
    "For a dibasic acid the basicity is 2, so equivalent weight $E=\\frac{200}{2}=100$.\nNormality $N=\\frac{w\\times 1000}{E\\times V\\ (\\mathrm{mL})}$\n$0.1=\\frac{w\\times 1000}{100\\times 100}\\Rightarrow w=\\frac{0.1\\times 100\\times 100}{1000}=1\\ \\mathrm{g}$"
  ],
  [
    "Given the number, $161\\ \\mathrm{cm}$, $0.161\\ \\mathrm{cm}$, $0.0161\\ \\mathrm{cm}$. The number of significant figures for the three numbers is",
    [
      "3, 4 and 5, respectively",
      "3, 4 and 4, respectively",
      "3, 3 and 4, respectively",
      "3, 3 and 3, respectively"
    ],
    4,
    "AIPMT 1998 · Significant Figures",
    "All non-zero digits are significant; zeros to the left of the first non-zero digit only fix the decimal point and are not significant.\n$161$: digits 1, 6, 1 → 3 significant figures.\n$0.161$: the zero before the decimal point is not significant → 3 significant figures.\n$0.0161$: both leading zeros are not significant → 3 significant figures.\nSo the three numbers have 3, 3 and 3 significant figures."
  ],
  [
    "Haemoglobin contains $0.33\\%$ of iron by weight. The molecular weight of haemoglobin is approximately 67200. The number of iron atoms (at. wt. of Fe is 56) present in one molecule of haemoglobin are",
    [
      "1",
      "6",
      "4",
      "2"
    ],
    3,
    "AIPMT 1998 · Mole Concept",
    "Given: Fe = $0.33\\%$ by weight, molar mass of haemoglobin $=67200\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$, at. wt. of Fe = 56.\nMass of iron in one mole of haemoglobin $=\\frac{0.33}{100}\\times 67200=221.8\\ \\mathrm{g}$\nNumber of Fe atoms per molecule $=\\frac{221.8}{56}=3.96\\approx 4$"
  ],
  [
    "In the reaction\n$4\\mathrm{NH}_{3}(\\mathrm{g})+5\\mathrm{O}_{2}(\\mathrm{g})\\rightarrow 4\\mathrm{NO}(\\mathrm{g})+6\\mathrm{H}_{2}\\mathrm{O}(\\mathrm{l})$\nwhen 1 mole of ammonia and 1 mole of $\\mathrm{O}_{2}$ are made to react to completion, then",
    [
      "1.0 mole of $\\mathrm{H}_{2}\\mathrm{O}$ is produced",
      "1.0 mole of NO will be produced",
      "all the oxygen will be consumed",
      "all the ammonia will be consumed"
    ],
    3,
    "AIPMT 1998 · Quantitative Measures In Chemical Equations",
    "1 mol $\\mathrm{NH}_{3}$ needs $\\frac{5}{4}=1.25$ mol $\\mathrm{O}_{2}$, but only 1 mol $\\mathrm{O}_{2}$ is available, so $\\mathrm{O}_{2}$ is the limiting reagent.\n1 mol $\\mathrm{O}_{2}$ reacts with $\\frac{4}{5}=0.8$ mol $\\mathrm{NH}_{3}$ (0.2 mol $\\mathrm{NH}_{3}$ is left over).\nProducts: NO $=\\frac{4}{5}=0.8$ mol and $\\mathrm{H}_{2}\\mathrm{O}=\\frac{6}{5}=1.2$ mol.\nSo all the oxygen is consumed; the other statements are false."
  ],
  [
    "An organic compound containing C, H and N gave the following results on analysis: C = $40\\%$, H = $13.33\\%$, N = $46.67\\%$. Its empirical formula would be",
    [
      "$\\mathrm{C}_{2}\\mathrm{H}_{7}\\mathrm{N}_{2}$",
      "$\\mathrm{CH}_{5}\\mathrm{N}$",
      "$\\mathrm{CH}_{4}\\mathrm{N}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{7}\\mathrm{N}$"
    ],
    3,
    "AIPMT 1998 · Mole Concept",
    "Moles in 100 g: C $=\\frac{40}{12}=3.33$, H $=\\frac{13.33}{1}=13.33$, N $=\\frac{46.67}{14}=3.33$.\nDividing by the smallest value (3.33): C : H : N $=1:4:1$.\nEmpirical formula $=\\mathrm{CH}_{4}\\mathrm{N}$"
  ],
  [
    "$0.24\\ \\mathrm{g}$ of a volatile gas, upon vaporisation, gives $45\\ \\mathrm{mL}$ vapour at NTP. What will be the vapour density of the substance? (Density of $\\mathrm{H}_{2}=0.089$)",
    [
      "95.93",
      "59.93",
      "95.39",
      "5.993"
    ],
    2,
    "AIPMT 1996 · Mole Concept",
    "Density of the vapour at NTP $=\\frac{0.24\\ \\mathrm{g}}{0.045\\ \\mathrm{L}}=5.333\\ \\mathrm{g}\\ \\mathrm{L}^{-1}$\nVapour density $=\\frac{\\text{density of the vapour}}{\\text{density of hydrogen}}$, both at NTP.\nVapour density $=\\frac{5.333}{0.089}=59.93$"
  ],
  [
    "The amount of zinc required to produce $224\\ \\mathrm{mL}$ of $\\mathrm{H}_{2}$ at STP on treatment with dilute $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ will be",
    [
      "$65\\ \\mathrm{g}$",
      "$0.065\\ \\mathrm{g}$",
      "$0.65\\ \\mathrm{g}$",
      "$6.5\\ \\mathrm{g}$"
    ],
    3,
    "AIPMT 1996 · Quantitative Measures In Chemical Equations",
    "$\\mathrm{Zn}+\\mathrm{H}_{2}\\mathrm{SO}_{4}\\rightarrow \\mathrm{ZnSO}_{4}+\\mathrm{H}_{2}$: 1 mol Zn gives 1 mol $\\mathrm{H}_{2}$ ($22400\\ \\mathrm{mL}$ at STP).\nMoles of $\\mathrm{H}_{2}=\\frac{224}{22400}=0.01\\ \\mathrm{mol}$, so 0.01 mol Zn is needed.\nMass of Zn $=0.01\\times 65=0.65\\ \\mathrm{g}$"
  ],
  [
    "What is the molarity of $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ solution, that has a density $1.84\\ \\mathrm{g}/\\mathrm{cc}$ at $35\\ ^{\\circ }\\mathrm{C}$ and contains 98% by weight?",
    [
      "$18.4\\ \\mathrm{M}$",
      "$18\\ \\mathrm{M}$",
      "$4.18\\ \\mathrm{M}$",
      "$8.14\\ \\mathrm{M}$"
    ],
    1,
    "AIPMT 1996 · Concentration Terms",
    "Mass of 1 L of solution $=1000\\times 1.84=1840\\ \\mathrm{g}$.\nMass of $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ in it $=0.98\\times 1840=1803.2\\ \\mathrm{g}$.\nMoles of $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ $=\\frac{1803.2}{98}=18.4$, so the molarity is $18.4\\ \\mathrm{M}$."
  ],
  [
    "The dimensions of pressure are the same as that of",
    [
      "force per unit volume",
      "energy per unit volume",
      "force",
      "energy."
    ],
    2,
    "AIPMT 1995 · Significant Figures",
    "Pressure $=\\frac{\\text{force}}{\\text{area}}$: $[P]=\\frac{[\\mathrm{MLT}^{-2}]}{[\\mathrm{L}^{2}]}=[\\mathrm{ML}^{-1}\\mathrm{T}^{-2}]$\nEnergy per unit volume $=\\frac{[\\mathrm{ML}^{2}\\mathrm{T}^{-2}]}{[\\mathrm{L}^{3}]}=[\\mathrm{ML}^{-1}\\mathrm{T}^{-2}]$, the same as pressure.\nForce per unit volume is $[\\mathrm{ML}^{-2}\\mathrm{T}^{-2}]$, force is $[\\mathrm{MLT}^{-2}]$ and energy is $[\\mathrm{ML}^{2}\\mathrm{T}^{-2}]$; these differ."
  ],
  [
    "The number of moles of oxygen in one litre of air containing $21\\%$ oxygen by volume, under standard conditions, is",
    [
      "$0.0093\\ \\mathrm{mol}$",
      "$2.10\\ \\mathrm{mol}$",
      "$0.186\\ \\mathrm{mol}$",
      "$0.21\\ \\mathrm{mol}$"
    ],
    1,
    "AIPMT 1995 · Mole Concept",
    "Volume of $\\mathrm{O}_{2}$ in 1 L of air $=\\frac{21}{100}\\times 1\\ \\mathrm{L}=0.21\\ \\mathrm{L}$\nAt STP, 1 mol of a gas occupies $22.4\\ \\mathrm{L}$.\nMoles of $\\mathrm{O}_{2}=\\frac{0.21}{22.4}=9.4\\times 10^{-3}\\ \\mathrm{mol}\\approx 0.0093\\ \\mathrm{mol}$"
  ],
  [
    "The concentration unit, independent of temperature, would be",
    [
      "normality",
      "weight volume percent",
      "molality",
      "molarity"
    ],
    3,
    "AIPMT 1995 · Concentration Terms",
    "Molality $=\\frac{\\text{moles of solute}}{\\text{mass of solvent (kg)}}$ involves only masses, and mass does not change with temperature.\nNormality, molarity and weight-volume percent all involve the volume of the solution, which changes as the solution expands or contracts with temperature.\nSo molality is the temperature-independent unit."
  ],
  [
    "The total number of valence electrons in $4.2\\ \\mathrm{g}$ of $\\mathrm{N}_{3}^{-}$ ion is ($N_{A}$ is the Avogadro's number)",
    [
      "$2.1\\ N_{A}$",
      "$4.2\\ N_{A}$",
      "$1.6\\ N_{A}$",
      "$3.2\\ N_{A}$"
    ],
    3,
    "AIPMT 1994 · Mole Concept",
    "Molar mass of $\\mathrm{N}_{3}^{-}=3\\times 14=42\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$, so $4.2\\ \\mathrm{g}=0.1\\ \\mathrm{mol}$.\nValence electrons in one $\\mathrm{N}_{3}^{-}$ ion $=3\\times 5+1=16$\nTotal valence electrons $=0.1\\times 16\\ N_{A}=1.6\\ N_{A}$"
  ],
  [
    "How many grams of $\\mathrm{CH}_{3}\\mathrm{OH}$ should be added to water to prepare 150 mL solution of 2 M $\\mathrm{CH}_{3}\\mathrm{OH}$?",
    [
      "$9.6\\times 10^{3}$",
      "$2.4\\times 10^{3}$",
      "9.6",
      "2.4"
    ],
    3,
    "AIPMT 1994 · Concentration Terms",
    "Moles of $\\mathrm{CH}_{3}\\mathrm{OH}$ needed $=M\\times V(\\mathrm{L})=2\\times 0.150=0.30\\ \\mathrm{mol}$.\nMolar mass of $\\mathrm{CH}_{3}\\mathrm{OH}=12+4+16=32\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$.\nMass $=0.30\\times 32=9.6\\ \\mathrm{g}$"
  ],
  [
    "Which of the following fertilizers has the highest nitrogen percentage?",
    [
      "Ammonium sulphate",
      "Calcium cyanamide",
      "Urea",
      "Ammonium nitrate"
    ],
    3,
    "AIPMT 1993 · Mole Concept",
    "$\\%\\ \\mathrm{N}=\\frac{\\text{mass of N in 1 mol}}{\\text{molar mass}}\\times 100$\n$(\\mathrm{NH}_{4})_{2}\\mathrm{SO}_{4}$: $\\frac{28}{132}\\times 100=21.2\\%$; $\\mathrm{CaCN}_{2}$: $\\frac{28}{80}\\times 100=35\\%$\n$\\mathrm{NH}_{2}\\mathrm{CONH}_{2}$: $\\frac{28}{60}\\times 100=46.7\\%$; $\\mathrm{NH}_{4}\\mathrm{NO}_{3}$: $\\frac{28}{80}\\times 100=35\\%$\nUrea has the highest nitrogen percentage."
  ],
  [
    "The concentration unit, independent of temperature, would be",
    [
      "normality",
      "weight volume percent",
      "molality",
      "molarity"
    ],
    3,
    "AIPMT 1992 · Concentration Terms",
    "Molality is defined as moles of solute per kilogram of solvent; both quantities are based on mass, which is independent of temperature.\nNormality, molarity and weight-volume percent are defined per unit volume of solution, and volume changes with temperature.\nHence molality does not change with temperature."
  ],
  [
    "A 5 molar solution of $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ is diluted from 1 litre to a volume of 10 litres, the normality of the solution will be",
    [
      "1 N",
      "0.1 N",
      "5 N",
      "0.5 N"
    ],
    1,
    "AIPMT 1991 · Concentration Terms",
    "On dilution, $M_{1}V_{1}=M_{2}V_{2}$: $5\\times 1=M_{2}\\times 10\\Rightarrow M_{2}=0.5\\ \\mathrm{M}$\n$\\mathrm{H}_{2}\\mathrm{SO}_{4}$ is dibasic ($n$-factor $=2$), so normality $=2\\times$ molarity.\nNormality $=2\\times 0.5=1\\ \\mathrm{N}$"
  ],
  [
    "The number of gram molecules of oxygen in $6.02\\times 10^{24}$ CO molecules is",
    [
      "10 g molecules",
      "5 g molecules",
      "1 g molecules",
      "0.5 g molecules."
    ],
    2,
    "AIPMT 1990 · Mole Concept",
    "Moles of CO $=\\frac{6.02\\times 10^{24}}{6.02\\times 10^{23}}=10\\ \\mathrm{mol}$\nEach CO molecule has one O atom, so the oxygen present is 10 g atoms.\nOne gram molecule of oxygen ($\\mathrm{O}_{2}$) contains 2 g atoms of O.\nGram molecules of oxygen $=\\frac{10}{2}=5$"
  ],
  [
    "Boron has two stable isotopes, ${}^{10}\\mathrm{B}\\ (19\\%)$ and ${}^{11}\\mathrm{B}\\ (81\\%)$. Calculate average at. wt. of boron in the periodic table",
    [
      "10.8",
      "10.2",
      "11.2",
      "10.0"
    ],
    1,
    "AIPMT 1990 · Mole Concept",
    "Average atomic mass $=\\frac{\\sum (\\text{isotopic mass}\\times \\text{abundance})}{100}$\n$=\\frac{10\\times 19+11\\times 81}{100}=\\frac{190+891}{100}$\n$=10.81\\approx 10.8$"
  ],
  [
    "The molecular weight of $\\mathrm{O}_{2}$ and $\\mathrm{SO}_{2}$ are 32 and 64 respectively. At $15^{\\circ }\\mathrm{C}$ and $150\\ \\mathrm{mmHg}$ pressure, one litre of $\\mathrm{O}_{2}$ contains '$N$' molecules. The number of molecules in two litres of $\\mathrm{SO}_{2}$ under the same conditions of temperature and pressure will be",
    [
      "$N/2$",
      "$N$",
      "$2N$",
      "$4N$"
    ],
    3,
    "AIPMT 1990 · Laws Of Chemical Combination",
    "Avogadro's law: equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules.\nSo the number of molecules depends only on the volume, not on the molar mass.\n1 L of $\\mathrm{SO}_{2}$ contains $N$ molecules, so 2 L contains $2N$ molecules."
  ],
  [
    "A metal oxide has the formula $Z_{2}\\mathrm{O}_{3}$. It can be reduced by hydrogen to give free metal and water. $0.1596\\ \\mathrm{g}$ of the metal oxide requires $6\\ \\mathrm{mg}$ of hydrogen for complete reduction. The atomic weight of the metal is",
    [
      "27.9",
      "159.6",
      "79.8",
      "55.8"
    ],
    4,
    "AIPMT 1989 · Quantitative Measures In Chemical Equations",
    "$Z_{2}\\mathrm{O}_{3}+3\\mathrm{H}_{2}\\rightarrow 2Z+3\\mathrm{H}_{2}\\mathrm{O}$\nMoles of $\\mathrm{H}_{2}=\\frac{0.006\\ \\mathrm{g}}{2\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}}=0.003\\ \\mathrm{mol}$, so moles of oxide $=\\frac{0.003}{3}=0.001\\ \\mathrm{mol}$\nMolar mass of $Z_{2}\\mathrm{O}_{3}=\\frac{0.1596}{0.001}=159.6\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$\n$2Z+3\\times 16=159.6\\Rightarrow Z=\\frac{159.6-48}{2}=55.8$"
  ],
  [
    "Ratio of $C_{p}$ and $C_{V}$ of a gas '$X$' is 1.4. The number of atoms of the gas '$X$' present in 11.2 litres of it at NTP will be",
    [
      "$6.02\\times 10^{23}$",
      "$1.2\\times 10^{23}$",
      "$3.01\\times 10^{23}$",
      "$2.01\\times 10^{23}$"
    ],
    1,
    "AIPMT 1989 · Mole Concept",
    "$\\gamma =\\frac{C_{p}}{C_{V}}=1.4$ is the value for a diatomic gas, so each molecule of $X$ has 2 atoms.\nMoles in $11.2\\ \\mathrm{L}$ at NTP $=\\frac{11.2}{22.4}=0.5\\ \\mathrm{mol}$\nMolecules $=0.5\\times 6.02\\times 10^{23}=3.01\\times 10^{23}$\nAtoms $=2\\times 3.01\\times 10^{23}=6.02\\times 10^{23}$"
  ],
  [
    "What is the weight of oxygen required for the complete combustion of $2.8\\ \\mathrm{kg}$ of ethylene?",
    [
      "$2.8\\ \\mathrm{kg}$",
      "$6.4\\ \\mathrm{kg}$",
      "$9.6\\ \\mathrm{kg}$",
      "$96\\ \\mathrm{kg}$"
    ],
    3,
    "AIPMT 1989 · Quantitative Measures In Chemical Equations",
    "$\\mathrm{C}_{2}\\mathrm{H}_{4}+3\\mathrm{O}_{2}\\rightarrow 2\\mathrm{CO}_{2}+2\\mathrm{H}_{2}\\mathrm{O}$\n$28\\ \\mathrm{g}$ of $\\mathrm{C}_{2}\\mathrm{H}_{4}$ needs $3\\times 32=96\\ \\mathrm{g}$ of $\\mathrm{O}_{2}$.\nFor $2.8\\ \\mathrm{kg}$ of ethylene: mass of $\\mathrm{O}_{2}=\\frac{96}{28}\\times 2.8=9.6\\ \\mathrm{kg}$"
  ],
  [
    "The number of oxygen atoms in $4.4\\ \\mathrm{g}$ of $\\mathrm{CO}_{2}$ is",
    [
      "$1.2\\times 10^{23}$",
      "$6\\times 10^{22}$",
      "$6\\times 10^{23}$",
      "$12\\times 10^{23}$"
    ],
    1,
    "AIPMT 1989 · Mole Concept",
    "Moles of $\\mathrm{CO}_{2}=\\frac{4.4}{44}=0.1\\ \\mathrm{mol}$\nEach $\\mathrm{CO}_{2}$ molecule has 2 O atoms, so moles of O atoms $=0.2\\ \\mathrm{mol}$.\nNumber of O atoms $=0.2\\times 6.02\\times 10^{23}=1.2\\times 10^{23}$"
  ],
  [
    "At S.T.P. the density of $\\mathrm{CCl}_{4}$ vapour in g/L will be nearest to",
    [
      "6.87",
      "3.42",
      "10.26",
      "4.57"
    ],
    1,
    "AIPMT 1988 · Mole Concept",
    "Molar mass of $\\mathrm{CCl}_{4}=12+4\\times 35.5=154\\ \\mathrm{g}\\ \\mathrm{mol}^{-1}$\nAt STP, 1 mol of vapour occupies $22.4\\ \\mathrm{L}$.\nDensity $=\\frac{154\\ \\mathrm{g}}{22.4\\ \\mathrm{L}}=6.875\\approx 6.87\\ \\mathrm{g}\\ \\mathrm{L}^{-1}$"
  ],
  [
    "One litre hard water contains $12.00\\ \\mathrm{mg}$ $\\mathrm{Mg}^{2+}$. Milli-equivalents of washing soda required to remove its hardness is",
    [
      "1",
      "12.16",
      "$1\\times 10^{-3}$",
      "$12.16\\times 10^{-3}$"
    ],
    1,
    "AIPMT 1988 · Concentration Terms",
    "Equivalent weight of $\\mathrm{Mg}^{2+}=\\frac{24}{2}=12$\nMilli-equivalents of $\\mathrm{Mg}^{2+}$ in 1 L $=\\frac{12.00\\ \\mathrm{mg}}{12}=1$\n$\\mathrm{Mg}^{2+}+\\mathrm{Na}_{2}\\mathrm{CO}_{3}\\rightarrow \\mathrm{MgCO}_{3}+2\\mathrm{Na}^{+}$: one equivalent of washing soda removes one equivalent of $\\mathrm{Mg}^{2+}$.\nMilli-equivalents of washing soda required $=1$"
  ],
  [
    "1 cc $\\mathrm{N}_{2}\\mathrm{O}$ at NTP contains",
    [
      "$\\frac{1.8}{224}\\times 10^{22}$ atoms",
      "$\\frac{6.02}{22400}\\times 10^{23}$ molecules",
      "$\\frac{1.32}{224}\\times 10^{23}$ electrons",
      "All the above."
    ],
    4,
    "AIPMT 1988 · Mole Concept",
    "Moles in $1\\ \\mathrm{cc}=\\frac{1}{22400}$, so molecules $=\\frac{6.02\\times 10^{23}}{22400}$: option (2) is correct.\nEach $\\mathrm{N}_{2}\\mathrm{O}$ molecule has 3 atoms: atoms $=\\frac{3\\times 6.02\\times 10^{23}}{22400}=\\frac{1.806}{224}\\times 10^{22}$: option (1) is correct.\nEach molecule has $7+7+8=22$ electrons: electrons $=\\frac{22\\times 6.02\\times 10^{23}}{22400}=\\frac{1.32}{224}\\times 10^{23}$: option (3) is correct.\nAll three statements hold."
  ]
];

export const chem01Pyqs: Question[] = buildChapterPyqs('chem-ch1', RAW_PYQS);
