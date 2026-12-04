import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Given below are certain reactions. Identify the reaction for which $K_{P}\\neq K_{C}$.",
    [
      "$\\mathrm{H}_{2}\\mathrm{O}(\\mathrm{g})+\\mathrm{CO}(\\mathrm{g})\\rightleftharpoons \\mathrm{H}_{2}(\\ \\mathrm{g})+\\mathrm{CO}_{2}(\\ \\mathrm{g})$",
      "$\\mathrm{N}_{2}(\\ \\mathrm{g})+3\\mathrm{H}_{2}(\\ \\mathrm{g})\\rightleftharpoons 2\\mathrm{NH}_{3}(\\ \\mathrm{g})$",
      "$\\mathrm{H}_{2}(\\ \\mathrm{g})+\\mathrm{I}_{2}(\\ \\mathrm{g})\\rightleftharpoons 2\\mathrm{HI}(\\mathrm{g})$",
      "$\\mathrm{N}_{2}(\\ \\mathrm{g})+\\mathrm{O}_{2}(\\ \\mathrm{g})\\rightleftharpoons 2\\mathrm{NO}(\\mathrm{g})$"
    ],
    2,
    "NEET 2026 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "$\\mathrm{K}_{\\mathrm{P}}=\\mathrm{K}_{\\mathrm{C}}(\\mathrm{RT})^{\\Delta \\mathrm{n}_{\\mathrm{g}}}$\n$\\text{ For }\\mathrm{K}_{\\mathrm{P}}=\\mathrm{K}_{\\mathrm{C}}(\\Delta \\mathrm{n}_{\\mathrm{g}}=0)$\n$\\mathrm{K}_{\\mathrm{P}}\\neq \\mathrm{K}_{\\mathrm{C}}(\\Delta \\mathrm{n}_{\\mathrm{g}}\\neq 0)$\n\n$(1)\\ \\ \\mathrm{H}_{2}\\mathrm{O}(\\ \\mathrm{g})+\\mathrm{CO}(\\ \\mathrm{g})\\rightleftharpoons \\mathrm{H}_{2}(\\ \\mathrm{g})+\\mathrm{CO}_{2}(\\ \\mathrm{g})$\n$\\ \\Delta \\mathrm{n}_{\\mathrm{g}}=0(\\ \\mathrm{K}_{\\mathrm{P}}=\\mathrm{K}_{\\mathrm{C}})$\n\n$(2)\\ \\ \\mathrm{N}_{2}(\\ \\mathrm{g})+3\\mathrm{H}_{2}(\\ \\mathrm{g})\\rightleftharpoons 2\\mathrm{NH}_{3}(\\ \\mathrm{g})$\n$\\ \\Delta \\mathrm{n}_{\\mathrm{g}}=-2(\\ \\mathrm{K}_{\\mathrm{P}}\\neq \\mathrm{K}_{\\mathrm{C}})$\n\n$(3)\\ \\ \\mathrm{H}_{2}(\\ \\mathrm{g})+\\mathrm{I}_{2}(\\ \\mathrm{g})\\rightleftharpoons 2\\mathrm{HI}(\\ \\mathrm{g})$\n$\\ \\Delta \\mathrm{n}_{\\mathrm{g}}=0(\\ \\mathrm{K}_{\\mathrm{P}}=\\mathrm{K}_{\\mathrm{C}})$\n\n$(4)\\ \\ \\mathrm{N}_{2}(\\ \\mathrm{g})+\\mathrm{O}_{2}(\\ \\mathrm{g})\\rightleftharpoons 2\\mathrm{NO}(\\ \\mathrm{g})$\n$\\ \\Delta \\mathrm{n}_{\\mathrm{g}}=0(\\ \\mathrm{K}_{\\mathrm{P}}=\\mathrm{Kc})$"
  ],
  [
    "For the reaction $\\mathrm{A}(\\mathrm{g})\\rightleftharpoons 2\\ \\mathrm{B}(\\ \\mathrm{g})$, the backward reaction rate constant is higher than the forward reaction rate constant by a factor of 2500 , at 1000 K.\n[Given : $\\mathrm{R}=0.0831\\ \\mathrm{L}\\ \\mathrm{atm}\\ \\mathrm{mol}^{-1}\\ \\mathrm{K}^{-1}$ ]\n$K_{p}$ for the reaction at $1000K$ is",
    [
      "0.033",
      "0.021",
      "83.1",
      "$2.077\\times 10^{5}$"
    ],
    1,
    "NEET 2025 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "Calculate $K_{C}$:\nThe equilibrium constant in terms of concentrations ($K_{C}$) is given by the ratio of the forward reaction rate constant ($k_{f}$) to the backward reaction rate constant ($k_{b}$):\n$K_{C}=\\frac{k_{f}}{k_{b}}=\\frac{1}{2500}$\nConvert $K_{C}$ to $K_{P}$:\nTo convert the concentration equilibrium constant ($K_{C}$) to the pressure equilibrium constant ($K_{P}$), use the following relation:\n$K_{P}=K_{C}(RT)^{\\Delta n_{g}}$\nwhere:\n$R=0.0831\\ \\mathrm{L}\\ \\mathrm{atm}\\ \\mathrm{mol}^{-1}\\ \\mathrm{K}^{-1}$\n$T=1000\\ \\mathrm{K}$\n$\\Delta n_{g}=2-1=1$ (change in the number of moles of gas, $\\Delta n_{g}$, from reactants to products)\nSubstituting these values in, we get:\n$K_{P}=\\frac{1}{2500}\\times 0.0831\\times 1000$\nCalculate $K_{P}$:\nSolving the above expression gives:\n$K_{P}=0.033$\nTherefore, the equilibrium constant $K_{P}$ for the reaction at 1000 K is 0.033."
  ],
  [
    "Higher yield of NO in $\\mathrm{N}_{2}(\\ \\mathrm{g})+\\mathrm{O}_{2}(\\ \\mathrm{g})\\rightleftharpoons 2\\mathrm{NO}(\\mathrm{g})$ can be obtained at $[\\Delta \\mathrm{H}$ of the reaction $\\ =+180.7\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}]$\nA. Higher temperature\nB. Lower temperature\nC. Higher concentration of $\\mathrm{N}_{2}$\nD. Higher concentration of $\\mathrm{O}_{2}$\nChoose the correct answer from the options given below :",
    [
      "B, C, D only",
      "A, C, D only",
      "A, D only",
      "B, C only"
    ],
    2,
    "NEET 2025 · Le Chateliers Principle And Factors Affecting Chemical Equilibrium",
    "Yield of the product generally depends on\n$\\cdot$ Temperature\n$\\cdot$ Concentration of reactant(s) and product(s)\n$\\cdot$ Pressure\nAs this is an endothermic reaction ( $\\Delta \\mathrm{H}=+180.7\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$ ), so, increase in temperature will shift equilibrium in forward direction to increase yield of NO.\nIncrease in concentration of reactants ( $\\mathrm{N}_{2}$ and $\\mathrm{O}_{2}$ ) also shifts the equilibrium in forward direction and increase the yield of NO.\nHence, (A), (C) and (D) only will increase yield of NO."
  ],
  [
    "At a given temperature and pressure, the equilibrium constant values for the equilibria are given below:\n\n$3\\ \\mathrm{A}_{2}+\\mathrm{B}_{2}\\rightleftharpoons 2\\ \\mathrm{A}_{3}\\ \\mathrm{B},\\ \\mathrm{K}_{1}$\n$\\ \\mathrm{A}_{3}\\ \\mathrm{B}\\rightleftharpoons \\frac{3}{2}\\ \\mathrm{A}_{2}+\\frac{1}{2}\\ \\mathrm{B}_{2},\\ \\mathrm{K}_{2}$\n\nThe relation between $\\mathrm{K}_{1}$ and $\\mathrm{K}_{2}$ is :",
    [
      "$\\mathrm{K}_{1}^{2}=2\\ \\mathrm{K}_{2}$",
      "$\\mathrm{K}_{2}=\\frac{\\mathrm{K}_{1}}{2}$",
      "$\\mathrm{K}_{1}=\\frac{1}{\\surd \\mathrm{K}_{2}}$",
      "$\\mathrm{K}_{2}=\\frac{1}{\\surd \\mathrm{K}_{1}}$"
    ],
    4,
    "NEET 2024 (Re-Examination) · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "To find the relationship between $\\mathrm{K}_{1}$ and $\\mathrm{K}_{2}$, let's carefully analyze the given equilibrium reactions and their constants.\nFirst, let's write down the equilibrium reactions clearly:\nReaction 1: $3\\ \\mathrm{A}_{2}+\\ \\mathrm{B}_{2}\\rightleftharpoons 2\\ \\mathrm{A}_{3}\\ \\mathrm{B}$ with equilibrium constant $\\mathrm{K}_{1}$.\nReaction 2: $\\ \\mathrm{A}_{3}\\ \\mathrm{B}\\rightleftharpoons \\frac{3}{2}\\ \\mathrm{A}_{2}+\\frac{1}{2}\\ \\mathrm{B}_{2}$ with equilibrium constant $\\mathrm{K}_{2}$.\nNow, understand that $\\mathrm{K}_{2}$ represents the equilibrium constant of the reverse reaction of Reaction 1 but with both sides divided by 2. We need to relate these constants. Here is the step-by-step process:\nWe know Reaction 1 is: $3\\ \\mathrm{A}_{2}+\\ \\mathrm{B}_{2}\\rightleftharpoons 2\\ \\mathrm{A}_{3}\\ \\mathrm{B}$.\nThe equilibrium constant for Reaction 1 is: $\\mathrm{K}_{1}=\\frac{[\\mathrm{A}_{3}\\ \\mathrm{B}]^{2}}{[\\mathrm{A}_{2}]^{3}[\\mathrm{B}_{2}]}$.\nFor Reaction 2: $\\ \\mathrm{A}_{3}\\ \\mathrm{B}\\rightleftharpoons \\frac{3}{2}\\ \\mathrm{A}_{2}+\\frac{1}{2}\\ \\mathrm{B}_{2}$, the equilibrium constant $\\mathrm{K}_{2}$ can be expressed as the equilibrium constant of the reverse of Reaction 1, with adjusted coefficients.\nThe equilibrium constant for the reverse reaction of Reaction 1 would be $\\frac{1}{\\mathrm{K}_{1}}$. Since Reaction 2 includes halving the coefficients, the equilibrium constant should be adjusted by taking the square root:\n$\\mathrm{K}_{2}=(\\frac{1}{\\mathrm{K}_{1}})^{1/2}=\\frac{1}{\\surd \\mathrm{K}_{1}}$.\nTherefore, the relationship between $\\mathrm{K}_{1}$ and $\\mathrm{K}_{2}$ is:\nOption D: $\\mathrm{K}_{2}=\\frac{1}{\\surd \\mathrm{K}_{1}}$."
  ],
  [
    "For the reaction in equilibrium\n$\\mathrm{N}_{2}(\\ \\mathrm{g})+3\\mathrm{H}_{2}(\\ \\mathrm{g})\\rightleftharpoons 2\\mathrm{NH}_{3}(\\ \\mathrm{g}),\\Delta \\mathrm{H}=-\\mathrm{Q}$\nReaction is favoured in forward direction by:",
    [
      "use of catalyst",
      "decreasing concentration of $\\mathrm{N}_{2}$",
      "low pressure, high temperature and high concentration of ammonia",
      "high pressure, low temperature and higher concentration of $\\mathrm{H}_{2}$"
    ],
    4,
    "NEET 2024 (Re-Examination) · Le Chateliers Principle And Factors Affecting Chemical Equilibrium",
    "The given chemical reaction is an example of the synthesis of ammonia, commonly known as the Haber process:\n$\\mathrm{N}_{2}(\\ \\mathrm{g})+3\\mathrm{H}_{2}(\\ \\mathrm{g})\\rightleftharpoons 2\\mathrm{NH}_{3}(\\ \\mathrm{g}),\\Delta \\mathrm{H}=-\\mathrm{Q}$\nThis reaction is exothermic, as indicated by the negative enthalpy change ($\\Delta \\mathrm{H}=-\\mathrm{Q}$). In order to determine which conditions favor the forward reaction, we need to consider Le Chatelier's principle, which states that the system will adjust to counteract any changes imposed upon it.\nLet's analyze each option:\nOption A: Use of catalyst\nA catalyst does not favor the forward or reverse direction of a reaction. It only speeds up the rate at which equilibrium is achieved.\nOption B: Decreasing concentration of $\\mathrm{N}_{2}$\nDecreasing the concentration of $\\mathrm{N}_{2}$ would shift the equilibrium to the left, favoring the reverse reaction to produce more $\\mathrm{N}_{2}$ and $\\mathrm{H}_{2}$.\nOption C: Low pressure, high temperature, and high concentration of ammonia\nLow pressure and high temperature would favor the reverse reaction. Moreover, a high concentration of ammonia would also shift the equilibrium to the left. Thus, this set of conditions does not favor the forward reaction.\nOption D: High pressure, low temperature and higher concentration of $\\mathrm{H}_{2}$\nHigh pressure favors the formation of ammonia because there are fewer moles of gas on the product side (2 moles) as compared to the reactant side (4 moles, i.e., 1 mole of $\\mathrm{N}_{2}$ and 3 moles of $\\mathrm{H}_{2}$). Low temperature favors the exothermic forward reaction. Additionally, a higher concentration of $\\mathrm{H}_{2}$ will shift the equilibrium to the right, forming more ammonia.\nTherefore, the correct answer is:\nOption D: High pressure, low temperature and higher concentration of $\\mathrm{H}_{2}$"
  ],
  [
    "In which of the following equilibria, $\\mathrm{K}_{p}$ and $\\mathrm{K}_{\\mathrm{c}}$ are NOT equal?",
    [
      "$\\mathrm{PCl}_{5(\\ \\mathrm{g})}\\rightleftharpoons \\mathrm{PCl}_{3(\\ \\mathrm{g})}+\\mathrm{Cl}_{2(\\ \\mathrm{g})}$",
      "$\\mathrm{H}_{2(\\ \\mathrm{g})}+\\mathrm{I}_{2(\\ \\mathrm{g})}\\rightleftharpoons 2\\mathrm{HI}_{(\\mathrm{g})}$",
      "$\\mathrm{CO}_{(\\mathrm{g})}+\\mathrm{H}_{2}\\mathrm{O}_{(\\mathrm{g})}\\rightleftharpoons \\mathrm{CO}_{2(\\ \\mathrm{g})}+\\mathrm{H}_{2(\\ \\mathrm{g})}$",
      "$2\\mathrm{BrCl}_{(\\mathrm{g})}\\rightleftharpoons \\mathrm{Br}_{2(\\ \\mathrm{g})}+\\mathrm{Cl}_{2(\\ \\mathrm{g})}$"
    ],
    1,
    "NEET 2024 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "To determine in which of the given equilibria $\\mathrm{K}_{p}$ and $\\mathrm{K}_{\\mathrm{c}}$ are not equal, it's important to understand the relationship between these two equilibrium constants. This relationship is expressed by the equation:\n$\\mathrm{K}_{p}=\\mathrm{K}_{c}(RT)^{\\Delta n}$\nwhere $R$ is the gas constant, $T$ is the temperature in Kelvin, and $\\Delta n$ is the change in the number of moles of gas (number of moles of gaseous products minus number of moles of gaseous reactants).\nIf $\\Delta n=0$, then $\\mathrm{K}_{p}$ and $\\mathrm{K}_{\\mathrm{c}}$ are equal because $(RT)^{0}=1$. However, if $\\Delta n\\neq 0$, the constants will not be the same, and the degree to which they differ will depend on the temperature and the value of $\\Delta n$.\nNow, let's analyze each option:\n\n• Option A: $\\mathrm{PCl}_{5(\\ \\mathrm{g})}\\rightleftharpoons \\mathrm{PCl}_{3(\\ \\mathrm{g})}+\\mathrm{Cl}_{2(\\ \\mathrm{g})}$\n\nReactant side moles = 1, Product side moles = 2; $\\Delta n=2-1=1$.\n\n• Option B: $\\mathrm{H}_{2(\\ \\mathrm{g})}+\\mathrm{I}_{2(\\ \\mathrm{g})}\\rightleftharpoons 2\\mathrm{HI}_{(\\mathrm{g})}$\n\nReactant side moles = 2, Product side moles = 2; $\\Delta n=2-2=0$.\n\n• Option C: $\\mathrm{CO}_{(\\mathrm{g})}+\\mathrm{H}_{2}\\mathrm{O}_{(\\mathrm{g})}\\rightleftharpoons \\mathrm{CO}_{2(\\ \\mathrm{g})}+\\mathrm{H}_{2(\\ \\mathrm{g})}$\n\nReactant side moles = 2, Product side moles = 2; $\\Delta n=2-2=0$.\n\n• Option D: $2\\mathrm{BrCl}_{(\\mathrm{g})}\\rightleftharpoons \\mathrm{Br}_{2(\\ \\mathrm{g})}+\\mathrm{Cl}_{2(\\ \\mathrm{g})}$\n\nReactant side moles = 2, Product side moles = 2; $\\Delta n=2-2=0$.\nFrom this analysis, it is evident that $\\mathrm{K}_{p}$ and $\\mathrm{K}_{\\mathrm{c}}$ are not equal in Option A where $\\Delta n=1$. In all other options, since $\\Delta n=0$, $\\mathrm{K}_{p}$ is equal to $\\mathrm{K}_{\\mathrm{c}}$. Thus, the correct answer is Option A."
  ],
  [
    "For the reaction $2\\ \\mathrm{A}\\rightleftharpoons \\mathrm{B}+\\mathrm{C},\\mathrm{K}_{\\mathrm{c}}=4\\times 10^{-3}$. At a given time, the composition of reaction mixture is:\n$[A]=[B]=[C]=2\\times 10^{-3}\\mathrm{M}\\text{. }$ Then, which of the following is correct?",
    [
      "Reaction is at equilibrium.",
      "Reaction has a tendency to go in forward direction.",
      "Reaction has a tendency to go in backward direction.",
      "Reaction has gone to completion in forward direction."
    ],
    3,
    "NEET 2024 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "To determine which option is correct regarding the reaction state and its direction, we need to calculate the reaction quotient $Q_{c}$ and compare it to the equilibrium constant $K_{c}$. The reaction given is:\n$2\\mathrm{A}\\rightleftharpoons \\mathrm{B}+\\mathrm{C}$\nThe equilibrium constant expression $K_{c}$ for this reaction is:\n$K_{c}=\\frac{[\\mathrm{B}][\\mathrm{C}]}{[\\mathrm{A}]^{2}}$\nGiven that $K_{c}=4\\times 10^{-3}$ and the concentrations of A, B, and C at this time are each $2\\times 10^{-3}$ M, we can substitute these values into the expression for $K_{c}$ to calculate the reaction quotient $Q_{c}$:\n$Q_{c}=\\frac{(2\\times 10^{-3}\\mathrm{M})(2\\times 10^{-3}\\mathrm{M})}{(2\\times 10^{-3}\\mathrm{M})^{2}}$\nSimplifying, we find:\n$Q_{c}=\\frac{4\\times 10^{-6}\\mathrm{M}^{2}}{4\\times 10^{-6}\\mathrm{M}^{2}}=1$\nComparing $Q_{c}$ with $K_{c}$:\n$Q_{c}=1$\n$K_{c}=4\\times 10^{-3}$\nSince $Q_{c}>K_{c}$ (1 > 0.004), the reaction quotient is greater than the equilibrium constant. This indicates that the concentration of products (B and C) is too high relative to the concentration of reactants (A) for the system to be at equilibrium under these conditions.\nThis means that the reaction has a tendency to move in the backward direction to reach equilibrium, reducing the concentration of the products (B and C) and increasing the concentration of the reactant (A). Therefore, the correct answer to the given question is:\nOption C: Reaction has a tendency to go in backward direction."
  ],
  [
    "Consider the following reaction in a sealed vessel at equilibrium with concentrations of $\\mathrm{N}_{2}=3.0\\times 10^{-3}\\mathrm{M},\\mathrm{O}_{2}=4.2\\times 10^{-3}\\mathrm{M}$ and $\\mathrm{NO}=2.8\\times 10^{-3}\\mathrm{M}$.\n$2\\mathrm{NO}_{(\\mathrm{g})}\\rightleftharpoons \\mathrm{N}_{2(\\ \\mathrm{g})}+\\mathrm{O}_{2(\\ \\mathrm{g})}$\nIf $0.1\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$ of $\\mathrm{NO}_{(\\mathrm{g})}$ is taken in a closed vessel, what will be degree of dissociation ($\\alpha$) of $\\mathrm{NO}_{(\\mathrm{g})}$ at equilibrium?",
    [
      "0.00889",
      "0.0889",
      "0.8889",
      "0.717"
    ],
    4,
    "NEET 2024 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "$2\\mathrm{NO}_{(\\mathrm{g})}\\rightleftharpoons \\mathrm{N}_{2(\\ \\mathrm{g})}+\\mathrm{O}_{2(\\ \\mathrm{g})}$\n$\\mathrm{K}_{c}=\\frac{[\\mathrm{N}_{2}][\\mathrm{O}_{2}]}{[\\mathrm{NO}]^{2}}$\n$\\ =\\frac{3\\times 10^{-3}\\times 4.2\\times 10^{-3}}{2.8\\times 10^{-3}\\times 2.8\\times 10^{-3}}$\n$\\ =1.607$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvxcxzk5/2fa440e1-49a3-4a64-96c4-e058a645dceb/cedb0e60-0cf8-11ef-8404-b1bcafd2a6d1/file-1lvxcxzk6.png]]\n\n$\\mathrm{K}_{\\mathrm{c}}=\\frac{0.05\\alpha \\times 0.05\\alpha}{(0.1-0.1\\alpha )^{2}}$\n\n$\\mathrm{K}_{\\mathrm{c}}=\\frac{0.05\\alpha \\times 0.05\\alpha}{0.01(1-\\alpha )^{2}}$\n$1.607=\\frac{(0.05)^{2}\\alpha ^{2}}{0.01(1-\\alpha )^{2}}$\n$\\frac{\\alpha ^{2}}{(1-\\alpha )^{2}}=\\frac{1.607\\times (0.1)^{2}}{(0.05)^{2}}$\n$\\frac{\\alpha}{1-\\alpha}=\\frac{1.27\\times 0.1}{0.05}$\n$\\frac{\\alpha}{1-\\alpha}=2.54$\n$\\alpha =2.54-2.54\\alpha$\n$3.54\\alpha =2.54$\n$\\alpha =\\frac{2.54}{3.54}=0.717$"
  ],
  [
    "K[[SUB:p]] for the following reaction is 3.0 at 1000 K.\nCO[[SUB:2]](g) + C(s) $\\rightleftharpoons$ 2CO(g)\nWhat will be the value of K[[SUB:c]] for the reaction at the same temperature?\n(Given : R = 0.083 L bar K[[SUP:$-$1]] mol[[SUP:$-$1]])",
    [
      "3.6",
      "0.36",
      "3.6 $\\times$ 10[[SUP:$-$2]]",
      "3.6 $\\times$ 10[[SUP:$-$3]]"
    ],
    3,
    "NEET 2022 Phase 2 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "CO[[SUB:2]](g) + C(s) $\\rightleftharpoons$ 2CO(g)\n$\\Delta$n[[SUB:g]] = 2 $-$ 1 = 1\nK[[SUB:p]] = K[[SUB:c]](RT)[[SUP:$\\Delta$n[[SUB:g]]]]\nK[[SUB:p]] = K[[SUB:c]](RT)\n[$\\because$ K[[SUB:p]] = 3]\n$\\mathrm{K}_{\\mathrm{c}}=\\frac{\\mathrm{K}_{\\mathrm{p}}}{\\mathrm{RT}}=\\frac{3}{0.083\\times 1000}$\n= 0.036\n= 3.6 $\\times$ 10[[SUP:$-$2]]"
  ],
  [
    "3O[[SUB:2]](g) $\\rightleftharpoons$ 2O[[SUB:3]](g)\nfor the above reaction at 298 K, K[[SUB:c]] is found to be 3.0 $\\times$ 10[[SUP:$-$59]]. If the concentration of O[[SUB:2]] at equilibrium is 0.040 M then concentration of O[[SUB:3]] in M is",
    [
      "4.38 $\\times$ 10[[SUP:$-$32]]",
      "1.9 $\\times$ 10[[SUP:$-$63]]",
      "2.4 $\\times$ 10[[SUP:31]]",
      "1.2 $\\times$ 10[[SUP:21]]"
    ],
    1,
    "NEET 2022 Phase 1 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "3O[[SUB:2]](g) $\\rightleftharpoons$ 2O[[SUB:3]](g)\n$K_{c}=\\frac{[O_{3}]^{2}}{[O_{2}]^{3}}$\n$[O_{3}]^{2}=K_{c}[O_{2}]^{3}=3\\times 10^{-59}\\times (0.04)^{3}$\n$[O_{3}]^{2}=1.9\\times 10^{-63}=19\\times 10^{-64}$\n$[O_{3}]=4.38\\times 10^{-32}$\nConcentration of O[[SUB:3]] at equilibrium $=4.38\\times 10^{-32}$ M"
  ],
  [
    "Which one of the following conditions will\nfavour maximum formation of the product in\nthe reaction\n\nA[[SUB:2(g)]]\n+ B[[SUB:2(g)]] ⇌ X[[SUB:2(g)]]\n, $\\Delta$[[SUB:r]]H = –X kJ ?",
    [
      "Low temperature and high pressure",
      "Low temperature and low pressure",
      "High temperature and high pressure",
      "High temperature and low pressure"
    ],
    1,
    "NEET 2018 · Le Chateliers Principle And Factors Affecting Chemical Equilibrium",
    "On increasing the pressure and decreasing\nthe temperature, equilibrium will shift in forward\ndirection."
  ],
  [
    "The equilibrium constants of the following are\n\nN[[SUB:2]] + 3H[[SUB:2]] $\\rightleftharpoons$ 2NH[[SUB:3]];     K[[SUB:1]]\n\nN[[SUB:2]] + O[[SUB:2]] $\\rightleftharpoons$ 2NO;     K[[SUB:2]]\n\nH[[SUB:2]] + $\\frac{1}{2}$O[[SUB:2]] $\\rightleftharpoons$\nH[[SUB:2]]O;     K[[SUB:3]]\n\nThe equilibrium constant (K) of the reaction :\n\n2NH[[SUB:3]] + $\\frac{5}{2}$ O[[SUB:2]] $\\rightleftharpoons$ 2NO + 3H[[SUB:2]]O will be",
    [
      "K[[SUB:2]]K[[SUB:3]][[SUP:3]]/K[[SUB:1]]",
      "K[[SUB:2]]K[[SUB:3]]/K[[SUB:1]]",
      "K[[SUB:2]][[SUP:3]]K[[SUB:3]]/K[[SUB:1]]",
      "K[[SUB:1]]K[[SUB:3]][[SUP:3]]/K[[SUB:2]]"
    ],
    1,
    "NEET 2017 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "2NH[[SUB:3]] $\\rightleftharpoons$ N[[SUB:2]] + 3H[[SUB:2]];     $\\frac{1}{K_{1}}$\n\nN[[SUB:2]] + O[[SUB:2]] $\\rightleftharpoons$ 2NO;     K[[SUB:2]]\n\n3H[[SUB:2]] + $\\frac{3}{2}$O[[SUB:2]] $\\rightleftharpoons$\n3H[[SUB:2]]O;     (K[[SUB:3]])[[SUP:3]]\n\nBy adding all equations, we get\n\n2NH[[SUB:3]] + $\\frac{5}{2}$ O[[SUB:2]] $\\rightleftharpoons$ 2NO + 3H[[SUB:2]]O\n\n$\\therefore$ K = $\\frac{K_{2}\\times (K_{3})^{3}}{K_{1}}$"
  ],
  [
    "A 20 litre container at 400 K contains CO[[SUB:2(g)]] at pressure 0.4 atm and an excess of SrO (neglect the volume of solid SrO). The volume of the container is now decreased by moving the movable piston fitted in the container. The maximum volume of the container, when pressure of CO[[SUB:2]] attains its maximum value, will be\n\n(Given that : SrCO[[SUB:3(s)]] $\\rightleftharpoons$ SrO[[SUB:(s)]] + CO[[SUB:2(g)]], K[[SUB:p]] = 1.6 atm)",
    [
      "10 litre",
      "4 litre",
      "2 litre",
      "5 litre"
    ],
    4,
    "NEET 2017 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "Initially, P[[SUB:1]] = 0.4 atm\n\nV[[SUB:1]] = 20 L\n\nT[[SUB:1]] = 400 K\n\nMax. pressure of CO[[SUB:2]] = Pressure of CO[[SUB:2]] at\nequilibrium\n\nFor reaction,\n\nSrCO[[SUB:3]](s) ⇌ SrO(s) + CO[[SUB:2]]\n\nK[[SUB:p]] = P[[SUB:CO2]] = 1.6 atm = maximum pressure of CO[[SUB:2]]\nvolume of container at this stage.\n\nV[[SUB:2]] = $\\frac{nRT}{P_{2}}$ ......(i)\n\nSince, reaction was not at equilibrium earlier and\nalso container is sealed.\n\n$\\therefore$ n = constant\n\nn = $\\frac{P_{1}V_{1}}{RT}$ .....(ii)\n\nFrom (i) and (ii)\n\nV[[SUB:2]] = $\\frac{P_{1}V_{1}}{RT}\\times \\frac{RT}{P_{2}}$ = $\\frac{0.4\\times 20}{1.6}$ = 5 L"
  ],
  [
    "Consider the following liquid-vapour equilibrium.\n\nLiquid $\\rightleftharpoons$ Vapour\n\nWhich of the following relations is correct ?",
    [
      "$\\frac{d\\ln P}{dT^{2}}=\\frac{-\\Delta H_{v}}{T^{2}}$",
      "$\\frac{d\\ln P}{dT}=\\frac{\\Delta H_{v}}{RT^{2}}$",
      "$\\frac{d\\ln G}{dT^{2}}=\\frac{\\Delta H_{v}}{RT^{2}}$",
      "$\\frac{d\\ln P}{dT}=\\frac{-\\Delta H_{v}}{RT}$"
    ],
    2,
    "NEET 2016 Phase 1 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "This is Clausius-Clapeyron equation.\n\n$\\frac{d\\ln P}{dT}=\\frac{\\Delta H_{v}}{RT^{2}}$"
  ],
  [
    "If the equilibrium constant for\n\nN[[SUB:2(g)]] + O[[SUB:2(g)]] $\\rightleftharpoons$ 2NO[[SUB:(g)]] is K, the equilibrium\n\nconstant for\n\n$\\frac{1}{2}$ N[[SUB:2(g)]] + $\\frac{1}{2}$O[[SUB:2(g)]] $\\rightleftharpoons$ NO[[SUB:(g)]] will be",
    [
      "$\\frac{1}{2}$ K",
      "K",
      "K[[SUP:2]]",
      "K[[SUP:1/2]]"
    ],
    4,
    "AIPMT 2015 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "When a reaction is divided by factor n then\nthe new equilibrium constant of the reaction will be $\\sqrt[n]{K}$\n.\n\nThus, here the given reaction is multiplied by\nfactor $\\frac{1}{2}$\nthen the new equilibrium constant will be $K^{\\frac{1}{2}}$\n."
  ],
  [
    "Which of the following statements is correct for a reversible process in a state of equilibrium?",
    [
      "$\\Delta$G[[SUP:o]] = $-$2.30 RT log K",
      "$\\Delta$G[[SUP:o]] = 2.30 RT log K",
      "$\\Delta$G = $-$2.30 RT log K",
      "$\\Delta$G = 2.30 RT log K"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "$\\Delta$G = $\\Delta$G[[SUP:o]] + 2.303 RT log Q\n\nAt equilibrium, when $\\Delta$G = 0 and Q = K\n\nthen 0 = $\\Delta$G[[SUP:o]] + 2.303 RT log K\n\n$\\Delta$G[[SUP:o]] = – 2.303 RT log K"
  ],
  [
    "If the value of equilibrium constant for a particular reaction is 1.6 $\\times$ 10[[SUP:12]], then at equilibrium the system will contain",
    [
      "mostly products",
      "similar amounts of reactants and products",
      "all reactants",
      "mostly reactants."
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "As, 1.6 × 10[[SUP:12]] is very high value of K. Thus,\nthe reaction proceeds almost to completion and mixture must contain mostly products."
  ],
  [
    "For the reversible reaction,\n\nN[[SUB:2(g)]] + 3H[[SUB:2(g)]] $\\rightleftharpoons$ 2NH[[SUB:3(g)]] + heat\n\nThe equilibrium shifts in forward direction",
    [
      "by increasing the concentration of NH[[SUB:3(g)]]",
      "by decreasing the pressure",
      "by decreasing the concentrations of N[[SUB:2(g)]] and H[[SUB:2(g)]]",
      "by increasing pressure and decreasiing temperature."
    ],
    4,
    "AIPMT 2014 · Le Chateliers Principle And Factors Affecting Chemical Equilibrium",
    "According to Le-Chatelier’s principle, the\nequilibrium shifts in that direction so as to oppose\nthe applied change.\n\nGiven reaction is exothermic reaction. Hence\naccording to Le-Chatelier's principle low\ntemperature favours the forward reaction and\non increasing pressure equilibrium will shift,\ntowards lesser number of moles i.e. forward\ndirection."
  ],
  [
    "For a given exothermic reaction, K[[SUB:p]] and K'[[SUB:p]] are the equilibrium constants at temperatures T[[SUB:1]] and T[[SUB:2]] (T[[SUB:2]] > T[[SUB:1]]), respectively. Assuming that heat of reaction is constant in temperature range between T[[SUB:1]] and T[[SUB:2]], it is readily observed that",
    [
      "K[[SUB:p]] > K'[[SUB:p]]",
      "K[[SUB:p]] < K'[[SUB:p]]",
      "K[[SUB:p]] = K'[[SUB:p]]",
      "K[[SUB:p]] = $\\frac{1}{k_{p}^{'}}$"
    ],
    1,
    "AIPMT 2014 · Le Chateliers Principle And Factors Affecting Chemical Equilibrium",
    "log\nK'[[SUB:p]]\nK[[SUB:p]]\n= $-\\frac{\\Delta H}{2.303R}[\\frac{1}{T_{2}}-\\frac{1}{T_{1}}]$\n\nHere T[[SUB:2]] > T[[SUB:1]], and for an exothermic reaction $\\Delta$H is negative.\n\n$\\therefore$ $[\\frac{1}{T_{2}}-\\frac{1}{T_{1}}]$ is negative.\n\nSo log K'[[SUB:p]] - log K[[SUB:p]] = -ve\n\n$\\Rightarrow$ log K[[SUB:p]] > log K'[[SUB:p]]\n\n$\\Rightarrow$ K[[SUB:p]] > K'[[SUB:p]]"
  ],
  [
    "Given that the equilibrium constant for the reaction,\n\n2SO[[SUB:2(g)]] + O[[SUB:2(g)]] $\\rightleftharpoons$ 2SO[[SUB:3(g)]]\n\nhas a value of 278 at a particular temperature. What is the value of the equilibrium constant for the following reaction at the same temperature ?\n\nSO[[SUB:3(g)]] $\\rightleftharpoons$ SO[[SUB:2(g)]] + $\\frac{1}{2}$ O[[SUB:2(g)]]",
    [
      "1.8 $\\times$ 10[[SUP:$-$3]]",
      "3.6 $\\times$ 10[[SUP:$-$3]]",
      "6.0 $\\times$ 10[[SUP:$-$2]]",
      "1.3 $\\times$ 10[[SUP:$-$5]]"
    ],
    3,
    "AIPMT 2012 Mains · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "2SO[[SUB:2(g)]] + O[[SUB:2(g)]] $\\rightleftharpoons$ 2SO[[SUB:3(g)]],    K\n\nSO[[SUB:3(g)]] $\\rightleftharpoons$ SO[[SUB:2(g)]] + $\\frac{1}{2}$ O[[SUB:2(g)]],     K' = $\\sqrt{\\frac{1}{K}}$\n\n$\\therefore$ K' = $\\sqrt{\\frac{1}{278}}=$ 6.0 $\\times$ 10[[SUP:$-$2]]"
  ],
  [
    "Given the reaction between 2 gases represented by A[[SUB:2]] and B[[SUB:2]] to give the compound AB[[SUB:(g)]],\n\nA[[SUB:2]](g) + B[[SUB:2(g)]] $\\rightleftharpoons$ 2AB[[SUB:(g)]]\n\nAt equilibrium, the concentration of\n\nA[[SUB:2]] = 3.0 $\\times$ 10[[SUP:$-$3]] M, of B[[SUB:2]] = 4.2 $\\times$ 10[[SUP:$-$3]] M, of AB = 2.8 $\\times$ 10[[SUP:$-$3]] M\n\nIf the reaction takes place in a sealed vessel at 527[[SUP:o]]C, then the value of K[[SUB:c]] will be",
    [
      "2.0",
      "1.9",
      "0.62",
      "4.5"
    ],
    3,
    "AIPMT 2012 Mains · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "A[[SUB:2]](g) + B[[SUB:2(g)]] $\\rightleftharpoons$ 2AB[[SUB:(g)]];\n\nK[[SUB:c]] = $\\frac{[AB]^{2}}{[A_{2}][B_{2}]}$\n\n= $\\frac{(2.8\\times 10^{-3})^{2}}{3\\times 10^{-3}\\times 4.2\\times 10^{-3}}$\n\n= 0.62"
  ],
  [
    "The value of $\\Delta$H for the reaction\n\nX[[SUB:2(g)]] + 4Y[[SUB:2(g)]] $\\rightleftharpoons$ 2XY[[SUB:4(g)]]\n\nis less than zero. Formation of XY[[SUB:4(g)]] will be favoured at",
    [
      "high temperature and high pressure",
      "low pressure and low temperature",
      "high temperature and low pressure",
      "high pressure and low temperature"
    ],
    4,
    "AIPMT 2011 Prelims · Le Chateliers Principle And Factors Affecting Chemical Equilibrium",
    "X[[SUB:2(g)]] + 4Y[[SUB:2(g)]] $\\rightleftharpoons$ 2XY[[SUB:4(g)]]\n\n$\\Delta$n[[SUB:g]] = -ve and $\\Delta$H = -ve\n\nAs $\\Delta$H < 0 i.e., the given reaction is exothermic.\nAccording to Le-Chatelier principle, for exothermic\nreaction, forward reaction is favoured when\ntemperature becomes low. Also, there are 5 gaseous\nmoles on reactant side and 2 gaseous moles on\nproducts side. So, forward reaction is favoured\nwhen pressure of the reaction mixture becomes\nhigh. The reason is that at high pressure reaction\ntends to more in direction where there is lessee\nnumber of gaseous moles."
  ],
  [
    "For the reaction, N[[SUB:2(g)]] + O[[SUB:2(g)]] $\\rightleftharpoons$ 2NO[[SUB:(g),]] the equilibrium constant is K[[SUB:1]]. The equilibrium constant is K[[SUB:2]] for the reaction,\n\n2NO[[SUB:(g)]] + O[[SUB:2(g)]] $\\rightleftharpoons$ 2NO[[SUB:2(g)]]\n\nWhat is K for the reaction,\n\nNO[[SUB:2(g)]] $\\rightleftharpoons$ $\\frac{1}{2}$N[[SUB:2(g)]] + O[[SUB:2(g)]]",
    [
      "$\\frac{1}{2K_{1}K_{2}}$",
      "$\\frac{1}{4K_{1}K_{2}}$",
      "$[\\frac{1}{K_{1}K_{2}}]^{1/2}$",
      "$\\frac{1}{K_{1}K_{2}}$"
    ],
    3,
    "AIPMT 2011 Prelims · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "N[[SUB:2(g)]] + $\\frac{1}{2}$O[[SUB:2(g)]] $\\rightleftharpoons$ NO[[SUB:(g),]]     $(K_{1})^{\\frac{1}{2}}$\n\nNO[[SUB:(g)]] + $\\frac{1}{2}$O[[SUB:2(g)]] $\\rightleftharpoons$ NO[[SUB:2(g)]],     $(K_{2})^{\\frac{1}{2}}$\n\n---------------------------------------------------\n\n$\\frac{1}{2}$N[[SUB:2(g)]] + O[[SUB:2(g)]] $\\rightleftharpoons$ NO[[SUB:2(g)]]    $(K_{1}K_{2})^{\\frac{1}{2}}$\n\nSo, for the reverse reaction which is the desired one\nthe value of K will be reciprocal of this value. i.e.\n\nK = $[\\frac{1}{K_{1}K_{2}}]^{1/2}$"
  ],
  [
    "The reaction,\n\n2A[[SUB:(g)]] + B[[SUB:(g)]] $\\rightleftharpoons$ 3C[[SUB:(g)]] + D[[SUB:(g)]]\n\nis begun with the concentrations of A and B both at an initial value of 1.00 M. When equilibrium is reached, the concentration of D is measuread and found to be 0.25 M. The value for the equilibrium constant for this reaction is given by the expression",
    [
      "[(0.75)[[SUP:3]] (0.25)] $\\div$ [(1.00)[[SUP:2]] (1.00)]",
      "[(0.75)[[SUP:3]] (0.25)] $\\div$ [(0.50)[[SUP:2]] (0.75)]",
      "[(0.75)[[SUP:3]] (0.25)] $\\div$ [(0.50)[[SUP:2]] (0.25)]",
      "[(0.75)[[SUP:3]] (0.25)] $\\div$ [(0.75)[[SUP:2]] (0.25)]"
    ],
    2,
    "AIPMT 2010 Mains · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "[[TABLE]]\n[[TH]] || 2A(g) || + || B(g) || &#8652; || 3C(g) || + || D(g)\nInitial mole || 1 || || 1 || || 0 || || 0\nAt equilibrium || 1 - (2 $\\times$ 0.25) = 0.5 || || 1 - 0.25 = 0.75 || || 3 $\\times$ 0.25 = 0.75 || || 0.25\n[[/TABLE]]\n\nEquilibrium constant, K = $\\frac{[C]^{3}[D]}{[A]^{2}[B]}$\n\n$\\therefore$ K = $\\frac{[0.75]^{3}[0.25]}{[0.5]^{2}[0.75]}$"
  ],
  [
    "In which of the following equilibrium K[[SUB:c]] and K[[SUB:p]] are not equal?",
    [
      "2NO[[SUB:(g)]] $\\rightleftharpoons$ N[[SUB:2(g)]] + O[[SUB:2(g)]]",
      "SO[[SUB:2(g)]] + NO[[SUB:2(g)]] $\\rightleftharpoons$ SO[[SUB:3(g)]] + NO[[SUB:(g)]]",
      "H[[SUB:2(g)]] + I[[SUB:2(g)]] $\\rightleftharpoons$ 2HI[[SUB:(g)]]",
      "2C[[SUB:(s)]] + O[[SUB:2(g)]] $\\rightleftharpoons$ 2CO[[SUB:2(g)]]"
    ],
    4,
    "AIPMT 2010 Prelims · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "As we know, K[[SUB:p]] = K[[SUB:c]] × (RT)[[SUP:$\\Delta$n[[SUB:g]]]]\n\nSo, for reaction having same number of gaseous\nmoles on reactants and products side will have\nsame value of Kc and Kp otherwise their values are\ndifferent.\n\nFor reaction, 2NO[[SUB:(g)]] $\\rightleftharpoons$ N[[SUB:2(g)]] + O[[SUB:2(g)]]\n\n$\\Delta$n[[SUB:g]] = 2 – 2 = 0\n\n$\\Rightarrow$ K[[SUB:p]] = K[[SUB:c]] × (RT)[[SUP:0]]\n\n$\\therefore$ K[[SUB:p]] = K[[SUB:c]]\n\nFor reaction, SO[[SUB:2(g)]] + NO[[SUB:2(g)]] $\\rightleftharpoons$ SO[[SUB:3(g)]] + NO[[SUB:(g)]]\n\n$\\Delta$n[[SUB:g]] = 2 – 2 = 0\n\n$\\Rightarrow$ K[[SUB:p]] = K[[SUB:c]] × (RT)[[SUP:0]]\n\n$\\therefore$ K[[SUB:p]] = K[[SUB:c]]\n\nFor reaction, H[[SUB:2(g)]] + I[[SUB:2(g)]] $\\rightleftharpoons$ 2HI[[SUB:(g)]]\n\n$\\Delta$n[[SUB:g]] = 2 – 2 = 0\n\n$\\Rightarrow$ K[[SUB:p]] = K[[SUB:c]] × (RT)[[SUP:0]]\n\n$\\therefore$ K[[SUB:p]] = K[[SUB:c]]\n\nFor reaction, H[[SUB:2(g)]] + I[[SUB:2(g)]] $\\rightleftharpoons$ 2HI[[SUB:(g)]]\n\n$\\Delta$n[[SUB:g]] = 2 – 2 = 0\n\n$\\Rightarrow$ K[[SUB:p]] = K[[SUB:c]] × (RT)[[SUP:0]]\n\n$\\therefore$ K[[SUB:p]] = K[[SUB:c]]\n\nFor reaction, 2C[[SUB:(s)]] + O[[SUB:2(g)]] $\\rightleftharpoons$ 2CO[[SUB:2(g)]]\n\n$\\Delta$n[[SUB:g]] = 2 – 3 = -1\n\n$\\Rightarrow$ K[[SUB:p]] = K[[SUB:c]] × (RT)[[SUP:-1]]\n\n$\\therefore$ K[[SUB:p]] $\\neq$ K[[SUB:c]]"
  ],
  [
    "The dissociation constants for acetic acid and HCN at 25[[SUP:o]]C are 1.5 $\\times$ 10[[SUP:$-$5]] and 4.5 $\\times$ 10[[SUP:$-$10]] respectively. The equilibrium constant for the equilibrium\n\nCN[[SUP:$-$]] + CH[[SUB:3]]COOH $\\rightleftharpoons$ HCN + CH[[SUB:3]]COO[[SUP:$-$]] would be",
    [
      "3.0 $\\times$ 10[[SUP:$-$5]]",
      "3.0 $\\times$ 10[[SUP:$-$4]]",
      "3.0 $\\times$ 10[[SUP:4]]",
      "3.0 $\\times$ 10[[SUP:5]]"
    ],
    3,
    "AIPMT 2009 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "CH[[SUB:3]]COOH $\\rightleftharpoons$ CH[[SUB:3]]COO[[SUP:–]]\n+ H[[SUP:+]],   K[[SUB:1]] = 1.5 $\\times$ 10[[SUP:$-$5]]\n\n$\\Rightarrow$ K[[SUB:1]] = $\\frac{[CH_{3}COO^{-}][H^{+}]}{[CH_{3}COOH]}$ = 1.5 $\\times$ 10[[SUP:$-$5]]\n\nHCN $\\rightleftharpoons$ CN[[SUP:–]]\n+ H[[SUP:+]],     K[[SUB:2]] = 4.5 × 10[[SUP:–10]]\n\nK[[SUB:2]] = $\\frac{[CN^{-}][H^{+}]}{[HCN]}$ = 4.5 × 10[[SUP:–10]]\n\nCN[[SUP:$-$]] + CH[[SUB:3]]COOH $\\rightleftharpoons$ HCN + CH[[SUB:3]]COO[[SUP:$-$]]\n\nK = $\\frac{[HCN][CH_{3}COO^{-}]}{[CN^{-}][CH_{3}COOH]}$\n\n$\\Rightarrow$ K = $\\frac{K_{1}}{K_{2}}$ = $\\frac{1.5\\times 10^{-5}}{4.5\\times 10^{-10}}$\n\n= 3.33 × 10[[SUP:4]]\n\n$\\simeq$ 3.0 × 10[[SUP:4]]"
  ],
  [
    "The dissociation equilibrium of a gas AB[[SUB:2]] can be represented as :\n\n2AB[[SUB:2(g)]] $\\rightleftharpoons$ 2AB[[SUB:(g)]] + B[[SUB:2(g)]]\n\nThe degree of dissociation is x and is small compared to 1. The expression relating the degree of dissociation (x) with equilibrium constant K[[SUB:p]] and total pressure P is",
    [
      "(2K[[SUB:p]]/P)[[SUP:1/2]]",
      "(K[[SUB:p]]/P)",
      "(2K[[SUB:p]]/P)",
      "(2K[[SUB:p]]/P)[[SUP:1/3]]"
    ],
    4,
    "AIPMT 2008 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "[[TABLE]]\n[[TH]] || 2AB2(g) || ⇌ || 2AB(g) || + || B2(g)\nInitial mole || 2 || || 0 || || 0\nAt equilibrium || 2(1 - x) || || 2x || || x\n[[/TABLE]]\n\nAmount of moles at equilibrium\n= 2(1 – x) + 2x + x = 2 + x\n\n$K_{p}=\\frac{[p_{AB}]^{2}[p_{B2}]}{[p_{AB2}]^{2}}$\n\n= $\\frac{[\\frac{2x}{2+x}\\times P]^{2}[\\frac{x}{2+x}\\times P]}{[\\frac{2(1-x)}{2+x}\\times P]^{2}}$\n\n= $\\frac{[\\frac{4x3}{2+x}\\times P]}{4(1-x)^{2}}$\n\n$\\Rightarrow$ K[[SUB:p]] = $\\frac{4x^{3}\\times P}{2}\\times \\frac{1}{4}$\n\n($\\because$ 1 – x ≈ 1 and 2 + x ≈ 2)\n\n$\\Rightarrow$ x = $(\\frac{8K_{p}}{4P})^{\\frac{1}{3}}$\n\n$\\Rightarrow$ x = $(\\frac{2K_{p}}{P})^{\\frac{1}{3}}$"
  ],
  [
    "The value of equilibrium constant of the reaction\n\nHI[[SUB:(g)]] $\\rightleftharpoons$ $\\frac{1}{2}$H[[SUB:2(g)]] + $\\frac{1}{2}$I[[SUB:2(g)]]\n\nis 8.0. The The equilibrium constant of the reaction\n\nH[[SUB:2(g)]] + I[[SUB:2(g)]] $\\rightleftharpoons$ 2HI[[SUB:(g)]] will be",
    [
      "16",
      "1/8",
      "1/16",
      "1/64"
    ],
    4,
    "AIPMT 2008 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "HI[[SUB:(g)]] $\\rightleftharpoons$ $\\frac{1}{2}$H[[SUB:2(g)]] + $\\frac{1}{2}$I[[SUB:2(g)]],\n\nFor this reaction, K = 8.0\n\nReversing the equation,\n\n$\\therefore$$\\frac{1}{2}$H[[SUB:2(g)]] + $\\frac{1}{2}$I[[SUB:2(g)]] $\\rightleftharpoons$ HI[[SUB:(g)]] ......(1)\n\nFor this reaction, K[[SUB:1]] = $\\frac{1}{8}$\n\nH[[SUB:2(g)]] + I[[SUB:2(g)]] $\\rightleftharpoons$ 2HI[[SUB:(g)]]\n\nWe get this equation by multiplying equation (1) by 2,\n\n$\\therefore$ For this reaction, K[[SUB:2]] = $(\\frac{1}{8})^{2}$ = $\\frac{1}{64}$"
  ],
  [
    "The values of K[[SUB:p]] for the reactions,\n\nX $\\rightleftharpoons$ Y + Z      . . . .(i)\n\nA $\\rightleftharpoons$ 2B       . . . .(ii)\n\nare in the ratio 9 : 1. If degree of dissociation of X and A be equal, then total pressure at equilibrium (i) and (ii) are in the ratio",
    [
      "36 : 1",
      "1 : 1",
      "3 : 1",
      "1 : 9"
    ],
    1,
    "AIPMT 2008 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "Given\n\nX $\\rightleftharpoons$ Y + Z      . . . .(i)\n\nA $\\rightleftharpoons$ 2B       . . . .(ii)\n\nLet the total pressure for reaction (i) and (ii) be\nP[[SUB:1]] and P[[SUB:2]] respectively, then\n\n$\\frac{K_{P1}}{K_{P2}}=\\frac{9}{1}$\n\n[[TABLE]]\n[[TH]] || X || ⇌ || Y || + || Z\nInitial mole || 1 || || 0 || || 0\nAt equilibrium || 1 - $\\alpha$ || || $\\alpha$ || || $\\alpha$\n[[/TABLE]]\n\nTotal number of moles at equilibrium\n\n= 1 - $\\alpha$ + $\\alpha$ + $\\alpha$ = 1 + $\\alpha$\n\n$\\therefore$ K[[SUB:P1]] = $\\frac{P_{Y}\\times P_{Z}}{P_{X}}$ = $\\frac{\\frac{\\alpha}{1+\\alpha}\\times P_{1}\\times \\frac{\\alpha}{1+\\alpha}\\times P_{1}}{\\frac{1-\\alpha}{1+\\alpha}\\times P_{1}}$\n\n[[TABLE]]\n[[TH]] || A || ⇌ || 2B\nInitial mole || 1 || || 0\nAt equilibrium || 1 - $\\alpha$ || || 2$\\alpha$\n[[/TABLE]]\n\nTotal number of moles at equilibrium\n\n= 1 - $\\alpha$ + 2$\\alpha$ = 1 + $\\alpha$\n\n$\\therefore$ K[[SUB:P2]] = $\\frac{(P_{B})^{2}}{P_{A}}$ = $\\frac{(\\frac{2\\alpha}{1+\\alpha}\\times P_{2})^{2}}{\\frac{1-\\alpha}{1+\\alpha}\\times P_{2}}$\n\n$\\therefore$ $\\frac{K_{P1}}{K_{P2}}=\\frac{P_{1}}{4P_{2}}$\n\n$\\Rightarrow$ $\\frac{P_{1}}{4P_{2}}=\\frac{9}{1}$\n\n$\\Rightarrow$ $\\frac{P_{1}}{P_{2}}=\\frac{36}{1}$"
  ],
  [
    "The equilibrium constants of the following are\n\nN[[SUB:2]] + 3H[[SUB:2]] $\\rightleftharpoons$ 2NH[[SUB:3]];     K[[SUB:1]]\n\nN[[SUB:2]] + O[[SUB:2]] $\\rightleftharpoons$ 2NO;     K[[SUB:2]]\n\nH[[SUB:2]] + $\\frac{1}{2}$O[[SUB:2]] $\\rightleftharpoons$\nH[[SUB:2]]O;     K[[SUB:3]]\n\nThe equilibrium constant (K) of the reaction :\n\n2NH[[SUB:3]] + $\\frac{5}{2}$ O[[SUB:2]] $\\rightleftharpoons$ 2NO + 3H[[SUB:2]]O will be",
    [
      "K[[SUB:2]]K[[SUB:3]][[SUP:3]]/K[[SUB:1]]",
      "K[[SUB:2]]K[[SUB:3]]/K[[SUB:1]]",
      "K[[SUB:2]][[SUP:3]]K[[SUB:3]]/K[[SUB:1]]",
      "K[[SUB:1]]K[[SUB:3]][[SUP:3]]/K[[SUB:2]]"
    ],
    1,
    "AIPMT 2007 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "2NH[[SUB:3]] $\\rightleftharpoons$ N[[SUB:2]] + 3H[[SUB:2]];     $\\frac{1}{K_{1}}$\n\nN[[SUB:2]] + O[[SUB:2]] $\\rightleftharpoons$ 2NO;     K[[SUB:2]]\n\n3H[[SUB:2]] + $\\frac{3}{2}$O[[SUB:2]] $\\rightleftharpoons$\n3H[[SUB:2]]O;     (K[[SUB:3]])[[SUP:3]]\n\nBy adding all equations, we get\n\n2NH[[SUB:3]] + $\\frac{5}{2}$ O[[SUB:2]] $\\rightleftharpoons$ 2NO + 3H[[SUB:2]]O\n\n$\\therefore$ K = $\\frac{K_{2}\\times (K_{3})^{3}}{K_{1}}$"
  ],
  [
    "For the reaction :\n\nCH4[[SUB:(g)]] + 2O[[SUB:2(g)]] $\\rightleftharpoons$ CO[[SUB:2(g)]] + 2H[[SUB:2]]O[[SUB:(l)]],\n\n$\\Delta$H[[SUB:r]] = $-$ 170.8 kJ mol[[SUP:$-$1]].\n\nWhich of the following statements is not true?",
    [
      "The reaction is exothermic.",
      "At equilibrium, the concentrations of CO[[SUB:2(g)]] and H[[SUB:2]]O[[SUB:(l)]] are not equal.",
      "The equilibrium constant for the reaction is given by K[[SUB:p]] = $\\frac{[CO_{2}]}{[CH_{4}][O_{2}]}$",
      "Addition of CH[[SUB:4(g)]] or O[[SUB:2(g)]] at equilibrium will cause a shift to the right."
    ],
    3,
    "AIPMT 2006 · Le Chateliers Principle And Factors Affecting Chemical Equilibrium",
    "Option C is incorrect as the value of K[[SUB:P]]\ngiven is wrong. It should have been\n\nK[[SUB:P]] = $\\frac{P_{CO2}}{P_{CH4}\\times [P_{O2}]^{2}}$"
  ],
  [
    "Equilibrium constants K[[SUB:1]] and K[[SUB:2]] for the following equilibria:\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3bnye0l/68acbfdf-7dbc-424b-adef-f746f56fb7ea/c7e7fa50-0dfc-11ea-a7bc-b7b08ce8d541/file-7kejek3bnye0m-500w.jpg]]\n\nare related as",
    [
      "K[[SUB:2]] = 1/K[[SUB:1]][[SUP:2]]",
      "K[[SUB:2]] = K[[SUB:1]][[SUP:2]]",
      "K[[SUB:2]] = 1/K[[SUB:1]]",
      "K[[SUB:2]] = K[[SUB:1]]/2"
    ],
    1,
    "AIPMT 2005 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "NO[[SUB:(g)]] + $\\frac{1}{2}$O[[SUB:2(g)]] ⇌ NO[[SUB:2(g)]],    K[[SUB:1]]\n\nReverse the above equation\n\nNO[[SUB:2(g)]] ⇌ NO[[SUB:(g)]] + $\\frac{1}{2}$O[[SUB:2(g)]],     $\\frac{1}{K_{1}}$\n\nMultiply the above equation by 2, we get\n\n2NO[[SUB:2(g)]] ⇌ 2NO[[SUB:(g)]] + O[[SUB:2(g)]],    $(\\frac{1}{K_{1}})^{2}=K_{2}$"
  ],
  [
    "The equilibrium constants of the following are\n\nN[[SUB:2]] + 3H[[SUB:2]] $\\rightleftharpoons$ 2NH[[SUB:3]];     K[[SUB:1]]\n\nN[[SUB:2]] + O[[SUB:2]] $\\rightleftharpoons$ 2NO;     K[[SUB:2]]\n\nH[[SUB:2]] + $\\frac{1}{2}$O[[SUB:2]] $\\rightleftharpoons$\nH[[SUB:2]]O;     K[[SUB:3]]\n\nThe equilibrium constant (K) of the reaction :\n\n2NH[[SUB:3]] + $\\frac{5}{2}$ O[[SUB:2]] $\\rightleftharpoons$ 2NO + 3H[[SUB:2]]O will be",
    [
      "K[[SUB:2]]K[[SUB:3]][[SUP:3]]/K[[SUB:1]]",
      "K[[SUB:2]]K[[SUB:3]]/K[[SUB:1]]",
      "K[[SUB:2]][[SUP:3]]K[[SUB:3]]/K[[SUB:1]]",
      "K[[SUB:1]]K[[SUB:3]][[SUP:3]]/K[[SUB:2]]"
    ],
    1,
    "AIPMT 2003 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "2NH[[SUB:3]] $\\rightleftharpoons$ N[[SUB:2]] + 3H[[SUB:2]];     $\\frac{1}{K_{1}}$\n\nN[[SUB:2]] + O[[SUB:2]] $\\rightleftharpoons$ 2NO;     K[[SUB:2]]\n\n3H[[SUB:2]] + $\\frac{3}{2}$O[[SUB:2]] $\\rightleftharpoons$\n3H[[SUB:2]]O;     (K[[SUB:3]])[[SUP:3]]\n\nBy adding all equations, we get\n\n2NH[[SUB:3]] + $\\frac{5}{2}$ O[[SUB:2]] $\\rightleftharpoons$ 2NO + 3H[[SUB:2]]O\n\n$\\therefore$ K = $\\frac{K_{2}\\times (K_{3})^{3}}{K_{1}}$"
  ],
  [
    "The reaction quotient (Q) for the reaction\n\nN[[SUB:2(g)]] + 3H[[SUB:2(g)]] $\\rightleftharpoons$ 2NH[[SUB:3(g)]] is given by\n\n$Q=\\frac{[NH_{3}]^{2}}{[N_{2}][H_{2}]^{3}}$.\n\nThe reaction will proceed from right to left if",
    [
      "Q = K[[SUB:c]]",
      "Q < K[[SUB:c]]",
      "Q > K[[SUB:c]]",
      "Q = 0"
    ],
    3,
    "AIPMT 2003 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "For the reaction to proceed in the reverse direction (right to left), the reaction quotient (Q) must be greater than the equilibrium constant K[[SUB:c]], because the products are then in excess and are consumed to re-establish equilibrium. (Q < K[[SUB:c]] would make the reaction go left to right.)\n\nQ > K[[SUB:c]]"
  ],
  [
    "Reaction BaO[[SUB:2(s)]] $\\rightleftharpoons$ BaO[[SUB:(s)]] + O[[SUB:2(g)]]; $\\Delta$H = +ve. In equilibrium condition, pressure of O[[SUB:2]] depends on",
    [
      "increase mass of BaO[[SUB:2]]",
      "increase mass of BaO",
      "increase temperature on equilibrium",
      "increase mass of BaO[[SUB:2]] and BaO both."
    ],
    3,
    "AIPMT 2002 · Le Chateliers Principle And Factors Affecting Chemical Equilibrium",
    "For the reaction\n\nBaO[[SUB:2(s)]] $\\rightleftharpoons$ BaO[[SUB:(s)]] + O[[SUB:2(g)]]; $\\Delta$H = +ve.\n\nAt equilibrium K[[SUB:p]] = P[[SUB:O2]]\n\n[For solid and liquids concentration term is taken\nas unity]\n\nHence, the value of equilibrium constant\ndepends only upon partial pressure of O[[SUB:2]].\nFurther on increasing temperature formation of\nO[[SUB:2]] increases as this is an endothermic reaction."
  ],
  [
    "For any reversible reaction, if we increase concentration of the reactants, then effect on equilibrium constant",
    [
      "depends on amount of concentration",
      "unchanged",
      "decrease",
      "increase"
    ],
    2,
    "AIPMT 2000 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "Equilibrium constant of a reaction is\nindependent of the concentration of species\ninvolved in the reaction but dependent only\non the temperature."
  ],
  [
    "Equilibrium constant K[[SUB:p]] for following reaction\n\nMgCO[[SUB:3(s)]] $\\rightleftharpoons$ MgO[[SUB:(s)]] + CO[[SUB:2(g)]]",
    [
      "K[[SUB:p]] = P[[SUB:CO2]]",
      "K[[SUB:p]] = P[[SUB:CO2]] $\\times$ $\\frac{P_{CO2}\\times P_{MgO}}{P_{MgCO3}}$",
      "K[[SUB:p]] = $\\frac{P_{CO2}+P_{MgO}}{P_{MgCO3}}$",
      "K[[SUB:p]] = $\\frac{P_{MgCO3}}{P_{CO2}+P_{MgO}}$"
    ],
    1,
    "AIPMT 2000 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "K[[SUB:p]] = P[[SUB:CO2]]\n\nAs solids do not exert pressure, so their partial pressure is taken as unity."
  ],
  [
    "If $K_{1}$ and $K_{2}$ are the respective equilibrium constants for the two reactions\n$\\mathrm{XeF}_{6}(\\mathrm{g})+\\mathrm{H}_{2}\\mathrm{O}(\\mathrm{g})\\rightleftharpoons \\mathrm{XeOF}_{4}(\\mathrm{g})+2\\mathrm{HF}(\\mathrm{g})$\n$\\mathrm{XeO}_{4}(\\mathrm{g})+\\mathrm{XeF}_{6}(\\mathrm{g})\\rightleftharpoons \\mathrm{XeOF}_{4}(\\mathrm{g})+\\mathrm{XeO}_{3}\\mathrm{F}_{2}(\\mathrm{g})$\nthe equilibrium constant of the reaction\n$\\mathrm{XeO}_{4}(\\mathrm{g})+2\\mathrm{HF}(\\mathrm{g})\\rightleftharpoons \\mathrm{XeO}_{3}\\mathrm{F}_{2}(\\mathrm{g})+\\mathrm{H}_{2}\\mathrm{O}(\\mathrm{g})$\nwill be",
    [
      "$K_{1}/(K_{2})^{2}$",
      "$K_{1}\\cdot K_{2}$",
      "$K_{1}/K_{2}$",
      "$K_{2}/K_{1}$"
    ],
    4,
    "AIPMT 1998 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "Subtracting reaction (1) from reaction (2): $\\mathrm{XeO}_{4}+\\mathrm{XeF}_{6}-\\mathrm{XeF}_{6}-\\mathrm{H}_{2}\\mathrm{O}\\rightleftharpoons \\mathrm{XeOF}_{4}+\\mathrm{XeO}_{3}\\mathrm{F}_{2}-\\mathrm{XeOF}_{4}-2\\mathrm{HF}$\nThis gives $\\mathrm{XeO}_{4}(\\mathrm{g})+2\\mathrm{HF}(\\mathrm{g})\\rightleftharpoons \\mathrm{XeO}_{3}\\mathrm{F}_{2}(\\mathrm{g})+\\mathrm{H}_{2}\\mathrm{O}(\\mathrm{g})$, the required reaction.\nReversing a reaction inverts its $K$, and adding reactions multiplies their constants.\n$K=K_{2}\\times \\frac{1}{K_{1}}=\\frac{K_{2}}{K_{1}}$"
  ],
  [
    "The equilibrium constant for the reaction $\\mathrm{N}_{2}+3\\mathrm{H}_{2}\\rightleftharpoons 2\\mathrm{NH}_{3}$ is $K$, then the equilibrium constant for the equilibrium $2\\mathrm{NH}_{3}\\rightleftharpoons \\mathrm{N}_{2}+3\\mathrm{H}_{2}$ is",
    [
      "$\\sqrt{K}$",
      "$\\sqrt{\\frac{1}{K}}$",
      "$\\frac{1}{K}$",
      "$\\frac{1}{K^{2}}$"
    ],
    3,
    "AIPMT 1996 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "For the forward reaction, $K=\\frac{[\\mathrm{NH}_{3}]^{2}}{[\\mathrm{N}_{2}][\\mathrm{H}_{2}]^{3}}$.\nThe given equilibrium is the same reaction written in reverse, so its expression is the reciprocal:\n$K^{'}=\\frac{[\\mathrm{N}_{2}][\\mathrm{H}_{2}]^{3}}{[\\mathrm{NH}_{3}]^{2}}=\\frac{1}{K}$."
  ],
  [
    "If $\\alpha$ is dissociation constant, then the total number of moles for the reaction, $2\\mathrm{HI}\\rightarrow \\mathrm{H}_{2}+\\mathrm{I}_{2}$ will be",
    [
      "1",
      "$1-\\alpha$",
      "2",
      "$2-\\alpha$"
    ],
    3,
    "AIPMT 1996 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "Take 2 mol of HI initially; with degree of dissociation $\\alpha$, $2\\alpha$ mol of HI dissociate.\nAt equilibrium: HI $=2-2\\alpha$, $\\mathrm{H}_{2}=\\alpha$, $\\mathrm{I}_{2}=\\alpha$.\nTotal moles $=(2-2\\alpha )+\\alpha +\\alpha =2$; the total does not change because 2 mol of gas give 2 mol of gas."
  ],
  [
    "Standard state Gibbs free energy change for isomerization reaction cis-2-pentene $\\rightleftharpoons$ trans-2-pentene is $-3.67\\ \\mathrm{kJ}/\\mathrm{mol}$ at 400 K. If more trans-2-pentene is added to the reaction vessel, then",
    [
      "equilibrium remains unaffected",
      "equilibrium is shifted in the forward direction",
      "more cis-2-pentene is formed",
      "additional trans-2-pentene is formed."
    ],
    3,
    "AIPMT 1995 · Le Chateliers Principle And Factors Affecting Chemical Equilibrium",
    "Adding trans-2-pentene (the product) makes the reaction quotient $Q=\\frac{[trans]}{[cis]}$ larger than $K$.\nBy Le Chatelier's principle the system uses up the added product, so the reaction runs backward (trans → cis) until $Q=K$ again; more cis-2-pentene is formed.\n$\\Delta G^{\\circ }$ only fixes the value of $K$ ($K=e^{-\\Delta G^{\\circ }/RT}\\approx 3$ at 400 K), not the direction of the shift."
  ],
  [
    "In liquid-gas equilibrium, the pressure of vapours above the liquid is constant at",
    [
      "constant temperature",
      "low temperature",
      "high temperature",
      "none of these."
    ],
    1,
    "AIPMT 1995 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "In a closed vessel the liquid–vapour equilibrium $\\mathrm{H}_{2}\\mathrm{O}(\\mathrm{l})\\rightleftharpoons \\mathrm{H}_{2}\\mathrm{O}(\\mathrm{g})$ is reached when the rate of evaporation equals the rate of condensation.\nThe equilibrium vapour pressure depends only on the nature of the liquid and the temperature (it rises with temperature).\nHence the vapour pressure stays constant as long as the temperature is kept constant."
  ],
  [
    "According to Le Chatelier's principle, adding heat to a solid and liquid in equilibrium will cause the",
    [
      "temperature to increase",
      "temperature to decrease",
      "amount of liquid to decrease",
      "amount of solid to decrease."
    ],
    4,
    "AIPMT 1993 · Le Chateliers Principle And Factors Affecting Chemical Equilibrium",
    "Melting is endothermic: $\\text{solid}+\\text{heat}\\rightleftharpoons \\text{liquid}$.\nWhen heat is added, the equilibrium shifts in the direction that absorbs heat, i.e. towards the liquid.\nMore solid melts, so the amount of solid decreases; the temperature stays at the melting point as long as both phases are present."
  ],
  [
    "Which one of the following information can be obtained on the basis of Le Chatelier principle?",
    [
      "Dissociation constant of a weak acid",
      "Entropy change in a reaction",
      "Equilibrium constant of a chemical reaction",
      "Shift in equilibrium position on changing value of a constraint"
    ],
    4,
    "AIPMT 1992 · Le Chateliers Principle And Factors Affecting Chemical Equilibrium",
    "Le Chatelier's principle: if a constraint (concentration, pressure or temperature) on a system at equilibrium is changed, the equilibrium shifts so as to counteract the change.\nThe principle is qualitative — it predicts the direction in which the equilibrium position shifts, but gives no numerical values.\n$K_{a}$, $\\Delta S$ and $K$ have to be measured or calculated, so only the shift in equilibrium position follows from the principle."
  ],
  [
    "$K_{1}$ and $K_{2}$ are equilibrium constant for reactions (i) and (ii)\n$\\mathrm{N}_{2(\\mathrm{g})}+\\mathrm{O}_{2(\\mathrm{g})}\\rightleftharpoons 2\\mathrm{NO}_{(\\mathrm{g})}$ ....(i)\n$\\mathrm{NO}_{(\\mathrm{g})}\\rightleftharpoons \\frac{1}{2}\\mathrm{N}_{2(\\mathrm{g})}+\\frac{1}{2}\\mathrm{O}_{2(\\mathrm{g})}$ ...(ii)",
    [
      "$K_{1}=(\\frac{1}{K_{2}})^{2}$",
      "$K_{1}=K^{2}_{2}$",
      "$K_{1}=\\frac{1}{K_{2}}$",
      "$K_{1}=(K_{2})^{0}$"
    ],
    1,
    "AIPMT 1989 · Chemical Equilibrium Law Of Mass Action And Equilibrium Constant",
    "$K_{1}=\\frac{[\\mathrm{NO}]^{2}}{[\\mathrm{N}_{2}][\\mathrm{O}_{2}]}$ and $K_{2}=\\frac{[\\mathrm{N}_{2}]^{1/2}[\\mathrm{O}_{2}]^{1/2}}{[\\mathrm{NO}]}$.\nSquaring $K_{2}$: $K^{2}_{2}=\\frac{[\\mathrm{N}_{2}][\\mathrm{O}_{2}]}{[\\mathrm{NO}]^{2}}=\\frac{1}{K_{1}}$.\nHence $K_{1}=\\frac{1}{K^{2}_{2}}=(\\frac{1}{K_{2}})^{2}$."
  ],
  [
    "$\\text{ The correct order of solubility of the given salts in water at }298\\ \\mathrm{K}\\text{ is }$\n\n$\\text{ Salt }\\mathbf{K}_{\\text{sp }}\\text{ at }\\mathbf{2}\\mathbf{9}\\mathbf{8}\\text{ K }$\n$\\mathrm{AgBr}5.0\\times 10^{-13}$\n$\\mathrm{Zn}(\\mathrm{OH})_{2}1.0\\times 10^{-15}$\n$\\mathrm{Hg}_{2}\\mathrm{Cl}_{2}1.3\\times 10^{-18}$",
    [
      "$\\mathrm{Zn}(\\mathrm{OH})_{2}>\\mathrm{AgBr}>\\mathrm{Hg}_{2}\\mathrm{Cl}_{2}$",
      "$\\mathrm{Hg}_{2}\\mathrm{Cl}_{2}>\\mathrm{Zn}(\\mathrm{OH})_{2}>\\mathrm{AgBr}$",
      "$\\mathrm{AgBr}>\\mathrm{Zn}(\\mathrm{OH})_{2}>\\mathrm{Hg}_{2}\\mathrm{Cl}_{2}$",
      "$\\mathrm{Hg}_{2}\\mathrm{Cl}_{2}>\\mathrm{AgBr}>\\mathrm{Zn}(\\mathrm{OH})_{2}$"
    ],
    1,
    "RE-NEET 2026 · Solubility Product And Common Ion Effect",
    "$\\mathrm{AgBr}(\\mathrm{s})\\rightleftharpoons \\mathrm{Ag}^{+}(\\mathrm{aq})+.\\mathrm{Br}(\\mathrm{aq}$.\n\n$\\mathrm{K}_{\\mathrm{sp}}=5\\times 10^{-13}=\\mathrm{S}^{2}$\n$\\ \\mathrm{S}=\\sqrt{5\\times 10^{-13}},\\ \\mathrm{S}=7.07\\times 10^{-7}\\ \\mathrm{mol}/\\mathrm{l}$\n$\\mathrm{Zn}(\\mathrm{OH})_{2}(\\ \\mathrm{s})\\rightleftharpoons \\mathrm{Zn}^{2+}(\\text{ aq. })+2\\mathrm{OH}^{-}(\\text{aq. })$\n$\\mathrm{K}_{\\mathrm{sp}}=10^{-15}=(\\mathrm{S})(2\\ \\mathrm{S})^{2}$\n$4\\ \\mathrm{S}^{3}=10^{-15},\\ \\mathrm{S}=0.63\\times 10^{-5}=6.3\\times 10^{-6}\\ \\mathrm{mol}/\\mathrm{l}$\n$\\mathrm{Hg}_{2}\\mathrm{Cl}_{2}(\\ \\mathrm{s})\\rightleftharpoons \\mathrm{Hg}_{2}^{2+}(\\text{ aq. })+2\\mathrm{Cl}^{-}(\\text{aq. })$\n$\\mathrm{K}_{\\mathrm{sp}}=1.3\\times 10^{-18}=4\\ \\mathrm{S}^{3},\\ \\mathrm{S}=0.69\\times 10^{-6}=6.9\\times 10^{-7}\\ \\mathrm{mol}/\\mathrm{l}$\n\nThe correct order of solubility is:\n$\\mathrm{Zn}(\\mathrm{OH})_{2}>\\mathrm{AgBr}>\\mathrm{Hg}_{2}\\mathrm{Cl}_{2}$"
  ],
  [
    "In a qualitative analysis, $\\mathrm{Bi}^{3+}$ is detected by appearance of precipitate of $\\mathrm{BiO}(\\mathrm{OH})(\\mathrm{s})$. Calculate pH when the following equilibrium exists at 298 K .\n$\\mathrm{BiO}(\\mathrm{OH})(\\mathrm{s})\\rightleftharpoons \\mathrm{BiO}^{+}(\\mathrm{aq})+\\mathrm{OH}^{-}(\\mathrm{aq}),\\mathrm{K}=4\\times 10^{-10}$\n(Given : $\\log 2=0.3010$ )",
    [
      "8.714",
      "4.699",
      "5.286",
      "9.301"
    ],
    4,
    "NEET 2026 · Solubility Product And Common Ion Effect",
    "$\\mathrm{BiO}(\\mathrm{OH})(\\mathrm{s})\\rightleftharpoons \\mathrm{BiO}_{\\mathrm{s}}^{+}(\\mathrm{aq})+\\mathrm{OH}_{\\mathrm{s}}^{-}(\\mathrm{aq})$\n$\\mathrm{K}=\\frac{[\\mathrm{BiO}^{+}][\\mathrm{OH}^{-}]}{[\\mathrm{BiO}(\\mathrm{OH})(\\mathrm{s})]}$\n$\\mathrm{K}=\\frac{[\\mathrm{BiO}^{+}][\\mathrm{OH}^{-}]}{1}$\n$\\ \\mathrm{K}=\\mathrm{s}\\times \\mathrm{s}=\\mathrm{s}^{2}$\n$\\ \\mathrm{s}=\\sqrt{\\mathrm{K}}=\\sqrt{4\\times 10^{-10}}=2\\times 10^{-5}\\mathrm{M}$\n$[\\mathrm{H}^{+}]=\\frac{\\mathrm{K}_{\\mathrm{w}}}{[\\mathrm{OH}^{-}]}=\\frac{1}{2}\\times 10^{-9},\\mathrm{pH}=-\\log [\\mathrm{H}^{+}]=9+\\log 2=9.301$"
  ],
  [
    "At 298 K , a certain buffer solution contains equal concentrations of $\\mathrm{X}^{-}$and $\\mathrm{HX},\\mathrm{K}_{\\mathrm{b}}$ for $\\mathrm{X}^{-}$is $10^{-10}$. What is the pH of this buffer solution?",
    [
      "2",
      "4",
      "6",
      "10"
    ],
    2,
    "NEET 2026 · Ph Buffer And Indicators",
    "$\\mathrm{HX}\\rightleftharpoons \\mathrm{H}^{+}+\\mathrm{X}^{-}$\n\n$\\mathrm{K}_{\\mathrm{a}}\\times \\mathrm{K}_{\\mathrm{b}}=\\mathrm{K}_{\\mathrm{w}}$\n$\\ \\mathrm{K}_{\\mathrm{a}}=\\frac{\\mathrm{K}_{\\mathrm{w}}}{\\ \\mathrm{K}_{\\mathrm{b}}}=\\frac{10^{-14}}{10^{-10}}=10^{-4}$\n$\\mathrm{pH}=\\mathrm{pK}_{\\mathrm{a}}+\\log \\frac{[\\mathrm{X}^{-}]}{[\\mathrm{HX}]}$\n\nGiven that : $[\\mathrm{X}^{-}]=[\\mathrm{HX}]$\n\n$=4+\\log (1)$\n$=4+0$\n$=4$"
  ],
  [
    "Phenolphthalein is used as an indicator for the titration of sodium hydroxide solution against a standard solution of oxalic acid. The colour change that is observed at an alkaline pH close to the equivalence point during this titration is:",
    [
      "pinkish red to yellow",
      "yellow to pinkish red",
      "pink to colourless",
      "colourless to pink"
    ],
    4,
    "NEET 2026 · Ph Buffer And Indicators",
    "Colour of Phenolphthalein before the end point = colourless.\nColour of Phenolphthalein close to equivalence point = Pink.\n∴ Colour change $=$ Colourless to pink."
  ],
  [
    "Phosphoric acid ionizes in three steps with their ionization constant values $K_{a_{1}},K_{a_{2}}$ and $K_{a_{3}}$, respectively, while $K$ is the overall ionization constant. Which of the following statements are true?\nA. $\\log \\mathrm{K}=\\log \\mathrm{K}_{\\mathrm{a}_{1}}+\\log \\mathrm{K}_{\\mathrm{a}_{2}}+\\log \\mathrm{K}_{\\mathrm{a}_{3}}$\nB. $\\mathrm{H}_{3}\\mathrm{PO}_{4}$ is a stronger acid than $\\mathrm{H}_{2}\\mathrm{PO}_{4}^{-}$and $\\mathrm{HPO}_{4}^{2-}$\nC. $K_{a_{1}}>K_{a_{2}}>K_{a_{3}}$\nD. $K_{a_{1}}=\\frac{K_{a3}+K_{a2}}{2}$\nChoose the correct answer from the options given below :",
    [
      "B, C and D only",
      "A, B and C only",
      "A and B only",
      "A and C only"
    ],
    2,
    "NEET 2025 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "Phosphoric acid ($\\text{H}_{3}\\text{PO}_{4}$) ionizes in three distinct steps, each characterized by an ionization constant: $K_{a_{1}}$, $K_{a_{2}}$, and $K_{a_{3}}$. Additionally, there is an overall ionization constant denoted as $K$. Here is a breakdown of the key points:\nStrength of Acidity: $\\text{H}_{3}\\text{PO}_{4}$ is a stronger acid compared to its subsequent ionized forms, $\\text{H}_{2}\\text{PO}_{4}^{-}$ and $\\text{HPO}_{4}^{2-}$.\nIonization Constants:\n\n$\\text{H}_{3}\\text{PO}_{4}(\\text{aq})\\rightleftharpoons \\text{H}^{+}(\\text{aq})+\\text{H}_{2}\\text{PO}_{4}^{-}(\\text{aq})K_{a_{1}}=7.5\\times 10^{-3}$\n$\\text{H}_{2}\\text{PO}_{4}^{-}(\\text{aq})\\rightleftharpoons \\text{H}^{+}(\\text{aq})+\\text{HPO}_{4}^{2-}(\\text{aq})K_{a_{2}}=6.2\\times 10^{-8}$\n$\\text{HPO}_{4}^{2-}(\\text{aq})\\rightleftharpoons \\text{H}^{+}(\\text{aq})+\\text{PO}_{4}^{3-}(\\text{aq})K_{a_{3}}=1.7\\times 10^{-12}$\n\nRelationship between Constants:\nThe relationship among the ionization constants follows the order: $K_{a_{1}}>K_{a_{2}}>K_{a_{3}}$.\nThe logarithmic expression of the overall ionization constant is given as:\n$\\log K=\\log K_{a_{1}}+\\log K_{a_{2}}+\\log K_{a_{3}}$\nThis information aligns with the conclusion that statements A, B, and C are accurate regarding the behavior of phosphoric acid and its ionization constants."
  ],
  [
    "Which indicator is used in the titration of sodium hydroxide against oxalic acid and what is the colour change at the end point?",
    [
      "Phenolphthalein, pink to yellow",
      "Alkaline KMnO${}_{4}$, colourless to pink",
      "Phenolphthalein, colourless to pink",
      "Methyl orange, yellow to pinkish red colour"
    ],
    3,
    "NEET 2024 (Re-Examination) · Ph Buffer And Indicators",
    "The correct answer is Option C: Phenolphthalein, colourless to pink. Here's why:\nTitration of Sodium Hydroxide (NaOH) against Oxalic Acid (H[[SUB:2]]C[[SUB:2]]O[[SUB:4]])\nSodium hydroxide is a strong base, and oxalic acid is a weak acid. The reaction between them is a neutralization reaction:\n$2NaOH+H_{2}C_{2}O_{4}\\longrightarrow Na_{2}C_{2}O_{4}+2H_{2}O$\nChoosing the Right Indicator\nAn indicator is a substance that changes color at a specific pH range, signaling the endpoint of the titration. The ideal indicator for a titration should have a color change near the equivalence point of the reaction. The equivalence point is the point where the moles of acid and base are stoichiometrically equal.\nIn this case:\n\n• At the equivalence point, the solution will be slightly basic due to the formation of the sodium oxalate salt (Na[[SUB:2]]C[[SUB:2]]O[[SUB:4]]), which is the conjugate base of a weak acid.\n\n• Phenolphthalein changes color in the slightly basic pH range (around 8.2 to 10.0), making it an appropriate indicator for this titration.\n\nColor Change\nPhenolphthalein is colorless in acidic solutions and turns pink in basic solutions. So, the color change at the endpoint of this titration will be:\nColorless (before equivalence point) → Pink (at equivalence point)\nWhy Other Options Are Incorrect\n\n• Option A: Phenolphthalein does not change from pink to yellow, it changes from colorless to pink.\n\n• Option B: Alkaline KMnO[[SUB:4]] is not a suitable indicator for this titration because it is not sensitive enough to detect the slight pH change at the equivalence point.\n\n• Option D: Methyl orange changes color in the acidic pH range (around 3.1 to 4.4) and is therefore not suitable for this titration."
  ],
  [
    "The ratio of solubility of AgCl in 0.1 M KCl solution to the solubility of AgCl in water is:\n(Given : Solubility product of AgCl = 10${}^{-10}$)",
    [
      "10${}^{-4}$",
      "10${}^{-6}$",
      "10${}^{-9}$",
      "10${}^{-5}$"
    ],
    1,
    "NEET 2024 (Re-Examination) · Solubility Product And Common Ion Effect",
    "To find the ratio of solubility of AgCl in 0.1 M KCl solution to the solubility of AgCl in water, we first need to understand how common ion effect influences solubility.\nLet's denote the solubility product constant of AgCl as $K_{sp}$.\nGiven $K_{sp}$ of AgCl = $10^{-10}$.\nFirst, we calculate the solubility of AgCl in pure water:\nIn water, the dissociation of AgCl can be represented as:\n$\\text{AgCl (s)}\\leftrightarrow \\text{Ag}^{+}\\text{(aq)}+\\text{Cl}^{-}\\text{(aq)}$\nIf $s$ is the solubility of AgCl in water, then\n$[Ag^{+}]=s$\n\n$[Cl^{-}]=s$\nHence, the solubility product $K_{sp}$ can be written as:\n$K_{sp}=[Ag^{+}][Cl^{-}]$\n\n$K_{sp}=s\\cdot s=s^{2}$\nSo,\n$s^{2}=10^{-10}$\n\n$s=10^{-5}$\nNow, let's consider the solubility of AgCl in 0.1 M KCl solution. Because of the common ion effect, the presence of $Cl^{-}$ ions from KCl will suppress the solubility of AgCl.\nHere, $[Cl^{-}]$ from KCl is 0.1 M. Let the new solubility of AgCl in this solution be $s^{'}$.\nThen,\n$[Ag^{+}]=s^{'}$\n\n$[Cl^{-}]=0.1+s^{'}\\approx 0.1$\nSince $s^{'}$ is much smaller than 0.1 M, we can approximate:\n$K_{sp}=[Ag^{+}][Cl^{-}]$\n\n$10^{-10}=s^{'}\\times 0.1$\n\n$s^{'}=\\frac{10^{-10}}{0.1}$\n\n$s^{'}=10^{-9}$\nFinally, we find the ratio of solubility in 0.1 M KCl to that in pure water:\n$\\text{Ratio}=\\frac{s^{'}}{s}=\\frac{10^{-9}}{10^{-5}}=10^{-4}$\nTherefore, the correct answer is:\nOption A\n\n10${}^{-4}$"
  ],
  [
    "For a weak acid HA, the percentage of dissociation is nearly 1% at equilibrium. If the concentration of acid is 0.1 mol L${}^{-1}$, then the correct option for its K${}_{a}$ at the same temperature is :",
    [
      "$1\\times 10^{-4}$",
      "$1\\times 10^{-6}$",
      "$1\\times 10^{-5}$",
      "$1\\times 10^{-3}$"
    ],
    3,
    "NEET 2023 Manipur · Ostwalds Dilution Law And Concept Of Acid And Base",
    "$\\mathrm{K}_{\\mathrm{a}}=\\mathrm{C}\\alpha ^{2}$\n$\\mathrm{K}_{\\mathrm{a}}=(0.1)\\times (0.01)^{2}$\n$\\mathrm{K}_{\\mathrm{a}}=1\\times 10^{-5}$"
  ],
  [
    "An acidic buffer is prepared by mixing :",
    [
      "weak acid and it's salt with strong base",
      "equal volumes of equimolar solutions of weak acid and weak base",
      "strong acid and it's salt with strong base",
      "strong acid and it's salt with weak base (The pK${}_{a}$ of acid = pK${}_{b}$ of the base)"
    ],
    1,
    "NEET 2023 Manipur · Ph Buffer And Indicators",
    "Acidic buffer is prepared by mixing weak acid and its salt with strong base."
  ],
  [
    "Amongst the given options which of the following molecules/ion acts as a Lewis acid?",
    [
      "$\\mathrm{H}_{2}\\mathrm{O}$",
      "$\\mathrm{BF}_{3}$",
      "$\\mathrm{OH}^{-}$",
      "$\\mathrm{NH}_{3}$"
    ],
    2,
    "NEET 2023 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1lrni5la1/a7b465b0-1093-4a35-a575-eab308db4626/7beebe90-b85c-11ee-ad1a-8d2807b9529d/file-6y3zli1lrni5la2.png]]\n\ncan not act as lewis acid because they does not contain vacant orbital\nBF${}_{3}$ $\\rightarrow$ Contains vacant orbital on central atom (Boron)."
  ],
  [
    "0.01 M acetic acid solution is 1% ionised, then pH of this acetic acid solution is :",
    [
      "1",
      "3",
      "2",
      "4"
    ],
    4,
    "NEET 2022 Phase 2 · Ph Buffer And Indicators",
    "For weak acid (i.e. CH[[SUB:3]]COOH)\n$[H^{+}]=C\\alpha$\n$=0.01\\times \\frac{1}{100}=10^{-4}$ M\n$pH=-\\log H^{+}=-\\log 10^{-4}=4$"
  ],
  [
    "The pH of the solution containing 50 mL each of 0.10 M sodium acetate and 0.01 M acetic acid is [Given pK[[SUB:a]] of CH[[SUB:3]]COOH = 4.57]",
    [
      "5.57",
      "3.57",
      "4.57",
      "2.57"
    ],
    1,
    "NEET 2022 Phase 1 · Ph Buffer And Indicators",
    "To find the pH of the solution containing a mixture of sodium acetate and acetic acid, we can use the Henderson-Hasselbalch equation. This equation is given by :\n$\\text{pH}=\\text{p}K_{a}+\\log (\\frac{[\\text{Conjugate Base}]}{[\\text{Acid}]})$\nHere, sodium acetate acts as the conjugate base (acetate ion, $CH_{3}COO^{-}$) and acetic acid (CH₃COOH) is the acid. Given the $pK_{a}$ of acetic acid is 4.57, we can plug in the values.\nThe molarity of sodium acetate and acetic acid are given as 0.10 M and 0.01 M, respectively. Since the volumes of the solutions are equal, the molarities can be directly used in the equation :\n$\\text{pH}=4.57+\\log (\\frac{0.10}{0.01})$\nLet's calculate the pH :\nThe pH of the solution containing 50 mL each of 0.10 M sodium acetate and 0.01 M acetic acid is approximately 5.57. Therefore, the correct option is :\nOption A : 5.57"
  ],
  [
    "The pK[[SUB:b]] of dimethyl amine and pK[[SUB:a]] of acetic acid are 3.27 and 4.77 respectively at T (K). The correct option for the pH of dimethyl ammonium acetate solution is :",
    [
      "6.25",
      "8.50",
      "5.50",
      "7.75"
    ],
    4,
    "NEET 2021 · Ph Buffer And Indicators",
    "Dimethylammonium acetate is a salt of weak acid and weak base whose pH can be calculated as\n\npH = 7 + $\\frac{1}{2}$(pK[[SUB:a]] $-$ pK[[SUB:b]])\n\npK[[SUB:a]] of acetic acid = 4.77\n\npK[[SUB:b]]\nof dimethyl amine = 3.27\n\npH = 7 + $\\frac{1}{2}$(4.77 $-$ 3.27)\n\n= 7.75"
  ],
  [
    "Which among the following salt solutions is basic in nature ?",
    [
      "Sodium acetate",
      "Ammonium chloride",
      "Ammonium sulphate",
      "Ammonium nitrate"
    ],
    1,
    "NEET 2020 Phase 2 · Salt Hydrolysis",
    "Sodium acetate, $\\mathrm{CH}_{3}\\mathrm{COONa}$, is a salt of a weak acid ($\\mathrm{CH}_{3}\\mathrm{COOH}$) and a strong base ($\\mathrm{NaOH}$).\nIts anion hydrolyses: $\\mathrm{CH}_{3}\\mathrm{COO}^{-}+\\mathrm{H}_{2}\\mathrm{O}\\rightleftharpoons \\mathrm{CH}_{3}\\mathrm{COOH}+\\mathrm{OH}^{-}$, so the solution is basic (pH $>7$).\n$\\mathrm{NH}_{4}\\mathrm{Cl}$, $(\\mathrm{NH}_{4})_{2}\\mathrm{SO}_{4}$ and $\\mathrm{NH}_{4}\\mathrm{NO}_{3}$ are salts of strong acids and a weak base; hydrolysis of $\\mathrm{NH}_{4}^{+}$ gives $\\mathrm{H}_{3}\\mathrm{O}^{+}$, so their solutions are acidic."
  ],
  [
    "The solubility product for a salt of the type AB is $4\\times 10^{-8}$. What is the molarity of its standard solution ?",
    [
      "$4\\times 10^{-4}$ mol/L",
      "$2\\times 10^{-4}$ mol/L",
      "$16\\times 10^{-16}$ mol/L",
      "$2\\times 10^{-16}$ mol/L"
    ],
    2,
    "NEET 2020 Phase 2 · Solubility Product And Common Ion Effect",
    "For an AB type salt, $\\mathrm{AB}(\\mathrm{s})\\rightleftharpoons \\mathrm{A}^{+}(\\mathrm{aq})+\\mathrm{B}^{-}(\\mathrm{aq})$, so $K_{sp}=s\\times s=s^{2}$.\n$s=\\sqrt{K_{sp}}=\\sqrt{4\\times 10^{-8}}=2\\times 10^{-4}\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$\nThe molarity of its saturated (standard) solution is $2\\times 10^{-4}$ mol/L."
  ],
  [
    "Find out the solubility of Ni(OH)[[SUB:2]] in 0.1M NaOH. Given that the ionic product of Ni(OH)[[SUB:2]] is 2 $\\times$ 10[[SUP:-15]].",
    [
      "2 $\\times$ 10[[SUP:-8]] M",
      "1 $\\times$ 10[[SUP:-13]] M",
      "1 $\\times$ 10[[SUP:8]] M",
      "2 $\\times$ 10[[SUP:-13]] M"
    ],
    4,
    "NEET 2020 Phase 1 · Solubility Product And Common Ion Effect",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1kiwse25y/056a23f1-52ab-4016-b02c-65c44c66a97e/d4892160-4291-11eb-a33e-6b3c646419c1/file-1kiwse25z-680w.jpeg]]\n\nTotal [OH[[SUP:-]]] = 2s + 0.1 $\\simeq$ 0.1\n\nIonic product = [Ni[[SUP:2+]]][OH[[SUP:-]]][[SUP:2]]\n\n$\\Rightarrow$ 2 $\\times$ 10[[SUP:-15]] = s(0.1)[[SUP:2]]\n\n$\\Rightarrow$ s = 2 $\\times$ 10[[SUP:-13]]"
  ],
  [
    "The pH of $0.01\\ \\mathrm{M}\\ \\mathrm{NaOH}\\ (\\mathrm{aq})$ solution will be",
    [
      "9",
      "7.01",
      "2",
      "12"
    ],
    4,
    "NEET 2019 (Odisha) · Ph Buffer And Indicators",
    "NaOH is a strong base and is completely ionised: $[\\mathrm{OH}^{-}]=0.01\\ \\mathrm{M}=10^{-2}\\ \\mathrm{M}$.\n$\\mathrm{pOH}=-\\log [\\mathrm{OH}^{-}]=-\\log (10^{-2})=2$.\n$\\mathrm{pH}=14-\\mathrm{pOH}=14-2=12$ (at 298 K)."
  ],
  [
    "Which of the following cannot act both as Bronsted acid and as Bronsted base?",
    [
      "$\\mathrm{HSO}_{4}^{-}$",
      "$\\mathrm{HCO}_{3}^{-}$",
      "$\\mathrm{NH}_{3}$",
      "$\\mathrm{HCl}$"
    ],
    4,
    "NEET 2019 (Odisha) · Ostwalds Dilution Law And Concept Of Acid And Base",
    "A species that can both donate and accept a proton ($\\mathrm{H}^{+}$) acts as both a Bronsted acid and a Bronsted base.\n$\\mathrm{HSO}_{4}^{-}$ gives $\\mathrm{SO}_{4}^{2-}$ or $\\mathrm{H}_{2}\\mathrm{SO}_{4}$; $\\mathrm{HCO}_{3}^{-}$ gives $\\mathrm{CO}_{3}^{2-}$ or $\\mathrm{H}_{2}\\mathrm{CO}_{3}$; $\\mathrm{NH}_{3}$ gives $\\mathrm{NH}_{2}^{-}$ or $\\mathrm{NH}_{4}^{+}$.\n$\\mathrm{HCl}$ (a strong acid) only donates a proton; it has no tendency to accept $\\mathrm{H}^{+}$, so it cannot act as a Bronsted base."
  ],
  [
    "The molar solubility of $\\mathrm{CaF}_{2}\\ (K_{\\mathrm{sp}}=5.3\\times 10^{-11})$ in 0.1 M solution of NaF will be",
    [
      "$5.3\\times 10^{-10}\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$",
      "$5.3\\times 10^{-11}\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$",
      "$5.3\\times 10^{-8}\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$",
      "$5.3\\times 10^{-9}\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$"
    ],
    4,
    "NEET 2019 (Odisha) · Solubility Product And Common Ion Effect",
    "Given $K_{\\mathrm{sp}}(\\mathrm{CaF}_{2})=5.3\\times 10^{-11}$; NaF supplies $[\\mathrm{F}^{-}]=0.1\\ \\mathrm{M}$.\n$\\mathrm{CaF}_{2}(\\mathrm{s})\\rightleftharpoons \\mathrm{Ca}^{2+}+2\\mathrm{F}^{-}$; at equilibrium $[\\mathrm{Ca}^{2+}]=s$ and $[\\mathrm{F}^{-}]=0.1+2s\\approx 0.1$ (common ion effect).\n$K_{\\mathrm{sp}}=[\\mathrm{Ca}^{2+}][\\mathrm{F}^{-}]^{2}=s\\ (0.1)^{2}$\n$s=\\frac{5.3\\times 10^{-11}}{10^{-2}}=5.3\\times 10^{-9}\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$"
  ],
  [
    "Conjugate base for Bronsted acids H[[SUB:2]]O and HF are :",
    [
      "OH[[SUP:–]]\nand F[[SUP:–]]\n, respectively",
      "H[[SUB:3]]O[[SUP:+]]\nand H[[SUB:2]]F[[SUP:+]]\n, respectively",
      "OH[[SUP:–]]\nand H[[SUB:2]]F[[SUP:+]]\n, respectively",
      "H[[SUB:3]]O[[SUP:+]]\nand F[[SUP:–]]\n, respectively"
    ],
    1,
    "NEET 2019 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "Conjugate base of H[[SUB:2]]O is OH[[SUP:–]]\n\nConjugate base of HF is F[[SUP:–]]"
  ],
  [
    "pH of a saturated solution of Ca(OH)[[SUB:2]] is 9. The solubility product (K[[SUB:sp]]) of Ca(OH)[[SUB:2]] is :",
    [
      "0.125 × 10[[SUP:–15]]",
      "0.5 × 10[[SUP:–10]]",
      "0.5 × 10[[SUP:–15]]",
      "0.25 × 10[[SUP:–10]]"
    ],
    3,
    "NEET 2019 · Solubility Product And Common Ion Effect",
    "[[TABLE]]\n[[TH]]Ca(OH)[[SUB:2]] || ⇌ || Ca[[SUP:+2]](aq) || + || 2OH[[SUP:-]](aq)\n|| || S || || 2S\n[[/TABLE]]\n\npH = 9 ; pOH = 5 ; [OH[[SUP:–]]] = 10[[SUP:–5]] = 2S\n\n$\\therefore$ S = $\\frac{10^{-5}}{2}$\n\nK[[SUB:sp]] = [Ca[[SUP:+2]]] [OH[[SUP:–]]][[SUP:2]]\n\n$\\Rightarrow$ K[[SUB:sp]] = S × (2S)[[SUP:2]]\n\n$\\Rightarrow$ K[[SUB:sp]] = 4S[[SUP:3]]\n\n$\\Rightarrow$ K[[SUB:sp]] = $4\\times (\\frac{10^{-5}}{2})^{3}$ = 0.5 × 10[[SUP:–15]]"
  ],
  [
    "Which will make basic buffer?",
    [
      "100 mL of 0.1 M HCl + 200 mL of 0.1 M NH[[SUB:4]]OH",
      "100 mL of 0.1 M HCl + 100 mL of 0.1 M NH[[SUB:4]]OH",
      "50 mL of 0.1 M NaOH + 25 mL of 0.1 M CH[[SUB:3]]COOH",
      "100 mL of 0.1 M CH[[SUB:3]]COOH + 100 mL of 0.1 M NaOH"
    ],
    1,
    "NEET 2019 · Ph Buffer And Indicators",
    "Basic buffer is mixture of weak base and salt of weak base with strong acid.\n\nmilli mole of HCl = 100 × 0.1 = 10 milli mole\n\nmilli mole of NH[[SUB:4]]OH = 200 × 0.1 = 20 milli mole\n\n[[TABLE]]\n[[TH]]HCl || + || NH[[SUB:4]]OH || $\\rightarrow$ || NH[[SUB:4]]Cl || + || H[[SUB:2]]O\n10 || || 20 || || 0 || ||\n0 || || 20 - 10 = 10 || || 10 || ||\n[[/TABLE]]\n\nHere in the final solution 10 milli mole weak base NH[[SUB:4]]OH and 10 milli mole salt of weak base and strong acid NH[[SUB:4]]Cl present. So it is a basic buffer."
  ],
  [
    "Following solutions were prepared by mixing\ndifferent volumes of NaOH and HCl of different\nconcentrations :\n\nA. 60 mL $\\frac{M}{10}$ HCl + 40 mL $\\frac{M}{10}$ NaOH\n\nB. 55 mL $\\frac{M}{10}$ HCl + 45 mL $\\frac{M}{10}$ NaOH\n\nC. 75 mL $\\frac{M}{5}$ HCl + 25 mL $\\frac{M}{5}$ NaOH\n\nD. 100 mL $\\frac{M}{10}$ HCl + 100 mL $\\frac{M}{10}$ NaOH\n\npH of which one of them will be equal to 1?",
    [
      "B",
      "A",
      "D",
      "C"
    ],
    4,
    "NEET 2018 · Ph Buffer And Indicators",
    "(A) 60 mL $\\frac{M}{10}$ HCl + 40 mL $\\frac{M}{10}$ NaOH\n\nMili. moles of HCl = 60 $\\times$ $\\frac{1}{10}$ = 6\n\nMili. moles of NaOH = 40 $\\times$ $\\frac{1}{10}$ = 4\n\nMili. moles of HCl remaining = 6 - 4 = 2\n\nTotal volume will be 60 + 40 = 100 mL\n\nConcentration of [H[[SUP:+]]] = $\\frac{2}{100}$ = 2 $\\times$ 10[[SUP:-2]]\n\n$\\therefore$ pH = 2 - log2 = 1.7\n\n(B) 55 mL $\\frac{M}{10}$ HCl + 45 mL $\\frac{M}{10}$ NaOH\n\nMili. moles of HCl = 55 $\\times$ $\\frac{1}{10}$ = 5.5\n\nMili. moles of NaOH = 45 $\\times$ $\\frac{1}{10}$ = 4.5\n\nMili. moles of HCl remaining = 5.5 - 4.5 = 1\n\nConcentration of [H[[SUP:+]]] = $\\frac{1}{100}$ = 10[[SUP:-2]]\n\n$\\therefore$ pH = 2\n\n(C) 75 mL $\\frac{M}{5}$ HCl + 25 mL $\\frac{M}{5}$ NaOH\n\nMili. moles of HCl = 75 $\\times$ $\\frac{1}{5}$ = 15\n\nMili. moles of NaOH = 25 $\\times$ $\\frac{1}{5}$ = 5\n\nMili. moles of HCl remaining = 15 - 5 = 10\n\nTotal volume will be 75 + 25 = 100 mL\n\nConcentration of [H[[SUP:+]]] = $\\frac{10}{100}$ = 10[[SUP:-1]]\n\n$\\therefore$ pH = 1\n\n(D) 100 mL $\\frac{M}{10}$ HCl + 100 mL $\\frac{M}{10}$ NaOH\n\nMili. moles of HCl = 100 $\\times$ $\\frac{1}{10}$ = 10\n\nMili. moles of NaOH = 100 $\\times$ $\\frac{1}{10}$ = 10\n\nMili. moles of HCl remaining = 10 - 10 = 0\n\nSo, it is neutral solution.\n\n$\\therefore$ pH = 7"
  ],
  [
    "The solubility of BaSO[[SUB:4]]\nin water is\n2.42 × 10[[SUP:–3]] g L[[SUP:–1]] at 298 K. The value of its\nsolubility product (K[[SUB:sp]]) will be (Given molar\nmass of BaSO[[SUB:4]]\n= 233 g mol[[SUP:–1]])",
    [
      "1.08 × 10[[SUP:–10]] mol[[SUP:2]] L[[SUP:–2]]",
      "1.08 × 10[[SUP:–12]] mol[[SUP:2]] L[[SUP:–2]]",
      "1.08 × 10[[SUP:–14]] mol[[SUP:2]] L[[SUP:–2]]",
      "1.08 × 10[[SUP:–8]] mol[[SUP:2]] L[[SUP:–2]]"
    ],
    1,
    "NEET 2018 · Solubility Product And Common Ion Effect",
    "Given, Solubility of BaSO[[SUB:4]] = 2.42 × 10[[SUP:–3]] g L[[SUP:–1]]\n\nConvert solubility in mol/lit.\n\ns = $\\frac{2.42\\times 10^{-3}}{233}=1.04\\times 10^{-5}$ mol L[[SUP:-1]]\n\n[[TABLE]]\n[[TH]]BaSO4(s) || ⇌ || Ba[[SUP:2+]](aq) || + || SO[[SUB:4]][[SUP:2-]](aq)\n|| || s || || s\n[[/TABLE]]\n\nK[[SUB:sp]] = [Ba[[SUP:2+]]][SO[[SUB:4]][[SUP:2-]]] = s[[SUP:2]]\n\n= $(1.04\\times 10^{-5})^{2}$\n\n= 1.08 $\\times$ 10[[SUP:-10]] mol[[SUP:2]] L[[SUP:–2]]"
  ],
  [
    "Concentration of the Ag[[SUP:+]] ions in a saturated solution of Ag[[SUB:2]]C[[SUB:2]]O[[SUB:4]] is 2.2 $\\times$ 10[[SUP:$-$4]] mol L[[SUP:$-$1]]. Solubility product of Ag[[SUB:2]]C[[SUB:2]]O[[SUB:4]] is",
    [
      "2.66 $\\times$ 10[[SUP:$-$12]]",
      "4.5 $\\times$ 10[[SUP:$-$11]]",
      "5.3 $\\times$ 10[[SUP:$-$12]]",
      "2.42 $\\times$ 10[[SUP:$-$8]]"
    ],
    3,
    "NEET 2017 · Solubility Product And Common Ion Effect",
    "Ag[[SUB:2]]C[[SUB:2]]O[[SUB:4(s)]]\n$\\rightarrow$ 2Ag+ + C[[SUB:2]]O[[SUB:4]]\n[[SUP:2–]]\n\n      S                  2S           S\n\nK[[SUB:sp]] = [Ag[[SUP:+]]]\n[[SUP:2]]\n[C[[SUB:2]]O[[SUB:4]]\n[[SUP:2–]]] = [2S][[SUP:2]]\n[S]\n\n[Ag+] = 2S = 2.2 × 10[[SUP:–4]]\n\nor S = 1.1 × 10[[SUP:–4]] M\n\n$\\therefore$ K[[SUB:sp]] = [2.2 × 10[[SUP:–4]] ][[SUP:2]]\n[1.1 × 10[[SUP:–4]]] = 5.3 × 10[[SUP:–12]]"
  ],
  [
    "The percentage of pyridine (C[[SUB:5]]H[[SUB:5]]N) that forms pyridinium ion (C[[SUB:5]]H[[SUB:5]]N[[SUP:+]]H) in a 0.10 M aqueous pyridine solution (K[[SUB:b]] for C[[SUB:5]]H[[SUB:5]]N = 1.7 $\\times$ 10[[SUP:$-$9]]) is",
    [
      "0.0060%",
      "0.013%",
      "0.77%",
      "1.6%"
    ],
    2,
    "NEET 2016 Phase 2 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "C[[SUB:5]]H[[SUB:5]]N + H[[SUB:2]]O → C[[SUB:5]]H[[SUB:5]]N[[SUP:+]]H + OH[[SUP:–]]\n\nSo, the amount of pyridine that forms pyridinium ion is $\\alpha$.\n\nNow, $\\alpha$ = $\\sqrt{\\frac{K_{b}}{conc.ofpyridine}}$\n\n= $\\sqrt{\\frac{1.7\\times 10^{-9}}{0.10}}$\n\n= 1.30 $\\times$ 10[[SUP:-4]]\n\nSo, percentage of pyridine that forms pyridinium\nion\n\n= 1.30 × 10[[SUP:–4]] × 100\n\n= 1.30 × 10[[SUP:–2]] = 0.013%"
  ],
  [
    "The solubility of AgCl[[SUB:(s)]] with solubility product 1.6 $\\times$ 10[[SUP:$-$10]] in 0.1 M NaCl solution would be",
    [
      "1.26 $\\times$ 10[[SUP:$-$5]] M",
      "1.6 $\\times$ 10[[SUP:$-$9]] M",
      "1.6 $\\times$ 10[[SUP:$-$11]] M",
      "zero"
    ],
    2,
    "NEET 2016 Phase 2 · Solubility Product And Common Ion Effect",
    "AgCl ⇌ Ag[[SUP:+]] + Cl[[SUP:–]]\n\n   s           s     s + 0.1\n\nConcentration of Cl[[SUP:–]]\nis (s + 0.1) mol L[[SUP:–1]] because\ns mol L[[SUP:–1]] from ionization of AgCl and 0.1 mol L[[SUP:–1]]\nfrom ionization of 0.1 M NaCl.\n\nNow, K[[SUB:sp]] = [Ag[[SUP:+]]][Cl[[SUP:–]]\n]\n\n$\\Rightarrow$ 1.6 × 10[[SUP:–10]] = s (s + 0.1)\n\n$\\Rightarrow$ 1.6 × 10[[SUP:–10]] = s (0.1) {$\\because$ s << 0.1}\n\n$\\Rightarrow$ s = 1.6 × 10[[SUP:–9]] M"
  ],
  [
    "Which of the following fluro-compounds is most likely to behave as a Lewis base ?",
    [
      "BF[[SUB:3]]",
      "PF[[SUB:3]]",
      "CF[[SUB:4]]",
      "SiF[[SUB:4]]"
    ],
    2,
    "NEET 2016 Phase 2 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "PF[[SUB:3]] is lewis base because on P atom there is lone pair."
  ],
  [
    "MY and NY[[SUB:3]], two nearly insoluble salts, have the same K[[SUB:sp]] values of 6.2 $\\times$ 10[[SUP:$-$13]] at room temperature. Which statement would be true in regard to MY and NY[[SUB:3]]?",
    [
      "The salts MY and NY[[SUB:3]] are more soluble in 0.5 M KY than in pure water.",
      "The addition of the salt of KY to solution of MY and NY[[SUB:3]] will have no effect on their solubilities.",
      "The molar solubilities of MY and NY[[SUB:3]] in water are identical.",
      "The molar solubility of MY in water is less than that of NY[[SUB:3]]."
    ],
    4,
    "NEET 2016 Phase 1 · Solubility Product And Common Ion Effect",
    "MY ⇌ M[[SUP:+]] + Y[[SUP:–]]\n\n   s        s       s\n\nK[[SUB:sp]] = s.s = s[[SUP:2]]\n\n$\\Rightarrow$ s = $\\sqrt{6.2\\times 10^{-13}}$\n\n= 7.87 × 10[[SUP:–7]] mol L[[SUP:–1]]\n\nNY[[SUB:3]] ⇌ N[[SUP:+]] + 3Y[[SUP:–]]\n\n   s        s       3s\n\nK[[SUB:sp]] = s.(3s)[[SUP:3]] = 27s[[SUP:4]]\n\n6.2 × 10[[SUP:–13]] = 27s[[SUP:4]]\n\n$\\Rightarrow$ s = 3.89 × 10[[SUP:–4]] mol L[[SUP:–1]]\n\nHence, molar solubility of MY in water is less than\nthat of NY[[SUB:3]]."
  ],
  [
    "What is the pH of the resulting solution when equal volumes of 0.1 M NaOH and 0.01 M HCl are mixed?",
    [
      "2.0",
      "7.0",
      "1.04",
      "12.65"
    ],
    4,
    "AIPMT 2015 · Ph Buffer And Indicators",
    "HCl + NaOH $\\rightarrow$ NaCl + H[[SUB:2]]O\n\nInitial  0.01       0.1            0          0\n\nFinal     0         0.09          0.01     0.01\n\nAs equal volumes of HCl and NaOH are added so\nthe volume of resulting solution becomes double\nand the concentration of the solution becomes half.\n\n$\\therefore$ [OH[[SUP:-]]] = $\\frac{0.09}{2}$ = 0.045 M\n\n$\\therefore$ pOH = – log[OH[[SUP:–]]\n] = –log [0.045] = 1.35\n\n$\\therefore$ pH = 14 – pOH = 14 – 1.35 = 12.65"
  ],
  [
    "Which one of the following pairs of solution is not an acidic buffer ?",
    [
      "CH[[SUB:3]]COOH and CH[[SUB:3]]COONa",
      "H[[SUB:2]]CO[[SUB:3]] and Na[[SUB:2]]CO[[SUB:3]]",
      "H[[SUB:3]]PO[[SUB:4]] and Na[[SUB:3]]PO[[SUB:4]]",
      "HClO[[SUB:4]] and NaClO[[SUB:4]]"
    ],
    4,
    "AIPMT 2015 · Ph Buffer And Indicators",
    "An acidic buffer is a mixture of a weak acid\nand its salt with a strong base. Among CH[[SUB:3]]COOH,\nH[[SUB:2]]CO[[SUB:3]], H[[SUB:3]]PO[[SUB:4]] and HClO[[SUB:4]], the HClO[[SUB:4]] is a strong\nacid while all other are weak acid thus, HClO[[SUB:4]] and\nNaClO[[SUB:4]] does not constitute to form an acidic buffer."
  ],
  [
    "The K[[SUB:sp]] of Ag[[SUB:2]]CrO[[SUB:4]],  AgCl,  AgBr  and Agl  are respectively, 1.1 $\\times$ 10[[SUP:$-$12]], 1.8 $\\times$ 10[[SUP:$-$10]], 5.0 $\\times$ 10[[SUP:$-$13]], 8.3 $\\times$ 10[[SUP:$-$17]]. Which one of the following salts will precipitate last if AgNO[[SUB:3]] solution is added to the solution containing equal moles of NaCl, NaBr, Nal and Na[[SUB:2]]CrO[[SUB:4]]?",
    [
      "AgBr",
      "Ag[[SUB:2]]CrO[[SUB:4]]",
      "Agl",
      "AgCl"
    ],
    2,
    "AIPMT 2015 Cancelled Paper · Solubility Product And Common Ion Effect",
    "From the Ksp values of the given salts calculate\nthe solubility values. Salt having highest solubility\nwill precipitate at last.\n\n[[TABLE]]\n[[TH]]AgCrO[[SUB:4]] || ⇌ || 2Ag[[SUP:+]] || + || CrO[[SUB:4]][[SUP:2-]]\ns || || 2s || || s\n[[/TABLE]]\n\nK[[SUB:sp]] = (2s)[[SUP:2]](s) = 1.1 × 10[[SUP:–12]]\n\n$\\Rightarrow$ s = 0.65 × 10[[SUP:–4]]\n\n[[TABLE]]\n[[TH]]AgCl || ⇌ || Ag[[SUP:+]] || + || Cl[[SUP:-]]\ns || || s || || s\n[[/TABLE]]\n\nK[[SUB:sp]] = s × s\n\n$\\Rightarrow$ 1.8 × 10[[SUP:–10]] = s\n[[SUP:2]]\n\n$\\Rightarrow$ s = 1.34 × 10[[SUP:–5]]\n\n[[TABLE]]\n[[TH]]AgBr || ⇌ || Ag[[SUP:+]] || + || Br[[SUP:-]]\ns || || s || || s\n[[/TABLE]]\n\nK[[SUB:sp]] = s × s\n\n$\\Rightarrow$ 5 × 10[[SUP:–13]] = s[[SUP:2]]\n\n$\\Rightarrow$ s = 0.71 × 10[[SUP:–6]]\n\n[[TABLE]]\n[[TH]]AgI || ⇌ || Ag[[SUP:+]] || + || I[[SUP:-]]\ns || || s || || s\n[[/TABLE]]\n\nK[[SUB:sp]] = s × s\n\n$\\Rightarrow$ 8.3 × 10[[SUP:–17]] = s[[SUP:2]]\n\n$\\Rightarrow$ s = 0.9 × 10[[SUP:–8]]\n\n$\\therefore$ Solubility of Ag[[SUB:2]]CrO[[SUB:4]] is maximum so, it\nwill precipitate at last."
  ],
  [
    "Which of the following salts will give highest pH in water?",
    [
      "KCl",
      "NaCl",
      "Na[[SUB:2]]CO[[SUB:3]]",
      "CuSO[[SUB:4]]"
    ],
    3,
    "AIPMT 2014 · Salt Hydrolysis",
    "Na[[SUB:2]]CO[[SUB:3]] is salt of\nstrong base, NaOH and weak acid, H[[SUB:2]]CO[[SUB:3]] hence\nthe pH value of the solution will be high."
  ],
  [
    "Using the Gibb's energy change, $\\Delta$G[[SUP:o]] = +63.3 kJ, for the following reaction,\n\nAg[[SUB:2]]CO[[SUB:3(s)]] $\\rightleftharpoons$ 2 Ag[[SUP:+]][[SUB:(aq)]] + CO[[SUB:3]][[SUP:2$-$]] [[SUB:(aq)]]\n\nthe K[[SUB:sp]] of Ag[[SUB:2]]CO[[SUB:3(s)]] in water at 25[[SUP:o]]C is\n\n(R = 8.314 J K[[SUP:$-$1]] mol[[SUP:$-$1]])",
    [
      "3.2 $\\times$ 10[[SUP:$-$26]]",
      "8.0 $\\times$ 10[[SUP:$-$12]]",
      "2.9 $\\times$ 10[[SUP:$-$3]]",
      "7.9 $\\times$ 10[[SUP:$-$2]]"
    ],
    2,
    "AIPMT 2014 · Solubility Product And Common Ion Effect",
    "We know, $\\Delta$G[[SUP:o]] = – 2.303 RT log K[[SUB:sp]]\n\n$\\therefore$ 63300 = – 2.303 × 8.314 × 298 log K[[SUB:sp]]\n\n$\\Rightarrow$ log K[[SUB:sp]] = -11.09\n\n$\\Rightarrow$ K[[SUB:sp]] = 10[[SUP:-11.09]]\n\n= 8.0 × 10[[SUP:–12]]"
  ],
  [
    "Accumulation of lactic acid (HC[[SUB:3]]H[[SUB:5]]O[[SUB:3]]), a monobasic acid in tissues leads to pain and a feeling of fatigue. In a 0.10 M aqueous solution, lactic acid is 3.7% dissociated. The value of dissociation constant, K[[SUB:a]], for this acid will be",
    [
      "1.4 $\\times$ 10[[SUP:$-$5]]",
      "1.4 $\\times$ 10[[SUP:$-$4]]",
      "3.7 $\\times$ 10[[SUP:$-$4]]",
      "2.8 $\\times$ 10[[SUP:$-$4]]"
    ],
    2,
    "NEET 2013 (Karnataka) · Ostwalds Dilution Law And Concept Of Acid And Base",
    "$\\alpha =\\sqrt{\\frac{K_{a}}{c}}$\n\n$\\Rightarrow$ 0.037 = $\\sqrt{\\frac{K_{a}}{0.10}}$\n\n$\\Rightarrow$ K[[SUB:a]] = (0.037)[[SUP:2]] $\\times$ 0.10\n\n= 1.37 ×10[[SUP:–4]]\n\n$\\simeq$ 1.4 $\\times$ 10[[SUP:$-$4]]"
  ],
  [
    "At 100[[SUP:o]]C the K[[SUB:w]] of water is 55 times its value at 25[[SUP:o]]C. What will be the pH of neutral solution? (log 55 = 1.74)",
    [
      "7.00",
      "7.87",
      "5.13",
      "6.13"
    ],
    4,
    "NEET 2013 (Karnataka) · Ph Buffer And Indicators",
    "K[[SUB:w]] at 25[[SUP:o]]C = 1 × 10[[SUP:–14]]\n\nAt 25ºC\n\nK[[SUB:w]] = [H[[SUP:+]]] [OH[[SUP:–]]] = 10[[SUP:–14]]\n\nAt 100°C (given)\n\nK[[SUB:w]] = [H[[SUP:+]]] [OH[[SUP:–]]] = 55 × 10[[SUP:–14]]\n\nfor a neutral solution\n\n[H[[SUP:+]]] = [OH[[SUP:–]]]\n\n[H[[SUP:+]]][[SUP:2]] = 55 × 10[[SUP:–14]]\n\nor [H[[SUP:+]]] = (55 × 10–14)[[SUP:1/2]]\n\npH = – log [H[[SUP:+]]]\n\nOn taking log on both side\n\n– log [H[[SUP:+]]] = –log (55 × 10[[SUP:–14]])[[SUP:1/2]]\n\n$\\Rightarrow$ pH = $-\\frac{1}{2}\\log 55+7=7-0.87$\n\n$\\Rightarrow$ pH = 6.13"
  ],
  [
    "The values of K[[SUB:sp]] of CaCO[[SUB:3]] and CaC[[SUB:2]]O[[SUB:4]] are 4.7 $\\times$ 10[[SUP:$-$9]] and 1.3 $\\times$ 10[[SUP:$-$9]] respectively at 25[[SUP:o]]C. If the mixture of these two is washed with water, what is the concentration of Ca[[SUP:2+]] ions in water ?",
    [
      "5.831 $\\times$ 10[[SUP:$-$5]] M",
      "6.856 $\\times$ 10[[SUP:$-$5]] M",
      "3.606 $\\times$ 10[[SUP:$-$5]] M",
      "7.746 $\\times$ 10[[SUP:$-$5]] M"
    ],
    4,
    "NEET 2013 (Karnataka) · Solubility Product And Common Ion Effect",
    "[[TABLE]]\n[[TH]]CaCO[[SUB:3]] || $\\rightarrow$ || Ca[[SUP:2+]] || + || CO[[SUB:3]][[SUP:2-]]\n|| || x || || x\n[[/TABLE]]\n\n[[TABLE]]\n[[TH]]CaC[[SUB:2]]O[[SUB:4]] || $\\rightarrow$ || Ca[[SUP:2+]] || + || C[[SUB:2]]O[[SUB:4]][[SUP:2-]]\n|| || y || || y\n[[/TABLE]]\n\n[Ca[[SUP:2+]]] = x + y\n\nNow, K[[SUB:sp]] (CaCO[[SUB:3]]) = [Ca[[SUP:2+]]] [CO[[SUB:3]]\n[[SUP:2-]]]\n\nor 4.7 × 10[[SUP:–9]] = (x + y)x .......(1)\n\nsimilarly, K[[SUB:sp]] (CaC[[SUB:2]]O[[SUB:4]]) = [Ca[[SUP:2+]]] [C[[SUB:2]]O[[SUB:4]][[SUP:2–]]]\n\nor 1.3 × 10[[SUP:–9]] = (x + y)y .......(2)\n\nDividing equation (1) and (2), we get\n\n$\\frac{x}{y}=3.6$\n\n$\\therefore$ x = 3.6y\n\nPutting in equation (2) we get\n\ny(3.6y + y) = 1.3 × 10[[SUP:–9]]\n\n$\\Rightarrow$ y = 1.68 $\\times$ 10[[SUP:-5]]\n\nand x = 3.6 $\\times$ 1.68 $\\times$ 10[[SUP:-5]] = 6.048 $\\times$ 10[[SUP:-5]]\n\n$\\therefore$ [Ca[[SUP:2+]]] = (x + y) = (6.048 $\\times$ 10[[SUP:-5]]) + (1.68 $\\times$ 10[[SUP:-5]])\n\n$\\therefore$ [Ca[[SUP:2+]]] = 7.746 × 10[[SUP:–5]] M"
  ],
  [
    "The dissociation constant of weak acid is 1 $\\times$ 10[[SUP:$-$4]]. In order to prepare a buffer solution with a pH = 5, the [Salt]/[Acid] ratio should be",
    [
      "4 : 5",
      "10 : 1",
      "5 : 4",
      "1 : 10"
    ],
    2,
    "NEET 2013 (Karnataka) · Ph Buffer And Indicators",
    "Given, K[[SUB:a]] = 1 × 10[[SUP:–4]]\n\npK[[SUB:a]] = – log (1× 10[[SUP:–4]]) = 4\n\npH = pK[[SUB:a]] + log $\\frac{[Salt]}{[Acid]}$\n\n$\\Rightarrow$ 5 = 4 + log $\\frac{[Salt]}{[Acid]}$\n\n$\\Rightarrow$ log $\\frac{[Salt]}{[Acid]}$ = 1\n\n$\\Rightarrow$ $\\frac{[Salt]}{[Acid]}$ = 10 = 10 : 1"
  ],
  [
    "KMnO[[SUB:4]] can be prepared from K[[SUB:2]]MnO[[SUB:4]] as per the reaction,\n\n3MnO[[SUB:4]][[SUP:2$-$]] + 2H[[SUB:2]]O $\\rightleftharpoons$ 2MnO[[SUB:4]][[SUP:$-$]] + MnO[[SUP:2]] + 4OH[[SUP:$-$]]\n\nThe reaction can go to completion by removing OH[[SUP:$-$]] ions by adding",
    [
      "CO[[SUB:2]]",
      "SO[[SUB:2]]",
      "HCl",
      "KOH"
    ],
    1,
    "NEET 2013 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "KOH is the base thus, it gives OH[[SUP:–]]\nions thus\nit cannot remove OH[[SUP:–]]\nions from reaction mixture\nbut it adds on the concentration of OH[[SUP:–]]\nions.\n\nSo,\nan acid must be added but if a strong acid is added\nto the reaction mixture then in acidic condition the\nMnO[[SUB:4]]\n[[SUP:–]]\nformed reduces to give Mn[[SUP:2+]] thus, HCl\nwhich is a strong acid and SO[[SUB:2]] which on treating\nwith water forms a strong H[[SUB:2]]SO[[SUB:4]] cannot be used\nfor this purpose.\n\nThus, CO[[SUB:2]] which forms H[[SUB:2]]CO[[SUB:3]] a\nweak acid reacts to remove OH[[SUP:–]]\nbut not that much\nacidic that MnO[[SUB:4]]\n[[SUP:–]]\nundergo reduction. Thus, CO[[SUB:2]] is\nused for this reaction for completion."
  ],
  [
    "Which of these is least likely to act as a Lewis base ?",
    [
      "BF[[SUB:3]]",
      "PF[[SUB:3]]",
      "CO",
      "F[[SUP:$-$]]"
    ],
    1,
    "NEET 2013 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "A Lewis base donates an electron pair. F[[SUP:$-$]], PF[[SUB:3]] (lone pair on P) and CO (lone pair on C) all have an electron pair to donate, so they can act as Lewis bases.\n\nBF[[SUB:3]] has no lone pair on boron and an incomplete octet, so it accepts an electron pair and acts as a Lewis acid.\n\nHence BF[[SUB:3]] is the least likely to act as a Lewis base."
  ],
  [
    "pH of a saturated solution of Ba(OH)[[SUB:2]] is 12. The value of solubility product (K[[SUB:sp]]) of Ba(OH)[[SUB:2]] is",
    [
      "3.3 $\\times$ 10[[SUP:$-$7]]",
      "5.0 $\\times$ 10[[SUP:$-$7]]",
      "4.0 $\\times$ 10[[SUP:$-$6]]",
      "5.0$\\times$ 10[[SUP:$-$6]]"
    ],
    2,
    "AIPMT 2012 Prelims · Solubility Product And Common Ion Effect",
    "[[TABLE]]\n[[TH]] || Ba(OH)[[SUB:2]] || ⇌ || Ba[[SUP:2+]] || + || 2OH[[SUP:–]]\nAt equilibrium || || || x || || 2x\n[[/TABLE]]\n\npH = – log[H[[SUP:+]]]\n\n12 = – log [H[[SUP:+]]]\n\n$\\Rightarrow$ [H[[SUP:+]]] = 10[[SUP:–12]]\n\nAs, [H[[SUP:+]]][OH[[SUP:–]]\n] = 10[[SUP:–14]]\n\n10[[SUP:–12]] [OH[[SUP:–]]\n] = 10[[SUP:–14]]\n\n$\\Rightarrow$ [OH[[SUP:–]]\n] = 10[[SUP:–2]]\n\nAs [OH[[SUP:–]]\n] = 2x = 10[[SUP:–2]] then x = 5.0 × 10[[SUP:–3]]\n\nNow, K[[SUB:sp]] = [Ba[[SUP:2+]]][OH[[SUP:–]]\n][[SUP:2]]\n\nK[[SUB:sp]] = (5 × 10[[SUP:–3]]) (10[[SUP:–2]])[[SUP:2]]\n= 5.0 × 10[[SUP:–7]]"
  ],
  [
    "Equimolar solutions of the following substances were prepared separately. Which one of these will record the highest pH value ?",
    [
      "BaCl[[SUB:2]]",
      "AlCl[[SUB:3]]",
      "LiCl",
      "BeCl[[SUB:2]]"
    ],
    1,
    "AIPMT 2012 Prelims · Salt Hydrolysis",
    "All of the given salts have same anion i.e., Cl\nwhich on hydrolysis gives HCl which is a strong\nacid.\n\nNow, among the salts which have cation that\ngives a strongest base on hydrolysis of salt have\nthe highest pH value. As Ba form Ba(OH)[[SUB:2]] which\nis a stronger base thus, it results in the highest pH\nvalue."
  ],
  [
    "Buffer solutions have constant acidity and alkalinity because",
    [
      "these give unionised acid or base on reaction with added acid or alkali",
      "acids and alkalies in these solutions are shielded from attack by other ions",
      "they have large excess of H[[SUP:+]] or OH[[SUP:$-$]] ions",
      "they have fixed value of pH"
    ],
    1,
    "AIPMT 2012 Prelims · Ph Buffer And Indicators",
    "For this example,\n\nCH[[SUB:3]]COOH ⇌ CH[[SUB:3]]COO[[SUP:–]] + H[[SUP:+]] ;\n\nCH[[SUB:3]]COONa ⇌ CH[[SUB:3]]COO[[SUP:–]] + Na[[SUP:+]]\n\nwhen few drops of HCl are added to this buffer,\nthe H[[SUP:+]] of HCl immediatly combine with\nCH[[SUB:3]]COO[[SUP:–]] ions to form undissociated acetic\nacid molecules. Thus there will be no H[[SUP:+]] ions to\ncombine with CH[[SUB:3]]COO[[SUP:–]] ions to form\nundissociated acetic acid molecules. Thus there\nwill be no appreciable change in its pH value.\nLike wise if few drops of NaOH are added, the\nOH[[SUP:–]] ions will combine with H[[SUP:+]] ions to form\nunionised water molecule. Thus pH of solution\nwill remain constant."
  ],
  [
    "In qualitative analysis, the metals of group I can be separated from other ions by precipitating them as chloride salts. A solution initially contains Ag[[SUP:+]] and pb[[SUP:2+]] at a concentration of 0.10 M. Aqueous HCl is added to this solution until the Cl[[SUP:$-$]] concentration is 0.10 M. What will the concentrations of Ag[[SUP:+]] and Pb[[SUP:2+]] be at equilibrium ?\n\n(K[[SUB:sp]] for AgCl = 1.8 $\\times$ 10[[SUP:$-$10]], K[[SUB:sp]] for PbCl[[SUB:2]] = 1.7 $\\times$ 10[[SUP:$-$5]])",
    [
      "[Ag[[SUP:+]]] = 1.8 $\\times$ 10[[SUP:$-$7]] M, [Pb[[SUP:2+]]] = 1.7 $\\times$ 10[[SUP:$-$6]] M",
      "[Ag[[SUP:+]]] = 1.8 $\\times$ 10[[SUP:$-$11]] M, [Pb[[SUP:2+]]] = 8.5 $\\times$ 10[[SUP:$-$5]] M",
      "[Ag[[SUP:+]]] = 1.8 $\\times$ 10[[SUP:$-$9]] M, [Pb[[SUP:2+]]] = 1.7 $\\times$ 10[[SUP:$-$3]] M",
      "[Ag[[SUP:+]]] = 1.8 $\\times$ 10[[SUP:$-$11]] M, [Pb[[SUP:2+]]] = 1.7 $\\times$ 10[[SUP:$-$4]] M"
    ],
    3,
    "AIPMT 2011 Mains · Solubility Product And Common Ion Effect",
    "K[[SUB:sp]][AgCl] = [Ag[[SUP:+]]][Cl[[SUP:-]]]\n\n$\\Rightarrow$ [Ag[[SUP:+]]] = $\\frac{1.8\\times 10^{-10}}{10^{-1}}$ = 1.8 $\\times$ 10[[SUP:$-$9]] M\n\nK[[SUB:sp]][PbCl[[SUB:2]]] = [Pb[[SUP:2+]]][Cl[[SUP:-]]][[SUP:2]]\n\n$\\Rightarrow$ [Pb[[SUP:2+]]] = $\\frac{1.7\\times 10^{-5}}{10^{-1}\\times 10^{-1}}$ = 1.7 $\\times$ 10[[SUP:$-$3]] M"
  ],
  [
    "A buffer solution is prepared in which the concentration of NH[[SUB:3]] is 0.30 M and the concentration of NH[[SUP:+]][[SUB:4]] is 0.20 M. If the equilibrium constant, K[[SUB:b]] for NH[[SUB:3]] equals 1.8 $\\times$ 10[[SUP:$-$5]], what is the pH of this solution? (log 2.7 = 0.43)",
    [
      "9.08",
      "9.43",
      "11.72",
      "8.73"
    ],
    2,
    "AIPMT 2011 Prelims · Ph Buffer And Indicators",
    "pOH = pK[[SUB:b]] + log $\\frac{[Salt]}{[Base]}$\n\n= – log K[[SUB:b]] + log $\\frac{[Salt]}{[Base]}$\n\n= – log 1.8× 10[[SUP:–5]] + log $\\frac{0.20}{0.30}$\n\n= 5 – 0.25 + (–0.176) = 4.57\n\nNow, pH = 14 – pOH = 14 – 4.57 = 9.43"
  ],
  [
    "Which of the following is least likely to behave as Lewis base?",
    [
      "H[[SUB:2]]O",
      "NH[[SUB:3]]",
      "BF[[SUB:3]]",
      "OH[[SUP:$-$]]"
    ],
    3,
    "AIPMT 2011 Prelims · Ostwalds Dilution Law And Concept Of Acid And Base",
    "The species which have a lone pair of electrons\nto donate or a negative charge on it can act as a\nLewis base. Here, N atom in NH[[SUB:3]] and O atom\nin H[[SUB:2]]O have lone pair of electrons available for\ndonation. In OH[[SUP:–]]\nthe negative charge on it results\nin to behave it as a Lewis base. But BF[[SUB:3]] is an electron\ndeficient species thus, it is least likely to behave as\nLewis base."
  ],
  [
    "If pH of a saturated solution of Ba(OH)[[SUB:2]] is 12, the value of its K[[SUB:sp]] is",
    [
      "4.00 $\\times$ 10[[SUP:$-$6]] M[[SUP:3]]",
      "4.00 $\\times$ 10[[SUP:$-$7]] M[[SUP:3]]",
      "5.00 $\\times$ 10[[SUP:$-$6]] M[[SUP:3]]",
      "5.00$\\times$ 10[[SUP:$-$7]] M[[SUP:3]]"
    ],
    4,
    "AIPMT 2010 Prelims · Solubility Product And Common Ion Effect",
    "[[TABLE]]\n[[TH]] || Ba(OH)[[SUB:2]] || ⇌ || Ba[[SUP:2+]] || + || 2OH\nAt equilibrium || || || x || || 2x\n[[/TABLE]]\n\npH = – log[H[[SUP:+]]]\n\n12 = – log [H[[SUP:+]]]\n\n$\\Rightarrow$ [H[[SUP:+]]] = 10[[SUP:–12]]\n\nAs, [H[[SUP:+]]][OH[[SUP:–]]\n] = 10[[SUP:–14]]\n\n10[[SUP:–12]] [OH[[SUP:–]]\n] = 10[[SUP:–14]]\n\n$\\Rightarrow$ [OH[[SUP:–]]\n] = 10[[SUP:–2]]\n\nAs [OH[[SUP:–]]\n] = 2x = 10[[SUP:–2]] then x = 5.0 × 10[[SUP:–3]]\n\nNow, K[[SUB:sp]] = [Ba[[SUP:2+]]][OH[[SUP:–]]\n][[SUP:2]]\n\nK[[SUB:sp]] = (5 × 10[[SUP:–3]]) (10[[SUP:–2]])[[SUP:2]]\n= 5.0 × 10[[SUP:–7]]"
  ],
  [
    "What is [H[[SUP:+]]] in mol/L of a solution that is 0.20 M in CH[[SUB:3]]COONa and 0.10 M in CH[[SUB:3]]COOH? K[[SUB:a]] for CH[[SUB:3]]COOH = 1.8 $\\times$ 10[[SUP:$-$5]]",
    [
      "3.5 $\\times$ 10[[SUP:$-$4]]",
      "1.1 $\\times$ 10[[SUP:$-$5]]",
      "1.8 $\\times$ 10[[SUP:$-$5]]",
      "9.0 $\\times$ 10[[SUP:$-$6]]"
    ],
    4,
    "AIPMT 2010 Prelims · Ph Buffer And Indicators",
    "CH[[SUB:3]]COOH and CH[[SUB:3]]COONa constitute to\nform an acidic buffer.\n\n$\\Rightarrow$ pH = pKa + log$\\frac{[Salt]}{[Acid]}$\n\npH = –log(1.8 × 10[[SUP:–5]]) + log $\\frac{(0.20)}{(0.10)}$\n\n= 4.74 + log 2\n\n= 4.74 + 0.3010 = 5.041\n\nNow, pH = – log[H[[SUP:+]]]\n\n$\\Rightarrow$ 5.041 = – log[H[[SUP:+]]]\n\n$\\Rightarrow$ [H[[SUP:+]]] = 10[[SUP:–5.041]] = 9.0 × 10[[SUP:–6]]\nmol L[[SUP:–1]]"
  ],
  [
    "In a buffer solution containing equal concentration of B[[SUP:$-$]] and HB, the K[[SUB:b]] for B[[SUP:$-$]] is 10[[SUP:$-$10]]. The pH of buffer solution is",
    [
      "10",
      "7",
      "6",
      "4"
    ],
    4,
    "AIPMT 2010 Prelims · Ph Buffer And Indicators",
    "pOH = pK[[SUB:b]] + log $\\frac{[Salt]}{[Acid]}$\n\n$\\Rightarrow$ pOH = - log K[[SUB:b]] + log $\\frac{[Salt]}{[Acid]}$\n\n$\\Rightarrow$ pOH = –log10[[SUP:–10]] + log 1\n\n[As conc. of HB and B[[SUP:–]]\nare same]\n\n$\\Rightarrow$ pOH = 10\n\n$\\Rightarrow$ pH = 14 – pOH = 14 – 10 = 4"
  ],
  [
    "Which of the following molecules acts as a Lewis acid?",
    [
      "(CH[[SUB:3]])[[SUB:2]]O",
      "(CH[[SUB:3]])[[SUB:3]]P",
      "(CH[[SUB:3]])[[SUB:3]]N",
      "(CH[[SUB:3]])[[SUB:3]]B"
    ],
    4,
    "AIPMT 2009 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "CH[[SUB:3]])[[SUB:3]] B – is an electron deficient compound due to inclete octate of B, thus\nbehave as a lewis acid."
  ],
  [
    "The ionization constant of ammonium hydroxide is 1.77 $\\times$ 10[[SUP:$-$5]] at 298 K. Hydrolysis constant of ammonium chloride is",
    [
      "6.50 $\\times$ 10[[SUP:$-$12]]",
      "5.65 $\\times$ 10[[SUP:$-$13]]",
      "5.65 $\\times$ 10[[SUP:$-$12]]",
      "5.65 $\\times$ 10[[SUP:$-$10]]"
    ],
    4,
    "AIPMT 2009 · Salt Hydrolysis",
    "Ammonium chloride is a salt of weak base\nand strong acid. In this case hydrolysis constant\nK[[SUB:h]] can be calculated as\n\nK[[SUB:h]] = $\\frac{K_{w}}{K_{b}}$ = $\\frac{10^{-14}}{1.77\\times 10^{-5}}$ = 5.65 $\\times$ 10[[SUP:$-$10]]"
  ],
  [
    "What is the [OH[[SUP:$-$]]] in the final solution prepared by mixing 20.0 mL of 0.050 M HCl with 30.0 mL of 0.10 M Ba(OH)[[SUB:2]]?",
    [
      "0.40 M",
      "0.0050 M",
      "0.12 M",
      "0.10 M"
    ],
    4,
    "AIPMT 2009 · Ph Buffer And Indicators",
    "Number of equivalents of\nH[[SUP:+]] = 20.0 × 0.050 milliequivalents\n\n= 1.0 milliequivalents\n\nNumber of equivalents of OH[[SUP:–]]\n= 2 × 30.0 × 0.10\n\n= 6.0 milliequivalents\n\n$\\therefore$ Equivalents of OH[[SUP:-]]\nleft after neutralization\n\n= 6 – 1 = 5 milliequivalents\n\nTotal volume after neutralization\n\n= 20.0 + 30.0 mL\n\n= 50 mL\n\n[OH[[SUP:-]]] = $\\frac{5}{50}$ = 0.1 M"
  ],
  [
    "If the concentration of OH[[SUP:$-$]] ions in the reaction\n\nFe(OH)[[SUB:3(s)]] $\\rightleftharpoons$ Fe[[SUP:3+]][[SUB:(aq)]] + 3OH[[SUP:$-$]][[SUB:(aq)]]\n\nis decreased by 1/4 times, then equilibrium concentration of Fe[[SUP:3+]] will increase by",
    [
      "64 times",
      "4 times",
      "8 times",
      "16 times"
    ],
    1,
    "AIPMT 2008 · Solubility Product And Common Ion Effect",
    "Fe(OH)[[SUB:3(s)]] $\\rightleftharpoons$ Fe[[SUP:3+]][[SUB:(aq)]] + 3OH[[SUP:$-$]][[SUB:(aq)]]\n\nEquilibrium constant, K[[SUB:c]] = $\\frac{[Fe^{3+}][OH^{-}]^{3}}{[Fe(OH)_{3}]}$\n\nWe know, equilibrium constant remains same at constant\ntemperature.\n\nNow, let the increase in concentration of Fe[[SUP:3+]] be x\ntimes.\n\n$\\therefore$ K[[SUB:c]] = $\\frac{[x\\times Fe^{3+}][\\frac{1}{4}\\times OH^{-}]^{3}}{[Fe(OH)_{3}]}$\n\n= $\\frac{x}{64}\\frac{[Fe^{3+}][OH^{-}]^{3}}{[Fe(OH)_{3}]}$\n\n$\\Rightarrow$ K[[SUB:c]] = $\\frac{x}{64}$K[[SUB:c]]\n\n$\\Rightarrow$ $\\frac{x}{64}$ = 1\n\n$\\Rightarrow$ x = 64"
  ],
  [
    "Equal volumes of three acid solutions of pH 3, 4 and 5 are mixed in a vessel. What will be the H[[SUP:+]] ion concentration in the mixture?",
    [
      "3.7 $\\times$ 10[[SUP:$-$3]] M",
      "1.11 $\\times$ 10[[SUP:$-$3]] M",
      "1.11 $\\times$ 10[[SUP:$-$4]] M",
      "3.7 $\\times$ 10[[SUP:$-$4]] M"
    ],
    4,
    "AIPMT 2008 · Ph Buffer And Indicators",
    "We know, pH = – log[H[[SUP:+]]]\n\nFor pH = 3, 3 = – log [H[[SUP:+]]]\n\n$\\Rightarrow$ [H[[SUP:+]]] = 10[[SUP:–3]] M\n\nFor pH = 4 , 4 = – log [H[[SUP:+]]]\n\n$\\Rightarrow$ [H[[SUP:+]]] = 10[[SUP:–4]] M\n\nFor pH = 5, 5 = – log [H[[SUP:+]]]\n\n$\\Rightarrow$ [H[[SUP:+]]] = 10[[SUP:–5]] M\n\nTotal concentration of [H[[SUP:+]]]\n\nM = $\\frac{10^{-3}(1+0.1+0.01)}{3}$\n\nM(V[[SUB:1]] +V[[SUB:2]] + V[[SUB:3]]) = M[[SUB:1]]V[[SUB:1]] + M[[SUB:2]]V[[SUB:2]] + M[[SUB:3]]V[[SUB:3]]\n\nAs V[[SUB:1]] = V[[SUB:2]] = V[[SUB:3]] = V\n\n$\\Rightarrow$M(3V) = (M[[SUB:1]] + M[[SUB:2]] + M[[SUB:3]])V\n\n$\\Rightarrow$ 3M = (10[[SUP:–3]] + 10[[SUP:–4]] + 10[[SUP:–5]])\n\n= $\\frac{1.11\\times 10^{-3}}{3}$\n\n= 3.7 $\\times$ 10[[SUP:$-$4]] M"
  ],
  [
    "A weak acid, HA, has a K[[SUB:a]] of 1.00 $\\times$ 10[[SUP:$-$5]]. If 0.100 mol of this acid is dissolved in one litre of water, the percentage of acid dissociated at equilibrium is closest to",
    [
      "1.00%",
      "99.9%",
      "0.100%",
      "99.0%"
    ],
    1,
    "AIPMT 2007 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "For weak acid degree of dissociation,\n\n$\\alpha$ = $\\sqrt{\\frac{K_{a}}{C}}$\n\n= $\\sqrt{\\frac{1\\times 10^{-5}}{0.1}}=10^{-2}$ = 1.00 %"
  ],
  [
    "Calculate the pOH of a solution at 25[[SUP:o]]C that contains 1 $\\times$ 10[[SUP:$-$10]] M of hydronium ions, i.e. H[[SUB:3]]O[[SUP:+]].",
    [
      "4.000",
      "9.000",
      "1.000",
      "7.000"
    ],
    1,
    "AIPMT 2007 · Ph Buffer And Indicators",
    "Given, [H[[SUB:3]]O[[SUP:+]].] = 1 $\\times$ 10[[SUP:$-$10]]\n\n$\\Rightarrow$ pH = 10\n\nAlso we know, pH + pOH = 14\n\n$\\Rightarrow$ pOH = 14 - pH = 14 - 10 = 4"
  ],
  [
    "Which of the following pairs constitutes a buffer?",
    [
      "HCl and KCl",
      "HNO[[SUB:2]] and NaNO[[SUB:2]]",
      "NaOH and NaCl",
      "HNO[[SUB:3]] and NH[[SUB:4]]NO[[SUB:3]]"
    ],
    2,
    "AIPMT 2006 · Ph Buffer And Indicators",
    "HNO[[SUB:2]] is a weak acid and NaNO[[SUB:2]] is its salt\nthus these two constitute to form an acidic buffer."
  ],
  [
    "The hydrogen ion concentration of a 10[[SUP:$-$8]] M, HCl aqueous solution at 298 K (K[[SUB:w]] = 10[[SUP:$-$14]]) is",
    [
      "1.0 $\\times$ 10[[SUP:$-$8]] M",
      "1.0 $\\times$ 10[[SUP:$-$6]] M",
      "1.0525 $\\times$ 10[[SUP:$-$7]] M",
      "9.525 $\\times$ 10[[SUP:$-$8]] M"
    ],
    3,
    "AIPMT 2006 · Ph Buffer And Indicators",
    "In HCl solution [H[[SUP:+]]] = 10[[SUP:-8]] M\n\nAlso from water, [H[[SUP:+]]] = 10[[SUP:-7]] M\n\n$\\therefore$ Total [H[[SUP:+]]] = 10[[SUP:-8]] M + 10[[SUP:-7]] M\n\n= 1.1 ×10[[SUP:–7]] M\n\n$\\simeq$ 1.0525 $\\times$ 10[[SUP:$-$7]] M"
  ],
  [
    "At 25[[SUP:o]]C, the dissociation constant of a base, BOH, is 1.0 $\\times$ 10[[SUP:$-$12]]. The concentration of hydroxyl ions in 0.01 M aqueous solution of the base would be",
    [
      "1.0 $\\times$ 10[[SUP:$-$5]] mol L[[SUP:$-$1]]",
      "1.0 $\\times$ 10[[SUP:$-$6]] mol L[[SUP:$-$1]]",
      "2.0 $\\times$ 10[[SUP:$-$6]] mol L[[SUP:$-$1]]",
      "1.0 $\\times$ 10[[SUP:$-$7]] mol L[[SUP:$-$1]]"
    ],
    4,
    "AIPMT 2005 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "[[TABLE]]\n[[TH]] || BOH || ⇌ || B[[SUP:+]] || + || OH[[SUP:-]]\nInitially || C || || 0 || || 0\nAt equilibbrium || C - C$\\alpha$ || || C$\\alpha$ || || C$\\alpha$\n[[/TABLE]]\n\n[OH[[SUP:-]]] = C$\\alpha$\n\n$\\Rightarrow$ [OH[[SUP:-]]] = $\\sqrt{K_{b}C}$\n\n$\\Rightarrow$ [OH[[SUP:-]]] = $\\sqrt{1\\times 10^{-12}\\times 10^{-2}}$\n\n= 1.0 $\\times$ 10[[SUP:$-$7]] mol L[[SUP:$-$1]]"
  ],
  [
    "H[[SUB:2]]S gas when passed through a solution of cations containing HCl precipitates the cations of second group of qualitative analysis but not those belonging to the fourth group. It is because",
    [
      "presence of HCl decreases the sulphide ion concentration",
      "solubility product of group II sulphides is more than that of group IV sulphates",
      "presence of HCl increases the sulphide ion concentration",
      "sulphides of group IV cations are unstable in HCl."
    ],
    1,
    "AIPMT 2005 · Solubility Product And Common Ion Effect",
    "H[[SUB:2]]S ⇌ H[[SUP:+]] + HS[[SUP:–]]\n\nHCl ⇌ H[[SUP:+]] + Cl[[SUP:–]]\n\nIn presence of HCl this ionization of H[[SUB:2]]S is\nsuppressed due to the presence of extra H[[SUP:+]] ions\nfrom HCl and produces\nless amount of sulphide ions due to common\nion effect, thus HCl decreases the solubility\nof H[[SUB:2]]S which is sufficient to precipitate II[[SUP:nd]]\ngroup radicals."
  ],
  [
    "The solubility product of a sparingly soluble salt AX[[SUB:2]] is 3.2 $\\times$ 10[[SUP:$-$11]]. Its solubility (in moles/L) is",
    [
      "5.6 $\\times$ 10[[SUP:$-$6]]",
      "3.1 $\\times$ 10[[SUP:$-$4]]",
      "2 $\\times$ 10[[SUP:$-$4]]",
      "4 $\\times$ 10[[SUP:$-$4]]"
    ],
    3,
    "AIPMT 2004 · Solubility Product And Common Ion Effect",
    "[[TABLE]]\n[[TH]]AX[[SUB:2]] || ⇌ || A[[SUP:2+]] || + || 2X[[SUP:-]]\ns || || s || || 2s\n[[/TABLE]]\n\nK[[SUB:sp]] = = [A[[SUP:2+]]] [X[[SUP:–]]\n][[SUP:2]]\n= s × (2s)[[SUP:2]]\n= 4s[[SUP:3]]\n\n$\\Rightarrow$ 3.2 $\\times$ 10[[SUP:$-$11]] = 4s[[SUP:3]]\n\n$\\Rightarrow$ s[[SUP:3]]\n= 8 × 10[[SUP:–12]]\n\n$\\Rightarrow$ s = 2 × 10[[SUP:–4]] mol L[[SUP:–1]]"
  ],
  [
    "The rapid change of pH near the stoichiometric point of an acid-base titration is the basis of indicator detection. pH of the solution is related to ratio of the concentrations of the conjugate acid (HIn) and base (In[[SUP:$-$]]) forms of the indicator by the expression",
    [
      "$\\log \\frac{[In^{-}]}{[HIn]}=pK_{In}-pH$",
      "$\\log \\frac{[HIn]}{[In^{-}]}=pK_{In}-pH$",
      "$\\log \\frac{[HIn]}{[In^{-}]}=pH-pK_{In}$",
      "$\\log \\frac{[In^{-}]}{[HIn]}=pH-pK_{In}$"
    ],
    4,
    "AIPMT 2004 · Ph Buffer And Indicators",
    "For an acid-base indicator\n\nH[[SUB:In]] ⇌ H[[SUP:+]] + In[[SUP:-]]\n\nK[[SUB:in]] = $\\frac{[H^{+}][In^{-}]}{[H_{in}]}$\n\n$\\Rightarrow$ $[H^{+}]=\\frac{K_{in}[In^{-}]}{[H_{in}]}$\n\nTake – log on both sides\n\n$-\\log [H^{+}]=-\\log (\\frac{K_{in}[In^{-}]}{[H_{in}]})$\n\n$\\Rightarrow$ pH = –log K[[SUB:In]] + $\\log \\frac{[In^{-}]}{[H_{in}]}$\n\n$\\Rightarrow$ pH = pK[[SUB:In]] + $\\log \\frac{[In^{-}]}{[H_{in}]}$\n\n$\\Rightarrow$ $\\log \\frac{[In^{-}]}{[H_{in}]}$ = pH - pK[[SUB:In]]"
  ],
  [
    "The solubility product of AgI at 25[[SUP:o]]C is 1.0 $\\times$ 10[[SUP:$-$16]] mol[[SUP:2]] L[[SUP:$-$2]]. The solubility of AgI in 10[[SUP:$-$4]] N solution of KI at 25[[SUP:o]]C is approximately (in mol L[[SUP:$-$1]])",
    [
      "1.0 $\\times$ 10[[SUP:$-$16]]",
      "1.0 $\\times$ 10[[SUP:$-$12]]",
      "1.0 $\\times$ 10[[SUP:$-$10]]",
      "1.0 $\\times$ 10[[SUP:$-$8]]"
    ],
    2,
    "AIPMT 2003 · Solubility Product And Common Ion Effect",
    "[[TABLE]]\n[[TH]]AgI || ⇌ || Ag[[SUP:+]] || + || I[[SUP:-]]\ns || || s || || s\n[[/TABLE]]\n\nK[[SUB:sp]] = s[[SUP:2]]\n\n$\\Rightarrow$ 1.0 × 10[[SUP:–16]] = s[[SUP:2]]\n\n$\\Rightarrow$ s = 1.0 × 10[[SUP:–8]] mol L[[SUP:–1]]\n\n$\\therefore$ [Ag[[SUP:+]]] = 1.0 × 10[[SUP:–8]] mol L[[SUP:–1]]\n\nAlso, in 10[[SUP:–4]] N KI solution,\n\n[I[[SUP:–1]]]\n= (10[[SUP:–4]] + 1.0 × 10[[SUP:–8]]) mol L[[SUP:–1]]\n\n$\\Rightarrow$ [I[[SUP:–1]]]\n= (10[[SUP:–4]]) mol L[[SUP:–1]]\n\n[As 1.0 × 10[[SUP:–8]] mol L[[SUP:–1]] << 1.0 × 10[[SUP:–4]] mol L[[SUP:–1]]]\n\n$\\therefore$ K[[SUB:sp]] of AgI = [Ag[[SUP:+]]][I[[SUP:–]]]\n\n= (1.0 × 10[[SUP:–8]])(10[[SUP:–4]])\n\n= 1.0 × 10[[SUP:–12]] mol L[[SUP:–1]]"
  ],
  [
    "Solubility of MX[[SUB:2]] type electrolytes is 0.5 $\\times$ 10[[SUP:$-$4]] mole/lit., then find out K[[SUB:sp]] of electrolytes.",
    [
      "5 $\\times$ 10[[SUP:$-$12]]",
      "25 $\\times$ 10[[SUP:$-$10]]",
      "1 $\\times$ 10[[SUP:$-$13]]",
      "5 $\\times$ 10[[SUP:$-$13]]"
    ],
    4,
    "AIPMT 2002 · Solubility Product And Common Ion Effect",
    "[[TABLE]]\n[[TH]]MX[[SUB:2]] || ⇌ || Ag[[SUP:2+]] || + || 2X[[SUP:-]]\ns || || s || || 2s\n[[/TABLE]]\n\nK[[SUB:sp]] = [M[[SUP:2+]]] [X[[SUP:–]]][[SUP:2]]\n= (S)(2S)[[SUP:2]]\n= 4S[[SUP:3]]\n\n$\\Rightarrow$ K[[SUB:sp]] = 4(0.5 × 10[[SUP:–4]])[[SUP:3]]\n= 5 × 10[[SUP:–13]]"
  ],
  [
    "Which has highest pH?",
    [
      "CH[[SUB:3]]COOK",
      "Na[[SUB:2]]CO[[SUB:3]]",
      "NH[[SUB:4]]Cl",
      "NaNO[[SUB:3]]"
    ],
    2,
    "AIPMT 2002 · Salt Hydrolysis",
    "Na[[SUB:2]]CO[[SUB:3]] is a salt of weak acid H[[SUB:2]]CO[[SUB:3]] and\nstrong base NaOH, therefore, its aqueous\nsolution will be basic hence has pH more than 7."
  ],
  [
    "Solution of 0.1 N NH[[SUB:4]]OH and 0.1 N NH[[SUB:4]]Cl has pH 9.25. Then find out pK[[SUB:b]] of NH[[SUB:4]]OH",
    [
      "9.25",
      "4.75",
      "3.75",
      "8.25"
    ],
    2,
    "AIPMT 2002 · Ph Buffer And Indicators",
    "NH[[SUB:4]]OH and NH[[SUB:4]]Cl constitute to form a basic\nbuffer.\n\npOH = pK[[SUB:b]] + log $\\frac{[Salt]}{[Base]}$\n\nWe know, pOH+ pH = 14 or pOH = 14 – pH\n\n$\\therefore$ 14 - pH - $\\log \\frac{[Salt]}{[Base]}$ = pK[[SUB:b]]\n\n$\\Rightarrow$ 14 - 9.25 - $\\log \\frac{0.1}{0.1}$ = pK[[SUB:b]]\n\n$\\Rightarrow$ 14 – 9.25 – 0 = pK[[SUB:b]]\n\n$\\Rightarrow$ pK[[SUB:b]] = 4.75"
  ],
  [
    "In HS[[SUP:$-$]], I[[SUP:$-$]], R $-$ NH[[SUB:2]], NH[[SUB:3]] order of proton accepting tendency will be",
    [
      "I[[SUP:$-$]] > NH[[SUB:3]] > R $-$ NH[[SUB:2]] > HS[[SUP:$-$]]",
      "NH[[SUB:3]] > R $-$ NH[[SUB:2]] > HS[[SUP:$-$]] > I[[SUP:$-$]]",
      "R $-$ NH[[SUB:2]] > NH[[SUB:3]] > HS[[SUP:$-$]] > I[[SUP:$-$]]",
      "HS[[SUP:$-$]] > R $-$ NH[[SUB:2]] > NH[[SUB:3]] > I[[SUP:$-$]]"
    ],
    3,
    "AIPMT 2001 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "Strong base has higher tendency to accept\nthe proton. Increasing order of base and hence\nthe order of accepting tendency of proton is\n\nR $-$ NH[[SUB:2]] > NH[[SUB:3]] > HS[[SUP:$-$]] > I[[SUP:$-$]]"
  ],
  [
    "Ionisation constant of CH[[SUB:3]]COOH is 1.7 $\\times$ 10[[SUP:$-$5]] and concentration of H[[SUP:+]] ions is 3.4 $\\times$ 10[[SUP:$-$4]]. Then find out initial concentration of CH[[SUB:3]]COOH molecules.",
    [
      "3.4 $\\times$ 10[[SUP:$-$4]]",
      "3.4 $\\times$ 10[[SUP:$-$3]]",
      "6.8 $\\times$ 10[[SUP:$-$4]]",
      "6.8 $\\times$ 10[[SUP:$-$3]]"
    ],
    4,
    "AIPMT 2001 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "CH[[SUB:3]]COOH ⇌ CH[[SUB:3]]COO[[SUP:–]]\n+ H[[SUP:+]]\n\nK[[SUB:c]] = $\\frac{[CH_{3}COO^{-}][H^{+}]}{[CH_{3}COOH]}$\n\n$\\Rightarrow$ [CH[[SUB:3]]COOH] = $\\frac{3.4\\times 10^{-4}\\times 3.4\\times 10^{-4}}{1.7\\times 10^{-5}}$\n\n= 6.8 × 10[[SUP:–3]]"
  ],
  [
    "Solubility of M[[SUB:2]]S salt is 3.5 $\\times$ 10[[SUP:$-$6]] then find out solubility product.",
    [
      "1.7 $\\times$ 10[[SUP:$-$6]]",
      "1.7 $\\times$ 10[[SUP:$-$16]]",
      "1.7 $\\times$ 10[[SUP:$-$18]]",
      "1.7 $\\times$ 10[[SUP:$-$12]]"
    ],
    2,
    "AIPMT 2001 · Solubility Product And Common Ion Effect",
    "M[[SUB:2]]S ⇌ 2M[[SUP:+]] + S[[SUP:2–]]\n\nK[[SUB:sp]] = [M[[SUP:+]]][[SUP:2]][S[[SUP:2–]]] = (2s)[[SUP:2]](s) = 4s\n[[SUP:3]]\n\nK[[SUB:sp]] = 4(3.5 × 10[[SUP:–6]])[[SUP:3]]\n= 1.7 × 10[[SUP:–16]]"
  ],
  [
    "Correct relation between dissociation constants of a dibasic acid is",
    [
      "K[[SUB:a1]] = K[[SUB:a2]]",
      "K[[SUB:a1]] > K[[SUB:a2]]",
      "K[[SUB:a1]] < K[[SUB:a2]]",
      "K[[SUB:a1]] = $\\frac{1}{K_{a2}}$"
    ],
    2,
    "AIPMT 2000 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "In polyprotic acids the loss of second\nproton occurs much less readily than the first.\nUsually the K[[SUB:a]] values for successive loss of\nprotons from these acids differ by at least a factor\nof 10[[SUP:–3]].\n\n$\\therefore$ K[[SUB:a1]] > K[[SUB:a2]]"
  ],
  [
    "Conjugate acid of NH[[SUB:2]][[SUP:$-$]] is",
    [
      "NH[[SUB:4]]OH",
      "NH[[SUB:4]][[SUP:+]]",
      "NH[[SUB:2]][[SUP:$-$]]",
      "NH[[SUB:3]]"
    ],
    4,
    "AIPMT 2000 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "NH[[SUB:3]] after losing a proton (H[[SUP:+]]) gives\nNH[[SUB:2]][[SUP:–]]. So, NH[[SUB:3]] is the conjugate acid of NH[[SUB:2]][[SUP:–]].\n\nNote : Conjugate acid-base pair differ only by a proton."
  ],
  [
    "Which statement is wrong about pH and H[[SUP:+]]?",
    [
      "pH of neutral water is not zero.",
      "Adding 1 N solution of CH[[SUB:3]]COOH and 1 N solution of NaOH, pH will be seven.",
      "[H[[SUP:+]]] of dilute and hot H[[SUB:2]]SO[[SUB:4]] is more than concentrated and cold H[[SUB:2]]SO[[SUB:4]]",
      "Mixing solution of CH[[SUB:3]]COOH and HCl. pH will be less than 7."
    ],
    2,
    "AIPMT 2000 · Ph Buffer And Indicators",
    "CH[[SUB:3]]COOH is weak acid while NaOH is\nstrong base, so one equivalent of NaOH can\nnot be neutralized with one equivalent of\nCH[[SUB:3]]COOH. Hence the solution of one equivalent\nof each does not have pH value as 7. Its pH will be\ntowards basic side as NaOH is a strong base\nhence conc. of OH[[SUP:–]] will be more than the conc.\nof H[[SUP:+]]."
  ],
  [
    "The strongest conjugate base is",
    [
      "$\\mathrm{NO}_{3}^{-}$",
      "$\\mathrm{Cl}^{-}$",
      "$\\mathrm{SO}_{4}^{2-}$",
      "$\\mathrm{CH}_{3}\\mathrm{COO}^{-}$"
    ],
    4,
    "AIPMT 1999 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "The weaker an acid, the stronger is its conjugate base.\n$\\mathrm{NO}_{3}^{-}$, $\\mathrm{Cl}^{-}$ and $\\mathrm{SO}_{4}^{2-}$ are conjugate bases of the strong acids $\\mathrm{HNO}_{3}$, $\\mathrm{HCl}$ and $\\mathrm{HSO}_{4}^{-}$ ($K_{a}\\approx 10^{-2}$), so they are very weak bases.\n$\\mathrm{CH}_{3}\\mathrm{COO}^{-}$ is the conjugate base of the weak acid $\\mathrm{CH}_{3}\\mathrm{COOH}$ ($K_{a}\\approx 1.8\\times 10^{-5}$), so it is the strongest base of the four."
  ],
  [
    "The concentration of $[\\mathrm{H}^{+}]$ and concentration of $[\\mathrm{OH}^{-}]$ of a $0.1\\ \\mathrm{M}$ aqueous solution of 2% ionised weak monobasic acid is\n[ionic product of water $=1\\times 10^{-14}$]",
    [
      "$0.02\\times 10^{-3}\\ \\mathrm{M}$ and $5\\times 10^{-11}\\ \\mathrm{M}$",
      "$1\\times 10^{-3}\\ \\mathrm{M}$ and $3\\times 10^{-11}\\ \\mathrm{M}$",
      "$2\\times 10^{-3}\\ \\mathrm{M}$ and $5\\times 10^{-12}\\ \\mathrm{M}$",
      "$3\\times 10^{-2}\\ \\mathrm{M}$ and $4\\times 10^{-13}\\ \\mathrm{M}$"
    ],
    3,
    "AIPMT 1999 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "Given: $c=0.1\\ \\mathrm{M}$, degree of ionisation $\\alpha =2\\%=0.02$.\n$[\\mathrm{H}^{+}]=c\\alpha =0.1\\times 0.02=2\\times 10^{-3}\\ \\mathrm{M}$\n$[\\mathrm{OH}^{-}]=\\frac{K_{w}}{[\\mathrm{H}^{+}]}=\\frac{1\\times 10^{-14}}{2\\times 10^{-3}}=5\\times 10^{-12}\\ \\mathrm{M}$"
  ],
  [
    "The solubility of a saturated solution of calcium fluoride is $2\\times 10^{-4}\\ \\mathrm{mol}/\\mathrm{L}$. Its solubility product is",
    [
      "$12\\times 10^{-2}$",
      "$14\\times 10^{-4}$",
      "$22\\times 10^{-11}$",
      "$32\\times 10^{-12}$"
    ],
    4,
    "AIPMT 1999 · Solubility Product And Common Ion Effect",
    "$\\mathrm{CaF}_{2}(\\mathrm{s})\\rightleftharpoons \\mathrm{Ca}^{2+}(\\mathrm{aq})+2\\mathrm{F}^{-}(\\mathrm{aq})$; with solubility $s$: $[\\mathrm{Ca}^{2+}]=s$, $[\\mathrm{F}^{-}]=2s$.\n$K_{sp}=[\\mathrm{Ca}^{2+}][\\mathrm{F}^{-}]^{2}=s(2s)^{2}=4s^{3}$\n$K_{sp}=4\\times (2\\times 10^{-4})^{3}=4\\times 8\\times 10^{-12}=32\\times 10^{-12}$"
  ],
  [
    "A physician wishes to prepare a buffer solution at $\\mathrm{pH}=3.85$ that efficiently resists changes in pH yet contains only small concentration of the buffering agents. Which of the following weak acids together with its sodium salt would be best to use?",
    [
      "2, 5-Dihydroxy benzoic acid ($\\mathrm{p}K_{a}=2.97$)",
      "Acetoacetic acid ($\\mathrm{p}K_{a}=3.58$)",
      "m-Chlorobenzoic acid ($\\mathrm{p}K_{a}=3.98$)",
      "p-Chlorocinnamic acid ($\\mathrm{p}K_{a}=4.41$)"
    ],
    3,
    "AIPMT 1997 · Ph Buffer And Indicators",
    "For an acidic buffer, $\\mathrm{pH}=\\mathrm{p}K_{a}+\\log \\frac{[\\text{salt}]}{[\\text{acid}]}$.\nThe buffer capacity is greatest when $[\\text{salt}]\\approx [\\text{acid}]$, i.e. when $\\mathrm{pH}\\approx \\mathrm{p}K_{a}$; only then do small concentrations of the buffering agents resist pH changes efficiently.\nDistance of each $\\mathrm{p}K_{a}$ from 3.85: $2.97\\rightarrow 0.88$, $3.58\\rightarrow 0.27$, $3.98\\rightarrow 0.13$, $4.41\\rightarrow 0.56$.\nThe acid whose $\\mathrm{p}K_{a}$ lies closest to the required pH is m-chlorobenzoic acid ($\\mathrm{p}K_{a}=3.98$)."
  ],
  [
    "The solubility product of $\\mathrm{CuS}$, $\\mathrm{Ag}_{2}\\mathrm{S}$ and $\\mathrm{HgS}$ are $10^{-31}$, $10^{-44}$ and $10^{-54}$ respectively. The solubilities of these sulphides are in the order",
    [
      "$\\mathrm{HgS}>\\mathrm{Ag}_{2}\\mathrm{S}>\\mathrm{CuS}$",
      "$\\mathrm{CuS}>\\mathrm{Ag}_{2}\\mathrm{S}>\\mathrm{HgS}$",
      "$\\mathrm{Ag}_{2}\\mathrm{S}>\\mathrm{CuS}>\\mathrm{HgS}$",
      "$\\mathrm{AgS}>\\mathrm{HgS}>\\mathrm{CuS}$"
    ],
    3,
    "AIPMT 1997 · Solubility Product And Common Ion Effect",
    "For the 1 : 1 sulphides, $K_{sp}=s^{2}$, so $s=\\sqrt{K_{sp}}$.\n$s(\\mathrm{CuS})=\\sqrt{10^{-31}}\\approx 3.2\\times 10^{-16}\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$ and $s(\\mathrm{HgS})=\\sqrt{10^{-54}}=10^{-27}\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$.\nFor $\\mathrm{Ag}_{2}\\mathrm{S}\\rightleftharpoons 2\\mathrm{Ag}^{+}+\\mathrm{S}^{2-}$: $K_{sp}=(2s)^{2}s=4s^{3}$.\n$s(\\mathrm{Ag}_{2}\\mathrm{S})=\\sqrt[3]{10^{-44}/4}=\\sqrt[3]{2.5\\times 10^{-45}}\\approx 1.4\\times 10^{-15}\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$.\nHence $\\mathrm{Ag}_{2}\\mathrm{S}>\\mathrm{CuS}>\\mathrm{HgS}$; $K_{sp}$ values cannot be compared directly for salts of different formula types."
  ],
  [
    "The ionic product of water at $25^{\\circ }\\mathrm{C}$ is $10^{-14}$. Its ionic product at $90^{\\circ }\\mathrm{C}$ will be,",
    [
      "$1\\times 10^{-14}$",
      "$1\\times 10^{-16}$",
      "$1\\times 10^{-20}$",
      "$1\\times 10^{-12}$"
    ],
    4,
    "AIPMT 1996 · Ph Buffer And Indicators",
    "The self-ionisation of water, $\\mathrm{H}_{2}\\mathrm{O}\\rightleftharpoons \\mathrm{H}^{+}+\\mathrm{OH}^{-}$, is endothermic (bonds are broken).\nOn raising the temperature the equilibrium shifts forward, so $[\\mathrm{H}^{+}][\\mathrm{OH}^{-}]=K_{w}$ increases.\nAt $90^{\\circ }\\mathrm{C}$, $K_{w}$ must therefore be greater than $10^{-14}$; of the options only $1\\times 10^{-12}$ is larger."
  ],
  [
    "The pH value of $N/10$ NaOH solution is",
    [
      "12",
      "13",
      "10",
      "11"
    ],
    2,
    "AIPMT 1996 · Ph Buffer And Indicators",
    "NaOH is a strong monoacidic base and ionises completely, so $[\\mathrm{OH}^{-}]=0.1\\ \\mathrm{M}=10^{-1}\\ \\mathrm{M}$.\n$\\mathrm{pOH}=-\\log 10^{-1}=1$.\n$\\mathrm{pH}=14-\\mathrm{pOH}=14-1=13$."
  ],
  [
    "Which of the following is not a Lewis acid?",
    [
      "$\\mathrm{SiF}_{4}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{4}$",
      "$\\mathrm{BF}_{3}$",
      "$\\mathrm{FeCl}_{3}$"
    ],
    2,
    "AIPMT 1996 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "A Lewis acid is an electron-pair acceptor.\n$\\mathrm{BF}_{3}$ (B has an incomplete octet), $\\mathrm{FeCl}_{3}$ (vacant orbitals on $\\mathrm{Fe}^{3+}$) and $\\mathrm{SiF}_{4}$ (vacant 3d orbitals on Si; it forms $\\mathrm{SiF}_{6}^{2-}$ with $\\mathrm{F}^{-}$) can all accept electron pairs.\n$\\mathrm{C}_{2}\\mathrm{H}_{4}$ has no vacant orbital; its π electrons make it an electron-pair donor, so it is not a Lewis acid."
  ],
  [
    "The pH value of blood does not appreciably change by a small addition of an acid or a base, because the blood",
    [
      "can be easily coagulated",
      "contains iron as a part of the molecule",
      "is a body fluid",
      "contains serum protein which acts as buffer."
    ],
    4,
    "AIPMT 1995 · Ph Buffer And Indicators",
    "A solution that resists a change in pH on adding a small amount of acid or base is a buffer.\nBlood (pH about 7.4) contains buffer systems — serum proteins, $\\mathrm{H}_{2}\\mathrm{CO}_{3}/\\mathrm{HCO}_{3}^{-}$ and phosphate — which neutralise added $\\mathrm{H}^{+}$ or $\\mathrm{OH}^{-}$.\nCoagulation, iron in haemoglobin or simply being a body fluid have nothing to do with keeping the pH constant."
  ],
  [
    "The pH value of a $10\\ \\mathrm{M}$ solution of HCl is",
    [
      "equal to 1",
      "equal to 2",
      "less than 0",
      "equal to 0"
    ],
    3,
    "AIPMT 1995 · Ph Buffer And Indicators",
    "HCl is a strong acid; taking it as completely ionised, $[\\mathrm{H}^{+}]=10\\ \\mathrm{M}$.\n$\\mathrm{pH}=-\\log [\\mathrm{H}^{+}]=-\\log 10=-1$.\nA pH of $-1$ is less than 0."
  ],
  [
    "The solubility of AgCl will be minimum in",
    [
      "$0.01\\ \\mathrm{M}\\ \\mathrm{CaCl}_{2}$",
      "pure water",
      "$0.001\\ \\mathrm{M}\\ \\mathrm{AgNO}_{3}$",
      "$0.01\\ \\mathrm{M}\\ \\mathrm{NaCl}$"
    ],
    1,
    "AIPMT 1995 · Solubility Product And Common Ion Effect",
    "$K_{sp}=[\\mathrm{Ag}^{+}][\\mathrm{Cl}^{-}]$; a common ion lowers the solubility, roughly $s\\approx K_{sp}/[\\text{common ion}]$.\nCommon-ion concentration: $0.01\\ \\mathrm{M}\\ \\mathrm{CaCl}_{2}$ gives $[\\mathrm{Cl}^{-}]=0.02\\ \\mathrm{M}$; $0.01\\ \\mathrm{M}$ NaCl gives $0.01\\ \\mathrm{M}$; $0.001\\ \\mathrm{M}\\ \\mathrm{AgNO}_{3}$ gives $[\\mathrm{Ag}^{+}]=0.001\\ \\mathrm{M}$; pure water gives none.\nThe common-ion concentration is highest in $0.01\\ \\mathrm{M}\\ \\mathrm{CaCl}_{2}$, so AgCl is least soluble there."
  ],
  [
    "Which one of the following is most soluble?",
    [
      "$\\mathrm{Bi}_{2}\\mathrm{S}_{3}$ ($K_{sp}=1\\times 10^{-70}$)",
      "$\\mathrm{Ag}_{2}\\mathrm{S}$ ($K_{sp}=6\\times 10^{-51}$)",
      "CuS ($K_{sp}=8\\times 10^{-37}$)",
      "MnS ($K_{sp}=7\\times 10^{-16}$)"
    ],
    4,
    "AIPMT 1994 · Solubility Product And Common Ion Effect",
    "Convert each $K_{sp}$ into the molar solubility $s$.\n$\\mathrm{Bi}_{2}\\mathrm{S}_{3}$: $K_{sp}=(2s)^{2}(3s)^{3}=108s^{5}\\Rightarrow s=(1\\times 10^{-70}/108)^{1/5}\\approx 4\\times 10^{-15}\\ \\mathrm{M}$.\n$\\mathrm{Ag}_{2}\\mathrm{S}$: $K_{sp}=4s^{3}\\Rightarrow s=(1.5\\times 10^{-51})^{1/3}\\approx 1.1\\times 10^{-17}\\ \\mathrm{M}$.\nCuS: $s=\\sqrt{8\\times 10^{-37}}\\approx 8.9\\times 10^{-19}\\ \\mathrm{M}$; MnS: $s=\\sqrt{7\\times 10^{-16}}\\approx 2.6\\times 10^{-8}\\ \\mathrm{M}$.\nMnS has by far the highest solubility."
  ],
  [
    "At $80^{\\circ }\\mathrm{C}$, distilled water has $[\\mathrm{H}_{3}\\mathrm{O}^{+}]$ concentration equal to $1\\times 10^{-6}$ mole/litre. The value of $K_{w}$ at this temperature will be",
    [
      "$1\\times 10^{-12}$",
      "$1\\times 10^{-15}$",
      "$1\\times 10^{-6}$",
      "$1\\times 10^{-9}$"
    ],
    1,
    "AIPMT 1994 · Ph Buffer And Indicators",
    "Distilled water is neutral at every temperature, so $[\\mathrm{OH}^{-}]=[\\mathrm{H}_{3}\\mathrm{O}^{+}]=1\\times 10^{-6}\\ \\mathrm{M}$.\n$K_{w}=[\\mathrm{H}_{3}\\mathrm{O}^{+}][\\mathrm{OH}^{-}]=(1\\times 10^{-6})(1\\times 10^{-6})=1\\times 10^{-12}$."
  ],
  [
    "0.1 M solution of which one of these substances will act basic?",
    [
      "Sodium borate",
      "Ammonium chloride",
      "Calcium nitrate",
      "Sodium sulphate"
    ],
    1,
    "AIPMT 1992 · Salt Hydrolysis",
    "A salt of a strong base and a weak acid undergoes anionic hydrolysis and gives an alkaline solution.\nSodium borate is derived from NaOH and the weak boric acid; the borate ion takes $\\mathrm{H}^{+}$ from water and releases $\\mathrm{OH}^{-}$, so its solution is basic.\n$\\mathrm{NH}_{4}\\mathrm{Cl}$ (weak base + strong acid) is acidic, while $\\mathrm{Ca}(\\mathrm{NO}_{3})_{2}$ and $\\mathrm{Na}_{2}\\mathrm{SO}_{4}$ (strong acid + strong base) are neutral."
  ],
  [
    "Aqueous solution of acetic acid contains",
    [
      "$\\mathrm{CH}_{3}\\mathrm{COO}^{-}$ and $\\mathrm{H}^{+}$",
      "$\\mathrm{CH}_{3}\\mathrm{COO}^{-}$, $\\mathrm{H}_{3}\\mathrm{O}^{+}$ and $\\mathrm{CH}_{3}\\mathrm{COOH}$",
      "$\\mathrm{CH}_{3}\\mathrm{COO}^{-}$, $\\mathrm{H}_{3}\\mathrm{O}^{+}$ and $\\mathrm{H}^{+}$",
      "$\\mathrm{CH}_{3}\\mathrm{COOH}$, $\\mathrm{CH}_{3}\\mathrm{COO}^{-}$ and $\\mathrm{H}^{+}$"
    ],
    2,
    "AIPMT 1991 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "Acetic acid is a weak acid and is only slightly ionised in water: $\\mathrm{CH}_{3}\\mathrm{COOH}+\\mathrm{H}_{2}\\mathrm{O}\\rightleftharpoons \\mathrm{CH}_{3}\\mathrm{COO}^{-}+\\mathrm{H}_{3}\\mathrm{O}^{+}$.\nMost of the acid therefore stays as un-ionised $\\mathrm{CH}_{3}\\mathrm{COOH}$ molecules alongside the ions.\nA bare $\\mathrm{H}^{+}$ does not exist in water; it is present as the hydronium ion $\\mathrm{H}_{3}\\mathrm{O}^{+}$.\nSo the solution contains $\\mathrm{CH}_{3}\\mathrm{COO}^{-}$, $\\mathrm{H}_{3}\\mathrm{O}^{+}$ and $\\mathrm{CH}_{3}\\mathrm{COOH}$."
  ],
  [
    "Aqueous solution of ammonia consists of",
    [
      "$\\mathrm{H}^{+}$",
      "$\\mathrm{OH}^{-}$",
      "$\\mathrm{NH}_{4}^{+}$",
      "$\\mathrm{NH}_{4}^{+}$ and $\\mathrm{OH}^{-}$."
    ],
    4,
    "AIPMT 1991 · Ostwalds Dilution Law And Concept Of Acid And Base",
    "Ammonia is a Brønsted base and accepts a proton from water: $\\mathrm{NH}_{3}+\\mathrm{H}_{2}\\mathrm{O}\\rightleftharpoons \\mathrm{NH}_{4}^{+}+\\mathrm{OH}^{-}$.\nSo its aqueous solution contains $\\mathrm{NH}_{4}^{+}$ and $\\mathrm{OH}^{-}$ ions (besides un-ionised $\\mathrm{NH}_{3}$) and is weakly basic."
  ],
  [
    "The compound whose water solution has the highest pH is",
    [
      "NaCl",
      "$\\mathrm{NaHCO}_{3}$",
      "$\\mathrm{Na}_{2}\\mathrm{CO}_{3}$",
      "$\\mathrm{NH}_{4}\\mathrm{Cl}$"
    ],
    3,
    "AIPMT 1988 · Salt Hydrolysis",
    "NaCl (strong acid + strong base) gives a neutral solution ($\\mathrm{pH}=7$), and $\\mathrm{NH}_{4}\\mathrm{Cl}$ (strong acid + weak base) gives an acidic one ($\\mathrm{pH}<7$).\n$\\mathrm{NaHCO}_{3}$ and $\\mathrm{Na}_{2}\\mathrm{CO}_{3}$ both hydrolyse to give alkaline solutions.\n$\\mathrm{CO}_{3}^{2-}$ is a much stronger base than $\\mathrm{HCO}_{3}^{-}$: $\\mathrm{CO}_{3}^{2-}+\\mathrm{H}_{2}\\mathrm{O}\\rightleftharpoons \\mathrm{HCO}_{3}^{-}+\\mathrm{OH}^{-}$.\nSo $\\mathrm{Na}_{2}\\mathrm{CO}_{3}$ gives the highest pH (about 11.6 for 0.1 M, against about 8.3 for $\\mathrm{NaHCO}_{3}$)."
  ]
];

export const chem07Pyqs: Question[] = buildChapterPyqs('chem-ch7', RAW_PYQS);
