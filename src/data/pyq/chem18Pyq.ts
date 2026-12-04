import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "For an elementary chemical reaction, the Arrhenius plot is given below.\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fsu9/2cd758d1-125b-4ef1-a47e-6c24662e5e32/5719e310-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fsua.png]]\n\nIf the energy of activation is $6.64\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$ and $\\mathrm{R}=8.3\\ \\mathrm{J}\\ \\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1}$, the temperature at which the rate constant becomes $\\mathrm{e}^{2}\\ \\min ^{-1}$, is",
    [
      "250 K",
      "125 K",
      "150 K",
      "200 K"
    ],
    4,
    "RE-NEET 2026 · Arrhenius Equation",
    "$\\mathrm{Ink}=\\mathrm{In}A-\\frac{E_{a}}{RT}$\n$\\mathrm{In}(e^{2})=6-\\frac{6.64\\times 10^{3}\\ \\mathrm{J}\\ \\mathrm{mol}^{-1}}{8.3\\ \\mathrm{J}\\ \\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1}\\times T}$\n$2=6-\\frac{6.64\\times 10^{3}}{8.3\\times T}$\n$T=\\frac{6.64\\times 10^{3}}{8.3\\times 4}=200\\ \\mathrm{K}$"
  ],
  [
    "$2A\\rightarrow ^{k}B$ is a zero-order reaction, where $k=1.0\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}\\ \\min ^{-1}$. If the initial concentration of $A$ is 2 M , then the time taken to complete $75\\%$ of the reaction will be",
    [
      "2.0 min",
      "1.5 min",
      "0.75 min",
      "1.0 min"
    ],
    3,
    "RE-NEET 2026 · Integrated Rate Law Equations",
    "For zero order reaction\n\n$-\\frac{1}{2}\\frac{dA}{dt}=k$\n$t=\\frac{A_{0}-A_{t}}{2k}$\n$t=\\frac{2-0.5}{2}=0.75\\ \\min$"
  ],
  [
    "$\\text{ Match List I with List II : }$\n\n[[TABLE]]\n[[TH]]List-I (Order of reaction) || List-II (Unit of rate constant)\nA. || Zero order || I. || $\\mathrm{mol}^{-1}\\ \\mathrm{L}\\ \\mathrm{s}^{-1}$\nB. || First order || II. || $\\mathrm{mol}^{-2}\\ \\mathrm{L}^{2}\\ \\mathrm{s}^{-1}$\nC. || Second order || III. || $\\mathrm{s}^{-1}$\nD. || Third order || IV. || $\\mathrm{mol}\\mathrm{L}^{-1}\\ \\mathrm{s}^{-1}$\n[[/TABLE]]\nChoose the correct answer from the options given below :",
    [
      "A-IV, B-II, C-I, D-III",
      "A-IV, B-III, C-I, D-II",
      "A-IV, B-III, C-II, D-I",
      "A-I, B-II, C-III, D-IV"
    ],
    2,
    "NEET 2026 · Rate Laws And Rate Constant",
    "Unit for rate constant of $n^{\\text{th }}$ order reaction $=(\\frac{mol}{L})^{1-n}s^{-1}$\nFor zero order reaction $\\Rightarrow \\mathrm{n}=0$; unit $\\Rightarrow \\mathrm{mol}\\mathrm{L}^{-1}\\ \\mathrm{s}^{-1}$\nFor first order reaction $\\Rightarrow \\mathrm{n}=1$; unit $\\Rightarrow \\mathrm{s}^{-1}$\nFor second order reaction $\\Rightarrow \\mathrm{n}=2$; unit $\\Rightarrow \\mathrm{mol}^{-1}\\ \\mathrm{L}\\ \\mathrm{s}^{-1}$\nFor third order reaction $\\Rightarrow n=2$; unit $\\Rightarrow \\mathrm{mol}^{-2}L^{2}\\ \\mathrm{s}^{-1}$"
  ],
  [
    "For a certain reaction $R\\rightarrow$ Product, the plot of concentration $[R]$ vs time has a negative slope as shown. The order of reaction is :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1k4c/018a3b6a-9578-4cb8-9a0a-289bd5639eae/484b45c0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1k4d.png]]",
    [
      "0",
      "1",
      "2",
      "2.5"
    ],
    1,
    "NEET 2026 · Different Methods To Determine Order Of Reaction",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg19uz/b9d0ca26-5714-48eb-bc76-10d089d3fa08/405e4fb0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg19v0.png]]\nFor zero order\n$[R]=[R_{0}]-kt$\nSo -ve slope shows zero order reaction"
  ],
  [
    "Given below is an expression for the rate constant of a first-order reaction occurring at a certain temperature, $\\mathrm{T}(\\mathrm{K})$.\n$\\mathrm{lnk}=14.34-\\frac{1.25\\times 10^{4}}{T}$\nThe energy of activation in $\\mathrm{kcal}\\mathrm{mol}^{-1}$ for the reaction is :\n(Given: $\\mathrm{k}^{-1}\\ \\mathrm{s}\\ \\mathrm{s}^{-1},\\mathrm{R}=1.987\\mathrm{cal}\\mathrm{mol}^{-1}\\ \\mathrm{K}^{-1}$ )",
    [
      "24.84",
      "14.34",
      "18.63",
      "12.42"
    ],
    1,
    "NEET 2026 · Arrhenius Equation",
    "$\\text{ From Arrhenius equation }$\n$\\mathrm{k}=\\mathrm{A}\\mathrm{e}^{\\frac{-\\mathrm{E}a}{RT}}$\n$\\ln \\mathrm{k}=\\ln \\mathrm{A}-\\frac{\\mathrm{E}_{a}}{R\\ \\mathrm{T}}$\n$\\frac{\\mathrm{E}_{a}}{R}=1.25\\times 10^{4}$\n$\\mathrm{E}_{a}=1.25\\times 10^{4}\\times 1.987$\n$=24.84\\mathrm{k}\\mathrm{cal}\\ \\mathrm{mol}^{-1}$"
  ],
  [
    "If the rate constant of a reaction is $0.03\\ \\mathrm{s}^{-1}$, how much time does it take for $7.2\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$ concentration of the reactant to get reduced to $0.9\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}$ ?\n(Given: $\\log 2=0.301$ )",
    [
      "210 s",
      "21.0 s",
      "69.3 s",
      "23.1 s"
    ],
    3,
    "NEET 2025 · Integrated Rate Law Equations",
    "To determine how long it takes for the concentration of a reactant to decrease from 7.2 mol L${}^{-1}$ to 0.9 mol L${}^{-1}$, we use the formula for the first-order reaction:\n$t=\\frac{2.303}{k}\\log \\frac{a}{a-x}$\nWhere:\n$k=0.03\\ \\text{s}^{-1}$ is the rate constant.\n$a=7.2\\ \\text{mol L}^{-1}$ is the initial concentration.\n$a-x=0.9\\ \\text{mol L}^{-1}$ is the final concentration.\nPlug these values into the equation:\n\n$t=\\frac{2.303}{0.03}\\log \\frac{7.2}{0.9}$\n$\\ =\\frac{2.303}{0.03}\\log 8$\n$\\ =\\frac{2.303}{0.03}\\times 3\\times \\log 2$\n$\\ =\\frac{2.303}{0.03}\\times 3\\times 0.301$\n$\\ =69.3\\ \\text{s}$\n\nTherefore, it takes 69.3 seconds for the concentration to decrease from 7.2 mol L${}^{-1}$ to 0.9 mol L${}^{-1}$."
  ],
  [
    "If the half-life ( $t_{1/2}$ ) for a first order reaction is 1 minute, then the time required for $99.9\\%$ completion of the reaction is closest to :",
    [
      "5 minutes",
      "10 minutes",
      "2 minutes",
      "4 minutes"
    ],
    2,
    "NEET 2025 · Integrated Rate Law Equations",
    "For a first‐order reaction the half‐life and rate constant are related by\n$k=\\frac{\\ln 2}{t_{1/2}}=\\frac{0.693}{1\\text{min}}=0.693\\ \\text{min}^{-1}.$\nWe want 99.9% completion, so the fraction remaining is 0.001. Using\n$\\frac{[A]_{t}}{[A]_{0}}=e^{-kt}=0.001$\ntake natural logs:\n$-kt=\\ln (0.001)=-6.9078$\nhence\n$t=\\frac{6.9078}{0.693}\\approx 9.97\\ \\text{min}\\approx 10\\ \\text{min}.$\nAnswer: Option B, 10 minutes."
  ],
  [
    "Following data is for a reaction between reactants A and B :\n\n[[TABLE]]\n[[TH]]Rate $\\mathrm{mol}\\ \\mathrm{L}^{-1}\\ \\mathrm{s}^{-1}$ || $[\\mathrm{A}]$ || $[\\mathrm{B}]$\n$2\\times 10^{-3}$ || 0.1 M || 0.1 M\n$4\\times 10^{-3}$ || 0.2 M || 0.1 M\n$1.6\\times 10^{-2}$ || 0.2 M || 0.2 M\n[[/TABLE]]\n\n$\\text{ The order of the reaction with respect to }\\mathrm{A}\\text{ and }\\mathrm{B}\\text{, respectively, are }$",
    [
      "1, 0",
      "0, 1",
      "1, 2",
      "2, 1"
    ],
    3,
    "NEET 2024 (Re-Examination) · Different Methods To Determine Order Of Reaction",
    "Let the rate equation is\n$\\text{ Rate }=k[A]\\times [B]^{y}$\nTherefore, we can write\n\n$2\\times 10^{-3}=k[0.1]^{x}[0.1]^{y}\\ \\text{..... (i)}$\n$4\\times 10^{-3}=k[0.2]^{x}[0.1]^{y}\\ \\text{..... (ii)}$\n$1.6\\times 10^{-2}=k[0.2]^{x}[0.2]^{y}\\ \\text{..... (iii)}$\n\n$\\text{ (ii) }\\div \\text{ (i); }$\n$\\frac{4\\times 10^{-3}}{2\\times 10^{-3}}=\\frac{k[0.2]^{x}[0.1]^{y}}{k[0.1]^{x}[0.1]^{y}}$\n$\\Rightarrow \\ \\frac{2}{1}=\\frac{(0.2)^{x}}{(0.1)^{x}}=(\\frac{2}{1})^{x}$\n$\\therefore \\ x=1$\n\n$\\text{ (ii) }\\div \\text{ (iii); }$\n$\\frac{4\\times 10^{-3}}{1.6\\times 10^{-2}}=\\frac{k[0.2]^{x}[0.1]^{y}}{k[0.2]^{x}[0.2]^{y}}$\n$\\Rightarrow \\ \\frac{1}{4}=\\frac{(0.1)^{y}}{(0.2)^{y}}=(\\frac{1}{2})^{y}$\n$\\therefore \\ y=2$\n$\\therefore \\ \\text{ Rate }=k[A]^{1}[B]^{2}$\n\nFirst order with respect to A while second order with respect to B."
  ],
  [
    "Which of the following plot represents the variation of $\\ln \\mathrm{k}$ versus $\\frac{1}{\\ \\mathrm{T}}$ in accordance with Arrhenius equation?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0qvxfa/81b2b8b8-002b-4843-b014-251c48991ddd/1e1a0960-366e-11ef-aab9-cf2b6cf676d8/file-jaoe38c1ly0qvxfb.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0qw8uc/d60752ae-979a-44f7-89d3-b71ae701a42b/26ec0840-366e-11ef-aab9-cf2b6cf676d8/file-jaoe38c1ly0qw8ud.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0qwkcu/11b4fd37-3090-49fd-bb9d-bdce4f9ad7ca/2fd0f2e0-366e-11ef-aab9-cf2b6cf676d8/file-jaoe38c1ly0qwkcv.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0qwumx/d7861c63-4731-4f35-9e55-b1778175d33a/37c1e090-366e-11ef-aab9-cf2b6cf676d8/file-jaoe38c1ly0qwumy.png]]"
    ],
    3,
    "NEET 2024 (Re-Examination) · Arrhenius Equation",
    "Using Arrhenius equation,\n\n$k=Ae^{-E_{a}/RT}$\n$\\ln k=\\ln A-\\frac{E_{a}}{RT}$\n$y=c+mx,\\ \\text{ slope }(m)=-\\frac{E_{a}}{R}$\n$\\text{ Intercept }=\\ln A$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0qwkcu/11b4fd37-3090-49fd-bb9d-bdce4f9ad7ca/2fd0f2e0-366e-11ef-aab9-cf2b6cf676d8/file-jaoe38c1ly0qwkcv.png]]"
  ],
  [
    "Rate constants of a reaction at $500\\ \\mathrm{K}$ and $700\\ \\mathrm{K}$ are $0.04\\ \\mathrm{s}^{-1}$ and $0.14\\ \\mathrm{s}^{-1}$, respectively; then, activation energy of the reaction is :\n(Given: $\\log 3.5=0.5441,\\mathrm{R}=8.31\\ \\mathrm{J}\\ \\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1}$)",
    [
      "182310 J",
      "18500 J",
      "18219 J",
      "18030 J"
    ],
    3,
    "NEET 2024 (Re-Examination) · Arrhenius Equation",
    "$K=Ae^{-E_{a}/RT}$\nAfter taking In both side\n$\\ln \\mathrm{K}=\\ln \\mathrm{A}-\\frac{E_{a}}{RT}$\n$\\ln K_{1}=\\ln A-\\frac{E_{a}}{RT_{1}}$ at temp. $T_{1}$ .... (i)\n$\\ln K_{2}=\\ln A-\\frac{E_{a}}{RT_{2}}$ at temp. $T_{2}$ .... (ii)\n\n$\\text{ (ii) }-\\text{ (i) }$\n$\\ln K_{2}-\\ln K_{1}=\\frac{E_{a}}{R}[\\frac{1}{T_{1}}-\\frac{1}{T_{2}}]$\n$\\ln \\frac{K_{2}}{K_{1}}=\\frac{E_{a}}{R}[\\frac{1}{500}-\\frac{1}{700}]$\n$\\ln \\frac{0.14}{0.04}=\\frac{E_{a}}{R}[\\frac{700-500}{500\\times 700}]$\n$\\ln \\frac{14}{4}=\\frac{E_{a}}{R}[\\frac{200}{500\\times 700}]$\n$\\log 3.5=\\frac{E_{a}}{2.303\\times R}[\\frac{1}{250\\times 7}]$\n$0.5441=\\frac{E_{a}}{2.303\\times 8.31}[\\frac{1}{250\\times 7}]$\n$E_{a}=0.5441\\times 8.31\\times 250\\times 7\\times 2.303$\n$=0.5441\\times 83.1\\times 25\\times 7\\times 2.303$\n$=18222.65$\n$\\approx 18219\\ \\mathrm{J}$"
  ],
  [
    "Activation energy of any chemical reaction can be calculated if one knows the value of",
    [
      "rate constant at standard temperature",
      "probability of collision",
      "orientation of reactant molecules during collision",
      "rate constant at two different temperatures"
    ],
    4,
    "NEET 2024 · Arrhenius Equation",
    "To calculate value of $\\mathrm{E}_{\\mathrm{a}}$\nEquation used is\n$\\log (\\frac{\\mathrm{k}_{2}}{\\mathrm{k}_{1}})=\\frac{\\mathrm{E}_{\\mathrm{a}}}{2.303\\mathrm{R}}(\\frac{1}{\\mathrm{T}_{1}}-\\frac{1}{\\mathrm{T}_{2}})$\nHence $\\mathrm{E}_{\\mathrm{a}}$ can be calculated if value of rate constant k is known at two different temperatures $\\mathrm{T}_{1}$ and $\\mathrm{T}_{2}$."
  ],
  [
    "Which plot of $\\ln \\mathrm{k}$ vs $\\frac{1}{\\ \\mathrm{T}}$ is consistent with Arrhenius equation?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw7eu4q/f49b3a76-1f2a-4a6b-a7d6-b3c154e48584/64064cf0-0c56-11ef-9374-09edb7d6c5b9/file-1lvw7eu67.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw7fejk/657afb68-0c72-44a7-8a7f-55529aef625b/73c2c600-0c56-11ef-9374-09edb7d6c5b9/file-1lvw7fejl.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw7giee/8a32849b-f7d6-4d56-887b-85737dcf15df/928c8c60-0c56-11ef-9374-09edb7d6c5b9/file-1lvw7gief.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw7gw1j/55832da9-b428-473c-842b-119e0b758544/9d167470-0c56-11ef-9374-09edb7d6c5b9/file-1lvw7gw1k.png]]"
    ],
    4,
    "NEET 2024 · Arrhenius Equation",
    "The Arrhenius equation is given as\n\n$\\mathrm{k}=\\mathrm{Ae}-\\frac{\\mathrm{E}_{\\mathrm{a}}}{RT}$\n$\\therefore \\ \\ln \\mathrm{k}=\\ln \\mathrm{A}-\\frac{\\mathrm{E}_{\\mathrm{a}}}{\\mathrm{RT}}$\n\n$\\ln \\mathrm{k}\\ \\text{v/s}\\ \\frac{1}{\\ \\mathrm{T}}\\text{ gives a straight line graph with slope }=-\\frac{E_{a}}{R}\\text{ and intercept }=\\ln A$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvw7k3pm/b7623abd-d745-4f6f-8990-9ebd74646555/f67072a0-0c56-11ef-9374-09edb7d6c5b9/file-1lvw7k3pn.png]]"
  ],
  [
    "The rate of a reaction quadruples when temperature changes from $27^{\\circ }\\mathrm{C}$ to $57^{\\circ }\\mathrm{C}$. Calculate the energy of activation.\nGiven $\\mathrm{R}=8.314\\ \\mathrm{J}\\ \\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1},\\log 4=0.6021$",
    [
      "$38.04\\ \\mathrm{kJ}/\\mathrm{mol}$",
      "$380.4\\ \\mathrm{kJ}/\\mathrm{mol}$",
      "$3.80\\ \\mathrm{kJ}/\\mathrm{mol}$",
      "$3804\\ \\mathrm{kJ}/\\mathrm{mol}$"
    ],
    1,
    "NEET 2024 · Arrhenius Equation",
    "To solve this problem, we will use the Arrhenius equation, which relates the rate constant ($k$) of a chemical reaction to the temperature ($T$) and the activation energy ($E_{a}$). The equation in its logarithmic form is:\n\n$\\log k=\\log A-\\frac{E_{a}}{2.303RT}$\n\nwhere:\n\n• $k$ is the rate constant,\n\n• $A$ is the pre-exponential factor (frequency factor),\n\n• $E_{a}$ is the activation energy,\n\n• $R$ is the universal gas constant ($8.314\\ \\text{J mol}^{-1}\\text{K}^{-1}$),\n\n• $T$ is the temperature in Kelvin,\n\n• $2.303$ is the factor to convert from natural log to common log.\n\nAccording to the problem, the rate of the reaction quadruples ($k_{2}=4k_{1}$) when the temperature increases from $27^{\\circ }C$ (which equals $27+273.15=300.15\\ K$) to $57^{\\circ }C$ (which equals $57+273.15=330.15\\ K$). Using the logarithmic form of the Arrhenius equation, for two different temperatures we have:\n\n$\\log k_{1}=\\log A-\\frac{E_{a}}{2.303R\\times 300.15}$\n\n$\\log k_{2}=\\log A-\\frac{E_{a}}{2.303R\\times 330.15}$\n\nWith $k_{2}=4k_{1}$, substituting in the values and taking their difference:\n\n$\\log 4k_{1}-\\log k_{1}=(\\log A-\\frac{E_{a}}{2.303\\times 8.314\\times 330.15})-(\\log A-\\frac{E_{a}}{2.303\\times 8.314\\times 300.15})$\n\n$\\log 4=\\frac{E_{a}}{2.303\\times 8.314}(\\frac{1}{300.15}-\\frac{1}{330.15})$\n\nGiven that $\\log 4=0.6021$, we now solve for $E_{a}$:\n\n$0.6021=\\frac{E_{a}}{2.303\\times 8.314}(\\frac{1}{300.15}-\\frac{1}{330.15})$\n\nFirst, calculate $\\frac{1}{300.15}-\\frac{1}{330.15}$:\n\n$\\frac{1}{300.15}\\approx 0.003332\\ \\text{and}\\ \\frac{1}{330.15}\\approx 0.003029$\n\n$\\frac{1}{300.15}-\\frac{1}{330.15}=0.003332-0.003029=0.000303$\n\nSo,\n\n$0.6021=\\frac{E_{a}}{19.141872}\\times 0.000303$\n\n$\\frac{E_{a}}{19.141872}=\\frac{0.6021}{0.000303}=1987.05$\n\nSolve for $E_{a}$:\n\n$E_{a}=1987.05\\times 19.141872=38067\\ \\text{J/mol}\\approx 38.067\\ \\text{kJ/mol}$\n\nTherefore, the activation energy $E_{a}$ is $38.07\\ \\text{kJ/mol}$, which best matches Option A:\n\n$38.04\\ \\text{kJ/mol}$"
  ],
  [
    "For a reaction $3\\ \\mathrm{A}\\rightarrow 2\\ \\mathrm{B}$\nThe average rate of appearance of $\\mathrm{B}$ is given by $\\frac{\\Delta [B]}{\\Delta t}$. The correct relation between the average rate of appearance of $\\mathrm{B}$ with the average rate of disappearance of A is given in option :",
    [
      "$\\frac{-\\Delta [\\mathrm{A}]}{\\Delta \\mathrm{t}}$",
      "$\\frac{-3\\Delta [\\mathrm{A}]}{2\\Delta t}$",
      "$\\frac{-2\\Delta [\\mathrm{A}]}{3\\Delta \\mathrm{t}}$",
      "$\\frac{\\Delta [\\mathrm{A}]}{\\Delta t}$"
    ],
    3,
    "NEET 2023 Manipur · Rate Of Reaction",
    "$3\\ \\mathrm{A}\\rightarrow 2\\ \\mathrm{B}$\n$\\mathrm{r}=-\\frac{1}{3}\\frac{\\Delta [\\mathrm{A}]}{\\Delta \\mathrm{t}}=+\\frac{1}{2}\\frac{\\Delta [\\mathrm{B}]}{\\Delta \\mathrm{t}}$\n$+\\frac{\\Delta [\\mathrm{B}]}{\\Delta \\mathrm{t}}=-\\frac{2}{3}\\frac{\\Delta [\\mathrm{A}]}{\\Delta \\mathrm{t}}$"
  ],
  [
    "The correct option for the rate law that corresponds to overall first order reaction is",
    [
      "Rate $=\\mathrm{k}[\\mathrm{A}]^{0}[\\ \\mathrm{B}]^{2}$",
      "Rate $=\\mathrm{k}[\\mathrm{A}][\\mathrm{B}]$",
      "Rate $=\\mathrm{k}[\\mathrm{A}]^{1/2}[\\ \\mathrm{B}]^{2}$",
      "Rate $=\\mathrm{k}[\\mathrm{A}]^{-1/2}[\\ \\mathrm{B}]^{3/2}$"
    ],
    4,
    "NEET 2023 Manipur · Rate Laws And Rate Constant",
    "$\\mathrm{r}=\\mathrm{k}[\\mathrm{A}]^{-1/2}[\\ \\mathrm{B}]^{3/2}$\n$\\text{ order }=-\\frac{1}{2}+\\frac{3}{2}$\n$=\\frac{2}{2}$\n$=1$"
  ],
  [
    "For a certain reaction, the rate $=\\mathrm{k}[\\mathrm{A}]^{2}[\\ \\mathrm{B}]$, when the initial concentration of A is tripled keeping concentration of $\\mathrm{B}$ constant, the initial rate would",
    [
      "increase by a factor of six",
      "increase by a factor of nine",
      "increase by a factor of three",
      "decrease by a factor of nine"
    ],
    2,
    "NEET 2023 · Rate Laws And Rate Constant",
    "Rate $=k[A]^{2}[\\ \\mathrm{B}]$\nIf $[A]$ is tripled and $[B]$ is kept constant.\n$r^{1}=k[3A]^{2}[B]$\n$r^{1}=9k[A]^{2}[B]$\n$r^{1}=9r$\nIncreased by a factor of nine"
  ],
  [
    "Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A : A reaction can have zero activation energy.\nReason R : The minimum extra amount of energy absorbed by reactant molecules so that their energy becomes equal to threshold value, is called activation energy.\nIn the light of the above statements, choose the correct answer from the options given below:",
    [
      "Both A and R are true but R is NOT the correct explanation of A.",
      "A is true but R is false.",
      "A is false but R is true.",
      "Both A and R are true and R is the correct explanation of A."
    ],
    3,
    "NEET 2023 · Arrhenius Equation",
    "A reaction cannot have zero activation energy.\n$\\mathrm{E}_{\\mathrm{a}}$ is minimum extra amount of energy absorbed by reactant molecules so that their energy becomes equal to threshold value."
  ],
  [
    "The half life of a first order reaction is 2000 years. If the concentration after 8000 years is 0.02 M, then the initial concentration was :",
    [
      "0.04 M",
      "0.16 M",
      "0.32 M",
      "0.08 M"
    ],
    3,
    "NEET 2022 Phase 2 · Integrated Rate Law Equations",
    "Let the initial concentration is A molar.\nNumber of half lives in 8000 years $=\\frac{8000}{2000}=4$\n$0.02=\\frac{[A]}{(2)^{4}}$\n$[A]=0.02\\times 2^{4}=0.32$ M"
  ],
  [
    "For a chemical reaction\n4A + 3B $\\rightarrow$ 6C + 9D\nRate of formation of C is 6 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]] s[[SUP:$-$1]] and rate of disappearance of A is 4 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]. The rate of reaction and amount of B consumed in interval of 10 seconds, respectively will be :",
    [
      "10 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]] s[[SUP:$-$1]] and 30 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]]",
      "1 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]] s[[SUP:$-$1]] and 30 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]]",
      "10 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]] s[[SUP:$-$1]] and 10 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]]",
      "1 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]] s[[SUP:$-$1]] and 10 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]]"
    ],
    2,
    "NEET 2022 Phase 2 · Rate Of Reaction",
    "4A + 3B $\\rightarrow$ 6C + 9D\nRate of reaction = $\\frac{-d[A]}{dt}\\times \\frac{1}{4}=\\frac{-d[B]}{dt}\\times \\frac{1}{3}=\\frac{+d[C]}{dt}\\times \\frac{1}{6}=\\frac{+d[D]}{dt}\\times \\frac{1}{9}$\nRate of reaction $=\\frac{+d[C]}{dt}\\times \\frac{1}{6}=\\frac{6\\times 10^{-2}}{6}=10^{-2}$ mol L[[SUP:$-$1]] s[[SUP:$-$1]]\nRate of reaction $=\\frac{-1}{3}\\frac{d[B]}{dt}$\n$\\frac{-d[B]}{dt}=3\\times$ rate of reaction $=3\\times 10^{-2}$ mol L[[SUP:$-$1]] s[[SUP:$-$1]]\nAfter interval of 10 sec. $=3\\times 10^{-2}\\times 10$\n$=30\\times 10^{-2}$ mol L[[SUP:$-$1]]"
  ],
  [
    "The given graph is a representation of kinetics of a reaction\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67kvkjp/c1e2ba75-5ebc-456c-8972-7ed5144e4b08/0b510660-0fda-11ed-9c4d-73052477100a/file-1l67kvkjq.png]]\n\nThe y and x axes for zero and first order reactions, respectively are",
    [
      "zero order (y = concentration and x = time), first order (y = t[[SUB:1/2]] and x = concentration)",
      "zero order (y = concentration and x = time), first order (y = rate constant and x = concentration)",
      "zero order (y = rate and x = concentration), first order (y = t[[SUB:1/2]] and x = concentration)",
      "zero order (y = rate and x = concentration), first order (y = rate and x = t[[SUB:1/2]])"
    ],
    3,
    "NEET 2022 Phase 1 · Integrated Rate Law Equations",
    "$\\cdot$ For zero order reaction\nr = k[A][[SUP:0]]\nr = k (constant)\nhence, 'y' as 'rate' and 'x' as concentration will give desired graph.\n$\\cdot$ For first order reaction\n$t_{1/2}=\\frac{0.693}{k}$ (constant)\nhence, 'y' as 't[[SUB:1/2]]' and 'x' as concentration will give desired graph."
  ],
  [
    "For a first order reaction A $\\rightarrow$ Products, initial concentration of A is 0.1 M, which becomes 0.001 M after 5 minutes. Rate constant for the reaction in min[[SUP:$-$1]] is",
    [
      "1.3818",
      "0.9212",
      "0.4606",
      "0.2303"
    ],
    2,
    "NEET 2022 Phase 1 · Rate Laws And Rate Constant",
    "For first order reaction,\n$K=\\frac{2.303}{t}\\log \\frac{[A_{0}]}{[A]}$; where A[[SUB:0]] is the initial concentration of reactant A.\nA[[SUB:0]] = 0.1 M\nA = 0.001 M\nt = 5 minute\n$K=\\frac{2.303}{5}\\log \\frac{0.1}{0.001}=\\frac{2.303}{5}\\log 10^{2}$\n$=\\frac{2.303}{5}\\times 2$\nK = 0.9212 min[[SUP:$-$1]]"
  ],
  [
    "For a reaction, A $\\rightarrow$ B, enthalpy of reaction is $-$4.2 kJ mol[[SUP:$-$1]] and enthalpy of activation is 9.6 kJ mol[[SUP:$-$1]]. The correct potential energy profile for the reaction is shown in option.",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwmju2u7/e64307dd-85b4-414c-b38f-f725169e1a58/90a686f0-521b-11ec-adac-dd73ebd6e941/file-1kwmju2u8.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwmjvtv1/2cd1f9ff-79dc-4717-aecb-1b6c83df4d32/c15599d0-521b-11ec-adac-dd73ebd6e941/file-1kwmjvtv5.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwmjwuk8/186d9309-b3ae-43ae-bd72-667e10dbabd2/ddaf2380-521b-11ec-b7d8-7df5f94f6429/file-1kwmjwuk9.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwmjxuuw/9554992c-f0cc-4b87-8601-ad4a09eee17a/f9b8df80-521b-11ec-b7d8-7df5f94f6429/file-1kwmjxuux.png]]"
    ],
    2,
    "NEET 2021 · Rate Of Reaction",
    "The enthalpy of reaction is negative,\n– 4.2 kJ mol[[SUP:−1]]\n. The reaction is an\nexothermic reaction i.e. the energy of\nproduct B, is less than the energy of\nreactant A. So, the potential energy\nprofile for the reaction is\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwmk1v1o/123b2e85-0b80-4ff0-a687-bc0eddea4b51/691aaac0-521c-11ec-b7d8-7df5f94f6429/file-1kwmk1v1r.png]]"
  ],
  [
    "The slope of Arrhenius plot $(\\ln \\ k\\ v/s\\frac{1}{T})$ of first order reaction is $-$5 $\\times$ 10[[SUP:3]]K. The value of E[[SUB:a]] of the reaction is. Choose the correct option for your answer.\n\n[Given R = 8.314 JK[[SUP:$-$1]]mol[[SUP:$-$1]]]",
    [
      "$-$83 kJ mol[[SUP:$-$1]]",
      "41.5 kJ mol[[SUP:$-$1]]",
      "83.0 kJ mol[[SUP:$-$1]]",
      "166 kJ mol[[SUP:$-$1]]"
    ],
    2,
    "NEET 2021 · Arrhenius Equation",
    "Arrhenius equation\n\n$k=Ae^{-E_{a}/RT}$\n\n$\\ln k=\\ln A+\\ln e^{-E_{a}/RT}$\n\n$\\ln k=\\ln A-\\frac{E_{a}}{R}(\\frac{1}{T})$ .... (1)\n\nSlope of $\\ln k$ vs $\\frac{1}{T}$ curve,\n\n$m=-\\frac{E_{a}}{R}$\n\n$-5\\times 10^{3}=-\\frac{E_{a}}{R}$\n\nE[[SUB:a]] = 5 $\\times$ 10[[SUP:3]] $\\times$ 8.314 J/mol\n\n= 41.57 $\\times$ 10[[SUP:3]] J/mol\n\n$\\simeq$ 41.5 kJ/mol"
  ],
  [
    "The half-life for a zero order reaction having 0.02 M initial concentration of reactant is 100 s. The rate constant (in $\\mathrm{mol}\\ \\mathrm{L}^{-1}\\ \\mathrm{s}^{-1}$) for the reaction is",
    [
      "$1.0\\times 10^{-2}$",
      "$1.0\\times 10^{-4}$",
      "$2.0\\times 10^{-4}$",
      "$2.0\\times 10^{-3}$"
    ],
    2,
    "NEET 2020 Phase 2 · Integrated Rate Law Equations",
    "Given: $[\\mathrm{R}]_{0}=0.02\\ \\mathrm{M}$, $t_{1/2}=100\\ \\mathrm{s}$.\nFor a zero order reaction, $t_{1/2}=\\frac{[\\mathrm{R}]_{0}}{2k}\\Rightarrow k=\\frac{[\\mathrm{R}]_{0}}{2t_{1/2}}$.\n$k=\\frac{0.02}{2\\times 100}=1.0\\times 10^{-4}\\ \\mathrm{mol}\\ \\mathrm{L}^{-1}\\ \\mathrm{s}^{-1}$"
  ],
  [
    "In collision theory of chemical reaction, $Z_{\\mathrm{AB}}$ represents",
    [
      "the fraction of molecules with energies equal to $E_{\\mathrm{a}}$",
      "the fraction of molecules with energies greater than $E_{\\mathrm{a}}$",
      "the collision frequency of reactants, A and B",
      "steric factor"
    ],
    3,
    "NEET 2020 Phase 2 · Arrhenius Equation",
    "In collision theory, rate $=P\\ Z_{\\mathrm{AB}}\\ e^{-E_{\\mathrm{a}}/RT}$.\n$Z_{\\mathrm{AB}}$ is the collision frequency: the number of collisions between A and B per second per unit volume of the reaction mixture.\n$e^{-E_{\\mathrm{a}}/RT}$ is the fraction of molecules with energy equal to or greater than $E_{\\mathrm{a}}$, and $P$ is the steric (orientation) factor."
  ],
  [
    "An increase in the concentration of the reactants of a reaction leads to change in :",
    [
      "heat of reaction",
      "threshold energy",
      "collision frequency",
      "activation energy"
    ],
    3,
    "NEET 2020 Phase 1 · Rate Of Reaction",
    "The correct answer to this question is collision frequency. Here's an explanation for each option to understand why:\nOption A - Heat of Reaction: The heat of reaction, also known as the enthalpy change $(\\Delta H)$, is determined by the difference in the energy levels of the reactants and products. It is a characteristic feature of a particular chemical reaction and is not typically affected by the concentration of reactants except in cases of extremely high or non-ideal concentrations where volume changes might somewhat influence pressure and therefore the heat of reaction in gases. Under normal conditions, however, changing the concentration of reactants does not alter the heat of reaction.\nOption B - Threshold Energy: Threshold energy is the minimum energy that reactant molecules must possess in order to undergo a successful collision, leading to a chemical reaction. This value is inherent to the specific reaction and is related to the strength of the bonds in the reactants as well as the energy required to form the activated complex during the reaction. The threshold energy does not change simply because the concentration of reactants is altered.\nOption C - Collision Frequency: Collision frequency corresponds to how often reacting particles collide in a given time interval. When the concentration of reactants is increased, there are more reactant particles per unit volume. This statistically leads to an increased number of collisions per unit time, thereby raising the collision frequency. This is in accordance with the collision theory of chemical kinetics.\nOption D - Activation Energy: Activation energy is the minimum energy barrier that must be overcome for reactants to be converted into products. It is a property of a particular reaction and is related to the nature of the reactants and the reaction pathway. Altering the concentration of reactants does not change the activation energy for that reaction.\nThus, the only factor among the provided options that changes with an increase in the concentration of reactants is indeed the collision frequency."
  ],
  [
    "The rate constant for a first order reaction is 4.606 $\\times$ 10[[SUP:-3]] s[[SUP:-1]]. The time required to reduce 2.0 g of the reactant to 0.2 g is :",
    [
      "200 s",
      "500 s",
      "1000 s",
      "100 s"
    ],
    2,
    "NEET 2020 Phase 1 · Integrated Rate Law Equations",
    "$k=(\\frac{2.303}{t})$\nlog$(\\frac{A_{0}}{A})$\nfor first order reaction\n\n$4.606\\times 10^{-3}=(\\frac{2.303}{t})$\nlog$(\\frac{2}{0.2})$\n\n$\\Rightarrow$ t = 500 s"
  ],
  [
    "A first order reaction has a rate constant of $2.303\\times 10^{-3}\\ \\mathrm{s}^{-1}$. The time required for 40 g of this reactant to reduce to 10 g will be\n[Given that $\\log _{10}2=0.3010$]",
    [
      "602 s",
      "230.3 s",
      "301 s",
      "2000 s"
    ],
    1,
    "NEET 2019 (Odisha) · Integrated Rate Law Equations",
    "For a first order reaction, $t=\\frac{2.303}{k}\\log \\frac{[R]_{0}}{[R]}$.\n$t=\\frac{2.303}{2.303\\times 10^{-3}}\\log \\frac{40}{10}=1000\\log 4\\ \\mathrm{s}$\n$t=1000\\times 2\\times 0.3010=602\\ \\mathrm{s}$\n(Check: 40 g → 10 g is two half-lives, $t_{1/2}=\\frac{0.693}{k}\\approx 301\\ \\mathrm{s}$.)"
  ],
  [
    "For a reaction, activation energy $E_{a}=0$ and the rate constant at 200 K is $1.6\\times 10^{6}\\ \\mathrm{s}^{-1}$. The rate constant at 400 K will be\n[Given that gas constant, $R=8.314\\ \\mathrm{J}\\ \\mathrm{K}^{-1}\\ \\mathrm{mol}^{-1}$]",
    [
      "$3.2\\times 10^{6}\\ \\mathrm{s}^{-1}$",
      "$3.2\\times 10^{4}\\ \\mathrm{s}^{-1}$",
      "$1.6\\times 10^{6}\\ \\mathrm{s}^{-1}$",
      "$1.6\\times 10^{3}\\ \\mathrm{s}^{-1}$"
    ],
    3,
    "NEET 2019 (Odisha) · Arrhenius Equation",
    "Arrhenius equation: $\\log \\frac{k_{400}}{k_{200}}=\\frac{E_{a}}{2.303R}[\\frac{T_{2}-T_{1}}{T_{1}T_{2}}]$\nWith $E_{a}=0$: $\\log \\frac{k_{400}}{k_{200}}=0\\Rightarrow \\frac{k_{400}}{k_{200}}=1$\nThe rate constant does not depend on temperature: $k_{400}=k_{200}=1.6\\times 10^{6}\\ \\mathrm{s}^{-1}$."
  ],
  [
    "If the rate constant for a first order reaction is k, the time (t) required for the completion of 99 % of the\nreaction is given by :",
    [
      "$t=\\frac{4.606}{k}$",
      "$t=\\frac{2.303}{k}$",
      "$t=\\frac{0.693}{k}$",
      "$t=\\frac{6.909}{k}$"
    ],
    1,
    "NEET 2019 · Integrated Rate Law Equations",
    "For a first order reaction,\n\nt = $\\frac{2.303}{k}\\log \\frac{[A_{0}]}{[A]}$\n\nfor 99% completion of the reaction,\n\n$t=\\frac{2.303}{k}\\log \\frac{100}{100-99}$\n\n$\\Rightarrow$ $t=\\frac{4.606}{k}$"
  ],
  [
    "For the chemical reaction\n\nN[[SUB:2]](g) + 3H[[SUB:2]](g) ⇌ 2NH[[SUB:3]](g)\n\nthe correct option is :",
    [
      "$-\\frac{d[N_{2}]}{dt}=2\\frac{d[NH_{3}]}{dt}$",
      "$-\\frac{d[N_{2}]}{dt}=\\frac{1}{2}\\frac{d[NH_{3}]}{dt}$",
      "$3\\frac{d[H_{2}]}{dt}=2\\frac{d[NH_{3}]}{dt}$",
      "$-\\frac{1}{3}\\frac{d[H_{2}]}{dt}=-\\frac{1}{2}\\frac{d[NH_{3}]}{dt}$"
    ],
    2,
    "NEET 2019 · Rate Of Reaction",
    "N[[SUB:2]](g) + 3H[[SUB:2]](g) ⇌ 2NH[[SUB:3]](g)\n\nRate of the reaction can be written as :\n\n$-\\frac{d[N_{2}]}{dt}=-\\frac{1}{3}\\frac{d[H_{2}]}{dt}=+\\frac{1}{2}\\frac{d[NH_{3}]}{dt}$"
  ],
  [
    "The correct difference between first and\nsecond order reactions is that",
    [
      "the rate of a first-order reaction does not\ndepend on reactant concentrations; the\nrate of a second-order reaction does\ndepend on reactant concentrations",
      "the half-life of a first-order reaction does\nnot depend on [A][[SUB:0]] ; the half-life of a second order reaction does depend on [A][[SUB:0]]",
      "a first-order reaction can be catalysed; a\nsecond-order reaction cannot be catalysed",
      "the rate of a first-order reaction does\ndepend on reactant concentrations; the\nrate of a second-order reaction does not\ndepend on reactant concentrations"
    ],
    2,
    "NEET 2018 · Rate Laws And Rate Constant",
    "For the first order reaction, t[[SUB:1/2]] = $\\frac{0.693}{k}$\n\nwhich is independent of initial concentration [A][[SUB:0]].\n\nFor second order reaction, t[[SUB:1/2]] = $\\frac{1}{k[A]_{0}}$\n\nwhich depends on initial concentration [A][[SUB:0]]."
  ],
  [
    "When initial concentration of the reactant is\ndoubled, the half-life period of a zero order\nreaction",
    [
      "is halved",
      "is doubled",
      "is tripled",
      "remains unchanged."
    ],
    2,
    "NEET 2018 · Rate Laws And Rate Constant",
    "Half life of zero order\n\nt[[SUB:1/2]] = $\\frac{[A]_{0}}{2k}$\n\n$\\therefore$ t[[SUB:1/2]] $\\infty$ [A][[SUB:0]]\n\n$\\therefore$ If [A][[SUB:0]] = doubled then, t[[SUB:1/2]] = doubled."
  ],
  [
    "Mechanism of a hypothetical reaction\n\nX[[SUB:2]] + Y[[SUB:2]] $\\rightarrow$ 2XY, is given below :\n\n(i)   X[[SUB:2]] $\\rightleftharpoons$ X + X (fast)\n\n(ii)  X + Y[[SUB:2]] $\\rightarrow$ XY + Y (slow)\n\n(iii) X + Y $\\rightarrow$ XY (fast)\n\nThe overall order of the reaction will be",
    [
      "2",
      "0",
      "1.5",
      "1"
    ],
    3,
    "NEET 2017 · Different Methods To Determine Order Of Reaction",
    "Slow step is the rate determining step.\n\nRate = k[X][Y[[SUB:2]]] ......(i)\n\nEquilibrium constant for fast step,\n\nK = $\\frac{[X]^{2}}{[X_{2}]}$\n\n$\\Rightarrow$ [X] = $\\sqrt{K[X_{2}]}$\n\nBy substituting [X] in equation (i), we get\n\nRate = k$\\sqrt{K[X_{2}]}$[Y[[SUB:2]]] = k' $[X_{2}]^{\\frac{1}{2}}$[Y[[SUB:2]]]\n\n$\\therefore$ Order of reaction = $\\frac{1}{2}+1$ = 1.5"
  ],
  [
    "A first order reaction has a specific reaction rate of 10[[SUP:$-$2]] sec[[SUP:$-$1]]. How much time will it take for 20 g of the reactant to reduce to 5 g?",
    [
      "138.6 sec",
      "346.5 sec",
      "693.0 sec",
      "238.6 sec"
    ],
    1,
    "NEET 2017 · Integrated Rate Law Equations",
    "For a first order reaction,\n\nk = $\\frac{2.303}{t}\\log \\frac{[A]_{0}}{[A]_{t}}$\n\n$\\Rightarrow$ 10[[SUP:-2]] = $\\frac{2.303}{t}\\log \\frac{20}{5}$\n\n$\\Rightarrow$ t = 138.6 sec"
  ],
  [
    "The decomposition of phosphine (PH[[SUB:3]]) on tungsten at low pressure is a first-order reaction. It is because the",
    [
      "rate is proportional to the surface coverage",
      "rate is inversely proportional to the surface coverage",
      "rate is independent of the surface coverage",
      "rate of decomposition is very slow."
    ],
    1,
    "NEET 2016 Phase 2 · Rate Laws And Rate Constant",
    "At low pressure, rate is proportional to the\nsurface coverage and is of first order while at\nhigh pressure it follows zero order kinetic due to\ncomplete coverage of surface area."
  ],
  [
    "The rate of first-order reaction is 0.04 mol L[[SUP:$-$1]] s[[SUP:$-$1]] at 10 seconds and 0.03 mol L[[SUP:$-$1]] s[[SUP:$-$1]] at 20 seconds after initiation of the reaction. The half-life period of the reaction is",
    [
      "44.1 s",
      "54.1 s",
      "24.1 s",
      "34.1 s"
    ],
    3,
    "NEET 2016 Phase 1 · Integrated Rate Law Equations",
    "For the first order reaction\n\nA $\\rightarrow$ Product\n\nRate $\\propto$ [A]\n\nk = $\\frac{2.303}{t_{2}-t_{1}}\\log \\frac{(rate)_{1}}{(rate)_{2}}$\n\n= $\\frac{2.303}{20-10}\\log \\frac{0.04}{0.03}$\n\n= 0.0287 sec[[SUP:-1]]\n\n$t_{\\frac{1}{2}}=\\frac{0.693}{k}=\\frac{0.693}{0.0287}$ = 24.14 sec"
  ],
  [
    "The addition of a catalyst during a chemical reaction alters which of the following quantities?",
    [
      "Enthalpy",
      "Activation energy",
      "Entropy",
      "Internal energy"
    ],
    2,
    "NEET 2016 Phase 1 · Arrhenius Equation",
    "A catalyst provides an alternate path to the\nreaction which has lower activation energy."
  ],
  [
    "The rate constant of the reaction A $\\rightarrow$ B is 0.6 $\\times$ 10[[SUP:$-$3]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]. If the concentration of A is 5 M, then concentration of B after 20 minutes is",
    [
      "3.60 M",
      "0.36 M",
      "0.72 M",
      "1.08 M"
    ],
    3,
    "AIPMT 2015 · Integrated Rate Law Equations",
    "For zero order reaction unit of rate constant is\nmol L[[SUP:–1]] s[[SUP:–1]].\n\n$\\therefore$ For zero order\n\nx = kt\n\n$\\Rightarrow$ x = 0.6 × 10[[SUP:–3]] × 20 × 60 = 0.72 M"
  ],
  [
    "The activation energy of a reaction can be determined from the slope of which of the following graphs?",
    [
      "ln k vs. $\\frac{1}{T}$",
      "$\\frac{T}{\\ln k}$ vs. $\\frac{1}{T}$",
      "ln k vs. $T$",
      "$\\frac{\\ln k}{T}$ vs. $T$"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Arrhenius Equation",
    "According to Arrhenius equation,\n\n$k=Ae^{-\\frac{Ea}{RT}}$\n\nTaking natural log on both the sides we get,\n\nln k = ln A $-\\frac{E_{a}}{RT}$ ...........(1)\n\nComparing (1) with standard form of equation of\nline\n\ny = mx + C\n\nWe get Slope, m = $-\\frac{E_{a}}{R}$\n\nHence, if ln k is plotted\nagainst 1/T, slope of the line will be $-\\frac{E_{a}}{R}$."
  ],
  [
    "When initial concentration of a reactant is doubled in a reaction, its half-life period is not affected. The order of the reaction is",
    [
      "second",
      "more than zero but less than first",
      "zero",
      "first."
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Integrated Rate Law Equations",
    "Half-life period of a first order reaction is\nindependent of initial concentration,\n\n$t_{\\frac{1}{2}}=\\frac{0.693}{k}$"
  ],
  [
    "For a reaction between A and B the order with respect to A is 2 and the other with respect to B is 3. The concentrations of both A and B are doubled, the rate will increase by a factor of",
    [
      "12",
      "16",
      "32",
      "10"
    ],
    3,
    "NEET 2013 (Karnataka) · Rate Laws And Rate Constant",
    "Rate[[SUB:1]] = k[A][[SUP:2]][B][[SUP:3]]\n\nwhen concentrations of both A and B are\ndoubled then\n\nRate[[SUB:2]] = k[2A][[SUP:2]][2B][[SUP:3]] = 32 k[A][[SUP:2]][B][[SUP:3]]\n\n$\\therefore$ Rate will increase by a factor of 32."
  ],
  [
    "A reaction is 50% complete in 2 hours and 75% complete in 4 hours. The order of reaction is",
    [
      "1",
      "2",
      "3",
      "0"
    ],
    1,
    "NEET 2013 (Karnataka) · Integrated Rate Law Equations",
    "For a first order reaction,\n\nt[[SUB:75%]] = 2 $\\times$ t[[SUB:50%]]"
  ],
  [
    "What is the activation energy for a reaction if its rate doubles when the temperature is raised from 20[[SUP:o]]C to 35[[SUP:o]]C?\n\n(R = 8.314 J mol[[SUP:$-$1]] K[[SUP:$-$1]])",
    [
      "34.7 kJ mol[[SUP:$-$1]]",
      "15.1 kJ mol[[SUP:$-$1]]",
      "342 kJ mol[[SUP:$-$1]]",
      "269 kJ mol[[SUP:$-$1]]"
    ],
    1,
    "NEET 2013 · Arrhenius Equation",
    "$\\log \\frac{k_{2}}{k_{1}}=\\frac{E_{a}}{2.303R}(\\frac{1}{T_{1}}-\\frac{1}{T_{2}})$\n\nInitial temperature, T[[SUB:1]] = 20 + 273 = 293 K\n\nFinal temperature, T[[SUB:2]] = 35 + 273 = 308 K\n\nR = 8.314 JK[[SUP:–1]] mol[[SUP:–1]]\n\nAs rate becomes double on raising temperature\n\n$\\therefore$ r[[SUB:2]] = 2r[[SUB:1]]\n\nAs rate constant, k $\\infty$ r\n\nk[[SUB:2]]\n= 2k[[SUB:1]]\n\n$\\therefore$ $\\log 2=\\frac{E_{a}}{2.303\\times 8.314}(\\frac{1}{293}-\\frac{1}{308})$\n\n$\\Rightarrow$ $0.301=\\frac{E_{a}}{19.147}\\times \\frac{15}{293\\times 308}$\n\n$\\Rightarrow$ E[[SUB:$a$]]\n= 34673 J mol[[SUP:–1]] = 34.7 kJ mol[[SUP:–1]]"
  ],
  [
    "In a reaction, A + B $\\rightarrow$ product, rate is doubled when the concentration of B is doubled, and rate increases by a factor of 8 when the concentration of both the reactants (A and B) are doubled, rate law for the reaction can be written as",
    [
      "rate = k[A][B][[SUP:2]]",
      "rate = k[A][[SUP:2]][B][[SUP:2]]",
      "rate = k[A][B]",
      "rate = k[A][[SUP:2]][B]"
    ],
    4,
    "AIPMT 2012 Prelims · Rate Laws And Rate Constant",
    "Rate of reaction for A + B $\\rightarrow$ Product\n\nRate = k[A][[SUP:x]][B][[SUP:y]] …(1)\n\nwhere, x and y are order w.r.t. A and B respectively.\nWhen the concentration of only B is doubled, the\nrate is doubled, so\n\nR’ = k [A][[SUP:x]]\n[2B][[SUP:y]]\n= 2R …(2)\n\nIf concentration of both the reactants A and B are\ndoubled then the rate increases by a factor of 8 so\n\nR’’ = k[2A][[SUP:x]][2B][[SUP:y]]\n= 8R ...(3)\n\n= k2[[SUP:x]]\n2[[SUP:y]]\n[A][[SUP:x]]\n[B][[SUP:y]]\n= 8R …(4)\n\nFrom equation (1) and (2), we get\n\n$\\frac{2R}{R}=\\frac{[A]^{x}[2B]^{y}}{[A]^{x}[B]^{y}}$\n\n$\\Rightarrow$ 2 = 2[[SUP:y]]\n\n$\\Rightarrow$ y = 1\n\nFrom equation (1) and (4), we get\n\n$\\frac{8R}{R}=\\frac{2^{x}2^{y}[A]^{x}[B]^{y}}{[A]^{x}[B]^{y}}$\n\n$\\Rightarrow$ 8 = $2^{x}2^{y}$\n\nSubstituting the value of y gives\n\n$2^{x}2^{1}$ = 8\n\n$\\Rightarrow$ $2^{x}$ = 4\n\n$\\Rightarrow$ x = 2\n\nBy replacing the values of x and y in\n\nrate law; rate = k[A][[SUP:2]][B]"
  ],
  [
    "In a zero-order reaction, for every 10[[SUP:o]]C rise of temperature, the rate is doubled. If the temperature is increased from 10[[SUP:o]]C to 100[[SUP:o]]C, the rate of the reaction will become",
    [
      "256 times",
      "512 times",
      "64 times",
      "128 times"
    ],
    2,
    "AIPMT 2012 Prelims · Arrhenius Equation",
    "For energy 10° rise in temperature the rate of\nreaction doubles. So, rate = 2[[SUP:n]]\n\nwhen, n = 1 rate = 2[[SUP:1]]\n= 2\n\nwhen, temperature is increased from 10°C to 100°C\nchange in temperature = 100 – 10 = 90°C\n\ni.e., n = 9\n\nSo, rate = 2[[SUP:9]]\n= 512 times"
  ],
  [
    "The rate of the reaction :   2N[[SUB:2]]O[[SUB:5]] $\\rightarrow$ 4NO[[SUB:2]] + O[[SUB:2]]\n\ncan be written in three ways.\n\n$\\frac{-d[N_{2}O_{5}]}{dt}=k[N_{2}O_{5}]$\n\n$\\frac{d[NO_{2}]}{dt}=k^{'}[N_{2}O_{5}];$ $\\frac{d[O_{2}]}{dt}=k^{''}[N_{2}O_{5}]$\n\nThe relationship between k and k' and between k and k'' are",
    [
      "$k^{'}=2k;k^{''}=k$",
      "$k^{'}=2k;k^{''}=k/2$",
      "$k^{'}=2k;k^{''}=2k$",
      "$k^{'}=k;k^{''}=k$"
    ],
    2,
    "AIPMT 2011 Mains · Rate Of Reaction",
    "Rate of disappearance of reactants = Rate\nof appearance of products\n\n$\\frac{1}{2}$$\\frac{-d[N_{2}O_{5}]}{dt}$ = $\\frac{1}{4}$$\\frac{d[NO_{2}]}{dt}$ = $\\frac{d[O_{2}]}{dt}$\n\n$\\Rightarrow$ $\\frac{1}{2}$$k[N_{2}O_{5}]$ = $\\frac{1}{4}$$k^{'}[N_{2}O_{5}]$ = $k^{''}[N_{2}O_{5}]$\n\n$\\Rightarrow$ $\\frac{k}{2}=\\frac{k^{'}}{4}=k^{''}$\n\n$\\Rightarrow$ $k^{'}=2k;k^{''}=k/2$"
  ],
  [
    "The unit of rate constant for a zero order reaction is",
    [
      "mol L[[SUP:$-$1]] s[[SUP:$-$1]]",
      "L mol[[SUP:$-$1]] s[[SUP:$-$1]]",
      "L[[SUP:2]] mol[[SUP:$-$2]] s[[SUP:$-$1]]",
      "s[[SUP:$-$1]]"
    ],
    1,
    "AIPMT 2011 Mains · Rate Laws And Rate Constant",
    "Rate = K[A][[SUP:0]]\n\nUnit of k = mol L[[SUP:–1]] sec[[SUP:–1]]"
  ],
  [
    "The half-life of a substance in a certain enzyme-catalysed reaction is 138 s. The time required for the concentration of the substance to fall from 1.28 mg L[[SUP:$-$1]] to 0.04 mg L[[SUP:$-$1]] is",
    [
      "414 s",
      "552 s",
      "690 s",
      "276 s"
    ],
    3,
    "AIPMT 2011 Mains · Integrated Rate Law Equations",
    "We know, $N=N_{0}(\\frac{1}{2})^{n}$\n\nGiven N[[SUB:0]](original amount) = 1.28 mg L[[SUP:–1]]\n\nN (amount of substance left after time T)\n= 0.04 mg L[[SUP:–1]]\n\n$\\therefore$ $\\frac{0.04}{1.28}=(\\frac{1}{2})^{n}$\n\n$\\Rightarrow$ $\\frac{1}{32}=(\\frac{1}{2})^{n}$\n\n$\\Rightarrow$ n = 5\n\n$\\therefore$ Time required = 5 × t[[SUB:1/2]] = 5 × 138 = 690 s"
  ],
  [
    "Which one of the following statements for the order of a reaction is incorrect?",
    [
      "Order can be determined only experimentally.",
      "Order is not influenced by stoichiometric coefficient of the reactants.",
      "Order of a reaction is sum of power to the concentration terms of reactants to express the rate of reaction.",
      "Order of reaction is always whole number."
    ],
    4,
    "AIPMT 2011 Prelims · Different Methods To Determine Order Of Reaction",
    "Order of a reaction is not always whole\nnumber. It can be zero, or fractional also."
  ],
  [
    "The rate of the reaction, 2NO + Cl[[SUB:2]] $\\rightarrow$ 2NOCl is given by the rate equation rate = k[NO][[SUP:2]][Cl[[SUB:2]]]. The value of the rate constant can be increased by",
    [
      "increasing the temperature",
      "increasing the concentration of NO",
      "increasing the concentration of the Cl[[SUB:2]]",
      "doing all of these."
    ],
    1,
    "AIPMT 2010 Mains · Arrhenius Equation",
    "The value of rate constant can be increased by\nincreasing the temperature and is independent\nof the initial concentration of the reactants."
  ],
  [
    "For an endothermic reaction, energy of activation is E[[SUB:a]] and enthalpy of reaction is $\\Delta$H (both of these in kJ/mol). Minimum value of E[[SUB:a]] will be",
    [
      "less than $\\Delta$H",
      "equal to $\\Delta$H",
      "more than $\\Delta$H",
      "equal to zero"
    ],
    3,
    "AIPMT 2010 Prelims · Arrhenius Equation",
    "Here,\n\nE[[SUB:a]] = activation energy of forward reaction\n\nE’[[SUB:a]] = activation energy of backward reaction\n\n$\\Delta$H = enthalpy of the reaction\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek32zu2jh/4aa9ca1a-090b-4ea0-ae23-de18c81a5b4e/2f82a0d0-0938-11ea-a7bc-b7b08ce8d541/file-7kejek32zu2ji-320w.jpg]]\n\nFrom the given diagram it is clear that\n\nE[[SUB:a]] = E’[[SUB:a]] + $\\Delta$H\n\n$\\therefore$ E[[SUB:a]] > $\\Delta$H"
  ],
  [
    "For the reaction N[[SUB:2]]O[[SUB:5(g)]] $\\rightarrow$  2NO[[SUB:2(g)]] + 1/2O[[SUB:2(g)]]\nthe value of rate of disappearance of N[[SUB:2]]O[[SUB:5]] is given as 6.25 $\\times$ 10[[SUP:$-$3]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]. The rate of formation of NO[[SUB:2]] and O[[SUB:2]] is given respectively as",
    [
      "6.25 $\\times$ 10[[SUP:$-$3]] mol L[[SUP:$-$1]] s[[SUP:$-$1]] and\n\n6.25 $\\times$ 10[[SUP:$-$3]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]",
      "1.25 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]] s[[SUP:$-$1]] and\n\n3.125 $\\times$ 10[[SUP:$-$3]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]",
      "6.25 $\\times$ 10[[SUP:$-$3]] mol L[[SUP:$-$1]] s[[SUP:$-$1]] and\n\n3.125 $\\times$ 10[[SUP:$-$3]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]",
      "1.25 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]] s[[SUP:$-$1]] and\n\n6.25 $\\times$ 10[[SUP:$-$3]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]"
    ],
    2,
    "AIPMT 2010 Prelims · Rate Of Reaction",
    "N[[SUB:2]]O[[SUB:5(g)]] $\\rightarrow$  2NO[[SUB:2(g)]] + 1/2O[[SUB:2(g)]]\n\n$-\\frac{d[N_{2}O_{5}]}{dt}=\\frac{1}{2}\\frac{d[NO_{2}]}{dt}=2\\frac{d[O_{2}]}{dt}$\n\n$\\Rightarrow$ $\\frac{d[NO_{2}]}{dt}=-2\\frac{d[N_{2}O_{5}]}{dt}$\n\n= 2 $\\times$ 6.25 $\\times$ 10 mol l[[SUP:-1]] sec[[SUP:-1]]\n\n= 1.25 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]\n\n$\\frac{d[O_{2}]}{dt}=-\\frac{1}{2}\\frac{d[N_{2}O_{5}]}{dt}$\n\n= $\\frac{6.25\\times 10^{-3}}{2}$\n\n= 3.125 $\\times$ 10[[SUP:$-$3]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]"
  ],
  [
    "During the kinetic study of the reaction, 2A + B $\\rightarrow$ C + D, following results were obtained\n\n[[TABLE]]\n[[TH]]Run || [A]/mol L[[SUP:$-$1]] || [B]/mol L[[SUP:$-$1]] || Initial rate of formation of D/mol L[[SUP:$-$1]] min[[SUP:$-$1]]\nI. || 0.1 || 0.1 || 6.0$\\times$10[[SUP:$-$3]]\nII. || 0.3 || 0.2 || 7.2$\\times$10[[SUP:$-$2]]\nIII. || 0.3 || 0.4 || 2.88$\\times$10[[SUP:$-$1]]\nIV. || 0.4 || 0.1 || 2.40$\\times$10[[SUP:$-$2]]\n[[/TABLE]]\n\nBased on the above data which one of the following is correct?",
    [
      "Rate = k[A][[SUP:2]][B]",
      "Rate = k[A][B]",
      "Rate = k[A][[SUP:2]][B][[SUP:2]]",
      "Rate = k[A][B][[SUP:2]]"
    ],
    4,
    "AIPMT 2010 Prelims · Different Methods To Determine Order Of Reaction",
    "Rate = k[A][[SUP:x]] [B][[SUP:y]]\n\nFor the given situations\n\n(I) rate = k(0.1)[[SUP:x]] (0.1)[[SUP:y]] = 6.0$\\times$10[[SUP:$-$3]]\n\n(II) rate = k(0.2)[[SUP:x]] (0.3)[[SUP:y]] = 7.2$\\times$10[[SUP:$-$2]]\n\n(III) rate = k(0.3)[[SUP:x]] (0.4)[[SUP:y]] = 2.88$\\times$10[[SUP:$-$1]]\n\n(IV) rate = k(0.4)[[SUP:x]] (0.1)[[SUP:y]] = 2.40$\\times$10[[SUP:$-$2]]\n\nDividing eq. (I) by eq. (IV) we get\n\n$(\\frac{0.1}{0.4})^{x}(\\frac{0.1}{0.1})^{y}=\\frac{6.0\\times 10^{-3}}{2.4\\times 10^{-2}}$\n\n$\\Rightarrow$ $(\\frac{1}{4})^{x}=(\\frac{1}{4})^{1}$\n\n$\\Rightarrow$ x = 1\n\nOn dividing eq. (II) by eq. (III) we get\n\n$(\\frac{0.3}{0.3})^{x}(\\frac{0.2}{0.4})^{y}=\\frac{7.2\\times 10^{-2}}{2.88\\times 10^{-1}}$\n\n$\\Rightarrow$ $(\\frac{1}{2})^{y}=\\frac{1}{4}$\n\n$\\Rightarrow$ y = 2\n\n$\\therefore$ Rate = k[A][B][[SUP:2]]"
  ],
  [
    "For the reaction, N[[SUB:2]] + 3H[[SUB:2]] $\\rightarrow$ 2NH[[SUB:3]], if\n\n$\\frac{d[NH_{3}]}{dt}$ = 2 $\\times$ 10[[SUP:$-$4]] mol L[[SUP:$-$1]] s[[SUP:$-$1]],\n\nthe value of $\\frac{-d[H_{2}]}{dt}$ would be",
    [
      "4 $\\times$ 10[[SUP:$-$4]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]",
      "6 $\\times$ 10[[SUP:$-$4]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]",
      "1 $\\times$ 10[[SUP:$-$4]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]",
      "3 $\\times$ 10[[SUP:$-$4]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]"
    ],
    4,
    "AIPMT 2009 · Rate Of Reaction",
    "N[[SUB:2]] + 3H[[SUB:2]] $\\rightarrow$ 2NH[[SUB:3]]\n\n$-\\frac{1}{3}\\frac{d[H_{2}]}{dt}=\\frac{1}{2}\\frac{d[NH_{3}]}{dt}$\n\n$\\Rightarrow$ $-\\frac{d[H_{2}]}{dt}=\\frac{3}{2}\\frac{d[NH_{3}]}{dt}$\n\n= $\\frac{3}{2}\\times 2\\times 10^{-4}$\n\n= $3\\times 10^{-4}$ mol L[[SUP:$-$1]] s[[SUP:$-$1]]"
  ],
  [
    "In the reaction,\n\nBrO${}_{3(aq)}^{-}$ + 5Br${}_{(aq)}^{-}$ + 6H[[SUP:+]] $\\rightarrow$ 3Br[[SUB:2(l)]] + 3H[[SUB:2]]O[[SUB:(l)]].\n\nThe rate of appearance of bromine (Br[[SUB:2]]) is related to rate of disappearance of bromide ions as",
    [
      "$\\frac{d[Br_{2}]}{dt}=-\\frac{5}{3}\\frac{d[Br^{-}]}{dt}$",
      "$\\frac{d[Br_{2}]}{dt}=\\frac{5}{3}\\frac{d[Br^{-}]}{dt}$",
      "$\\frac{d[Br_{2}]}{dt}=\\frac{3}{5}\\frac{d[Br^{-}]}{dt}$",
      "$\\frac{d[Br_{2}]}{dt}=-\\frac{3}{5}\\frac{d[Br^{-}]}{dt}$"
    ],
    4,
    "AIPMT 2009 · Rate Of Reaction",
    "Rate = $\\frac{1}{3}\\frac{d[Br_{2}]}{dt}=-\\frac{1}{5}\\frac{d[Br^{-}]}{dt}$\n\n$\\therefore$ $\\frac{d[Br_{2}]}{dt}=-\\frac{3}{5}\\frac{d[Br^{-}]}{dt}$"
  ],
  [
    "Half-life period of a first order reaction is 1386 seconds. The specific rate constant of the reaction is",
    [
      "0.5 $\\times$ 10[[SUP:$-$2]] s[[SUP:$-$1]]",
      "0.5 $\\times$ 10[[SUP:$-$3]] s[[SUP:$-$1]]",
      "5.0 $\\times$ 10[[SUP:$-$2]] s[[SUP:$-$1]]",
      "5.0 $\\times$ 10[[SUP:$-$3]] s[[SUP:$-$1]]."
    ],
    2,
    "AIPMT 2009 · Integrated Rate Law Equations",
    "Specific rate constant\n\nk = $\\frac{0.693}{t_{1/2}}$\n\n= $\\frac{0.693}{1386}$\n\n= 0.5 $\\times$ 10[[SUP:-3]] sec[[SUP:-1]]"
  ],
  [
    "For the reaction A + B $\\rightarrow$ products, it is observed that\n\n(i)  on doubling the initial concentration of A only, the rate of reaction is also doubled and\n\n(ii)  on doubling the initial concentration of both A and B, there is a change by a factor of 8 in the rate of the reaction.\n\nThe rate of this reaction is given by",
    [
      "rate = k[A][[SUP:2]] [B][[SUP:2]]",
      "rate = k[A] [B][[SUP:2]]",
      "rate = k[A] [B]",
      "rate = k[A][[SUP:2]] [B]"
    ],
    2,
    "AIPMT 2009 · Rate Laws And Rate Constant",
    "R = k[A][[SUP:m]][B][[SUP:n]]\n... (i)\n\n2R = k[2A][[SUP:m]][B][[SUP:n]]\n... (ii)\n\n8R = k[2A][[SUP:m]][2B][[SUP:n]]\n... (iii)\n\nfrom (i), (ii) and (iii), m = 1, n = 2\n\nSo, rate = k[A][B][[SUP:2]]"
  ],
  [
    "The rate constants k[[SUB:1]] and k[[SUB:2]] for two different reactions are 10[[SUP:16]] $\\cdot$ e[[SUP:$-$2000/T]] and 10[[SUP:15]] $\\cdot$ e[[SUP:$-$1000/T]], respectively.\n\nThe temperature at which k[[SUB:1]] = k[[SUB:2]] is",
    [
      "2000 K",
      "$\\frac{1000}{2.303}K$",
      "1000 K",
      "$\\frac{2000}{2.303}K$"
    ],
    2,
    "AIPMT 2008 · Arrhenius Equation",
    "k[[SUB:1]] = 10[[SUP:16]] $e^{-\\frac{2000}{T}}$\n\nk[[SUB:2]] = 10[[SUP:15]] $e^{-\\frac{1000}{T}}$\n\nOn taking log of both the equations, we get\n\n$\\log k_{1}=16-\\frac{2000}{2.303T}$\n\n$\\log k_{2}=15-\\frac{1000}{2.303T}$\n\nAs k[[SUB:1]] = k[[SUB:2]]\n\n$16-\\frac{2000}{2.303T}$ = $15-\\frac{1000}{2.303T}$\n\n$\\Rightarrow$ T = $\\frac{1000}{2.303}K$"
  ],
  [
    "The bromination of acetone that occurs in acid solution is represented by this equation.\n\nCH[[SUB:3]]COCH[[SUB:3(aq)]] + Br[[SUB:2(aq)]]  $\\rightarrow$\n\n     CH[[SUB:3]]COCH[[SUB:2]]Br(aq) + H[[SUP:+]][[SUB:(aq)]] + Br[[SUP:$-$]][[SUB:(aq)]]\n\nThese kinetic data were obtained for given reaction concentrations.\n\n[[TABLE]]\n[[TH]]Initial concentrations, M\n[CH[[SUB:3]]COCH[[SUB:3]]] || || [Br[[SUB:2]]] || || [H[[SUP:+]]]\n0.30 || || 0.05 || || 0.05\n0.30 || || 0.10 || || 0.05\n0.30 || || 0.10 || || 0.10\n0.40 || || 0.05 || || 0.20\n[[/TABLE]]\n\n[[TABLE]]\n[[TH]]Initial rate, disappearance of Br[[SUB:2]], Ms[[SUP:$-$1]]\n|| || || 5.7$\\times$10[[SUP:$-$5]] || || ||\n|| || || 5.7$\\times$10[[SUP:$-$5]] || || ||\n|| || || 1.2$\\times$10[[SUP:$-$4]] || || ||\n|| || || 3.1$\\times$10[[SUP:$-$4]] || || ||\n[[/TABLE]]\n\nBased on these data, the rate equation is",
    [
      "Rate = k[CH[[SUB:3]]COCH[[SUB:3]]][Br[[SUB:2]]][H[[SUP:+]]][[SUP:2]]",
      "Rate = k[CH[[SUB:3]]COCH[[SUB:3]]][Br[[SUB:2]]][H[[SUP:+]]]",
      "Rate = k[CH[[SUB:3]]COCH[[SUB:3]]][H[[SUP:+]]]",
      "Rate = k[CH[[SUB:3]]COCH[[SUB:3]]][Br[[SUB:2]]]"
    ],
    3,
    "AIPMT 2008 · Rate Laws And Rate Constant",
    "From the first two experiments, it is clear\nthat when concentration of Br[[SUB:2]]\nis doubled, the initial\nrate of disappearance of Br[[SUB:2]]\nremains unaltered. So,\norder of reaction with respect to Br[[SUB:2]]\nis zero. The\nprobable rate law for the reaction will be :\nk[CH[[SUB:3]]COCH[[SUB:3]]\n][H[[SUP:+]]]."
  ],
  [
    "If 60% of a first order reaction was completed in 60 minutes, 50% of the same reaction would be completed in approximately\n\n(log 4 = 0.60, log 5 = 0.69)",
    [
      "45 minutes",
      "60 minutes",
      "40 minutes",
      "50 minutes"
    ],
    1,
    "AIPMT 2007 · Integrated Rate Law Equations",
    "For a first order reaction,\n\nk = $\\frac{2.303}{t}\\log \\frac{a}{a-x}$\n\nk = $\\frac{2.303}{60}\\log \\frac{100}{40}$\n\n= $\\frac{2.303}{60}\\log 2.5$\n\n= 0.0153\n\nAlso, $t_{1/2}$ = $\\frac{2.303}{k}\\log \\frac{100}{50}$\n\n= $\\frac{2.303}{0.0153}\\log 2$\n\n= 45 min."
  ],
  [
    "In a first-order reaction A $\\rightarrow$ B, if k is rate constant and initial concentration of the reactant A is 0.5 M, then the half-life is",
    [
      "$\\frac{\\log 2}{k}$",
      "$\\frac{\\log 2}{k\\sqrt{0.5}}$",
      "$\\frac{\\ln 2}{k}$",
      "$\\frac{0.693}{0.5k}$"
    ],
    3,
    "AIPMT 2007 · Integrated Rate Law Equations",
    "For first order reaction\n\nk = $\\frac{2.303}{t}\\log \\frac{a}{a-x}$\n\nat $t_{1/2}$, x = $\\frac{a}{2}$\n\n$t_{1/2}$ = $\\frac{2.303}{k}\\log \\frac{a}{a-\\frac{a}{2}}$\n\n= $\\frac{\\ln 2}{k}$"
  ],
  [
    "The reaction of hydrogen and iodine monochloride is given as :\n\nH[[SUB:2(g)]] + 2ICl[[SUB:(g)]] $\\rightarrow$ 2HCl[[SUB:(g)]] + I[[SUB:2(g)]]\n\nThis reaction is of first order with respect to H[[SUB:2(g)]] and ICl[[SUB:(g)]],\n\nfollowing mechanisms were proposed.\n\nMechanism A :\n\n     H[[SUB:2(g)]] + 2ICl[[SUB:(g)]] $\\rightarrow$ 2HCl[[SUB:(g)]] + I[[SUB:2(g)]]\n\nMechanism B :\n\n     H[[SUB:2(g)]] + ICl[[SUB:(g)]] $\\rightarrow$ HCl[[SUB:(g)]] + HI[[SUB:(g)]] ; slow\n\n     HI[[SUB:(g)]] + ICl[[SUB:(g)]] $\\rightarrow$ HCl[[SUB:(g)]] + I[[SUB:2(g)]] ; fast\n\nWhich of the above mechanism(s) can be consistent with the given information about the reaction?",
    [
      "A and B both",
      "Neither A nor B",
      "A only",
      "B only"
    ],
    4,
    "AIPMT 2007 · Rate Laws And Rate Constant",
    "The slow step is the rate determining step\nand it involves 1 molecule of H[[SUB:2]](g)\nand 1 molecule\nof ICl(g)\n. Hence the rate will be,\n\nr = k[H[[SUB:2]](g)] [ICl(g)]\n\n$\\therefore$ The reaction is 1[[SUP:st]] order with respect to H[[SUB:2]](g)\nand ICl(g)."
  ],
  [
    "Consider the reaction :  N[[SUB:2(g)]] + 3H[[SUB:2(g)]] $\\rightarrow$ 2NH[[SUB:3(g)]]\n\nThe equality relationship between $\\frac{d[NH_{3}]}{dt}$ and $-\\frac{d[H_{2}]}{dt}$ is",
    [
      "$\\frac{d[NH_{3}]}{dt}=-\\frac{d[H_{2}]}{dt}$",
      "$\\frac{d[NH_{3}]}{dt}=-\\frac{1}{3}\\frac{d[H_{2}]}{dt}$",
      "$+\\frac{d[NH_{3}]}{dt}=-\\frac{2}{3}\\frac{d[H_{2}]}{dt}$",
      "$+\\frac{d[NH_{3}]}{dt}=-\\frac{3}{2}\\frac{d[H_{2}]}{dt}$"
    ],
    3,
    "AIPMT 2006 · Integrated Rate Law Equations",
    "N[[SUB:2(g)]] + 3H[[SUB:2(g)]] $\\rightarrow$ 2NH[[SUB:3(g)]]\n\nRate = $\\frac{-d[N_{2}]}{dt}=-\\frac{1}{3}\\frac{d[H_{2}]}{dt}=\\frac{1}{2}\\frac{d[NH_{3}]}{dt}$\n\n$\\Rightarrow$$\\frac{d[NH_{3}]}{dt}=-\\frac{2}{3}\\frac{d[H_{2}]}{dt}$"
  ],
  [
    "For the reaction, 2A + B $\\rightarrow$ 3C + D, which of the following does not express the reaction rate?",
    [
      "$-\\frac{d[A]}{2dt}$",
      "$-\\frac{d[C]}{3dt}$",
      "$-\\frac{d[B]}{dt}$",
      "$\\frac{d[D]}{dt}$"
    ],
    2,
    "AIPMT 2006 · Rate Of Reaction",
    "Given,\n\n2A + B $\\rightarrow$ 3C + D\n\nRate of reaction =\n\n$-\\frac{1}{2}\\frac{d[A]}{dt}=-\\frac{d[B]}{dt}$ = $\\frac{1}{3}\\frac{d[C]}{dt}=\\frac{d[C]}{dt}$"
  ],
  [
    "The rate of reaction between two reactants A and B decreases by a factor of 4 if the concentration of reactant B is doubled. The order of this reaction with respect to reactant B is",
    [
      "2",
      "$-$2",
      "1",
      "$-$1"
    ],
    2,
    "AIPMT 2005 · Rate Laws And Rate Constant",
    "A + B $\\rightarrow$ Product\n\nRate $\\propto$ [A][[SUP:x]]\n[B][[SUP:y]] .......(1)\n\nThe rate of the reaction decreases by a factor of 4 if\nthe concentration of reactant B is doubled.\n\n$\\frac{r}{4}$ $\\propto$ [A][[SUP:x]]\n[2B][[SUP:y]] ......(2)\n\nFrom equation (1) and (2), we get\n\n$(\\frac{1}{2})^{y}=4$\n\n$\\Rightarrow$ y = -2\n\n$\\therefore$ Order of this reaction with respect to reactant B is -2."
  ],
  [
    "For a first order reaction A $\\rightarrow$ B the reaction rate a reactant concentration of 0.01 M is found to be 2.0 $\\times$ 10[[SUP:$-$5]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]. The half-life period of the reaction is",
    [
      "30 s",
      "220 s",
      "300 s",
      "347 s"
    ],
    4,
    "AIPMT 2005 · Integrated Rate Law Equations",
    "Given [A] = 0.01 M\n\nRate = 2.0 × 10[[SUP:–5]] mol L[[SUP:–1]] S[[SUP:–1]]\n\nFor a first order reaction\n\nRate = k[A]\n\nk = $\\frac{2\\times 10^{-5}}{0.01}=2\\times 10^{-3}$\n\n$\\Rightarrow$ $t_{1/2}=\\frac{0.693}{2\\times 10^{-3}}=347\\ \\mathrm{sec}$"
  ],
  [
    "The rate of a first order reaction is 1.5 $\\times$ 10[[SUP:$-$2]] mol L[[SUP:$-$1]] min[[SUP:$-$1]] at 0.5 M concentration of the reactant. The half-life of the reaction is",
    [
      "0.383 min",
      "23.1 min",
      "8.73 min",
      "7.53 min"
    ],
    2,
    "AIPMT 2004 · Integrated Rate Law Equations",
    "For a first order reaction, A $\\rightarrow$ products\n\nRate(r) = k[A]\n\n$\\Rightarrow$ k = $\\frac{r}{[A]}$\n\n$\\Rightarrow$ k = $\\frac{1.5\\times 10^{-2}}{0.5}=3\\times 10^{-2}$\n\nSo, $t_{1/2}=\\frac{0.693}{3\\times 10^{-2}}$ = 23.1 min"
  ],
  [
    "The temperature dependence of rate constant (k) of a chemical reaction is written in terms of Arrhenius equation, $k=A\\cdot e^{-E^{*}/RT}$. Activation energy (E[[SUP:$*$]]) of the reaction can be calculated by plotting",
    [
      "$k\\ \\ vs\\ \\ T$",
      "$k\\ \\ vs\\ \\ \\frac{1}{\\log T}$",
      "$\\log \\ k\\ \\ vs\\ \\ \\frac{1}{T}$",
      "$\\log \\ k\\ \\ vs\\ \\frac{1}{\\log T}$"
    ],
    3,
    "AIPMT 2003 · Arrhenius Equation",
    "Arrhenius equation k = $Ae^{-\\frac{Ea}{RT}}$\n\n$\\Rightarrow$ log k = log A - $\\frac{E_{a}}{2.303RT}$\n\nComparing it with equation of straight line i.e.,\n\ny = mx + C\n\nOn plotting log k vs $\\frac{1}{T}$, we get a straight\nline, the slope indicates the value of activation\nenergy."
  ],
  [
    "If the rate of the reaction is equal to the rate constant, the order of the reaction is",
    [
      "0",
      "1",
      "2",
      "3"
    ],
    1,
    "AIPMT 2003 · Rate Laws And Rate Constant",
    "As r = k[A][[SUP:n]]\n\nif n = 0\n\nr = k[A][[SUP:0]]\n\nor r = k thus for zero order reactions rate is equal\nto the rate constant."
  ],
  [
    "The reaction A $\\rightarrow$ B follows first order kinetics. The time taken for 0.8 mole of A to produce 0.6 mole of B is 1 hour. What is the time taken for conversion of 0.9 mole of A to produce 0.675 mole of B?",
    [
      "1 hour",
      "0.5 hour",
      "0.25 hour",
      "2 hours"
    ],
    1,
    "AIPMT 2003 · Integrated Rate Law Equations",
    "For first order reaction\n\nk = $\\frac{2.303}{t}\\log \\frac{[A]_{0}}{[A]_{t}}$\n\n$\\Rightarrow$ k = $\\frac{2.303}{1}\\log \\frac{0.8}{0.2}$ = 2.303 log 4 ....(1)\n\nLet t[[SUB:1]] hour is required for changing the concentration\nof A from 0.9 mole to 0.675 mole of B.\n\nRemaining mole of A = 0.9 – 0.675 = 0.225\n\n$\\therefore$ k = $\\frac{2.303}{t_{1}}\\log \\frac{0.9}{0.225}$ .....(2)\n\nFrom equation (1) and (2)\n\n$\\frac{2.303}{t_{1}}\\log \\frac{0.9}{0.225}$ = 2.303 log 4\n\n$\\Rightarrow$ $t_{1}$ = 1 hr"
  ],
  [
    "The activation energy for a simple chemical reaction A $\\rightleftharpoons$ B is E[[SUB:$a$]] in forward direction.\n\nThe activation energy for reverse reaction",
    [
      "is negative of E[[SUB:$a$]]",
      "is always less than E[[SUB:$a$]]",
      "can be less than or more than E[[SUB:$a$]]",
      "is always double of E[[SUB:$a$]]"
    ],
    3,
    "AIPMT 2003 · Arrhenius Equation",
    "The energy of activation of reverse reaction is\nless than or more than energy of activation E[[SUB:$a$]] of\nforward reaction\n\n$\\Delta H=(E_{a})_{F}-(E_{a})_{R}$\n\nBecause it depends upon the nature of reaction.\n\nIf $(E_{a})_{F}>(E_{a})_{R}$, reaction is endothermic.\n\nor $(E_{a})_{F}<(E_{a})_{R}$, reaction is exothermic."
  ],
  [
    "2A $\\rightarrow$ B + C\n\nIt would be a zero order reaction when",
    [
      "the rate of reaction is proportional to square of concentration of A",
      "The rate of reaction remains same at any concentration of A",
      "the rate remains unchanged at any concentration of B and C",
      "the rate of reaction doubles if concentrations of B is increased to double."
    ],
    2,
    "AIPMT 2002 · Rate Laws And Rate Constant",
    "2A $\\rightarrow$ B + C\n\nIf it is zero order reaction r = k [A][[SUP:o]].\n\ni.e the rate\nremains same at any concentration\nof 'A'. i.e independent upon concentration of A."
  ],
  [
    "$3A\\rightarrow 2B$, rate of reaction $+\\frac{d[B]}{dt}$ is equal to",
    [
      "$-\\frac{3}{2}\\frac{d[A]}{dt}$",
      "$-\\frac{2}{3}\\frac{d[A]}{dt}$",
      "$-\\frac{1}{3}\\frac{d[A]}{dt}$",
      "$+2\\frac{d[A]}{dt}$"
    ],
    2,
    "AIPMT 2002 · Rate Of Reaction",
    "For $3A\\rightarrow 2B$, the rate of reaction is written by dividing each rate of change by its stoichiometric coefficient:\n$\\text{Rate}=-\\frac{1}{3}\\frac{d[A]}{dt}=+\\frac{1}{2}\\frac{d[B]}{dt}$\n$\\therefore \\ \\frac{d[B]}{dt}=2\\times (-\\frac{1}{3}\\frac{d[A]}{dt})=-\\frac{2}{3}\\frac{d[A]}{dt}$"
  ],
  [
    "When a bio-chemical reaction is carried out in laboratory, outside the human body in absence of enzyme, then rate of reaction obtained is 10[[SUP:$-$6]] times, the activation energy of reaction in the presence of enzyme is",
    [
      "6/RT",
      "P is required",
      "different from E[[SUB:$a$]] obtained in laboratory",
      "can't say anything."
    ],
    3,
    "AIPMT 2001 · Arrhenius Equation",
    "From Arrhenius equation, k = Ae\n[[SUP:–E[[SUB:a]]/RT]]\n\nThe activation energy of the reaction in the\npresence of enzyme is different from E[[SUB:a]] obtained in\nlaboratory."
  ],
  [
    "For the reaction;\n\n2N[[SUB:2]]O[[SUB:5]] $\\rightarrow$ 4NO[[SUB:2]] + O[[SUB:2]] rate and rate constant are 1.02 $\\times$ 10[[SUP:$-$4]] and 3.4 $\\times$ 10[[SUP:$-$5]] sec[[SUP:$-$1]] respectively, then concentration of N[[SUB:2]]O[[SUB:5]] at that time will be",
    [
      "1.732",
      "3",
      "1.02 $\\times$ 10[[SUP:$-$4]]",
      "3.4 $\\times$ 10[[SUP:5]]"
    ],
    2,
    "AIPMT 2001 · Integrated Rate Law Equations",
    "For the reaction;\n\n2N[[SUB:2]]O[[SUB:5]] $\\rightarrow$ 4NO[[SUB:2]] + O[[SUB:2]]\n\nThis is a first order reaction.\n\n$\\therefore$ rate = k [N[[SUB:2]]O[[SUB:5]]] ;\n\n[N[[SUB:2]]O[[SUB:5]]] = $\\frac{rate}{k}$\n\n= $\\frac{1.02\\times 10^{-4}}{3.4\\times 10^{-5}}$\n\n= 3"
  ],
  [
    "For the reaction H[[SUP:+]] + BrO${}_{3}^{-}$ + 3Br[[SUP:$-$]] $\\rightarrow$ 5Br[[SUB:2]] + H[[SUB:2]]O\n\nwhich of the following relation correctly represents the consumption and formation of products.",
    [
      "$\\frac{d[Br^{-}]}{dt}=-\\frac{3}{5}\\frac{d[Br_{2}]}{dt}$",
      "$\\frac{d[Br^{-}]}{dt}=\\frac{3}{5}\\frac{d[Br_{2}]}{dt}$",
      "$\\frac{d[Br^{-}]}{dt}=-\\frac{5}{3}\\frac{d[Br_{2}]}{dt}$",
      "$\\frac{d[Br^{-}]}{dt}=\\frac{5}{3}\\frac{d[Br_{2}]}{dt}$"
    ],
    1,
    "AIPMT 2000 · Rate Of Reaction",
    "$-\\frac{1}{3}$$\\frac{d[Br^{-}]}{dt}=+\\frac{1}{5}\\frac{d[Br_{2}]}{dt}$\n\n$\\Rightarrow$ $\\frac{d[Br^{-}]}{dt}=-\\frac{3}{5}\\frac{d[Br_{2}]}{dt}$"
  ],
  [
    "For a first-order reaction, the half-life period is independent of",
    [
      "initial concentration",
      "cube root of initial concentration",
      "first power of final concentration",
      "square root of final concentration"
    ],
    1,
    "AIPMT 1999 · Integrated Rate Law Equations",
    "For a first-order reaction, $k=\\frac{2.303}{t}\\log \\frac{[\\mathrm{R}]_{0}}{[\\mathrm{R}]}$.\nAt $t=t_{1/2}$, $[\\mathrm{R}]=\\frac{[\\mathrm{R}]_{0}}{2}$, so $t_{1/2}=\\frac{2.303\\log 2}{k}=\\frac{0.693}{k}$.\n$t_{1/2}$ depends only on $k$ and not on the initial concentration $[\\mathrm{R}]_{0}$.\nIn general $t_{1/2}\\propto [\\mathrm{R}]_{0}^{1-n}$; for $n=1$ the power of $[\\mathrm{R}]_{0}$ is zero."
  ],
  [
    "Activation energy of a chemical reaction can be determined by",
    [
      "evaluating rate constant at standard temperature",
      "evaluating velocities of reaction at two different temperatures",
      "evaluating rate constants at two different temperatures",
      "changing concentration of reactants"
    ],
    3,
    "AIPMT 1998 · Arrhenius Equation",
    "From the Arrhenius equation, $\\log \\frac{k_{2}}{k_{1}}=\\frac{E_{a}}{2.303R}(\\frac{T_{2}-T_{1}}{T_{1}T_{2}})$.\nKnowing the rate constants $k_{1}$ and $k_{2}$ at two temperatures $T_{1}$ and $T_{2}$, $E_{a}$ can be calculated.\nOne rate constant alone, or changing concentrations, does not give $E_{a}$."
  ],
  [
    "The experimental data for the reaction, $2A+B_{2}\\rightarrow 2AB$ is\n\n[[TABLE]]\nExperiment || $[A]$ || $[B_{2}]$ || Rate (mole $\\mathrm{s}^{-1}$)\n1 || 0.50 || 0.50 || $1.6\\times 10^{-4}$\n2 || 0.50 || 1.00 || $3.2\\times 10^{-4}$\n3 || 1.00 || 1.00 || $3.2\\times 10^{-4}$\n[[/TABLE]]\n\nThe rate equation for the above data is",
    [
      "Rate $=k[A]^{2}[B]^{2}$",
      "Rate $=k[A]^{2}[B]$",
      "Rate $=k[B_{2}]$",
      "Rate $=k[B_{2}]^{2}$"
    ],
    3,
    "AIPMT 1997 · Different Methods To Determine Order Of Reaction",
    "Let rate $=k[A]^{x}[B_{2}]^{y}$.\nExperiments 1 and 2: $[A]$ is constant, $[B_{2}]$ is doubled and the rate doubles ($1.6\\rightarrow 3.2\\times 10^{-4}$), so $y=1$.\nExperiments 2 and 3: $[B_{2}]$ is constant, $[A]$ is doubled and the rate is unchanged, so $x=0$.\nHence rate $=k[B_{2}]$."
  ],
  [
    "For the reaction $\\mathrm{H}_{2(\\mathrm{g})}+\\mathrm{I}_{2(\\mathrm{g})}\\rightleftharpoons 2\\mathrm{HI}_{(\\mathrm{g})}$, the rate of reaction is expressed as",
    [
      "$\\frac{\\Delta [\\mathrm{H}_{2}]}{\\Delta t}=\\frac{1}{2}\\frac{\\Delta [\\mathrm{I}_{2}]}{\\Delta t}=-\\frac{\\Delta [\\mathrm{HI}]}{\\Delta t}$",
      "$-\\frac{\\Delta [\\mathrm{I}_{2}]}{\\Delta t}=-\\frac{\\Delta [\\mathrm{H}_{2}]}{\\Delta t}=\\frac{1}{2}\\frac{\\Delta [\\mathrm{HI}]}{\\Delta t}$",
      "$\\frac{\\Delta [\\mathrm{I}_{2}]}{\\Delta t}=\\frac{\\Delta [\\mathrm{H}_{2}]}{\\Delta t}=\\frac{\\Delta [\\mathrm{HI}]}{2\\Delta t}$",
      "none of these"
    ],
    2,
    "AIPMT 1997 · Rate Of Reaction",
    "The rate is the change in concentration of any species divided by its stoichiometric coefficient: negative for reactants (consumed), positive for products (formed).\nFor $\\mathrm{H}_{2}+\\mathrm{I}_{2}\\rightarrow 2\\mathrm{HI}$: rate $=-\\frac{\\Delta [\\mathrm{I}_{2}]}{\\Delta t}=-\\frac{\\Delta [\\mathrm{H}_{2}]}{\\Delta t}=\\frac{1}{2}\\frac{\\Delta [\\mathrm{HI}]}{\\Delta t}$\nThe other expressions have wrong signs (a reactant shown as increasing, or HI as decreasing)."
  ],
  [
    "The given reaction,\n$2\\mathrm{FeCl}_{3}+\\mathrm{SnCl}_{2}\\rightarrow 2\\mathrm{FeCl}_{2}+\\mathrm{SnCl}_{4}$\nis an example of",
    [
      "third order reaction",
      "first order reaction",
      "second order reaction",
      "none of these"
    ],
    1,
    "AIPMT 1996 · Rate Laws And Rate Constant",
    "In this reaction two $\\mathrm{Fe}^{3+}$ ions are reduced by one $\\mathrm{Sn}^{2+}$ ion: $2\\mathrm{Fe}^{3+}+\\mathrm{Sn}^{2+}\\rightarrow 2\\mathrm{Fe}^{2+}+\\mathrm{Sn}^{4+}$.\nIts rate law is rate $=k[\\mathrm{FeCl}_{3}]^{2}[\\mathrm{SnCl}_{2}]$.\nOrder $=2+1=3$, so it is the standard textbook example of a third order reaction."
  ],
  [
    "A chemical reaction is catalyzed by a catalyst X. Hence X",
    [
      "reduces enthalpy of the reaction",
      "does not affect equilibrium constant of reaction",
      "decreases rate constant of the reaction",
      "increases activation energy of the reaction."
    ],
    2,
    "AIPMT 1995 · Arrhenius Equation",
    "A catalyst provides an alternative path of lower activation energy, so the rate constant increases (options 3 and 4 are wrong).\nIt lowers the activation energy of the forward and the backward reaction by the same amount and does not change the energies of the reactants and products.\nSo $\\Delta H$ and $\\Delta G^{\\circ }$, and hence the equilibrium constant, are unchanged; equilibrium is only reached faster."
  ],
  [
    "The data for the reaction $A+B\\rightarrow C$, is\n\n[[TABLE]]\nExp. || $[A]_{0}$ || $[B]_{0}$ || Initial rate\n1 || 0.012 || 0.035 || 0.10\n2 || 0.024 || 0.070 || 0.80\n3 || 0.024 || 0.035 || 0.10\n4 || 0.012 || 0.070 || 0.80\n[[/TABLE]]\n\nThe rate law corresponds to the above data is",
    [
      "Rate $=k[A][B]^{3}$",
      "Rate $=k[A]^{2}[B]^{2}$",
      "Rate $=k[B]^{3}$",
      "Rate $=k[B]^{4}$"
    ],
    3,
    "AIPMT 1994 · Different Methods To Determine Order Of Reaction",
    "Let rate $=k[A]^{x}[B]^{y}$.\nExp. 1 and 3: $[B]_{0}$ is the same, $[A]_{0}$ is doubled and the rate is unchanged (0.10), so $x=0$.\nExp. 1 and 4: $[A]_{0}$ is the same, $[B]_{0}$ is doubled and the rate becomes 8 times ($0.10\\rightarrow 0.80$): $2^{y}=8$, so $y=3$.\nRate $=k[B]^{3}$; Exp. 2 agrees (both doubled, rate × 8)."
  ],
  [
    "Activation energy (E[[SUB:$a$]]) and rate constants (k[[SUB:1]] and k[[SUB:2]]) of a chemical reaction at two different temperatures (T[[SUB:1]] and T[[SUB:2]]) are related by",
    [
      "$\\ln \\frac{k_{2}}{k_{1}}=-\\frac{E_{a}}{R}(\\frac{1}{T_{1}}-\\frac{1}{T_{2}})$",
      "$\\ln \\frac{k_{2}}{k_{1}}=-\\frac{E_{a}}{R}(\\frac{1}{T_{2}}-\\frac{1}{T_{1}})$",
      "$\\ln \\frac{k_{2}}{k_{1}}=-\\frac{E_{a}}{R}(\\frac{1}{T_{2}}+\\frac{1}{T_{1}})$",
      "$\\ln \\frac{k_{2}}{k_{1}}=\\frac{E_{a}}{R}(\\frac{1}{T_{1}}-\\frac{1}{T_{2}})$"
    ],
    2,
    "AIPMT 2012 Mains · Arrhenius Equation",
    "Let $k_{1}=Ae^{-\\frac{Ea}{RT1}}$\n\n$\\ln k_{1}=\\ln A-\\frac{E_{a}}{RT_{1}}$ ......(1)\n\n$k_{2}=Ae^{-\\frac{Ea}{RT2}}$\n\n$\\ln k_{2}=\\ln A-\\frac{E_{a}}{RT_{2}}$ ....(2)\n\nFrom eq.(1) and (2), we have\n\n$\\ln k_{2}-\\ln k_{1}=\\ln A-\\frac{E_{a}}{RT_{2}}-\\ln A+\\frac{E_{a}}{RT_{1}}$\n\n$\\Rightarrow$ $\\ln \\frac{k_{2}}{k_{1}}=\\frac{E_{a}}{R}(\\frac{1}{T_{1}}-\\frac{1}{T_{2}})$\n\n$\\Rightarrow$ $\\ln \\frac{k_{2}}{k_{1}}=-\\frac{E_{a}}{R}(\\frac{1}{T_{2}}-\\frac{1}{T_{1}})$"
  ]
];

export const chem18Pyqs: Question[] = buildChapterPyqs('chem-ch18', RAW_PYQS);
