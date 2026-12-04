import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Two moles of an ideal gas undergo free expansion from 10 L to 100 L at 300 K . The values of $\\Delta \\mathrm{S}_{\\text{system }}$ and $\\Delta \\mathrm{S}_{\\text{surroundings }}$ are\n( $R$ is universal gas constant)",
    [
      "$\\Delta \\mathrm{S}_{\\text{system }}=4.606\\mathrm{R};\\Delta \\mathrm{S}_{\\text{surroundings }}=0$",
      "$\\Delta \\mathrm{S}_{\\text{system }}=0;\\Delta \\mathrm{S}_{\\text{surroundings }}=0$",
      "$\\Delta \\mathrm{S}_{\\text{system }}=4.606\\mathrm{R};\\Delta \\mathrm{S}_{\\text{surroundings }}=-4.606\\mathrm{R}$",
      "$\\Delta \\mathrm{S}_{\\text{system }}=0;\\Delta \\mathrm{S}_{\\text{surroundings }}=4.606\\mathrm{R}$"
    ],
    1,
    "RE-NEET 2026 · Entropy Free Energy Change And Spontaneity",
    "$\\text{ During free expansion }$\n$\\Delta S_{\\text{system }}=nR\\ln \\frac{V_{2}}{V_{1}}$\n$\\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ =2.303\\times 2\\times R\\times \\log \\frac{100}{10}$\n$\\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ =4.606R$\n$\\Delta S_{\\text{surroundings }}=0\\text{ as }q=0$"
  ],
  [
    "$\\text{ Consider the reversible processes for }1.0\\ \\mathrm{mol}\\text{ of an ideal gas as shown in the figure. }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp2k68k/09eddce8-fca0-4911-9ccc-ee58c5438855/a2f1f540-6e24-11f1-900e-4106e508ad92/file-jaoe38c1mqp2k68l.png]]\n\n$w_{1},w_{2},w_{3}$ and $w_{4}$ represent work done (in calories) in the processes $1,2,3$ and 4 , respectively; $\\Delta U_{2}$ and $\\Delta U_{4}$ are changes in the internal energy for the processes 2 and 4, respectively.\n[use $\\mathrm{R}=2\\mathrm{cal}\\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1}$ ]\nThe correct option is",
    [
      "$\\mathrm{w}_{1}+\\mathrm{w}_{2}+\\mathrm{w}_{3}+\\mathrm{w}_{4}=0$",
      "$\\mathrm{w}_{1}+\\mathrm{w}_{3}=-2\\ \\mathrm{T}_{1}\\ln \\frac{\\ \\mathrm{V}_{2}}{\\ \\mathrm{V}_{1}}-2\\ \\mathrm{T}_{2}\\ln \\frac{\\ \\mathrm{V}_{4}}{\\ \\mathrm{V}_{3}}$",
      "$\\mathrm{w}_{2}+\\mathrm{w}_{4}=\\Delta \\mathrm{U}_{2}-\\Delta \\mathrm{U}_{4}$",
      "$\\mathrm{w}_{1}+\\mathrm{w}_{2}=2\\ \\mathrm{T}_{1}\\ln \\frac{\\ \\mathrm{V}_{2}}{\\ \\mathrm{V}_{1}}$"
    ],
    2,
    "RE-NEET 2026 · First Law Of Thermodynamics",
    "$\\mathrm{w}_{1}\\rightarrow \\text{ isothermal reversible process }$\n$w_{1}=-nRT_{1}\\ln \\frac{V_{2}}{V_{1}}$\n$w_{1}=-1\\times R\\times T_{1}\\ln \\frac{V_{2}}{V_{1}}$\n$w_{3}=-n\\times R\\times T_{2}\\ln \\frac{V_{4}}{V_{3}}$\n$w_{3}=-1\\times R\\times T_{2}\\ln \\frac{V_{4}}{V_{3}}$\n$w_{1}+w_{3}=-nRT_{1}\\ln (\\frac{V_{2}}{V_{1}})-nRT_{2}\\ln (\\frac{V_{4}}{V_{3}})$\n$w_{1}+w_{3}=-2T_{1}\\ln (\\frac{V_{2}}{V_{1}})-2T_{2}\\ln (\\frac{V_{4}}{V_{3}})$"
  ],
  [
    "A protein undergoes reversible thermal denaturation from its initial state $\\mathbf{N}$ to denatured state $\\mathbf{D}$ according to $\\mathbf{N}\\rightleftharpoons \\mathbf{D}$. At $60^{\\circ }\\mathrm{C}$, the concentrations of both $\\mathbf{N}$ and $\\mathbf{D}$ are equal at equilibrium, and the standard enthalpy change of denaturation is $666\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$. The standard entropy change $\\Delta \\mathrm{S}^{\\circ }$ in $\\mathrm{kJ}\\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1}$ ) of the protein upon denaturation at $60^{\\circ }\\mathrm{C}$ is closest to",
    [
      "11.1",
      "2.0",
      "2000.0",
      "333.0"
    ],
    2,
    "RE-NEET 2026 · Entropy Free Energy Change And Spontaneity",
    "$\\Delta \\mathrm{S}=\\frac{\\Delta \\mathrm{H}}{\\mathrm{T}}$\n\n$=\\frac{666}{333}$\n$=2\\ \\mathrm{kJ}\\ \\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1}$"
  ],
  [
    "Consider the following reaction :\n\n$2\\ \\mathrm{A}(\\ \\mathrm{g})+\\mathrm{B}(\\ \\mathrm{g})\\rightarrow 2\\mathrm{D}(\\ \\mathrm{g})$\n$\\Delta \\mathrm{U}^{\\ominus }=-10\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}\\text{ and }\\Delta \\mathrm{S}^{\\ominus }=-44\\mathrm{JK}^{-1}\\text{ at }298\\ \\mathrm{K}.$\n\nIdentify the correct option with $\\Delta \\mathrm{G}^{\\ominus }$ for the reaction and spontaneity of the reaction at 298 K .\n(Given : $\\mathrm{R}=8.31\\ \\mathrm{J}\\ \\mathrm{mol}^{-1}\\ \\mathrm{K}^{-1}$ )",
    [
      "$-1.635\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$, spontaneous",
      "$-0.63568\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$, spontaneous",
      "$+0.63568\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$, non-spontaneous",
      "$+1.635\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$, non-spontaneous"
    ],
    3,
    "NEET 2026 · Entropy Free Energy Change And Spontaneity",
    "$2\\ \\mathrm{A}(\\ \\mathrm{g})+\\mathrm{B}(\\mathrm{g})\\rightarrow 2\\mathrm{D}(\\mathrm{g})$\n\n$\\Delta \\mathrm{U}^{\\circ }=-10\\ \\mathrm{kJ}/\\mathrm{mol}$\n$\\Delta \\ \\mathrm{S}^{\\circ }=-44\\ \\mathrm{J}/\\mathrm{K}$\n$\\Delta \\mathrm{H}^{\\circ }=\\Delta \\mathrm{U}^{\\circ }+\\Delta \\mathrm{n}_{\\mathrm{g}}\\mathrm{RT}$\n$\\Delta \\mathrm{H}^{\\circ }=-10-\\frac{1\\times 298\\times (8.31)}{1000}=-10-2.48=-12.48\\ \\mathrm{kJ}/\\mathrm{mol}$\n$\\Delta \\mathrm{G}^{\\circ }=\\Delta \\mathrm{H}^{\\circ }-\\mathrm{T}\\Delta \\ \\mathrm{S}^{\\circ }$\n$\\ =-12.48-\\frac{298\\times (-44)}{1000}$\n$\\ =-12.48+13.112$\n$\\ =+0.632\\ \\mathrm{kJ}/\\mathrm{mol}$\n\nSince $\\Delta \\mathrm{G}^{\\circ }$ comes out to be positive, so given process is non-spontaneous."
  ],
  [
    "At a certain temperature, $\\mathrm{T}(\\mathrm{K})$, during a process, 500 J is absorbed by the system and work of 200 J is done by the system. Then change in internal energy of the system is :",
    [
      "400 J",
      "300 J",
      "700 J",
      "500 J"
    ],
    2,
    "NEET 2026 · First Law Of Thermodynamics",
    "From first law of thermodynamics\n\n$\\Delta U=q+w$\n$q=+500\\ \\mathrm{J}$\n$w=-200\\ \\mathrm{J}$\n$\\Delta U=500-200$\n$\\ =300\\ \\mathrm{J}$"
  ],
  [
    "The standard heat of formation, in $\\mathrm{kcal}/\\mathrm{mol}$ of $\\mathrm{Ba}^{2+}$ is :\n[Given : standard heat of formation of $\\mathrm{SO}_{4}^{2-}$ ion $(\\mathrm{aq})=-216\\mathrm{kcal}/\\mathrm{mol}$, standard heat of crystallisation of $\\mathrm{BaSO}_{4}(\\ \\mathrm{s})=-4.5\\mathrm{kcal}/\\mathrm{mol}$, standard heat of formation of $\\ \\mathrm{BaSO}_{4}(\\ \\mathrm{s})=-349\\mathrm{kcal}/\\mathrm{mol}]$",
    [
      "+133.0",
      "+220.5",
      "$-$128.5",
      "$-$133.0"
    ],
    3,
    "NEET 2025 · Reactions Related To Enthalpies And Hesss Law",
    "Let's consider the following equations:\nFormation of $\\mathrm{SO}_{4}^{2-}$:\n$\\mathrm{S}+2\\mathrm{O}_{2}+2\\mathrm{e}^{-}\\longrightarrow \\mathrm{SO}_{4}^{2-}\\ \\Delta \\mathrm{H}_{\\mathrm{f}}=-216\\mathrm{kcal}/\\mathrm{mol}$\nCrystallization of $\\mathrm{BaSO}_{4}(\\mathrm{s})$:\n$\\mathrm{Ba}^{2+}(\\mathrm{g})+\\mathrm{SO}_{4}^{2-}(\\mathrm{g})\\longrightarrow \\mathrm{BaSO}_{4}(\\mathrm{s})\\ \\Delta \\mathrm{H}_{\\text{crystallisation}}=-4.5\\mathrm{kcal}/\\mathrm{mol}$\nFormation of $\\mathrm{BaSO}_{4}(\\mathrm{s})$:\n$\\mathrm{Ba}+\\mathrm{S}+2\\mathrm{O}_{2}\\longrightarrow \\mathrm{BaSO}_{4}(\\mathrm{s})\\ \\Delta \\mathrm{H}_{\\mathrm{f}}(\\mathrm{BaSO}_{4})=-349\\mathrm{kcal}/\\mathrm{mol}$\nWe need to find the standard heat of formation for $\\mathrm{Ba}^{2+}$.\nTo determine this, apply the following relationship derived from the equations:\n$\\mathrm{Ba}(\\mathrm{s})\\longrightarrow \\mathrm{Ba}^{2+}(\\mathrm{g})+2\\mathrm{e}^{-}$\nUsing the data provided:\nStart from equation (3), then subtract equations (1) and (2):\n$-349-(-4.5)-(-216)$\nSimplifying the expression:\n$-349+4.5+216$\n$=-349+220.5$\n$=-128.5\\ \\mathrm{kcal}/\\mathrm{mol}$\nThis calculation shows that the standard heat of formation for $\\mathrm{Ba}^{2+}$ is $-128.5\\ \\mathrm{kcal}/\\mathrm{mol}$."
  ],
  [
    "$\\mathrm{C}(\\mathrm{s})+2\\mathrm{H}_{2}(\\ \\mathrm{g})\\rightarrow \\mathrm{CH}_{4}(\\ \\mathrm{g});\\Delta \\mathrm{H}=-74.8\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$. Which of the following diagrams gives an accurate representation of the above reaction? [ $\\mathrm{R}\\rightarrow$ reactants; $\\mathrm{P}\\rightarrow$ products]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mc90o5pn/1f9603e5-6f9e-451a-b186-377133b53878/add27bb0-5025-11f0-bca2-473aab5a5cd7/file-jaoe38c1mc90o5po.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mc90pbe0/23d69fae-dda0-4725-8fdf-1e8762bf04b0/ce043680-5025-11f0-bca2-473aab5a5cd7/file-jaoe38c1mc90pbe1.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mc90q9jt/b9f7ad8b-5365-47c9-8584-ef8a93e0bcc6/e867bc90-5025-11f0-bca2-473aab5a5cd7/file-jaoe38c1mc90q9ju.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mc90r2kc/8f774f67-15a3-44f7-8c2b-999ff412632a/fed17fc0-5025-11f0-bca2-473aab5a5cd7/file-jaoe38c1mc90r2kd.png]]"
    ],
    3,
    "NEET 2025 · Reactions Related To Enthalpies And Hesss Law",
    "$\\Delta \\mathrm{H}=-74.8\\mathrm{k}\\mathrm{J}\\mathrm{mol}^{-1}$, it is an exothermic reaction.\nSo, accurate representation is\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mc90q9jt/b9f7ad8b-5365-47c9-8584-ef8a93e0bcc6/e867bc90-5025-11f0-bca2-473aab5a5cd7/file-jaoe38c1mc90q9ju.png]]"
  ],
  [
    "Choose the correct statement for the work done in the expansion and heat absorbed or released when\n5 litres of an ideal gas at 10 atmospheric pressure isothermally expands into vacuum until volume is\n15 litres :",
    [
      "Both the heat and work done will be greater than zero",
      "Heat absorbed will be less than zero and work done will be positive",
      "Work done will be zero and heat will also be zero",
      "Work done will be greater than zero and heat will remain zero"
    ],
    3,
    "NEET 2024 (Re-Examination) · First Law Of Thermodynamics",
    "Since it is isothermal, $\\Delta \\mathrm{T}=0$\n$\\Delta \\mathrm{U}=\\mathrm{nC}_{\\mathrm{v}}\\Delta \\mathrm{T}=0$\nSince expansion is taking place against vacuum\n\n$P_{\\text{ext }}=0$\n$W=-P_{\\text{ext }}\\Delta V=0$\n\nFrom first law of thermodynamics,\n\n$\\Delta U=q+W$\n$0=q+0$\n$q=0$"
  ],
  [
    "For an endothermic reaction:\n(A) $\\mathrm{q}_{\\mathrm{p}}$ is negative.\n(B) $\\Delta _{\\mathrm{r}}\\mathrm{H}$ is positive.\n(C) $\\Delta _{r}\\mathrm{H}$ is negative.\n(D) $\\mathrm{q}_{\\mathrm{p}}$ is positive.\nChoose the correct answer from the options given below:",
    [
      "B and D",
      "C and D",
      "A and B",
      "A and C"
    ],
    1,
    "NEET 2024 (Re-Examination) · Reactions Related To Enthalpies And Hesss Law",
    "For endothermic reactions,\n\n$\\Delta H_{r}=\\text{ positive (Heat is absorbed) }$\n$\\Delta H=E_{a(f)}-E_{a(b)}$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0q9p9u/af08f3a3-5c1c-47c4-b109-f372056b76ab/b4010120-366b-11ef-a30b-fb8cc7de00c2/file-jaoe38c1ly0q9p9v.png]]"
  ],
  [
    "For the following reaction at $300\\ \\mathrm{K}$\n$\\mathrm{A}_{2}(\\ \\mathrm{g})+3\\ \\mathrm{B}_{2}(\\ \\mathrm{g})\\rightarrow 2\\mathrm{AB}_{3}(\\ \\mathrm{g})$\nthe enthalpy change is $+15\\ \\mathrm{kJ}$, then the internal energy change is :",
    [
      "$19988.4\\ \\mathrm{J}$",
      "$200\\ \\mathrm{J}$",
      "$1999\\ \\mathrm{J}$",
      "$1.9988\\ \\mathrm{kJ}$"
    ],
    1,
    "NEET 2024 (Re-Examination) · First Law Of Thermodynamics",
    "To determine the internal energy change (ΔU) for the reaction at $300\\ \\mathrm{K}$, we will use the relationship between enthalpy change (ΔH) and internal energy change:\n$\\Delta H=\\Delta U+\\Delta nRT$\nwhere $\\Delta H$ is the enthalpy change, $\\Delta U$ is the internal energy change, $\\Delta n$ is the change in moles of gas, $R$ is the universal gas constant, and $T$ is the temperature.\nGiven:\n\n• $\\Delta H=+15\\ \\mathrm{kJ}=15000\\ \\mathrm{J}$\n\n• $T=300\\ \\mathrm{K}$\n\n• $R=8.314\\ \\mathrm{J}\\ \\mathrm{mol}^{-1}\\ \\mathrm{K}^{-1}$\n\n• $\\Delta n=\\text{moles of products}-\\text{moles of reactants}$\n\nFrom the balanced chemical equation:\n$\\mathrm{A}_{2}(\\ \\mathrm{g})+3\\mathrm{B}_{2}(\\ \\mathrm{g})\\rightarrow 2\\mathrm{AB}_{3}(\\ \\mathrm{g})$\nMoles of reactants = 1 (for $\\mathrm{A}_{2}$) + 3 (for $\\mathrm{B}_{2}$) = 4 moles\nMoles of products = 2 (for $\\mathrm{AB}_{3}$)\nTherefore, $\\Delta n$ = 2 (products) - 4 (reactants) = -2\nNow, substituting these values into the equation:\n$\\Delta H=\\Delta U+\\Delta nRT$\n$15000=\\Delta U+(-2)(8.314)(300)$\nSimplify the equation:\n$15000=\\Delta U-4988.4$\nTherefore:\n$\\Delta U=15000+4988.4=19988.4\\ \\mathrm{J}$\nHence, the internal energy change is:\nOption A: $19988.4\\ \\mathrm{J}$"
  ],
  [
    "In which of the following processes entropy increases?\nA. A liquid evaporates to vapour.\nB. Temperature of a crystalline solid lowered from $130\\ \\mathrm{K}$ to $0\\ \\mathrm{K}$.\nC. $2\\mathrm{NaHCO}_{3(\\ \\mathrm{s})}\\rightarrow \\mathrm{Na}_{2}\\mathrm{CO}_{3(\\ \\mathrm{s})}+\\mathrm{CO}_{2(\\ \\mathrm{g})}+\\mathrm{H}_{2}\\mathrm{O}_{(\\mathrm{g})}$\nD. $\\mathrm{Cl}_{2(g)}\\rightarrow 2\\mathrm{Cl}_{(g)}$\nChoose the correct answer from the options given below:",
    [
      "A and C",
      "A, B and D",
      "A, C and D",
      "C and D"
    ],
    3,
    "NEET 2024 · Entropy Free Energy Change And Spontaneity",
    "The concept of entropy in thermodynamics refers to the degree of randomness or disorder in a system. An increase in entropy is generally associated with processes in which disorder increases. Let's analyze each option listed:\nA. A liquid evaporates to vapour.\nDuring the evaporation of a liquid to form a vapour, the molecules of the substance move from a relatively ordered state (liquid) to a more disordered state (vapour). In a vapour, the molecules have more freedom of motion and are less confined than in a liquid. This transition from liquid to vapour increases the randomness or disorder of the system, hence, the entropy increases.\nB. Temperature of a crystalline solid lowered from $130\\ \\mathrm{K}$ to $0\\ \\mathrm{K}$.\nReducing the temperature of a crystalline solid generally decreases the entropy of the system. As the temperature decreases, the molecular motion within the solid becomes more restricted, leading to a decrease in randomness. At absolute zero ($0\\ \\mathrm{K}$), the entropy is at its lowest possible value (ideally zero for a perfect crystal), as the molecular motion is minimized to only quantum mechanical vibrations.\nC. $2\\mathrm{NaHCO}_{3(s)}\\rightarrow \\mathrm{Na}_{2}\\mathrm{CO}_{3(s)}+\\mathrm{CO}_{2(g)}+\\mathrm{H}_{2}\\mathrm{O}_{(g)}$\nIn this chemical reaction, solid sodium bicarbonate decomposes to form solid sodium carbonate, carbon dioxide gas, and water vapor. The formation of gases from a solid significantly increases the entropy of the system because gases have much higher randomness due to their free molecular motion compared to solids.\nD. $\\mathrm{Cl}_{2(g)}\\rightarrow 2\\mathrm{Cl}_{(g)}$\nThe dissociation of chlorine gas ($\\mathrm{Cl}_{2}$) into atomic chlorine ($\\mathrm{Cl}$) represents a transition from a diatomic molecule to two separate atoms. This increases the number of particles in the gas phase, leading to increased randomness and disorder, hence, increasing the entropy.\nConclusion: Based on our analysis, processes A, C, and D involve an increase in entropy, as they each lead to greater disorder or randomness in the system. Option B is incorrect as it wrongly includes lowering the temperature of a solid as increasing entropy. Therefore, the correct answer is:\nOption C :\nA, C and D"
  ],
  [
    "Match List I with List II.\n\n[[TABLE]]\n[[TH]] || List I (Process) || || List II (Conditions)\nA. || Isothermal process || I. || No heat exchange\nB. || Isochoric process || II. || Carried out at constant temperature\nC. || Isobaric process || III. || Carried out at constant volume\nD. || Adiabatic process || IV. || Carried out at constant pressure\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-IV, B-III, C-II, D-I",
      "A-IV, B-II, C-III, D-I",
      "A-I, B-II, C-III, D-IV",
      "A-II, B-III, C-IV, D-I"
    ],
    4,
    "NEET 2024 · Fundamentals Of Thermodynamics",
    "The question involves matching different thermodynamic processes with their corresponding description or characteristics. Let's analyze these processes:\n\n• Isothermal process (A): This process occurs at a constant temperature. Hence, A should match with \"Carried out at constant temperature\" (II).\n\n• Isochoric process (B): This process occurs at a constant volume. Therefore, B should be matched with \"Carried out at constant volume\" (III).\n\n• Isobaric process (C): This process happens at a constant pressure, making C correspond to \"Carried out at constant pressure\" (IV).\n\n• Adiabatic process (D): During this process, there is no heat exchange with the surroundings. Consequently, D should be paired with \"No heat exchange\" (I).\n\nReviewing the options:\n\n• Option A: A-IV, B-III, C-II, D-I\n\n• Option B: A-IV, B-II, C-III, D-I\n\n• Option C: A-I, B-II, C-III, D-IV\n\n• Option D: A-II, B-III, C-IV, D-I\n\nThe correct matches, as elaborated above, are A-II, B-III, C-IV, D-I. Therefore, the correct answer here is Option D."
  ],
  [
    "The work done during reversible isothermal expansion of one mole of hydrogen gas at $25^{\\circ }\\mathrm{C}$ from pressure of 20 atmosphere to 10 atmosphere is (Given $\\mathrm{R}=2.0\\ \\mathrm{cal}\\ \\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1}$)",
    [
      "0 calorie",
      "$-$413.14 calories",
      "413.14 calories",
      "100 calories"
    ],
    2,
    "NEET 2024 · Fundamentals Of Thermodynamics",
    "The work done in a reversible isothermal process can be calculated using the formula:\n$W=-nRT\\ln (\\frac{V_{f}}{V_{i}})$\nHere:\n\n• $W$ is the work done by the gas.\n\n• $n$ is the number of moles of the gas.\n\n• $R$ is the universal gas constant.\n\n• $T$ is the temperature in Kelvin.\n\n• $V_{i}$ and $V_{f}$ are the initial and final volumes of the gas, respectively.\n\nHowever, since the volumes are not directly provided but the pressures are given, we use the ideal gas law, $PV=nRT$, to relate pressures and volumes at the same temperature and amount of gas:\nFor an ideal gas undergoing a change at constant temperature, we can also write the work done in terms of the initial and final pressures:\n$W=-nRT\\ln (\\frac{P_{i}}{P_{f}})$\nwhere:\n\n• $P_{i}$ and $P_{f}$ are the initial and final pressures, respectively.\n\nGiven:\n\n• $n=1$ (one mole of hydrogen)\n\n• $T=25^{\\circ }\\mathrm{C}=25+273.15=298.15\\ \\mathrm{K}$\n\n• $R=2.0\\ \\mathrm{cal}\\ \\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1}$\n\n• $P_{i}=20\\ \\mathrm{atm}$\n\n• $P_{f}=10\\ \\mathrm{atm}$\n\nSubstituting all values into the formula:\n$W=-1\\cdot 2.0\\cdot 298.15\\ln (\\frac{20}{10})$\n$W=-2.0\\cdot 298.15\\cdot \\ln (2)$\nNow, solving this using the value of $\\ln (2)\\approx 0.693$:\n$W\\approx -2.0\\cdot 298.15\\cdot 0.693$\n$W\\approx -413.14\\ \\text{calories}$\nThus, the work done during the process is about $-413.14\\ \\text{calories}$, indicating that this amount of energy was done by the system (expansion work being done by the gas against external pressure), and hence is negative as it indicates work done by the system. Therefore, the correct option is:\nOption B: $-413.14\\ \\text{calories}$"
  ],
  [
    "Consider the following reaction :-\n$2\\mathrm{H}_{2}(\\ \\mathrm{g})+\\mathrm{O}_{2}(\\ \\mathrm{g})\\rightarrow 2\\mathrm{H}_{2}\\mathrm{O}(\\mathrm{g})\\Delta _{\\mathrm{r}}\\mathrm{H}^{\\circ }=-483.64\\ \\mathrm{kJ}\\text{. }$\nWhat is the enthalpy change for decomposition of one mole of water? (Choose the right option).",
    [
      "120.9 kJ",
      "241.82 kJ",
      "18 kJ",
      "100 kJ"
    ],
    2,
    "NEET 2023 Manipur · Reactions Related To Enthalpies And Hesss Law",
    "Decomposition for 1 mole of water\n\n$\\mathrm{H}_{2}\\mathrm{O}(\\mathrm{g})\\rightarrow \\mathrm{H}_{2}(\\ \\mathrm{g})+\\frac{1}{2}\\mathrm{O}_{2}(\\ \\mathrm{g});\\Delta \\mathrm{H}=+\\frac{483.64}{2}$\n$\\Delta \\mathrm{H}=+241.82\\ \\mathrm{kJ}$"
  ],
  [
    "The equilibrium concentrations of the species in the reaction $\\mathrm{A}+\\mathrm{B}\\rightleftharpoons \\mathrm{C}+\\mathrm{D}$ are $2,3,10$ and $6\\ \\mathrm{mol}$ $\\mathrm{L}^{-1}$, respectively at $300\\ \\mathrm{K}.\\Delta \\mathrm{G}^{0}$ for the reaction is $(\\mathrm{R}=2\\mathrm{cal}/\\mathrm{mol}\\ \\mathrm{K})$",
    [
      "$-137.26\\ \\mathrm{cal}$",
      "$-1381.80\\ \\mathrm{cal}$",
      "$-13.73\\ \\mathrm{cal}$",
      "$1372.60\\ \\mathrm{cal}$"
    ],
    2,
    "NEET 2023 · Entropy Free Energy Change And Spontaneity",
    "$\\mathrm{A}+\\mathrm{B}\\rightleftharpoons \\mathrm{C}+\\mathrm{D}$\n\n$[A]=2\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$\n$[B]=3\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$\n$[C]=10\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$\n$[D]=6\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$\n$\\Delta \\mathrm{G}^{0}=-2.303\\mathrm{RT}\\log \\mathrm{K}_{\\mathrm{eq}}$\n$\\ =-2.303\\mathrm{RT}\\log \\frac{[\\mathrm{C}][\\mathrm{D}]}{[\\mathrm{A}][\\mathrm{B}]}$\n$\\ =-2.303\\times 2\\times 300\\times \\log \\frac{10\\times 6}{2\\times 3}$\n$\\ =-2.303\\times 2\\times 300\\times \\log 10$\n$\\ =-1381.8\\ \\mathrm{cal}$"
  ],
  [
    "Which amongst the following options is the correct relation between change in enthalpy and change in internal energy?",
    [
      "$\\Delta \\mathrm{H}=\\Delta \\mathrm{U}+\\Delta \\mathrm{n}_{\\mathrm{g}}\\mathrm{R}\\mathrm{T}$",
      "$\\Delta \\mathrm{H}-\\Delta \\mathrm{U}=-\\Delta \\mathrm{nRT}$",
      "$\\Delta \\mathrm{H}+\\Delta \\mathrm{U}=\\Delta \\mathrm{nR}$",
      "$\\Delta \\mathrm{H}=\\Delta \\mathrm{U}-\\Delta \\mathrm{n}_{\\mathrm{g}}\\mathrm{R}\\mathrm{T}$"
    ],
    1,
    "NEET 2023 · Fundamentals Of Thermodynamics",
    "$\\Delta \\mathrm{H}=\\Delta \\mathrm{U}+\\Delta \\mathrm{n}_{\\mathrm{g}}\\mathrm{R}\\mathrm{T}$"
  ],
  [
    "One mole of an ideal gas at 300 K is expanded isothermally from 1 L to 10 L volume. $\\Delta$U for this process is :\n(Use R = 8.314 J k[[SUP:$-$1]] mol[[SUP:$-$1]])",
    [
      "0 J",
      "1260 J",
      "2520 J",
      "5040 J"
    ],
    1,
    "NEET 2022 Phase 2 · First Law Of Thermodynamics",
    "$\\Delta$U = nC[[SUB:v]]$\\Delta$T\nFor isothermal condition; $\\Delta$T = 0\n$\\therefore$ $\\Delta$U = 0"
  ],
  [
    "A vessel contains 3.2 g of dioxygen gas at STP (273.15 K and 1 atm pressure). The gas is now transferred to another vessel at constant temperature, where pressure becomes one third of the original pressure. The volume of new vessel in L is : (Given : molar volume at STP is 22.4 L)",
    [
      "67.2",
      "6.72",
      "2.24",
      "22.4"
    ],
    2,
    "NEET 2022 Phase 2 · Fundamentals Of Thermodynamics",
    "At constant temperature and amount\n$P_{1}V_{1}=P_{2}V_{2}$\n$P_{1}V_{1}=\\frac{P_{1}}{3}V_{2}$ [$\\therefore$ $P_{2}=\\frac{P_{1}}{3}$]\n$V_{2}=3V_{1}$\nmole of $O_{2}(g)=\\frac{3.2}{32}=0.1$ mole\nVolume of $O_{2}(g)=(0.1\\times 22.4)$ L = 2.24 L\nAt STP (V[[SUB:1]])\n$V_{2}=3V_{1}=3\\times 2.24$\n= 6.72 L"
  ],
  [
    "Which of the following p-V curve represents maximum work done?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67jyem6/2835b2e4-802b-4660-b285-c29d8fb1206b/710822d0-0fd6-11ed-a125-f591546e6d4c/file-1l67jyem7.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67k3zfv/696ac3d3-f8fe-47c3-9877-45bf167a4c48/0c2a2fb0-0fd7-11ed-9c4d-73052477100a/file-1l67k3zfw.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67k5w3l/3e6d711e-7e85-4f1c-a379-8b5cc83f83b5/4133c310-0fd7-11ed-9c4d-73052477100a/file-1l67k5w3m.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67k6czo/81b5aecc-8472-4f13-b0e2-67a92fd9b1e0/4e405e60-0fd7-11ed-9c4d-73052477100a/file-1l67k6czq.png]]"
    ],
    2,
    "NEET 2022 Phase 1 · Fundamentals Of Thermodynamics",
    "Work done under any thermodynamic process can be determined by area under the 'p-V' graph. As it can be observed maximum area is covered in option '2'.\n1.\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67kceju/8785a2b1-0129-4ebd-ab1f-be8e08bb1ad6/f64f70a0-0fd7-11ed-9c4d-73052477100a/file-1l67kcejv.png]]\n\n2.\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67kdk6p/c50394ba-780d-4460-b2df-e4071bb3ef1c/1678ee10-0fd8-11ed-9c4d-73052477100a/file-1l67kdk6q.png]]\n\n3.\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67keyd8/8f5209ce-1b16-4c39-a3e7-4d27ab20ca75/3d3c7bc0-0fd8-11ed-9c4d-73052477100a/file-1l67keyd9.png]]\n\n4.\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67kfvbf/b4b3b894-b138-41b1-a1b7-9f5a678cb8b8/56b071b0-0fd8-11ed-9c4d-73052477100a/file-1l67kfvbg.png]]"
  ],
  [
    "Which one among the following is the correct option for right relationship between C[[SUB:P]] and C[[SUB:V]] for one mole of ideal gas?",
    [
      "C[[SUB:V]] = RC[[SUB:P]]",
      "C[[SUB:P]] + C[[SUB:V]] = R",
      "C[[SUB:P]] $-$ C[[SUB:V]] = R",
      "C[[SUB:P]] = RC[[SUB:V]]"
    ],
    3,
    "NEET 2021 · First Law Of Thermodynamics",
    "At constant volume, q[[SUB:V]] = C[[SUB:V]]$\\Delta$T = $\\Delta$U\n\nAt constant pressure, q[[SUB:P]] = C[[SUB:P]]$\\Delta$T = $\\Delta$H\n\nFor a mole of an ideal gas,\n\n$\\Delta$H = $\\Delta$U + $\\Delta$(PV)\n\n= $\\Delta$U + $\\Delta$(RT)\n\n= $\\Delta$U + R$\\Delta$T\n\nOn putting the values of $\\Delta$H and $\\Delta$U, we have\n\nC[[SUB:P]]$\\Delta$T = C[[SUB:V]]$\\Delta$T + R$\\Delta$T\n\nC[[SUB:P]] = C[[SUB:V]] + R\n\nC[[SUB:P]] $-$ C[[SUB:V]] = R"
  ],
  [
    "For irreversible expansion of an ideal gas under isothermal condition, the correct option is :",
    [
      "$\\Delta$U $\\neq$ 0, $\\Delta$S[[SUB:total]] = 0",
      "$\\Delta$U = 0, $\\Delta$S[[SUB:total]] = 0",
      "$\\Delta$U $\\neq$ 0, $\\Delta$S[[SUB:total]] $\\neq$ 0",
      "$\\Delta$U = 0, $\\Delta$S[[SUB:total]] $\\neq$ 0"
    ],
    4,
    "NEET 2021 · Second Law Of Thermodynamics",
    "$\\cdot$ For a spontaneous process, $\\Delta$S[[SUB:total]] > 0 and since irreversible process is always spontaneous therefore $\\Delta$S[[SUB:total]] > 0.\n\n$\\cdot$ Since $\\Delta$U = nC[[SUB:V]]$\\Delta$T and $\\Delta$T = 0 for isothermal process therefore $\\Delta$U = 0."
  ],
  [
    "At standard conditions, if the change in the enthalpy for the following reaction is $-109\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$.\n$\\mathrm{H}_{2(\\mathrm{g})}+\\mathrm{Br}_{2(\\mathrm{g})}\\rightarrow 2\\mathrm{HBr}_{(\\mathrm{g})}$\nGiven that bond energy of $\\mathrm{H}_{2}$ and $\\mathrm{Br}_{2}$ is $435\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$ and $192\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$, respectively, what is the bond energy (in $\\mathrm{kJ}\\ \\mathrm{mol}^{-1}$) of HBr ?",
    [
      "259",
      "368",
      "736",
      "518"
    ],
    2,
    "NEET 2020 Phase 2 · Reactions Related To Enthalpies And Hesss Law",
    "$\\Delta _{r}H=\\sum \\mathrm{BE}(\\mathrm{reactants})-\\sum \\mathrm{BE}(\\mathrm{products})$\n$-109=(435+192)-2\\ \\mathrm{BE}(\\mathrm{H}-\\mathrm{Br})$\n$2\\ \\mathrm{BE}(\\mathrm{H}-\\mathrm{Br})=627+109=736$\n$\\mathrm{BE}(\\mathrm{H}-\\mathrm{Br})=368\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$"
  ],
  [
    "If for a certain reaction $\\Delta _{r}H$ is $30\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$ at $450\\ \\mathrm{K}$, the value of $\\Delta _{r}S$ (in $\\mathrm{J}\\ \\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1}$) for which the same reaction will be spontaneous at the same temperature is",
    [
      "$-70$",
      "$70$",
      "$-33$",
      "$33$"
    ],
    2,
    "NEET 2020 Phase 2 · Entropy Free Energy Change And Spontaneity",
    "Given: $\\Delta _{r}H=30\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}=30000\\ \\mathrm{J}\\ \\mathrm{mol}^{-1}$, $T=450\\ \\mathrm{K}$.\nSpontaneous if $\\Delta _{r}G=\\Delta _{r}H-T\\Delta _{r}S<0$, i.e. $\\Delta _{r}S>\\frac{\\Delta _{r}H}{T}$.\n$\\frac{\\Delta _{r}H}{T}=\\frac{30000}{450}=66.7\\ \\mathrm{J}\\ \\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1}$\nOnly $70$ exceeds $66.7$: $\\Delta _{r}G=30000-450\\times 70=-1500\\ \\mathrm{J}\\ \\mathrm{mol}^{-1}<0$."
  ],
  [
    "Hydrolysis of sucrose is given by the following reaction.\nSucrose + H[[SUB:2]]O ⇌\nGlucose + Fructose\nIf the equilibrium constant (K[[SUB:c]]) is 2 $\\times$ 10[[SUP:13]] at 300 K, the value of $\\Delta rG^{\\Theta }$\nat the same temperature will be :",
    [
      "8.314 J $mol^{-1}K^{-1}\\times 300K\\times \\ln (2\\times 10^{13})$",
      "8.314 J $mol^{-1}K^{-1}\\times 300K\\times \\ln (3\\times 10^{13})$",
      "$-$\n8.314 J $mol^{-1}K^{-1}\\times 300K\\times \\ln (4\\times 10^{13})$",
      "-8.314 J $mol^{-1}K^{-1}\\times 300K\\times \\ln (2\\times 10^{13})$"
    ],
    4,
    "NEET 2020 Phase 1 · Entropy Free Energy Change And Spontaneity",
    "$\\Delta G$\n= $\\Delta G$\n${}^{\\circ }$\n+ RT ln Q\n\nAt equilibrium $\\Delta G$\n= 0, Q = K[[SUB:eq]]\n\nSo, $\\Delta _{r}G^{\\circ }$\n= $-$\nRT ln K[[SUB:eq]]\n\n$\\Delta _{r}G^{\\circ }$ = $-$\n8.314 J mol[[SUP:-1]] K[[SUP:-1]] $\\times$ 300K $\\times$ ln (2 $\\times$ 10[[SUP:13]])"
  ],
  [
    "For the reaction, 2Cl(g) $\\rightarrow$ Cl[[SUB:2]](g), the correct option is :",
    [
      "$\\Delta _{r}H>0$\nand $\\Delta _{r}S<0$",
      "$\\Delta _{r}H<0$\nand $\\Delta _{r}S>0$",
      "$\\Delta _{r}H<0$\nand $\\Delta _{r}S<0$",
      "$\\Delta _{r}H>0$\nand $\\Delta _{r}S>0$"
    ],
    3,
    "NEET 2020 Phase 1 · Reactions Related To Enthalpies And Hesss Law",
    "Given reaction,\n2Cl(g)$\\rightarrow$Cl[[SUB:2]](g)\nThe reverse reaction (Cl[[SUB:2]] $\\rightarrow$ 2Cl) is endothermic because it requires energy to break bonds.\nSo, the given reaction (bond formation) is exothermic\n$\\Delta _{r}H<0$\n\nAlso, two gaseous atoms combine together to form 1 gaseous molecule.\nSo, the randomness decreases,\n$\\Delta _{r}S<0$"
  ],
  [
    "The correct option for free expansion of an ideal gas under adiabatic condition is :",
    [
      "q = 0, $\\Delta$\nT < 0 and w > 0",
      "q < 0, $\\Delta$\nT = 0 and w = 0",
      "q > 0, $\\Delta$\nT > 0 and w > 0",
      "q = 0, $\\Delta$\nT = 0 and w = 0"
    ],
    4,
    "NEET 2020 Phase 1 · Fundamentals Of Thermodynamics",
    "Free expansion, so p[[SUB:ex]] = 0\nSo, w = $-$\np[[SUB:ex]]$\\Delta$\nV = 0\nSince, adiabatic process, so q = 0\nSince both q and w are equal to zero. Then according to first law of thermodynamics $\\Delta$\nE = q + w\n$\\Delta$\nU = 0\nHence, $\\Delta$\nT = 0"
  ],
  [
    "An ideal gas expands isothermally from $10^{-3}\\ \\mathrm{m}^{3}$ to $10^{-2}\\ \\mathrm{m}^{3}$ at 300 K against a constant pressure of $10^{5}\\ \\mathrm{N}\\ \\mathrm{m}^{-2}$. The work done on the gas is",
    [
      "$-900\\ \\mathrm{kJ}$",
      "$+270\\ \\mathrm{kJ}$",
      "$-900\\ \\mathrm{J}$",
      "$+900\\ \\mathrm{kJ}$"
    ],
    3,
    "NEET 2019 (Odisha) · First Law Of Thermodynamics",
    "Expansion against a constant external pressure: $w=-p_{ex}(V_{f}-V_{i})$\n$w=-10^{5}\\times (10^{-2}-10^{-3})=-10^{5}\\times 9\\times 10^{-3}\\ \\mathrm{J}$\n$w=-900\\ \\mathrm{J}$ (negative, because the gas does work on the surroundings)"
  ],
  [
    "Reversible expansion of an ideal gas under isothermal and adiabatic conditions are as shown in the figure.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil5rjv/f2670967-5d7f-4913-9c1b-20003a042f35/f81338b0-cd90-11f1-9134-b3e96126f840/file-6y3zli1mvil5rjw.png]]\n\nAB $\\rightarrow$ Isothermal expansion\nAC $\\rightarrow$ Adiabatic expansion\nWhich of the following options is not correct?",
    [
      "$T_{C}>T_{A}$",
      "$\\Delta S_{\\mathrm{isothermal}}>\\Delta S_{\\mathrm{adiabatic}}$",
      "$T_{A}=T_{B}$",
      "$w_{\\mathrm{isothermal}}>w_{\\mathrm{adiabatic}}$"
    ],
    1,
    "NEET 2019 (Odisha) · First Law Of Thermodynamics",
    "AB is isothermal, so $T_{A}=T_{B}$: option (3) is correct.\nIn the reversible adiabatic expansion AC, $q=0$ and the gas does work at the expense of its internal energy, so its temperature falls: $T_{C}<T_{A}$. Option (1) is not correct.\n$\\Delta S_{\\mathrm{adiabatic}}=\\frac{q_{rev}}{T}=0$, while $\\Delta S_{\\mathrm{isothermal}}=nR\\ln \\frac{V_{B}}{V_{A}}>0$: option (2) is correct.\nThe area under the isotherm AB is larger than that under the adiabat AC, so the gas does more work in the isothermal expansion: option (4) is correct."
  ],
  [
    "In which case change in entropy is negative?",
    [
      "Sublimation of solid to gas",
      "2H(g) $\\rightarrow$ H[[SUB:2]](g)",
      "Evaporation of water",
      "Expansion of a gas at constant temperature"
    ],
    2,
    "NEET 2019 · Entropy Free Energy Change And Spontaneity",
    "2H(g) $\\rightarrow$ H[[SUB:2]](g)\n\nDue to bond formation, entropy decreases."
  ],
  [
    "Under isothermal condition, a gas at 300 K expands from 0.1 L to 0.25 L against a constant external pressure\nof 2 bar. The work done by the gas is [Given that 1 L bar = 100 J]",
    [
      "25 J",
      "30 J",
      "-30 J",
      "5 kJ"
    ],
    3,
    "NEET 2019 · First Law Of Thermodynamics",
    "W = –P[[SUB:ext]] (V[[SUB:2]]–V[[SUB:1]])\n\nP[[SUB:ext]] = 2 bar\n\nV[[SUB:1]] = 0.1 L\n\nV[[SUB:2]] = 0.25 L\n\nW = –2 bar[0.25 – 0.1] L\n\nW = –2 × 0.15 bar L\n\nW = –0.30 bar L\n\nW = (–0.30) × 100 = –30 J"
  ],
  [
    "The bond dissociation energies of X[[SUB:2]]\n, Y[[SUB:2]]\nand\nXY are in the ratio of 1 : 0.5 : 1. $\\Delta$H for the\nformation of XY is –200 kJ mol[[SUP:–1]]. The bond\ndissociation energy of X[[SUB:2]]\nwill be",
    [
      "800 kJ mol[[SUP:–1]]",
      "200 kJ mol[[SUP:–1]]",
      "400 kJ mol[[SUP:–1]]",
      "100 kJ mol[[SUP:–1]]"
    ],
    1,
    "NEET 2018 · Reactions Related To Enthalpies And Hesss Law",
    "Let bond dissociation energies of X[[SUB:2]]\n, Y[[SUB:2]]\nand\nXY are x kJ mol[[SUP:–1]]\n,\n0.5x kJ mol[[SUP:–1]] and x kJ mol[[SUP:–1]] respectively.\n\n$\\frac{1}{2}$X[[SUB:2]] + $\\frac{1}{2}$Y[[SUB:2]] $\\rightarrow$ XY; $\\Delta$H = -200 kJ mol[[SUP:-1]]\n\n$\\Delta$H = Σ(B.E)[[SUB:Reactant]] - Σ(B.E)[[SUB:Product]]\n\n$\\Rightarrow$ -200 = $[\\frac{1}{2}\\times x+\\frac{1}{2}\\times 0.5x]$ - $[1\\times x]$\n\nOn solving, x = 800 kJ mol[[SUP:–1]]"
  ],
  [
    "For a given reaction, $\\Delta$H = 35.5 kJ mol[[SUP:$-$1]] and $\\Delta$S = 83.6 J K[[SUP:$-$1]] mol[[SUP:$-$1]]. The reaction is spontaneous at (Assume that $\\Delta$H and $\\Delta$S do not vary with temperature.)",
    [
      "T > 425 K",
      "all temperatures",
      "T > 298 K",
      "T < 425 K"
    ],
    1,
    "NEET 2017 · Entropy Free Energy Change And Spontaneity",
    "For a spontaneous reaction,\n\n$\\Delta$G < 0 i.e. $\\Delta$H - T$\\Delta$S < 0\n\n$T>\\frac{\\Delta H}{\\Delta S}$\n\n$T>(\\frac{35.5\\times 1000}{83.6}=424.6\\approx 425K)$\n\n$\\therefore T>425\\ K$"
  ],
  [
    "A gas is allowed to expand in a well insulated container against a constant external pressure of 2.5 atm from an initial volume of 2.50 L to a final volume of 4.50 L. The change in internal energy $\\Delta$U of the gas in joules will be",
    [
      "$-$ 500 J",
      "$-$ 505 J",
      "+ 505 J",
      "1136.25 J"
    ],
    2,
    "NEET 2017 · First Law Of Thermodynamics",
    "The container is well insulated, so no heat is exchanged: $q=0$ and $\\Delta U=q+w=w$.\n$w=-P_{\\mathrm{ext}}\\Delta V=-2.5\\times (4.50-2.50)=-5.0\\ \\text{L atm}$\nTaking $1\\ \\text{L atm}=101\\ \\text{J}$:\n$\\Delta U=w=-5.0\\times 101\\ \\text{J}=-505\\ \\text{J}$\nThe gas does work on the surroundings at the expense of its internal energy, so $\\Delta U$ is negative.\nHence, the correct option is (B)."
  ],
  [
    "For a sample of perfect gas when its pressure is changed isothermally from p[[SUB:i]] to p[[SUB:f]], the entropy change is given by",
    [
      "$\\Delta S=nR\\ \\ln (\\frac{p_{f}}{p_{i}})$",
      "$\\Delta S=nR\\ \\ln (\\frac{p_{i}}{p_{f}})$",
      "$\\Delta S=nRT\\ \\ln (\\frac{p_{f}}{p_{i}})$",
      "$\\Delta S=RT\\ \\ln (\\frac{p_{i}}{p_{f}})$"
    ],
    2,
    "NEET 2016 Phase 2 · Second Law Of Thermodynamics",
    "For an ideal gas undergoing reversible expansion, when temperature changes from T[[SUB:i]] to T[[SUB:f]] and pressure changes from P[[SUB:i]] to P[[SUB:f]].\n\n$\\Delta$S = nC[[SUB:p]] ln $\\frac{T_{f}}{T_{i}}$ + nR ln $\\frac{P_{i}}{P_{f}}$\n\nFor an isothermal process, T[[SUB:i]] = T[[SUB:f]] so, ln 1 = 0\n\n$\\therefore$ $\\Delta$S = nR ln $\\frac{P_{i}}{P_{f}}$"
  ],
  [
    "The heat of combustion of carbon to CO[[SUB:2]] is $-$393.5 kJ/mol. The heat released upon formation of 35.2 g of CO[[SUB:2]] from carbon and oxygen gas is",
    [
      "+ 315 kJ",
      "$-$630 kJ",
      "$-$ 3.15 kJ",
      "$-$ 315 kJ"
    ],
    4,
    "AIPMT 2015 · Reactions Related To Enthalpies And Hesss Law",
    "To determine the heat released when 35.2 g of CO[[SUB:2]] is formed from carbon and oxygen gas, we will follow these steps:\n1. Calculate the number of moles of CO[[SUB:2]]:\nThe molar mass of CO[[SUB:2]] can be calculated as follows:\nCarbon (C): 12.01 g/mol\n\nOxygen (O): 16.00 g/mol\nSo, the molar mass of CO[[SUB:2]] is:\n$12.01+(16.00\\times 2)=12.01+32.00=44.01\\ \\text{g/mol}$\nThe number of moles of CO[[SUB:2]] in 35.2 g is calculated using:\n$\\text{Number of moles}=\\frac{\\text{Mass}}{\\text{Molar Mass}}=\\frac{35.2\\text{g}}{44.01\\text{g/mol}}\\approx 0.8\\ \\text{moles}$\n2. Calculate the heat released for 0.8 moles of CO[[SUB:2]]:\nThe heat of combustion given is -393.5 kJ/mol. This is the energy released when 1 mole of CO[[SUB:2]] is formed:\n$\\text{Heat released}=\\text{Number of moles}\\times \\text{Heat of combustion}$\n\n$\\text{Heat released}=0.8\\ \\text{moles}\\times -393.5\\ \\text{kJ/mol}=-314.8\\ \\text{kJ}$\nAfter rounding, the heat released is approximately -315 kJ.\nAnswer: Option D $-$ 315 kJ."
  ],
  [
    "Which of the following statements is correct for the spontaneous adsorption of a gas?",
    [
      "$\\Delta$S is negative and, therefore $\\Delta$H should be highly positive.",
      "$\\Delta$S is negative and therefore, $\\Delta$H should be highly negative.",
      "$\\Delta$S is positive and therefore, $\\Delta$H should be negative .",
      "$\\Delta$S is positive and therefore, $\\Delta$H should also be highly positive."
    ],
    2,
    "AIPMT 2014 · Entropy Free Energy Change And Spontaneity",
    "Using Gibb's-Helmholtz equation,\n\n$\\Delta G=\\Delta H-T\\Delta S$\n\nDuring adsorption of a gas, entropy decreases i.e, $\\Delta$S < 0\n\nFor spontaneous adsorption, $\\Delta$G should be negative, which is possible when $\\Delta$H is highly negative."
  ],
  [
    "For the reaction, $X_{2}O_{4(l)}\\ \\ \\rightarrow \\ \\ 2XO_{2(g)}$\n\n$\\Delta$U = 2.1 kcal, $\\Delta$S = 20 cal K[[SUP:$-$1]] at 300 K\n\nHence, $\\Delta$G is",
    [
      "2.7 kcal",
      "$-$ 2.7 kcal",
      "9.3 kcal",
      "$-$ 9.3 kcal"
    ],
    2,
    "AIPMT 2014 · Entropy Free Energy Change And Spontaneity",
    "$\\Delta H=\\Delta U+\\Delta n_{g}RT$\n\nGiven $\\Delta U=2.1\\ kcal,\\ \\Delta n_{g}=2$\n\n$R=2\\times 10^{-3}kcal,T=300K$\n\n$\\therefore$ $\\Delta H=2.1+2\\times 2\\times 10^{-3}\\times 300=3.3\\ kcal$\n\nAgain, $\\Delta G=\\Delta H-T\\Delta S$\n\nGiven $\\Delta$S = 20 $\\times$ 10[[SUP:-3]] kcal K[[SUP:-1]]\n\nOn putting the values of $\\Delta$H and $\\Delta$S in the equation, we get\n\n$\\Delta G=3.3-300\\times 20\\times 10^{-3}$\n\n$\\Rightarrow 3.3-6\\times 10^{3}\\times 10^{-3}=-2.7\\ kcal$"
  ],
  [
    "When 5 litres of a gas mixture of methane and propane is perfectly combusted at 0[[SUP:o]]C and 1 atmosphere, 16 litres of oxygen at the same temperature and pressure is consumed. The amount of heat released from this combustion in kJ ($\\Delta$H[[SUB:comb.]] (CH[[SUB:4]]) = 890 kJ mol[[SUP:$-$1]], $\\Delta$H[[SUB:comb]]. (C[[SUB:3]]H[[SUB:8]]) = 2220 kJ mol[[SUP:$-$1]]) is",
    [
      "38",
      "317",
      "477",
      "32"
    ],
    2,
    "NEET 2013 (Karnataka) · Reactions Related To Enthalpies And Hesss Law",
    "CH[[SUB:4]] + 2O[[SUB:2]] $\\rightarrow$ CO[[SUB:2]] + 2H[[SUB:2]]O\n\nC[[SUB:3]]H[[SUB:8]] + 5O[[SUB:2]] $\\rightarrow$ 3CO[[SUB:2]] + 4H[[SUB:2]]O\n\nCH[[SUB:4]] + C[[SUB:3]]H[[SUB:8]] = $\\frac{5}{22.4}=0.22$ moles.\n\n$O_{2}=\\frac{16}{22.4}=0.71$ moles\n\n$2x+(0.22-x)5=0.71$\n\nx = 0.13\n\nHeat liberated = 0.13 $\\times$ 890 + 0.09 $\\times$ 2220 = 316 kJ"
  ],
  [
    "Three thermochemical equations are given below\n\n(i)  C[[SUB:(graphite)]] + O[[SUB:2(g)]] $\\rightarrow$ CO[[SUB:2(g)]]; $\\Delta$[[SUB:r]]H[[SUP:o]] = x kJ mol[[SUP:$-$1]]\n\n(ii)  C[[SUB:(graphite)]] + $\\frac{1}{2}$O[[SUB:2(g)]] $\\rightarrow$ CO[[SUB:(g)]]; $\\Delta$[[SUB:r]]H[[SUP:o]] = y kJ mol[[SUP:$-$1]]\n\n(iii)  CO[[SUB:(g)]] + $\\frac{1}{2}$O[[SUB:2(g)]] $\\rightarrow$ CO[[SUB:2(g)]]; $\\Delta$[[SUB:r]]H[[SUP:o]] = z kJ mol[[SUP:$-$1]]\n\nBased on the above equations, find out which of the relationship given below is correct.",
    [
      "z = x + y",
      "x = y + z",
      "y = 2z $-$ x",
      "x = y $-$ z"
    ],
    2,
    "NEET 2013 (Karnataka) · Reactions Related To Enthalpies And Hesss Law",
    "According to Hess's law, equation (i) is equal to equations (ii) + (iii)"
  ],
  [
    "A reaction having equal energies of activation for forward and reverse reactions has",
    [
      "$\\Delta$H = 0",
      "$\\Delta$H = $\\Delta$G = $\\Delta$S = 0",
      "$\\Delta$S = 0",
      "$\\Delta$G = 0"
    ],
    1,
    "NEET 2013 · Entropy Free Energy Change And Spontaneity",
    "For a general reaction,\n\nΔH = Activation energy of forward reaction –\nActivation energy of backward reaction.\n\nAs, both\nthe energies of activation have same value thus, ΔH\n= 0.\n\n$\\Delta$G is not equal to zero because if it is so the\nreaction must be in equilibrium which is not in this\ncase"
  ],
  [
    "In which of the following reactions, standard reaction entropy change ($\\Delta$S[[SUP:o]]) is positive and standard Gibb's energy change ($\\Delta$G[[SUP:o]]) decreases sharply with increasing temperature ?",
    [
      "C[[SUB:(graphite)]] + $\\frac{1}{2}$O[[SUB:2(g)]] $\\rightarrow$ CO[[SUB:(g)]]",
      "CO[[SUB:(g)]] + $\\frac{1}{2}$O[[SUB:2(g)]] $\\rightarrow$ CO[[SUB:2(g)]]",
      "Mg[[SUB:(s)]] + $\\frac{1}{2}$O[[SUB:2(g)]] $\\rightarrow$ MgO[[SUB:(s)]]",
      "$\\frac{1}{2}$C[[SUB:(graphite)]] + $\\frac{1}{2}$O[[SUB:2(g)]] $\\rightarrow$ $\\frac{1}{2}$CO[[SUB:2(g)]]"
    ],
    1,
    "AIPMT 2012 Prelims · Entropy Free Energy Change And Spontaneity",
    "$\\Delta$S[[SUP:o]] positive means entropy of products is more\nthan that of reactants. Among the given reactions\nonly in option (a) the $\\Delta$S[[SUP:o]] is positive cause products\nhas 1 mole of gaseous products CO while reactants\nhave half mole of gaseous O[[SUB:2]] and Carbon (C) in\nsolid state. Thus, reactants have less randomness\nthan products. Also, the reaction is a combustion\nreaction which has a negative value of $\\Delta$H.\nAccording to Gibbs energy change ($\\Delta$G[[SUP:o]]).\n\n$\\Delta$G[[SUP:o]] = $\\Delta$H[[SUP:o]] - T$\\Delta$S[[SUP:o]]\n\n$\\Rightarrow$ $\\Delta$G[[SUP:o]] = -ve - T(+ve)\n\nThus, on increasing temperature value of $\\Delta$G[[SUP:o]]\ndecreases sharply."
  ],
  [
    "The enthalpy of fusion of water is 1.435 kcal/mol. The molar entropy change for the melting of ice at 0[[SUP:o]]C is",
    [
      "10.52 cal/(mol K)",
      "21.04 cal/(mol K)",
      "5.260 cal/(mol K)",
      "0.526 cal/(mol K)"
    ],
    3,
    "AIPMT 2012 Prelims · Entropy Free Energy Change And Spontaneity",
    "H[[SUB:2]]O(s) → H[[SUB:2]]O($l$)\n\n∆H = 1.435 Kcal/mol\n\nT = 0 + 273K = 273K\n\n$\\Delta S=\\frac{\\Delta H}{T}$\n\n$\\Rightarrow$ $\\Delta S=\\frac{1.435}{273}$ = 5.26 $\\times$ 10[[SUP:-3]] kcal/mol K\n\n$\\Rightarrow$ $\\Delta S$ = 5.260 cal/mol K"
  ],
  [
    "Standard enthalpy of vaporisation $\\Delta$[[SUB:vap]]H[[SUP:o]] for water at 100[[SUP:o]]C is 40.66 kJ mol[[SUP:$-$1]]. The internal energy of vaporisation of water at 100[[SUP:o]]C (in kJ mol[[SUP:$-$1]]) is",
    [
      "+37.56",
      "$-$43.76",
      "+ 43.76",
      "+ 40.66"
    ],
    1,
    "AIPMT 2012 Prelims · First Law Of Thermodynamics",
    "H[[SUB:2]]O(l) $\\longrightarrow ^{100^{\\circ }C}$ H[[SUB:2]]O(g)\n\n∆H[[SUP:o]] = 40.66kJ mol[[SUP:–1]]\n\n∆H[[SUP:o]] = ∆u[[SUP:o]] + $\\Delta$n[[SUB:g]] RT\n\n$\\Delta$n[[SUB:g]] = 1, R = 8.314 × 10[[SUP:–3]] kJ mol[[SUP:–1]] k[[SUP:–1]]\n\nT = 100 + 273 = 373 K\n\n$\\Rightarrow$ 40.66 = ∆u[[SUP:o]] + (1) (8.314 × 10[[SUP:–3]]) × 373\n\n$\\Rightarrow$ ∆u[[SUP:o]] = 37.56 kJ mol[[SUP:–1]]"
  ],
  [
    "Consider the following processes :\n\n[[TABLE]]\n[[TH]] || H (kJ/mol)\n1/2A $\\rightarrow$ B || +150\n3B  $\\rightarrow$ 2C + D || -125\nE + A  $\\rightarrow$ 2D || +350\n[[/TABLE]]\n\nFor B + D $\\rightarrow$ E + 2C, $\\Delta$H will be",
    [
      "525 kJ/mol",
      "$-$175 kJ/mol",
      "$-$ 325 kJ/mol",
      "325 kJ/mol"
    ],
    2,
    "AIPMT 2011 Mains · Reactions Related To Enthalpies And Hesss Law",
    "[[TABLE]]\n[[TH]] || H (kJ/mol)\n1/2A $\\rightarrow$ B || +150\n3B  $\\rightarrow$ 2C + D || -125\nE + A  $\\rightarrow$ 2D || +350\n[[/TABLE]]\n\n___________________________________\n\n   B + D $\\rightarrow$ E + 2C;\n\n$\\Delta$H = (300 - 125 - 350) = - 175 kJ/mol"
  ],
  [
    "If the enthalpy change for the transition of liquid water to steam is 30 kJ mol[[SUP:$-$1]] at 27[[SUP:o]]C, the entropy change for the process would be",
    [
      "10 J mol[[SUP:$-$1]] K[[SUP:$-$1]]",
      "1.0 J mol[[SUP:$-$1]] K[[SUP:$-$1]]",
      "0.1 J mol[[SUP:$-$1]] K[[SUP:$-$1]]",
      "100 J mol[[SUP:$-$1]] K[[SUP:$-$1]]"
    ],
    4,
    "AIPMT 2011 Prelims · Second Law Of Thermodynamics",
    "H[[SUB:2]]O(l) $\\longrightarrow ^{300K}$ H[[SUB:2]]O(g)\n\n∆H = 30 kJ mol[[SUP:–1]]\n\n$\\Delta S=\\frac{\\Delta H}{T}$ = $\\frac{30\\times 10^{3}}{300}$\n\n= 100 J mol[[SUP:–1]] K[[SUP:–1]]"
  ],
  [
    "Enthalpy change for the reaction,\n\n4H[[SUB:(g)]]  $\\rightarrow$  2H[[SUB:2(g)]] is $-$869.6 kJ\n\nThe dissociation energy of H $-$ H bond is",
    [
      "$-$ 434.8 kJ",
      "$-$ 869.6 kJ",
      "+ 434.8 kJ",
      "+ 217.4 kJ"
    ],
    3,
    "AIPMT 2011 Prelims · Reactions Related To Enthalpies And Hesss Law",
    "4H(g) → 2H[[SUB:2]](g),    ∆H = – 869.6 kJ\n\nReverse the above equation\n\n2H[[SUB:2]](g) → 4H(g),    ∆H = + 869.6 kJ\n\nDivide the above equation by 2,\n\nH[[SUB:2]](g) → 2H(g), $\\Delta H=\\frac{869.6}{2}$ kJ = 434.8 kJ"
  ],
  [
    "Which of the following is correct option for free expansion of an ideal gas under adiabatic condition ?",
    [
      "q = 0, $\\Delta$T $\\neq$ 0, w = 0",
      "q $\\neq$ 0,   $\\Delta$T = 0,   w = 0",
      "q = 0,   $\\Delta$T = 0,   w = 0",
      "q = 0,  $\\Delta$T < 0, w $\\neq$ 0"
    ],
    3,
    "AIPMT 2011 Prelims · First Law Of Thermodynamics",
    "For adiabatic condition, change in heat does\nnot take place thus, q = 0.\n\nIf q = 0 then change in\ntemperature does not take place thus, $\\Delta$T = 0.\n\nAlso\nfor a free expansion of ideal gas work done, W = 0\nas there is no external pressure on it."
  ],
  [
    "Match List I (Equations) with List II (Type of processes) and select the correct option.\n\n[[TABLE]]\n[[TH]]List I || List II\nEquations || Type of processes\nA. || K[[SUB:p]] > Q || (i) || Non- spontaneous\nB. || $\\Delta$G[[SUP:o]] < RT ln Q || (ii) || Equilibrium\nC. || K[[SUB:p]] = Q || (iii) || Spontaneous and endothermic\nD. || T > $\\frac{\\Delta H}{\\Delta S}$ || (iv) || Spontaneous\n[[/TABLE]]",
    [
      "A - (i), B - (ii), C - (iii), D - (iv)",
      "A - (iii), B - (iv), C - (ii), D - (i)",
      "A - (iv), B - (i), C - (ii), D - (iii)",
      "A - (ii), B - (i), C - (iv), D - (iii)"
    ],
    3,
    "AIPMT 2010 Mains · Entropy Free Energy Change And Spontaneity",
    "When K[[SUB:p]] > Q, rate of forward reaction > rate of backward reaction.\n\n$\\therefore$ Reaction is spontaneous.\n\nWhen $\\Delta$G[[SUP:o]] < RT ln Q, $\\Delta$G[[SUP:o]] is positive, reverse reaction is feasible, thus reaction is non spontaneous.\n\nWhen K[[SUB:p]] = Q, rate of forward reaction = rate of backward reaction.\n\n$\\therefore$ Reaction is in equilibrium.\n\nWhen T$\\Delta$S > $\\Delta$H, $\\Delta$G will be negative only when $\\Delta$H = +ve.\n\n$\\therefore$ Reaction is spontaneous and endothermic."
  ],
  [
    "Three moles of an ideal gas expanded spontaneously into vacuum. The work done will be",
    [
      "infinite",
      "3 Joules",
      "9 Joules",
      "zero"
    ],
    4,
    "AIPMT 2010 Mains · First Law Of Thermodynamics",
    "Since the ideal gas expands spontaneously into vacuum,, P[[SUB:ext]] = 0.\n\n$\\therefore$ Work done is also zero."
  ],
  [
    "For vaporization of water at 1 atmospheric pressure, the values of $\\Delta$H and $\\Delta$S are 40.63 kJ mol[[SUP:$-$1]] and 108.8 J K[[SUP:$-$1]] mol[[SUP:$-$1]], respectively. The temperature when Gibb's energy change ($\\Delta$G) for this transformation will be zero, is",
    [
      "273.4 K",
      "393.4 K",
      "373.4 K",
      "293.4 K"
    ],
    3,
    "AIPMT 2010 Mains · Entropy Free Energy Change And Spontaneity",
    "We know, from Gibb's equation,\n\n$\\Delta$G = $\\Delta$H – T$\\Delta$S\n\nWhen $\\Delta$G = 0, $\\Delta$H = T$\\Delta$S\n\n$\\therefore$ $T=\\frac{\\Delta H}{\\Delta S}$ = $\\frac{40.63\\times 10^{3}}{108.8}$ = 373.4 K"
  ],
  [
    "The following two reactions are known\n\nFe[[SUB:2]]O[[SUB:3(s)]] + 3CO[[SUB:(g)]] $\\rightarrow$ 2Fe[[SUB:(s)]] + 3CO[[SUB:2(g)]];\n$\\Delta$H = $-$ 26.8 kJ\n\nFeO[[SUB:(s)]] + CO(g) $\\rightarrow$  Fe[[SUB:(s)]] + CO[[SUB:2(g)]]; $\\Delta$H = $-$ 16.5 kJ\n\nThe value of $\\Delta$H for the following reaction\n\nFe[[SUB:2]]O[[SUB:3(s)]] + CO[[SUB:(g)]] $\\rightarrow$  2FeO[[SUB:(s)]] + CO[[SUB:2(g)]] is",
    [
      "+ 10.3 kJ",
      "$-$ 43.3 kJ",
      "$-$ 10.3 kJ",
      "+ 6.2 kJ"
    ],
    4,
    "AIPMT 2010 Mains · Reactions Related To Enthalpies And Hesss Law",
    "Given\n\nFe[[SUB:2]]O[[SUB:3(s)]] + 3CO[[SUB:(g)]] $\\rightarrow$ 2Fe[[SUB:(s)]] + 3CO[[SUB:2(g)]];\n$\\Delta$H = $-$ 26.8 kJ .....(1)\n\nFeO[[SUB:(s)]] + CO(g) $\\rightarrow$  Fe[[SUB:(s)]] + CO[[SUB:2(g)]]; $\\Delta$H = $-$ 16.5 kJ .....(2)\n\nFe[[SUB:2]]O[[SUB:3(s)]] + CO[[SUB:(g)]] $\\rightarrow$  2FeO[[SUB:(s)]] + CO[[SUB:2(g)]], $\\Delta$H = ? ....(3)\n\nEquation (3) can be calculated as :\n\n(1) - 2(2)\n\n$\\therefore$ $\\Delta$H = –26.8 + 33.0 = +6.2 kJ"
  ],
  [
    "Standard entropies of X[[SUB:2]], Y[[SUB:2]] and XY[[SUB:3]] are 60, 40 and 50 J K[[SUP:$-$1]] mol[[SUP:$-$1]] respectively. For the reaction\n\n1/2X[[SUB:2]] + 3/2Y[[SUB:2]] $\\rightleftharpoons$ XY[[SUB:3]], $\\Delta$H = $-$ 30 kJ,\n\nto be at equilibrium, the temperature should be",
    [
      "750 K",
      "1000 K",
      "1250 K",
      "500 K"
    ],
    1,
    "AIPMT 2010 Prelims · Entropy Free Energy Change And Spontaneity",
    "Given reaction is :\n\n$\\frac{1}{2}$X[[SUB:2]] + $\\frac{3}{2}$Y[[SUB:2]] ⇌ XY[[SUB:3]]\n\nWe know,\n\n$\\Delta$S[[SUP:o]] = $\\sum S^{o}_{products}-\\sum S^{o}_{reac\\tan ts}$\n\n= 50 - (30 + 60) = -40 J K[[SUP:-1]] mol[[SUP:-1]]\n\nAt equilibrium $\\Delta$G[[SUP:o]] = 0\n\n$\\Delta$H[[SUP:o]] = T$\\Delta$S[[SUP:o]]\n\n$\\therefore$ $T=\\frac{\\Delta H^{o}}{\\Delta S^{o}}$ = $\\frac{-30\\times 10^{3}}{-40}$ = 750 K"
  ],
  [
    "The values of $\\Delta$H and $\\Delta$S for the reaction,\n\nC[[SUB:(graphite)]] + CO[[SUB:2]](g) $\\rightarrow$  2CO[[SUB:(g)]]\n\nare 170 kJ and 170 J K[[SUP:$-$1]], respectively. This reaction will be spontaneous at",
    [
      "910 K",
      "1110 K",
      "510 K",
      "710 K"
    ],
    2,
    "AIPMT 2009 · Entropy Free Energy Change And Spontaneity",
    "We know, $\\Delta$G = $\\Delta$H – T$\\Delta$S\n\nFor reaction to be spontaneous, $\\Delta$G < 0\n\n$\\Rightarrow$ $\\Delta$H – T$\\Delta$S < 0\n\n$\\Rightarrow$ 170 $\\times$ 10[[SUP:3]] - T(170) < 0\n\n$\\Rightarrow$ T > 1000 K\n\nAmong the given temperatures, only 1110 K is\ngreater than 1000 K thus, at this temperate the reaction will be spontaneous."
  ],
  [
    "From the following bond energies :\n\nH $-$ H bond energy   : 431.37 kJ mol[[SUP:$-$1]]\n\nC $=$ C bond energy   : 606.10 kJ mol[[SUP:$-$1]]\n\nC $-$ C bond energy   : 336.49 kJ mol[[SUP:$-$1]]\n\nC $-$ H bond energy   : 410.50 kJ mol[[SUP:$-$1]]\n\nEnthalpy for the reaction,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3jd1ghw/cd043d64-8eee-4669-b1c2-ac28a4ab8da4/5e064840-1238-11ea-a7bc-b7b08ce8d541/file-7kejek3jd1ghx-860w.jpg]]\n\nwill be",
    [
      "$-$ 243.6 kJ mol[[SUP:$-$1]]",
      "$-$ 120.0 kJ mol[[SUP:$-$1]]",
      "553.0 kJ mol[[SUP:$-$1]]",
      "1523.6 kJ mol[[SUP:$-$1]]"
    ],
    2,
    "AIPMT 2009 · Reactions Related To Enthalpies And Hesss Law",
    "$\\Delta$H[[SUB:reaction]] = Σ(Bond enthalpy)[[SUB:reactants]]\n\n– Σ(Bond enthalpy)[[SUB:products]]\n\n= [B.E[[SUB:(C=C)]] + B.E[[SUB:(H-H)]] + 4$\\times$B.E[[SUB:(C-H)]]]\n\n- [B.E[[SUB:(C-C)]] + 6$\\times$B.E[[SUB:(C-H)]]]\n\n= [606.10 + 4(410.50) + 431.37]\n\n– [336.49 + 6(410.50)]\n\n= 2679.47 – 2799.49\n\n= – 120.02 kJ mol[[SUP:–1]]"
  ],
  [
    "Bond dissociation enthalpy of H[[SUB:2]], Cl[[SUB:2]] and HCl are 434, 242 and 431 kJ mol[[SUP:$-$1]] respectively. Enthalpy of formation of HCl is",
    [
      "$-$ 93 kJ mol[[SUP:$-$1]]",
      "245 kJ mol[[SUP:$-$1]]",
      "93 kJ mol[[SUP:$-$1]]",
      "$-$ 245 kJ mol[[SUP:$-$1]]"
    ],
    1,
    "AIPMT 2008 · Reactions Related To Enthalpies And Hesss Law",
    "$\\frac{1}{2}$H[[SUB:2]] + $\\frac{1}{2}$Cl[[SUB:2]] $\\rightarrow$ HCl, $\\Delta$H[[SUB:f]] = ?\n\n$\\Delta$H[[SUB:reaction]] = [ $\\frac{1}{2}$(B.E)[[SUB:H2]] + $\\frac{1}{2}$(B.E)[[SUB:Cl2]]] - (B.E)[[SUB:HCl]]\n\n= [217 + 121] – 431\n\n= 338 – 431 = – 93 kJ mol[[SUP:–1]]"
  ],
  [
    "For the gas phase reaction,\n\nPCl[[SUB:5(g)]]  $\\rightleftharpoons$ PCl[[SUB:3(g)]] + Cl[[SUB:2(g)]]\n\nwhich of the following conditions are correct ?",
    [
      "$\\Delta$H < 0 and $\\Delta$S < 0",
      "$\\Delta$H > 0 and $\\Delta$S < 0",
      "$\\Delta$H = 0 and $\\Delta$S < 0",
      "$\\Delta$H > 0 and $\\Delta$S > 0"
    ],
    4,
    "AIPMT 2008 · Fundamentals Of Thermodynamics",
    "$\\Delta$H = $\\Delta$E + $\\Delta$n[[SUB:g]]RT\n\n$\\Delta$n[[SUB:g]] = (1 + 1) – (1) = 1\n\n$\\Rightarrow$ $\\Delta$H = $\\Delta$E + RT\n\nThus, $\\Delta$H is a positive quantity i.e., ∆H > 0. Now\none mole of gaseous reactant dissociate into two\nmoles of gaseous products thus, entropy increases\ni.e., $\\Delta$S > 0."
  ],
  [
    "Which of the following are not state functions ?\n\n(I) q + w     (II) q\n\n(III) w        (IV) H $-$ TS",
    [
      "(I), (II) and (III)",
      "(II) and (III)",
      "(I) and (IV)",
      "(II), (III) and (IV)"
    ],
    2,
    "AIPMT 2008 · First Law Of Thermodynamics",
    "Internal energy (ΔU = q + W) and Gibbs energy, (G\n= H –TS) are state functions which depend only on\nthe initial and final states of system.\n\nWhile, heat (q)\nand work done (W) are the path function which\ndepends on the path followed in bringing the\nchange between two states of the system."
  ],
  [
    "Consider the following reactions :\n\n(i) H[[SUP:+]][[SUB:(aq)]] + OH[[SUP:$-$]][[SUB:(aq)]] = H[[SUB:2]]O[[SUB:(l)]],  $\\Delta$H = $-$ X[[SUB:1]] kJ mol[[SUP:$-$1]]\n\n(ii) H[[SUB:2(g)]] + 1/2O[[SUB:2(g)]] = H[[SUB:2]]O[[SUB:(l)]],   $\\Delta$H = $-$ X[[SUB:2]] kJ mol[[SUP:$-$1]]\n\n(iii) CO[[SUB:2(g)]] + H[[SUB:2(g)]] = CO[[SUB:(g)]] + H[[SUB:2]]O[[SUB:(l)]],  $\\Delta$H = $-$ X[[SUB:3]] kJ mol[[SUP:$-$1]]\n\n(iv) C[[SUB:2]]H[[SUB:2(g)]] + 5/2O[[SUB:2(g)]] = 2CO[[SUB:2(g)]] + H[[SUB:2]]O[[SUB:(l)]],    $\\Delta$H = +X[[SUB:4]] kJ mol[[SUP:$-$1]]\n\nEnthalpy of formation of H[[SUB:2]]O[[SUB:(l)]] is",
    [
      "+X[[SUB:3]] kJ mol[[SUP:$-$1]]",
      "$-$X[[SUB:4]] kJ mol[[SUP:$-$1]]",
      "+X[[SUB:1]] kJ mol[[SUP:$-$1]]",
      "$-$X[[SUB:2]] kJ mol[[SUP:$-$1]]"
    ],
    4,
    "AIPMT 2007 · Reactions Related To Enthalpies And Hesss Law",
    "Chemical equation for the formation of H[[SUB:2]]O(l)\nis\n\nH[[SUB:2(g)]] + 1/2O[[SUB:2(g)]] = H[[SUB:2]]O[[SUB:(l)]]\n\nBecause enthalpy of formation of a compound is\nthe heat absorbed or released when one mole of this\nsubstance is formed from its constituent elements.\n\nThus, enthalpy of formation of H[[SUB:2]]O is –X[[SUB:2]] kJ mol[[SUP:–1]]\nwhere negative sign shows that the reaction is\nexothermic.\n\nEquation (i) represents nutralisation reaction.\n\nEquation (iii) represents hydrogenation reaction.\n\nEquation (iv) represents combustion reaction."
  ],
  [
    "Given that bond energies of H $-$ H and Cl $-$ Cl are 430 kJ mol[[SUP:$-$1]] and 240 kJ mol[[SUP:$-$1]] respectively and $\\Delta$H[[SUB:f]] for HCl is $-$ 90 kJ mol[[SUP:$-$1]], bond enthalpy of HCl is",
    [
      "380 kJ mol[[SUP:$-$1]]",
      "425 kJ mol[[SUP:$-$1]]",
      "245 kJ mol[[SUP:$-$1]]",
      "290 kJ mol[[SUP:$-$1]]"
    ],
    2,
    "AIPMT 2007 · Reactions Related To Enthalpies And Hesss Law",
    "$\\frac{1}{2}$H[[SUB:2]] + $\\frac{1}{2}$Cl[[SUB:2]] $\\rightarrow$ HCl\n\n$\\Delta$H[[SUB:f]]\n= –90 kJ mol[[SUP:–1]]\n\n$\\Rightarrow$ $\\Delta$H[[SUB:f]] = [ $\\frac{1}{2}$(B.E)[[SUB:H2]] + $\\frac{1}{2}$(B.E)[[SUB:Cl2]]] - (B.E)[[SUB:HCl]]\n\n$\\Rightarrow$ -90 = [ $\\frac{1}{2}$(430)[[SUB:H2]] + $\\frac{1}{2}$(240)[[SUB:Cl2]]] - (B.E)[[SUB:HCl]]\n\n$\\Rightarrow$ -90 = [215 + 120] - (B.E)[[SUB:HCl]]\n\n$\\Rightarrow$ (B.E)[[SUB:HCl]] = 425 kJ mol[[SUP:–1]]"
  ],
  [
    "Identify the correct statement for change of Gibb's energy for a system ($\\Delta$G[[SUB:system]]) at constant temperature and pressure.",
    [
      "If $\\Delta$G[[SUB:system]] < 0, the process is not spontaneous.",
      "If $\\Delta$G[[SUB:system]] > 0, the process is spontaneous.",
      "If $\\Delta$G[[SUB:system]] = 0, the system has attained equilibrium.",
      "If $\\Delta$G[[SUB:system]] = 0, the system is till moving in a particular direction."
    ],
    3,
    "AIPMT 2006 · Entropy Free Energy Change And Spontaneity",
    "$\\Delta$G[[SUB:system]] < 0, process is spontaneous.\n\n$\\Delta$G[[SUB:system]] = 0, process is in equilibrium.\n\n$\\Delta$G[[SUB:system]] > 0, process is not spontaneous."
  ],
  [
    "Assume each reaction is carried out in an open container. For which reaction will $\\Delta$H = $\\Delta$E ?",
    [
      "2CO[[SUB:(g)]] + O[[SUB:2(g)]] $\\rightarrow$  2CO[[SUB:2(g)]]",
      "H[[SUB:2(g)]] + Br[[SUB:2(g)]] $\\rightarrow$ 2HBr[[SUB:(g)]]",
      "C[[SUB:(s)]] + 2H[[SUB:2]]O[[SUB:(g)]] $\\rightarrow$ 2H[[SUB:2(g)]] + CO[[SUB:2(g)]]",
      "PCl[[SUB:5(g)]] $\\rightarrow$ PCl[[SUB:3(g)]] + Cl[[SUB:2(g)]]"
    ],
    2,
    "AIPMT 2006 · First Law Of Thermodynamics",
    "We know that\n\n$\\Delta$H = $\\Delta$E + $\\Delta$n[[SUB:g]]RT\n\nIn the reaction, H[[SUB:2]](g) + Br[[SUB:2]](g) $\\rightarrow$ 2HBr(g)\n\n$\\Delta$n[[SUB:g]] = 2 - (1 + 1) = 0\n\nSo, $\\Delta$H = $\\Delta$E for this reaction."
  ],
  [
    "The enthalpy and entropy change for the reaction:\n\nBr[[SUB:2(l)]] + Cl[[SUB:2(g)]] $\\rightarrow$ 2BrCl[[SUB:(g)]]\n\nare 30 kJ mol[[SUP:$-$1]] and 105 J K[[SUP:$-$1]] mol[[SUP:$-$1]] respectively.\n\nThe temperature at which the reaction will be in equilibrium is",
    [
      "300 K",
      "285.7 K",
      "273 K",
      "450 K"
    ],
    2,
    "AIPMT 2006 · Entropy Free Energy Change And Spontaneity",
    "$\\Delta$G = $\\Delta$H – T$\\Delta$S\n\nNow, at equilibrium $\\Delta$G = 0\n\n0 = $\\Delta$H – T$\\Delta$S\n\n$\\Rightarrow$ 0 = 30000 –T (105)\n\n$\\Rightarrow$ T = $\\frac{30000}{105}$ = 285.7 K"
  ],
  [
    "The enthalpy of combustion of $\\mathrm{H}_{2}$, cyclohexene ($\\mathrm{C}_{6}\\mathrm{H}_{10}$) and cyclohexane ($\\mathrm{C}_{6}\\mathrm{H}_{12}$) are $-241$, $-3800$ and $-3920$ kJ per mol respectively. Heat of hydrogenation of cyclohexene is",
    [
      "$-121$ kJ per mol",
      "$+121$ kJ per mol",
      "$+484$ kJ per mol",
      "$-484$ kJ per mol"
    ],
    1,
    "AIPMT 2006 · Reactions Related To Enthalpies And Hesss Law",
    "Hydrogenation: $\\mathrm{C}_{6}\\mathrm{H}_{10}+\\mathrm{H}_{2}\\rightarrow \\mathrm{C}_{6}\\mathrm{H}_{12}$\nFrom enthalpies of combustion: $\\Delta H=\\sum \\Delta _{c}H(\\text{reactants})-\\sum \\Delta _{c}H(\\text{products})$\n$\\Delta H=[(-3800)+(-241)]-(-3920)$\n$\\Delta H=-4041+3920=-121\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$"
  ],
  [
    "Which of the following pairs of a chemical reaction is certain to result in a spontaneous reaction ?",
    [
      "Exothermic and increasing disorder",
      "Exothermic and decreasing disorder",
      "Endothermic and increasing disorder",
      "Endothermic and decreasing disorder"
    ],
    1,
    "AIPMT 2005 · Entropy Free Energy Change And Spontaneity",
    "$\\Delta$G = $\\Delta$H – T$\\Delta$S\n\nFor a reaction to become spontaneous, $\\Delta$G must be\nnegative.\n\nFor case (a) exothermic and increasing disorder\n\nFor exothermic reaction,\n\n$\\Delta$H = –ve\nand increasing disorder,\n\n$\\Delta$S = +ve\n\n$\\Delta$G = –ve –T(+ve)\n\nThus, $\\Delta$G is negative for all temperature range\n\nFor case (b) exothermic and decreasing disorder\nFor exothermic reaction, $\\Delta$H = –ve and for\ndecreasing disorder,\n\n$\\Delta$S = –ve\n\n$\\Rightarrow$ $\\Delta$G = –ve – T(–ve)\n\nThus, $\\Delta$G is not negative for all temperature range.\n\nFor case (c) endothermic and increasing disorder.\nFor endothermic reaction, $\\Delta$H = +ve and increasing\ndisorder,\n\n$\\Delta$S = +ve\n\nThus, $\\Delta$G is not negative for all temperature range.\n\nFor case (d) endothermic and decreasing disorder\n\nFor endothermic reaction,\n\n$\\Delta$H = +ve\nand decreasing disorder,\n\n$\\Delta$S = –ve\n\n$\\Delta$G = +ve – T (–ve)\n\nThus, $\\Delta$G is positive for all temperature range."
  ],
  [
    "A reaction occurs spontaneously if",
    [
      "T$\\Delta$S < $\\Delta$H and both $\\Delta$H and $\\Delta$S are +ve",
      "T$\\Delta$S > $\\Delta$H and $\\Delta$H is +ve and $\\Delta$S are $-$ve",
      "T$\\Delta$S > $\\Delta$H and both $\\Delta$H and $\\Delta$S are +ve",
      "T$\\Delta$S = $\\Delta$H and both $\\Delta$H and $\\Delta$S are +ve"
    ],
    3,
    "AIPMT 2005 · Entropy Free Energy Change And Spontaneity",
    "$\\Delta$G = $\\Delta$H – T$\\Delta$S\n\nFor spontaneous reaction, $\\Delta$G has to be negative.\n\nAmong the given options, it is positive only when\nT$\\Delta$S > $\\Delta$H and both $\\Delta$H and $\\Delta$S are +ve ."
  ],
  [
    "The absolute enthalpy of neutralisation of the reaction :\n\nMgO[[SUB:(s)]] + 2HCl[[SUB:(aq)]] $\\rightarrow$ MgCl[[SUB:2(aq)]] + H[[SUB:2]]O[[SUB:(l)]] will be",
    [
      "$-$57.33 kJ mol[[SUP:$-$1]]",
      "greater than $-$ 57.33 kJ mol[[SUP:$-$1]]",
      "less than $-$ 57.33 kJ mol[[SUP:$-$1]]",
      "57.33 kJ mol[[SUP:$-$1]]"
    ],
    3,
    "AIPMT 2005 · Reactions Related To Enthalpies And Hesss Law",
    "We know that enthalpy of neutralization of a strong acid\nand a strong base is –57.33 kJ mol[[SUP:–1]].\n\nHere, MgO\nis the weak base and HCl is a strong acid thus, a\nsmall amount of energy is used in the ionization\nof MgO thus, the heat of neutralization decreases.\nTherefore, enthalpy of neutralization is less than\n– 57.33 kJ mol[[SUP:–1]]"
  ],
  [
    "If the bond energies of H $-$ H, Br $-$ Br, and H $-$ Br are 433, 192 and 364 kJ mol[[SUP:$-$1]] respectively, the $\\Delta$H[[SUP:o]] for the reaction\n\nH[[SUB:2]][[SUB:(g)]] + Br[[SUB:2(g)]] $\\rightarrow$ 2HBr[[SUB:(g)]] is",
    [
      "$-$ 261 kJ",
      "+103 kJ",
      "+261 kJ",
      "$-$103 kJ"
    ],
    4,
    "AIPMT 2004 · Reactions Related To Enthalpies And Hesss Law",
    "H[[SUB:2]][[SUB:(g)]] + Br[[SUB:2(g)]] $\\rightarrow$ 2HBr[[SUB:(g)]],   $\\Delta$H[[SUP:o]][[SUB:f]] = ?\n\n$\\Delta$H[[SUP:o]][[SUB:f]] = $\\Sigma$(B.E.)[[SUB:reactants]] – $\\Sigma$(B.E.)[[SUB:products]]\n\n= (B.E.)[[SUB:H–H]] + (B.E.)[[SUB:Br–Br]] –2(B.E)[[SUB:H-Br]]\n\n= [433 + 192] – 2(364) kJ mol[[SUP:–1]]\n\n= (625 – 728) kJ mol[[SUP:–1]] = –103 kJ mol[[SUP:–1]]"
  ],
  [
    "Standard enthalpy and standard entropy changes for the oxidation of ammonia at 298 K are $-$ 382.64 kJ mol[[SUP:$-$1]] and $-$ 145.6 J K[[SUP:$-$1]] mol[[SUP:$-$1]], respectively. Standard Gibb's energy change for the same reaction at 298 K is",
    [
      "$-$ 221.1 kJ mol[[SUP:$-$1]]",
      "$-$339.3 kJ mol[[SUP:$-$1]]",
      "$-$ 439.3 kJ mol[[SUP:$-$1]]",
      "$-$ 523.2 kJ mol[[SUP:$-$1]]"
    ],
    2,
    "AIPMT 2004 · Entropy Free Energy Change And Spontaneity",
    "$\\Delta$G = $\\Delta$H – T$\\Delta$S\n\n$\\Delta$G = –382.64 × 10[[SUP:3]] J mol[[SUP:–1]] – (298K)\n(–145.6 JK[[SUP:–1]] mol[[SUP:–1]])\n\n= –382640 + 43388.8\n\n= – 339251.2 J mol[[SUP:–1]] = – 339.3 kJ mol[[SUP:–1]]"
  ],
  [
    "Considering entropy (S) as a thermodynamic parameter, the criterion for the spontaneity of any process is",
    [
      "$\\Delta S_{system}+\\Delta S_{surroundings}>0$",
      "$\\Delta S_{system}-\\Delta S_{surroundings}>0$",
      "$\\Delta S_{system}>0$only",
      "$\\Delta S_{surroundings}>0$ only"
    ],
    1,
    "AIPMT 2004 · Second Law Of Thermodynamics",
    "For the reaction to be spontaneous, the total\nentropy of system and universe increases i.e.,\n\n$\\Delta S_{system}+\\Delta S_{surroundings}>0$"
  ],
  [
    "The work done during the expansion of a gas from a volume of 4 dm[[SUP:3]] to 6 dm[[SUP:3]] against a constant external pressure of 3 atm is (1 L atm = 101.32 J)",
    [
      "$-$ 6 J",
      "$-$ 608 J",
      "+ 304 J",
      "$-$ 304 J"
    ],
    2,
    "AIPMT 2004 · First Law Of Thermodynamics",
    "Work done during the expansion, W = – pdV\n\nW = –3 atm (6 dm[[SUP:3]]\n– 4 dm[[SUP:3]])\n\n= – 3 atm ( 2 dm[[SUP:3]]\n) (1 dm[[SUP:3]]\n= 1 L)\n\n= – 3 atm × 2 L\n\n= – 6 L atm\n\nAs, 1 L atm = 101.32 J\n\n$\\therefore$ W = – 6 × 101.32 J = – 607.92 J ≈ – 608 J"
  ],
  [
    "For the reaction,\n\nC[[SUB:3]]H[[SUB:8(g)]] + 5O[[SUB:2(g)]] $\\rightarrow$ 3CO[[SUB:2]](g) + 4H[[SUB:2]]O[[SUB:(l)]]\n\nat constant temperature, $\\Delta$H $-$ $\\Delta$E is",
    [
      "+ RT",
      "$-$3RT",
      "+ 3RT",
      "$-$ RT"
    ],
    2,
    "AIPMT 2003 · First Law Of Thermodynamics",
    "$\\Delta$H = $\\Delta$E + $\\Delta$n[[SUB:g]] RT\n\n$\\Delta$n[[SUB:g]] = 3 – (1 + 5) = – 3\n\n$\\Rightarrow$ $\\Delta$H = $\\Delta$E + (– 3RT)\n\n$\\Rightarrow$ $\\Delta$H – $\\Delta$E = – 3RT"
  ],
  [
    "The densities of graphite and diamond at 298 K are 2.25 and 3.31 g cm[[SUP:$-$3]], respectively. If the standard free energy difference $(\\Delta G^{o})$ is equal to 1895 J mol[[SUP:$-$1]], the pressure at which graphite will be transformed into diamond at 298 K is",
    [
      "11.14 $\\times$ 10[[SUP:8]] Pa",
      "11.14 $\\times$ 10[[SUP:7]] Pa",
      "11.14 $\\times$ 10[[SUP:6]] Pa",
      "11.14 $\\times$ 10[[SUP:5]] Pa"
    ],
    1,
    "AIPMT 2003 · Entropy Free Energy Change And Spontaneity",
    "C[[SUB:(graphite)]] $\\rightarrow$ C[[SUB:(diamond)]]\n\nVolume of graphite = $\\frac{12}{2.25}=5.33$ cm[[SUP:3]]\nmol[[SUP:–1]]\n\nVolume of diamond = $\\frac{12}{3.31}=3.63$ cm[[SUP:3]]\nmol[[SUP:–1]]\n\n$\\Delta$V = V[[SUB:graphite]] – V[[SUB:diamond]]\n\n= 1.70 cm[[SUP:3]]\nmol[[SUP:–1]]\n\n= 1.70 × 10[[SUP:–3]] L mol[[SUP:–1]]\n\nSo, $\\Delta$G[[SUP:o]] = P$\\Delta$V\n\n$\\Rightarrow$ 1895 J mol[[SUP:–1]] = P(1.70 × 10[[SUP:–3]] L mol[[SUP:–1]])\n\n$\\Rightarrow$ 1114.70 × 10[[SUP:3]]\nJ/L = P\n\n$\\Rightarrow$ $\\frac{1114.7\\times 10^{3}}{101.33}$ = P\n\n$\\Rightarrow$ P = 11000.69 atm × 1.013 × 10[[SUP:5]]\nPa\n\n= 11143.69 × 10[[SUP:5]]\nPa\n\n= 11.14 × 10[[SUP:8]]\nPa"
  ],
  [
    "What is the entropy change (in J K[[SUP:$-$1]] mol[[SUP:$-$1]]) when one mole of ice is converted into water at 0[[SUP:o]]C? (The enthalpy change for the conversion of ice to liquid water is 6.0 kJ mol[[SUP:$-$1]] at 0[[SUP:o]]C).",
    [
      "20.13",
      "2.013",
      "2.198",
      "21.98"
    ],
    4,
    "AIPMT 2003 · Entropy Free Energy Change And Spontaneity",
    "H[[SUB:2]]O(s) → H[[SUB:2]]O(l)\n\n$\\Delta$H = 6.0 kJ mol[[SUP:–1]]\n\nT = 0 + 273 K = 273 K; $\\Delta$S = ?\n\n$\\Delta$S = $\\frac{\\Delta H}{T}$ = $\\frac{6000}{273}$ = 21.98 JK[[SUP:–1]] mol[[SUP:–1]]"
  ],
  [
    "Formation of solution from two components can be considered as\n\n(i) Pure solvent $\\rightarrow$ separated solvent molecules, $\\Delta$H[[SUB:1]]\n\n(ii) Pure solute $\\rightarrow$ separated solute molecules, $\\Delta$H[[SUB:2]]\n\n(iii) Separated solvent and solute molecules $\\rightarrow$ solution, $\\Delta$H[[SUB:3]]\n\nSolution so formed will be ideal if",
    [
      "$\\Delta$H[[SUB:soln]] = $\\Delta$H[[SUB:1]] + $\\Delta$H[[SUB:2]] + $\\Delta$H[[SUB:3]]",
      "$\\Delta$H[[SUB:soln]] = $\\Delta$H[[SUB:1]] + $\\Delta$H[[SUB:2]] $-$ $\\Delta$H[[SUB:3]]",
      "$\\Delta$H[[SUB:soln]] = $\\Delta$H[[SUB:1]] $-$ $\\Delta$H[[SUB:2]] $-$ $\\Delta$H[[SUB:3]]",
      "$\\Delta$H[[SUB:soln]] = $\\Delta$H[[SUB:3]] $-$ $\\Delta$H[[SUB:1]] $-$ $\\Delta$H[[SUB:2]]"
    ],
    1,
    "AIPMT 2003 · Reactions Related To Enthalpies And Hesss Law",
    "For ideal solution,\n\n$\\Delta$H[[SUB:soln]] = $\\Delta$H[[SUB:1]] + $\\Delta$H[[SUB:2]] + $\\Delta$H[[SUB:3]]"
  ],
  [
    "For which one of the following equations is $\\Delta$H[[SUP:o]][[SUB:react]] equal to $\\Delta$H[[SUP:o]][[SUB:f]] for the product ?",
    [
      "Xe[[SUB:(g)]] + 2F[[SUB:2(g)]] $\\rightarrow$ XeF[[SUB:4(g)]]",
      "2CO[[SUB:(g)]] + O[[SUB:2(g)]] $\\rightarrow$ 2CO[[SUB:2(g)]]",
      "N[[SUB:2(g)]] + O[[SUB:3(g)]] $\\rightarrow$ N[[SUB:2]]O[[SUB:3(g)]]",
      "CH[[SUB:4(g)]] + 2Cl[[SUB:2(g)]] $\\rightarrow$ CH[[SUB:2]]Cl[[SUB:2(l)]] + 2HCl[[SUB:(g)]]"
    ],
    1,
    "AIPMT 2003 · Reactions Related To Enthalpies And Hesss Law",
    "Heat of formation, $\\Delta$H[[SUP:o]][[SUB:f]]\nof a substance is the\namount of heat absorbed or released when one\nmole of this substance is formed directly from its\nconstituent elements.\n\nIn option (a), one mole of XeF[[SUB:4]] is formed from\nits constituent elements i.e., Xe and F[[SUB:2]] thus, the\nequation has equal value of $\\Delta$H[[SUP:o]][[SUB:r]] and $\\Delta$H[[SUP:o]][[SUB:f]]\n.\n\nIn\noption (b), the constituent atoms should be carbon\nand oxygen only but the reactant used is CO thus,\n\n$\\Delta$H[[SUP:o]][[SUB:r]] $\\neq$ $\\Delta$H[[SUP:o]][[SUB:f]]\n\nIn option (c), the reactant used is O[[SUB:3]] which is again\nnot in its element form thus,\n\n$\\Delta$H[[SUP:o]][[SUB:r]] $\\neq$ $\\Delta$H[[SUP:o]][[SUB:f]]\n\nIn option (d), two products are formed thus\n\n$\\Delta$H[[SUP:o]][[SUB:r]] $\\neq$ $\\Delta$H[[SUP:o]][[SUB:f]]"
  ],
  [
    "The molar heat capacity of water at constant pressure, C, is 75 J K[[SUP:$-$1]] mol[[SUP:$-$1]]. When 1.0 kJ of heat is supplied to 100 g of water which is free to expand, the increase in temperature of water is",
    [
      "1.2 K",
      "2.4 K",
      "4.8 K",
      "6.6 K"
    ],
    2,
    "AIPMT 2003 · Fundamentals Of Thermodynamics",
    "As we know, q = nC$\\Delta$T\n\nq = 1.0 kJ = 1000 J\n\nC = 75 JK[[SUP:–1]] mol[[SUP:–1]]\n\nm = 100 g ⇒ Number of moles = $\\frac{100}{18}$ g mol[[SUP:–1]]\n\n1000 = $\\frac{100}{18}$ $\\times$ 75 $\\times$ $\\Delta$T\n\n$\\Rightarrow$ $\\Delta$T = $\\frac{10\\times 18}{75}$ K\n\n$\\Rightarrow$ $\\Delta$T = 2.4 K"
  ],
  [
    "Unit of entropy is",
    [
      "J K[[SUP:$-$1]] mol[[SUP:$-$1]]",
      "J mol[[SUP:$-$1]]",
      "J[[SUP:$-$1]] K[[SUP:$-$1]] mol[[SUP:$-$1]]",
      "J K mol[[SUP:$-$1]]"
    ],
    1,
    "AIPMT 2002 · Entropy Free Energy Change And Spontaneity",
    "Entropy is the change in heat per degree.\nThus, its unit is as follows.\n\nEntropy = $\\frac{Jmol^{-1}}{K}$ = J mol[[SUP:-1]] K[[SUP:-1]]"
  ],
  [
    "In a closed insulated container a liquid is stirred with a paddle to increase the temperature which of the following is true ?",
    [
      "$\\Delta$E = W $\\neq$ 0, q = 0",
      "$\\Delta$E = w = q $\\neq$ 0",
      "$\\Delta$E = 0, W = q $\\neq$ 0",
      "W = 0, $\\Delta$E = q $\\neq$ 0."
    ],
    1,
    "AIPMT 2002 · First Law Of Thermodynamics",
    "When in a closed insulated container, a liquid\nis stirred, it increases the temperature of liquid thus\nit started behaving as adiabatic process resulting\nno change in heat and only temperature increases.\nTherefore, q = 0 for this process.\n\nAlso, $\\Delta$E = q + W\n\n$\\Delta$E = W (As, q = 0)\n\nAs, there is rise in temperature thus, there must be\nchange in internal energy, i.e., $\\Delta$E = W ≠ 0."
  ],
  [
    "Heat of combustion $\\Delta$H[[SUP:o]] for C[[SUB:(s)]], H[[SUB:2(g)]] and CH[[SUB:4(g)]] are $-$ 94, $-$ 68 and $-$213 kcal/mol, then $\\Delta$H[[SUP:o]] for C[[SUB:(s)]] + 2H[[SUB:2(g)]] $\\rightarrow$ CH[[SUB:4(g)]] is",
    [
      "$-$17 kcal",
      "$-$111 kcal",
      "$-$170 kcal",
      "$-$85 kcal"
    ],
    1,
    "AIPMT 2002 · Reactions Related To Enthalpies And Hesss Law",
    "C[[SUB:(s)]] + 2H[[SUB:2(g)]] $\\rightarrow$ CH[[SUB:4(g)]], $\\Delta$H[[SUP:o]] = ?\n\nC[[SUB:(s)]]\n+ O[[SUB:2]][[SUB:(g)]] → CO[[SUB:2(g)]], $\\Delta$H = – 94 kcal/mol ....(1)\n\nH[[SUB:2(g)]] + $\\frac{1}{2}$O[[SUB:2]][[SUB:(g)]] $\\rightarrow$ H[[SUB:2]]O[[SUB:(g)]], $\\Delta$H = – 68 kcal/mol ....(2)\n\nCH[[SUB:4]][[SUB:(g)]]\n+ 2O[[SUB:2]][[SUB:(g)]] $\\rightarrow$ CO[[SUB:2(g)]] + 2H[[SUB:2]]O[[SUB:(l)]], $\\Delta$H = – 213 kcal/mol ....(3)\n\nPerforming (1) + 2 × (2) – (3)\n\n$\\Delta$H[[SUP:o]] = [– 94 – 2(68)] – (–213) kcal/mol\n\n= [– 94 – 136] + 213 k cal/mol\n\n= – 230 + 213 = – 17 kcal/mol"
  ],
  [
    "2 mole of ideal gas at 27[[SUP:o]]C temperature is expanded reversibly from 2 lit. to 20 lit. Find entropy change. (R = 2 cal/mol K)",
    [
      "92.1",
      "0",
      "4",
      "9.2"
    ],
    4,
    "AIPMT 2002 · Second Law Of Thermodynamics",
    "For isothermal reversible expansion\n\nw = q = nRT $\\times$ 2.303 $\\log \\frac{v_{2}}{v_{1}}$\n\n= 2RT $\\times$ 2.303 $\\log \\frac{20}{2}$\n\n= 2 × 2 × T × 2.303 × 1 = 9.2 T\n\nEntropy change, $\\Delta$S = $\\frac{q}{T}$ = $\\frac{9.2T}{T}$ = 9.2 cal/mol K"
  ],
  [
    "Change in enthalpy for reaction,\n\n2H[[SUB:2]]O[[SUB:2(l)]] $\\rightarrow$ 2H[[SUB:2]]O[[SUB:(l)]] + O[[SUB:2(g)]]\n\nif heat of formation of H[[SUB:2]]O[[SUB:2(l)]] and H[[SUB:2]]O[[SUB:(l)]] are $-$188 and - 286 kJ/mol respectively, is",
    [
      "$-$ 196 kJ/mol",
      "+ 196 kJ/mol",
      "+948 kJ/mol",
      "$-$ 948 kJ/mol"
    ],
    1,
    "AIPMT 2001 · Reactions Related To Enthalpies And Hesss Law",
    "2H[[SUB:2]]O[[SUB:2(l)]] $\\rightarrow$ 2H[[SUB:2]]O[[SUB:(l)]] + O[[SUB:2(g)]], $\\Delta$H[[SUB:r]] = ?\n\nH[[SUB:2(g)]]\n+ O[[SUB:2(g)]] → H[[SUB:2]]O[[SUB:2(l)]],\n$\\Delta$H = – 188 kJ mol ...(1)\n\nH[[SUB:2(g)]]\n+ $\\frac{1}{2}$O[[SUB:2(g)]] → H[[SUB:2]]O[[SUB:(l)]],\n$\\Delta$H = –286 kJ/mol ....(2)\n\n(1) - (2)\n\nH[[SUB:2]]O[[SUB:2(l)]] → H[[SUB:2]]O[[SUB:(l)]]\n+\n$\\frac{1}{2}$O[[SUB:2(g)]]\n\n$\\Delta$H = –286 – (– 188) = –98 kJ mol[[SUP:–1]]\n\nMultiplying this equation by 2 we get the required\nequation\n\n2H[[SUB:2]]O[[SUB:2(l)]] → 2H[[SUB:2]]O[[SUB:(l)]]\n+ O[[SUB:2(g)]]\n\n$\\Delta$H = 2 (– 98) kJ/mol\n= – 196 kJ/mol"
  ],
  [
    "When 1 mol of gas is heated at constant volume temperature is raised from 298 to 308 K. Heat supplied to the gas is 500 J. Then which statement is correct ?",
    [
      "q = w = 500 J, $\\Delta$E = 0",
      "q = $\\Delta$E = 500 J, w = 0",
      "q = $-$w = 500 J, $\\Delta$E = 0",
      "$\\Delta$E = 0, q = w = $-$ 500 J"
    ],
    2,
    "AIPMT 2001 · First Law Of Thermodynamics",
    "As, $\\Delta$E = q + W\n\nAlso, W = – p$\\Delta$V\n\nAs $\\Delta$V = 0\n\nSo, W = 0\n\n$\\Rightarrow$ $\\Delta$E = q\n\nNow, q = 500 J\n\nThus, $\\Delta$E = q = 500 J"
  ],
  [
    "Enthalpy of CH[[SUB:4]] + $\\frac{1}{2}$ O[[SUB:2]] $\\rightarrow$ CH[[SUB:3]]OH is negative. If enthalpy of combustion of CH[[SUB:4]] and CH[[SUB:3]]OH are x and y respectively. Then which relation is correct?",
    [
      "x > y",
      "x < y",
      "x = y",
      "x ≥ y"
    ],
    2,
    "AIPMT 2001 · Reactions Related To Enthalpies And Hesss Law",
    "CH[[SUB:4]] + $\\frac{1}{2}$ O[[SUB:2]] $\\rightarrow$ CH[[SUB:3]]OH\n\nGiven that for this reaction, $\\Delta$H[[SUB:r]] = -ve\n\nCH[[SUB:4]] + 2O[[SUB:2]] → CO[[SUB:2]] + 2H[[SUB:2]]O,    $\\Delta$H = x ....(1)\n\nCH[[SUB:3]]OH + $\\frac{3}{2}$\nO[[SUB:2]] → CO[[SUB:2]] + 2H[[SUB:2]]O,    $\\Delta$H = y ....(2)\n\nEqn. (1) – Eqn. (2)\n\nCH[[SUB:4]] + $\\frac{1}{2}$ O[[SUB:2]] $\\rightarrow$ CH[[SUB:3]]OH\n\n$\\Delta$H[[SUB:r]] = x - y = -ve\n\n$\\therefore$ x < y"
  ],
  [
    "2Zn + O[[SUB:2]] $\\rightarrow$ 2ZnO;  $\\Delta$G[[SUP:o]] = $-$ 616 J\n\n2Zn + S[[SUB:2]] $\\rightarrow$ 2ZnS;  $\\Delta$G[[SUP:o]] = $-$ 293 J\n\nS[[SUB:2]] + 2O[[SUB:2]] $\\rightarrow$ 2SO[[SUB:2]];   $\\Delta$G[[SUP:o]] = $-$408 J\n\n$\\Delta$G[[SUP:o]] for the following reaction\n\n2ZnS + 3O[[SUB:2]] $\\rightarrow$  2ZnO + 2SO[[SUB:2]] is",
    [
      "$-$ 731 J",
      "$-$ 1317 J",
      "$-$ 501 J",
      "+ 731 J"
    ],
    1,
    "AIPMT 2000 · Entropy Free Energy Change And Spontaneity",
    "2Zn + O[[SUB:2]] $\\rightarrow$ 2ZnO;  $\\Delta$G[[SUP:o]] = $-$ 616 J ....(1)\n\n2ZnS $\\rightarrow$ 2Zn + S[[SUB:2]];  $\\Delta$G[[SUP:o]] = $+$ 293 J.....(2)\n\nS[[SUB:2]] + 2O[[SUB:2]] $\\rightarrow$ 2SO[[SUB:2]];   $\\Delta$G[[SUP:o]] = $-$408 J .....(3)\n\n$\\Delta$G[[SUP:o]] for the reaction can be obtained by adding (1), (2) and (3)\n\n$\\therefore$ $\\Delta$G[[SUP:o]] = 293 - 616 - 408 = -731 J"
  ],
  [
    "The entropy change in the fusion of one mole of a\nsolid melting at 27[[SUP:o]]C (latent heat of fusion is 2930 J\nmol[[SUP:–1]]) is :",
    [
      "9.77 J/mol-K",
      "10.77 J/mol-K",
      "9.07 J/mol-K",
      "0.977 J/mol-K"
    ],
    1,
    "AIPMT 2000 · Fundamentals Of Thermodynamics",
    "$\\Delta S=\\frac{\\Delta H}{T}$\n\n= $\\frac{2930}{300}$\n\n= 9.77 J/mol-K"
  ],
  [
    "For the reaction,\n\nC[[SUB:2]]H[[SUB:5]]OH[[SUB:(l)]] + 3O[[SUB:2(g)]] $\\rightarrow$ 2CO[[SUB:2(g)]] + 3H[[SUB:2]]O[[SUB:(l)]]\n\nwhich one is true",
    [
      "$\\Delta$H = $\\Delta$E $-$RT",
      "$\\Delta$H = $\\Delta$E + RT",
      "$\\Delta$H = $\\Delta$E + 2RT",
      "$\\Delta$H = $\\Delta$E $-$ 2RT"
    ],
    1,
    "AIPMT 2000 · Reactions Related To Enthalpies And Hesss Law",
    "As we know, $\\Delta$H = $\\Delta$E + $\\Delta$n[[SUB:g]] RT\n\nNow, $\\Delta$n[[SUB:g]] = Number of gaseous moles of products\n– number of gaseous moles of reactions\n\n= 2 – 3 = – 1\n\n$\\Rightarrow$ $\\Delta$H = $\\Delta$E + (–1) RT\n\n$\\Delta$H = $\\Delta$E – RT"
  ],
  [
    "In an endothermic reaction, the value of $\\Delta H$ is",
    [
      "zero",
      "positive",
      "negative",
      "constant"
    ],
    2,
    "AIPMT 1999 · Reactions Related To Enthalpies And Hesss Law",
    "In an endothermic reaction heat is absorbed, so the enthalpy of the products is greater than that of the reactants.\n$\\Delta _{r}H=\\sum H_{\\text{products}}-\\sum H_{\\text{reactants}}>0$, i.e. $\\Delta H$ is positive."
  ],
  [
    "In the reaction\n$\\mathrm{S}(\\mathrm{s})+\\frac{3}{2}\\mathrm{O}_{2}(\\mathrm{g})\\longrightarrow \\mathrm{SO}_{3}(\\mathrm{g})+2x\\ \\mathrm{kcal}$\nand $\\mathrm{SO}_{2}(\\mathrm{g})+\\frac{1}{2}\\mathrm{O}_{2}(\\mathrm{g})\\longrightarrow \\mathrm{SO}_{3}(\\mathrm{s})+y\\ \\mathrm{kcal}$\nthe heat of formation of $\\mathrm{SO}_{2}$ is",
    [
      "$(x+y)$",
      "$(x-y)$",
      "$(2x+y)$",
      "$(2x-y)$"
    ],
    4,
    "AIPMT 1999 · Reactions Related To Enthalpies And Hesss Law",
    "(i) $\\mathrm{S}+\\frac{3}{2}\\mathrm{O}_{2}\\rightarrow \\mathrm{SO}_{3}$, heat evolved $=2x\\ \\mathrm{kcal}$\n(ii) $\\mathrm{SO}_{2}+\\frac{1}{2}\\mathrm{O}_{2}\\rightarrow \\mathrm{SO}_{3}$, heat evolved $=y\\ \\mathrm{kcal}$\nSubtracting (ii) from (i) (Hess's law): $\\mathrm{S}+\\mathrm{O}_{2}\\rightarrow \\mathrm{SO}_{2}$, heat evolved $=(2x-y)\\ \\mathrm{kcal}$\nSo the heat of formation of $\\mathrm{SO}_{2}$ is $(2x-y)$ kcal (taking $\\mathrm{SO}_{3}$ in the same state in both equations)."
  ],
  [
    "Identify the correct statement regarding entropy.",
    [
      "At absolute zero temperature, entropy of a perfectly crystalline substance is taken to be zero",
      "At absolute zero of temperature the entropy of a perfectly crystalline substance is +ve",
      "At absolute zero of temperature the entropy of all crystalline substance is to be zero",
      "At $0^{\\circ }\\mathrm{C}$, the entropy of a perfectly crystalline substance is taken to be zero"
    ],
    1,
    "AIPMT 1998 · Entropy Free Energy Change And Spontaneity",
    "Third law of thermodynamics: the entropy of a perfectly crystalline substance at absolute zero ($0\\ \\mathrm{K}$) is taken as zero.\n(b) contradicts this; (c) is wrong because imperfect crystals keep some residual entropy at $0\\ \\mathrm{K}$; (d) is wrong because $0^{\\circ }\\mathrm{C}=273\\ \\mathrm{K}$, not absolute zero."
  ],
  [
    "One mole of an ideal gas at $300\\ \\mathrm{K}$ is expanded isothermally from an initial volume of $1\\ \\mathrm{L}$ to $10\\ \\mathrm{L}$. The $\\Delta E$ for this process is ($R=2\\ \\mathrm{cal}\\ \\mathrm{mol}^{-1}\\ \\mathrm{K}^{-1}$)",
    [
      "$163.7\\ \\mathrm{cal}$",
      "zero",
      "$1381.1\\ \\mathrm{cal}$",
      "$9\\ \\mathrm{L}\\ \\mathrm{atm}$"
    ],
    2,
    "AIPMT 1998 · First Law Of Thermodynamics",
    "The internal energy of an ideal gas depends only on its temperature: $\\Delta E=nC_{V}\\Delta T$.\nFor an isothermal process $\\Delta T=0$, so $\\Delta E=0$.\n(The heat absorbed, $q=-w=2.303\\ nRT\\log \\frac{V_{2}}{V_{1}}\\approx 1382\\ \\mathrm{cal}$, is not $\\Delta E$.)"
  ],
  [
    "Given that $\\mathrm{C}+\\mathrm{O}_{2}\\rightarrow \\mathrm{CO}_{2}$, $\\Delta H^{\\circ }=-x\\ \\mathrm{kJ}$\n$2\\mathrm{CO}+\\mathrm{O}_{2}\\rightarrow 2\\mathrm{CO}_{2}$, $\\Delta H^{\\circ }=-y\\ \\mathrm{kJ}$\nThe enthalpy of formation of carbon monoxide will be",
    [
      "$\\frac{y-2x}{2}$",
      "$2x-y$",
      "$y-2x$",
      "$\\frac{2x-y}{2}$"
    ],
    1,
    "AIPMT 1997 · Reactions Related To Enthalpies And Hesss Law",
    "Required reaction: $\\mathrm{C}+\\frac{1}{2}\\mathrm{O}_{2}\\rightarrow \\mathrm{CO}$\nBy Hess's law it is the first given reaction minus half of the second: $\\mathrm{C}+\\mathrm{O}_{2}-\\mathrm{CO}-\\frac{1}{2}\\mathrm{O}_{2}\\rightarrow \\mathrm{CO}_{2}-\\mathrm{CO}_{2}$, i.e. $\\mathrm{C}+\\frac{1}{2}\\mathrm{O}_{2}\\rightarrow \\mathrm{CO}$.\n$\\Delta _{f}H(\\mathrm{CO})=-x-(-\\frac{y}{2})=\\frac{y-2x}{2}\\ \\mathrm{kJ}$"
  ],
  [
    "Which of the following is the correct equation?",
    [
      "$\\Delta U=\\Delta W+\\Delta Q$",
      "$\\Delta U=\\Delta Q-W$",
      "$\\Delta W=\\Delta U+\\Delta Q$",
      "None of these"
    ],
    2,
    "AIPMT 1996 · First Law Of Thermodynamics",
    "First law of thermodynamics: heat $Q$ supplied to a system is used partly to raise its internal energy and partly to do work $W$ on the surroundings, $Q=\\Delta U+W$.\nSo $\\Delta U=Q-W$, where $W$ is the work done by the system; this is option 2.\n(With the IUPAC convention used in NCERT, $w$ = work done on the system and the same law is written $\\Delta U=q+w$; see flag.)"
  ],
  [
    "If enthalpies of formation for $\\mathrm{C}_{2}\\mathrm{H}_{4(\\mathrm{g})}$, $\\mathrm{CO}_{2(\\mathrm{g})}$ and $\\mathrm{H}_{2}\\mathrm{O}_{(\\mathrm{l})}$ at $25^{\\circ }\\mathrm{C}$ and 1 atm pressure are 52, $-394$ and $-286\\ \\mathrm{kJ}/\\mathrm{mol}$ respectively, then enthalpy of combustion of $\\mathrm{C}_{2}\\mathrm{H}_{4(\\mathrm{g})}$ will be",
    [
      "$+141.2\\ \\mathrm{kJ}/\\mathrm{mol}$",
      "$+1412\\ \\mathrm{kJ}/\\mathrm{mol}$",
      "$-141.2\\ \\mathrm{kJ}/\\mathrm{mol}$",
      "$-1412\\ \\mathrm{kJ}/\\mathrm{mol}$"
    ],
    4,
    "AIPMT 1995 · Reactions Related To Enthalpies And Hesss Law",
    "$\\mathrm{C}_{2}\\mathrm{H}_{4}(\\mathrm{g})+3\\mathrm{O}_{2}(\\mathrm{g})\\rightarrow 2\\mathrm{CO}_{2}(\\mathrm{g})+2\\mathrm{H}_{2}\\mathrm{O}(\\mathrm{l})$\n$\\Delta _{c}H=\\sum \\Delta _{f}H(\\text{products})-\\sum \\Delta _{f}H(\\text{reactants})$\n$=[2(-394)+2(-286)]-[52+3(0)]$\n$=-788-572-52=-1412\\ \\mathrm{kJ}/\\mathrm{mol}$"
  ],
  [
    "For a reaction to occur spontaneously",
    [
      "$\\Delta H$ must be negative",
      "$\\Delta S$ must be negative",
      "$(\\Delta H-T\\Delta S)$ must be negative",
      "$(\\Delta H+T\\Delta S)$ must be negative."
    ],
    3,
    "AIPMT 1995 · Entropy Free Energy Change And Spontaneity",
    "At constant temperature and pressure a process is spontaneous when the Gibbs energy decreases: $\\Delta G=\\Delta H-T\\Delta S<0$.\nA negative $\\Delta H$ alone is not enough (an endothermic change such as the melting of ice above $0^{\\circ }\\mathrm{C}$ is spontaneous), and a negative $\\Delta S$ opposes spontaneity."
  ],
  [
    "During isothermal expansion of an ideal gas, its",
    [
      "internal energy increases",
      "enthalpy decreases",
      "enthalpy remains unaffected",
      "enthalpy reduces to zero."
    ],
    3,
    "AIPMT 1994 · First Law Of Thermodynamics",
    "The internal energy of an ideal gas depends only on its temperature, so in an isothermal process $\\Delta U=0$.\n$\\Delta H=\\Delta U+\\Delta (PV)=\\Delta U+nR\\Delta T=0+0=0$\nSo the enthalpy remains unchanged; it is the change in enthalpy, not the enthalpy itself, that is zero."
  ],
  [
    "Following reaction occurring in an automobile\n$2\\mathrm{C}_{8}\\mathrm{H}_{18(\\mathrm{g})}+25\\mathrm{O}_{2(\\mathrm{g})}\\rightarrow 16\\mathrm{CO}_{2(\\mathrm{g})}+18\\mathrm{H}_{2}\\mathrm{O}_{(\\mathrm{g})}$\nThe sign of $\\Delta H$, $\\Delta S$ and $\\Delta G$ would be",
    [
      "$-,+,+$",
      "$+,+,-$",
      "$+,-,+$",
      "$-,+,-$"
    ],
    4,
    "AIPMT 1994 · Entropy Free Energy Change And Spontaneity",
    "Combustion of octane releases heat, so $\\Delta H$ is negative.\nMoles of gas: $2+25=27$ on the left and $16+18=34$ on the right, so $\\Delta n_{g}=+7$ and $\\Delta S$ is positive.\nWith $\\Delta H<0$ and $\\Delta S>0$, $\\Delta G=\\Delta H-T\\Delta S$ is negative at every temperature (spontaneous)."
  ],
  [
    "During isothermal expansion of an ideal gas, its",
    [
      "internal energy increases",
      "enthalpy decreases",
      "enthalpy remains unaffected",
      "enthalpy reduces to zero."
    ],
    3,
    "AIPMT 1991 · First Law Of Thermodynamics",
    "The internal energy of an ideal gas depends only on its temperature, so in an isothermal process $\\Delta U=0$.\n$\\Delta H=\\Delta U+\\Delta (PV)=\\Delta U+nR\\Delta T=0+0=0$\nSo the enthalpy remains unchanged; it is the change in enthalpy, not the enthalpy itself, that is zero."
  ],
  [
    "For the reaction $\\mathrm{N}_{2}+3\\mathrm{H}_{2}\\rightleftharpoons 2\\mathrm{NH}_{3}$, $\\Delta H=?$",
    [
      "$\\Delta E+2RT$",
      "$\\Delta E-2RT$",
      "$\\Delta H=RT$",
      "$\\Delta E-RT$"
    ],
    2,
    "AIPMT 1991 · First Law Of Thermodynamics",
    "For a gaseous reaction, $\\Delta H=\\Delta E+\\Delta n_{g}RT$.\n$\\Delta n_{g}=2-(1+3)=-2$\n$\\Delta H=\\Delta E-2RT$"
  ],
  [
    "If $\\Delta H$ is the change in enthalpy and $\\Delta E$, the change in internal energy accompanying a gaseous reaction, then",
    [
      "$\\Delta H$ is always greater than $\\Delta E$",
      "$\\Delta H<\\Delta E$ only if the number of moles of the products is greater than the number of moles of the reactants",
      "$\\Delta H$ is always less than $\\Delta E$",
      "$\\Delta H<\\Delta E$ only if the number of moles of products is less than the number of moles of the reactants."
    ],
    4,
    "AIPMT 1990 · First Law Of Thermodynamics",
    "$\\Delta H=\\Delta E+\\Delta n_{g}RT$, where $\\Delta n_{g}$ = moles of gaseous products − moles of gaseous reactants.\n$\\Delta H<\\Delta E$ only when $\\Delta n_{g}<0$, i.e. when the products have fewer moles than the reactants.\nWhen $\\Delta n_{g}>0$, $\\Delta H>\\Delta E$, and when $\\Delta n_{g}=0$, $\\Delta H=\\Delta E$; so neither \"always greater\" nor \"always less\" is true."
  ],
  [
    "The correct thermodynamic conditions for the spontaneous reaction at all temperatures is",
    [
      "$\\Delta$H < 0 and $\\Delta$S > 0",
      "$\\Delta$H < 0 and $\\Delta$S < 0",
      "$\\Delta$H < 0 and $\\Delta$S = 0",
      "$\\Delta$H > 0 and $\\Delta$S < 0"
    ],
    1,
    "NEET 2016 Phase 1 · Entropy Free Energy Change And Spontaneity",
    "$\\Delta G=\\Delta H-T\\Delta S$\n\nIf $\\Delta$H < 0 and $\\Delta$S > 0\n\n   $\\Delta G=(-ve)-T(+ve)$\n\nthen at all temperatures, $\\Delta G$ = -ve, spontaneous reaction.\n\nIf $\\Delta$H < 0 and $\\Delta$S = 0\n\n   $\\Delta G=(-ve)-T(0)$\n\nthen at all temperatures, $\\Delta G$ = -ve at all temperatures."
  ]
];

export const chem06Pyqs: Question[] = buildChapterPyqs('chem-ch6', RAW_PYQS);
