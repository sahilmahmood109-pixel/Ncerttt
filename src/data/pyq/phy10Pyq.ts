import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "The temperature of a metallic sphere of radius $R$ is increased by a small amount $\\Delta T$. If the linear coefficient of thermal expansion of the metal is $\\alpha$, the approximate increase in the volume of the sphere is:",
    [
      "$6\\pi{R}^3\\alpha\\Delta T$",
      "$2\\pi{R}^3\\alpha\\Delta T$",
      "$3\\pi{R}^3\\alpha\\Delta T$",
      "$4\\pi{R}^3\\alpha\\Delta T$"
    ],
    4,
    "RE-NEET 2026 · Thermometry And Thermal Expansion",
    "For the metallic sphere, $\\frac{\\Delta R}{R}=\\alpha\\Delta T$\n\nVolume of the sphere, $V=\\frac{4}{3}\\pi{R}^3$\n\n$\\therefore\\frac{\\Delta V}{V}=3\\frac{\\Delta R}{R}$\n\nIncrease in volume $=\\Delta V=3(\\frac{\\Delta R}{R})(\\frac{4}{3}\\pi{R}^3)=4\\pi{R}^3\\alpha\\Delta T$"
  ],
  [
    "In an adiabatic expansion, the temperature of one mole of an ideal monatomic gas ( $\\gamma=5/3$ ) decreases from 60 K to 50 K . The work done by the gas in the process is:\n\n(Take the universal gas constant as $R=8.3\\ \\mathrm{J}{\\ \\mathrm{mol}}^{-1}{\\ \\mathrm{K}}^{-1}$ )",
    [
      "166 J",
      "41.5 J",
      "83 J",
      "124.5 J"
    ],
    4,
    "RE-NEET 2026 · Thermodynamics Process",
    "$$\\begin{aligned}&\\text{Work done in adiabatic process} \\\\ &\\begin{aligned}&W=\\frac{nR\\Delta T}{1-\\gamma} \\\\ &\\Delta T=-10K \\\\ &W=\\frac{1\\times 8.3\\times(-10)}{1-\\frac{5}{3}} \\\\ &W=\\frac{83\\times 3}{2} \\\\ &W=124.5\\ \\mathrm{J}\\end{aligned}\\end{aligned}$$"
  ],
  [
    "An ideal gas is made of polyatomic molecules. Each of the molecules has three translational, three rotational and $f$ number of vibrational modes. If the ratio of heat capacities ${C}_{P}/{C}_{V}$ of the gas is $8/7$, then the value of $f$ is:",
    [
      "1",
      "4",
      "3",
      "2"
    ],
    2,
    "RE-NEET 2026 · Degree of Freedom And Law of Equipartition of Energy",
    "$$\\begin{aligned}&\\text{The total internal energy for one mole of gas, U} \\\\ &\\begin{aligned}&=(\\frac{3}{2}{k}_{B}T+\\frac{3}{2}{k}_{B}T+f{k}_{B}T){N}_{A} \\\\ &=(3+f){k}_{B}T{N}_{A}=(3+f)RT \\\\ &\\therefore{C}_{V}=\\frac{dU}{dT}=(3+f)R \\\\ &{C}_{P}={C}_{V}+R=(4+f)R \\\\ &\\Rightarrow\\frac{{C}_{P}}{{C}_{V}}=\\frac{4+f}{3+f}=\\frac{8}{7}\\text{(given)} \\\\ &\\Rightarrow f=4\\end{aligned}\\end{aligned}$$"
  ],
  [
    "The mean free path of molecules in an ideal gas $A$ is half that of another ideal gas $B$. The diameter of the spherical molecules of gas $A$ is twice the diameter of the molecules of $B$. If number densities of the gases $A$ and $B$ are ${n}_{A}$ and ${n}_{B}$, respectively, the correct option is:",
    [
      "${n}_{A}=\\frac{1}{2}{n}_{B}$",
      "${n}_{A}={n}_{B}$",
      "${n}_{A}=2{n}_{B}$",
      "${n}_{A}=\\frac{1}{4}{n}_{B}$"
    ],
    1,
    "RE-NEET 2026 · Kinetic Theory of Gases And Gas Laws",
    "$$\\begin{aligned}&{\\lambda}_{A}=\\frac{1}{2}{\\lambda}_{B} \\\\ &\\lambda=\\frac{1}{\\sqrt{2}\\pi{d}^2n} \\\\ &{d}_{A}=2{d}_{B} \\\\ &{\\lambda}_{A}=\\frac{1}{\\sqrt{2}\\pi{d}_{A}^2{n}_{A}} \\\\ &{\\lambda}_{B}=\\frac{1}{\\sqrt{2}\\pi{d}_{B}^2{n}_{B}} \\\\ &\\frac{{\\lambda}_{A}}{{\\lambda}_{B}}=\\frac{1}{2}=\\frac{{d}_{B}^2}{{d}_{A}^2}\\frac{{n}_{B}}{{n}_{A}} \\\\ &\\frac{{n}_{A}}{{n}_{B}}=\\frac{2\\cdot{d}_{B}^2}{{d}_{A}^2} \\\\ &\\frac{{n}_{A}}{{n}_{B}}=\\frac{2\\cdot{d}_{B}^2}{4{d}_{B}^2}=\\frac{1}{2}\\end{aligned}$$"
  ],
  [
    "One mole of an ideal monatomic gas undergoes a cyclic process as shown in the figure. The total heat supplied to the gas is:\n\n[[IMG:/assets/pyq-diagrams/neet-phy/re-neet-2026_q178_1.webp]]",
    [
      "800 J",
      "400 J",
      "500 J",
      "600 J"
    ],
    4,
    "RE-NEET 2026 · Zeroth And First Law of Thermodynamics",
    "$\\text{For any cyclic process, change in internal energy}\\Delta U=0$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_3be6fce12da0.webp]]\n\n$$\\begin{aligned}&\\text{Here, total heat exchange} \\\\ &\\begin{aligned}\\Delta Q & =W+\\Delta U \\\\ &=W \\\\ &=(300-100)(5-2) \\\\ &=200\\times 3 \\\\ &=600\\ \\mathrm{J}\\end{aligned}\\end{aligned}$$"
  ],
  [
    "A flask contains argon and chlorine in the ratio of $2:1$ by mass. The temperature of the mixture is ${27}^{\\circ}\\mathrm{C}$. The ratio of root mean square speed of the molecules of the two gases $(\\frac{{V}_{\\mathrm{rms}}^{\\mathrm{Ar}}}{{V}_{\\mathrm{rms}}^{\\mathrm{Cl}}})$ is:\n\n(Atomic mass of argon $=40.0\\mathrm{u}$ and molecular mass of chlorine $=70.0\\mathrm{u}$ )",
    [
      "$\\frac{\\sqrt{7}}{2}$",
      "$\\frac{7}{4}$",
      "$\\frac{7}{2}$",
      "$\\frac{2}{\\sqrt{7}}$"
    ],
    1,
    "NEET 2026 · Kinetic Theory of Gases And Gas Laws",
    "${v}_{\\mathrm{rms}}=\\sqrt{\\frac{3RT}{M}}$\n\nFor same temperature, ${v}_{\\text{rms}}\\propto\\frac{1}{\\sqrt{M}}$\n\n$\\frac{{V}_{\\mathrm{rms}}^{\\mathrm{Ar}}}{{V}_{\\mathrm{rms}}^{\\mathrm{Cl}}}=\\sqrt{\\frac{{M}_{\\mathrm{Cl}}}{{M}_{\\mathrm{Ar}}}}=\\sqrt{\\frac{70}{40}}=\\frac{\\sqrt{7}}{2}$"
  ],
  [
    "An electric heater supplies heat to a system at a rate of 100 W . If the system performs work at a rate of $75\\ \\mathrm{J}/\\mathrm{s}$, then the rate at which internal energy increases will be:",
    [
      "75 W",
      "100 W",
      "125 W",
      "25 W"
    ],
    4,
    "NEET 2026 · Zeroth And First Law of Thermodynamics",
    "Using ${1}^{\\text{st}}$ law of thermodynamics for electric heater,\n\n$$\\begin{aligned}&Q=\\Delta U+W \\\\ &\\Rightarrow\\frac{dQ}{dt}=\\frac{d(\\Delta U)}{dt}+\\frac{dW}{dt} \\\\ &\\Rightarrow 100\\ \\mathrm{W}=\\frac{d(\\Delta U)}{dt}+75\\ \\mathrm{W} \\\\ &\\therefore\\frac{d(\\Delta U)}{dt}=25\\ \\mathrm{W}\\end{aligned}$$"
  ],
  [
    "Three identical heat conducting rods are connected in series as shown in the figure. The rods on the sides have thermal conductivity $2K$ while that in the middle has thermal conductivity $K$. The left end of the combination is maintained at temperature $3T$ and the right end at $T$. The rods are thermally insulated from outside. In steady state, temperature at the left junction is ${T}_1$ and that at the right junction is ${T}_2$. The ratio ${T}_1/{T}_2$ is\n\n[[IMG:/assets/pyq-diagrams/physics/diag_8caeea7560a3.webp]]",
    [
      "$\\frac{5}{3}$",
      "$\\frac{5}{4}$",
      "$\\frac{3}{2}$",
      "$\\frac{4}{3}$"
    ],
    1,
    "NEET 2025 · Heat Transfer",
    "First, consider the equivalent thermal resistance ${R}_{\\text{eq}}$ of the series arrangement:\n\n${R}_{\\text{eq}}={R}_1+{R}_2+{R}_3$\n\nCalculating each resistance:\n\n${R}_1=\\frac{1}{2KA},{R}_2=\\frac{1}{KA},{R}_3=\\frac{1}{2KA}$\n\nSumming these gives:\n\n${R}_{\\text{eq}}=\\frac{1}{2KA}+\\frac{1}{KA}+\\frac{1}{2KA}=\\frac{2}{KA}$\n\nIn a series arrangement, the rate of heat flow is constant. Thus:\n\n$\\frac{3T-{T}_1}{{R}_1}=\\frac{3T-T}{{R}_{\\text{eq}}}$\n\nSubstituting the resistances:\n\n$\\frac{(3T-{T}_1)\\cdot 2KA}{I}=\\frac{2T\\cdot KA}{2I}$\n\nSolving the equation yields:\n\n$6T-2{T}_1=T\\Longrightarrow 2{T}_1=5T\\Longrightarrow{T}_1=\\frac{5T}{2}\\ldots(1)$\n\nNext, examine the heat flow rate in the third section:\n\n$\\frac{{T}_2-T}{{R}_3}=\\frac{3T-T}{{R}_{\\text{eq}}}$\n\nSubstitute:\n\n$\\frac{({T}_2-T)\\cdot 2KA}{I}=\\frac{2T\\cdot KA}{2I}$\n\nSolving gives:\n\n$2{T}_2-2T=T\\Longrightarrow 2{T}_2=2T+T\\Longrightarrow{T}_2=\\frac{3T}{2}\\ldots(2)$\n\nBy substituting equations (1) and (2) into the ratio:\n\n$\\frac{{T}_1}{{T}_2}=\\frac{5T/2}{3T/2}=\\frac{5}{3}$\n\nThus, the ratio $\\frac{{T}_1}{{T}_2}$ is $\\frac{5}{3}$."
  ],
  [
    "A container has two chambers of volumes ${V}_1=2$ litres and ${V}_2=3$ litres separated by a partition made of a thermal insulator. The chambers contain ${n}_1=5$ and ${n}_2=4$ moles of ideal gas at pressures ${p}_1=1\\ \\mathrm{atm}$ and ${p}_2=2\\ \\mathrm{atm}$, respectively. When the partition is removed, the mixture attains an equilibrium pressure of",
    [
      "1.4 atm",
      "1.8 atm",
      "1.3 atm",
      "1.6 atm"
    ],
    4,
    "NEET 2025 · Kinetic Theory of Gases And Gas Laws",
    "To find the equilibrium pressure of the system after the partition is removed, we can apply the principle of conservation of moles (or the ideal gas law in combined volumes).\n\nInitially, we have:\n\nChamber 1: ${P}_1=1\\text{atm},{V}_1=2\\text{L}$\n\nChamber 2: ${P}_2=2\\text{atm},{V}_2=3\\text{L}$\n\nThe total pressure after the partition is removed and the gases mix can be calculated using:\n\n${P}_{\\text{final}}=\\frac{{P}_1{V}_1+{P}_2{V}_2}{{V}_1+{V}_2}$\n\nSubstituting the given values:\n\n${P}_{\\text{final}}=\\frac{1\\times 2+2\\times 3}{2+3}=\\frac{2+6}{5}=\\frac{8}{5}$\n\nThis gives us:\n\n${P}_{\\text{final}}=1.6\\text{atm}$\n\nTherefore, the equilibrium pressure when the gases mix is $1.6\\text{atm}$."
  ],
  [
    "An oxygen cylinder of volume 30 litre has 18.20 moles of oxygen. After some oxygen is withdrawn from the cylinder, its gauge pressure drops to 11 atmospheric pressures at temperature ${27}^{\\circ}\\mathrm{C}$. The mass of the oxygen withdrawn from the cylinder is nearly equal to:\n\n[Given, $R=\\frac{100}{12}\\ \\mathrm{J}{\\ \\mathrm{mol}}^{-1}{\\ \\mathrm{K}}^{-1}$, and molecular mass of ${\\mathrm{O}}_2=32,1$ atm pressure $=1.01\\times{10}^5\\ \\mathrm{N}/{\\mathrm{m}}^2$]",
    [
      "0.116 kg",
      "0.156 kg",
      "0.125 kg",
      "0.144 kg"
    ],
    1,
    "NEET 2025 · Kinetic Theory of Gases And Gas Laws",
    "To find the mass of oxygen withdrawn from the cylinder, we start by calculating the number of moles left in the cylinder after some oxygen is withdrawn. We use the ideal gas law in the form:\n\n$n=\\frac{PV}{RT}$\n\nSubstituting the given values:\n\n$P=11+1=12$ atm (absolute pressure, since 11 atm is the gauge pressure) $=12\\times 1.01\\times{10}^5{\\text{N/m}}^2$\n\n$V=30\\text{liters}=30\\times{10}^{-3}{\\text{m}}^3$\n\n$R=\\frac{100}{12}\\text{J/mol K}$\n\n$T={27}^{\\circ}\\text{C}=300\\text{K}$\n\nWe calculate the moles after oxygen has been withdrawn:\n\n$n=\\frac{12\\times 1.01\\times{10}^5{\\text{N/m}}^2\\times 30\\times{10}^{-3}{\\text{m}}^3}{(\\frac{100}{12})\\times 300}$\n\nSimplifying the expression:\n\n$n=\\frac{12\\times 1.01\\times 12}{10}=14.54\\text{moles}$\n\nNext, determine the moles of oxygen removed:\n\n$\\text{Moles removed}=18.20-14.54=3.656\\text{moles}$\n\nFinally, convert the moles removed into mass:\n\n$\\text{Mass removed}=3.656\\times 32=116.99\\text{g}=0.116\\text{kg}$\n\nThus, the mass of the oxygen withdrawn from the cylinder is approximately 0.116 kg."
  ],
  [
    "Two gases $A$ and $B$ are filled at the same pressure in separate cylinders with movable pistons of radius ${r}_{A}$ and ${r}_{B}$, respectively. On supplying an equal amount of heat to both the systems reversibly under constant pressure, the pistons of gas $A$ and $B$ are displaced by 16 cm and 9 cm , respectively. If the change in their internal energy is the same, then the ratio $\\frac{{r}_{A}}{{r}_{B}}$ is equal to",
    [
      "$\\frac{2}{\\sqrt{3}}$",
      "$\\frac{\\sqrt{3}}{2}$",
      "$\\frac{4}{3}$",
      "$\\frac{3}{4}$"
    ],
    4,
    "NEET 2025 · Thermodynamics Process",
    "The problem involves two gases, $A$ and $B$, at the same pressure in separate cylinders with movable pistons of radii ${r}_{A}$ and ${r}_{B}$. Equal amounts of heat are supplied to both cylinders reversibly under constant pressure, displacing the pistons by 16 cm for gas $A$ and 9 cm for gas $B$. Given that the change in their internal energy is the same, we need to find the ratio $\\frac{{r}_{A}}{{r}_{B}}$.\n\nFirst, we apply the first law of thermodynamics:\n\n$\\Delta Q=\\Delta U+P\\Delta V$\n\nSince $\\Delta Q$ and $\\Delta U$ are the same for both gases, their work done ${W}_{A}$ and ${W}_{B}$ is also equal. Therefore:\n\n$(P\\Delta V{)}_{A}=(P\\Delta V{)}_{B}$\n\nWith constant pressure $P$, the relationship becomes:\n\n${A}_{A}{d}_{A}={A}_{B}{d}_{B}$\n\nwhere $A$ is the area of the piston. We know:\n\n$\\pi{r}_{A}^2{d}_{A}=\\pi{r}_{B}^2{d}_{B}$\n\nSimplifying, the ratio of the radii is:\n\n$\\frac{{r}_{A}}{{r}_{B}}={(\\frac{{d}_{B}}{{d}_{A}})}^{\\frac{1}{2}}={(\\frac{9}{16})}^{\\frac{1}{2}}$\n\nCalculating the square root gives:\n\n$\\frac{{r}_{A}}{{r}_{B}}=\\frac{3}{4}$"
  ],
  [
    "Given below are two statements: One is labelled as Assertion $\\mathbf{A}$ and the other is labelled as Reason $\\mathbf{R}$.\n\nAssertion A: Houses made of concrete roofs overlaid with foam keep the room hotter during summer.\n\nReason R: The layer of foam insulation prohibits heat transfer, as it contains air pockets.\n\nIn the light of the above statements, choose the correct answer from the options given below.",
    [
      "A is true but R is false.",
      "A is false but R is true.",
      "Both A and R are true and R is the correct explanation of A.",
      "Both A and R are true but R is NOT the correct explanation of A."
    ],
    2,
    "NEET 2024 (Re-Examination) · Heat Transfer",
    "Let's analyze the given statements to determine the correct answer.\n\nAssertion $\\mathbf{A}$: Houses made of concrete roofs overlaid with foam keep the room hotter during summer.\n\nReason $\\mathbf{R}$: The layer of foam insulation prohibits heat transfer, as it contains air pockets.\n\nExplanation:\n\nFoam insulation generally acts as an effective thermal barrier because it contains numerous air pockets that impede heat transfer. The primary function of foam insulation is to reduce the amount of heat that penetrates into or escapes from a building, thereby maintaining a more constant internal temperature. If a house has a concrete roof overlaid with foam, the foam will work to keep the interior cooler in summer by prohibiting the transfer of heat from the outside into the room. Hence, the foam insulation should actually help in keeping rooms cooler during summer, not hotter.\n\nTherefore, the Assertion $\\mathbf{A}$ is false because foam insulation typically helps in keeping rooms cooler during summer. Meanwhile, the Reason $\\mathbf{R}$ is true because air pockets within the foam insulation impede heat transfer.\n\nBased on this analysis, the correct option is:\n\nOption B: A is false but R is true."
  ],
  [
    "The equilibrium state of a thermodynamic system is described by\n\nA. Pressure\n\nB. Total heat\n\nC. Temperature\n\nD. Volume\n\nE. Work done\n\nChoose the most appropriate answer from the options given below.",
    [
      "A, B and E only",
      "B, C and D only",
      "A, B and C only",
      "A, C and D only"
    ],
    4,
    "NEET 2024 (Re-Examination) · Zeroth And First Law of Thermodynamics",
    "The correct answer is Option D: A, C and D only. Here's why:\n\nThe equilibrium state of a thermodynamic system is defined by a set of conditions where the system is in a stable, unchanging state. These conditions include:\n\n• Pressure (A): A measure of the force exerted by the system per unit area. At equilibrium, the pressure within the system is constant and uniform.\n\n• Temperature (C): A measure of the average kinetic energy of the particles within the system. At equilibrium, the temperature throughout the system is constant and uniform.\n\n• Volume (D): The amount of space occupied by the system. At equilibrium, the volume remains constant unless external forces act upon the system.\n\nLet's examine why the other options are incorrect:\n\n• Total heat (B): While heat transfer can occur during a process, the total heat content of a system is not a defining characteristic of its equilibrium state. Equilibrium is about the absence of net change, not the total amount of energy present.\n\n• Work done (E): Work is a process, not a state variable. It describes the energy transfer during a change in the system, not its equilibrium condition.\n\nIn summary, pressure, temperature, and volume are the key state variables that define the equilibrium state of a thermodynamic system because they are constant and uniform under these conditions."
  ],
  [
    "According to the law of equipartition of energy, the number of vibrational modes of a polyatomic gas of constant $\\gamma=\\frac{{C}_{p}}{{C}_{v}}$ is (${C}_{P}$ and ${C}_{V}$ are the specific heat capacities of the gas at constant pressure and constant volume, respectively):",
    [
      "$\\frac{4+3\\gamma}{\\gamma-1}$",
      "$\\frac{3+4\\gamma}{\\gamma-1}$",
      "$\\frac{4-3\\gamma}{\\gamma-1}$",
      "$\\frac{3-4\\gamma}{\\gamma-1}$"
    ],
    3,
    "NEET 2024 (Re-Examination) · Degree of Freedom And Law of Equipartition of Energy",
    "A polyatomic gas has 3 translational, 3 rotational and $f$ vibration modes\n\n$$\\begin{aligned}&U=\\frac{3}{2}{k}_{B}T+\\frac{3}{2}{k}_{B}T+f{k}_{B}T \\\\ &U=(3+f){k}_{B}T \\\\ &{C}_{V}=(3+f)R \\\\ &{C}_{p}=(4+f)R \\\\ &\\frac{{C}_{p}}{{C}_{v}}=\\frac{4+f}{3+f}=\\gamma \\\\ &4+f=3\\gamma+f\\gamma \\\\ &4-3\\gamma=f(\\gamma-1)\\Rightarrow f=\\frac{4-3\\gamma}{\\gamma-1}\\end{aligned}$$"
  ],
  [
    "A thermodynamic system is taken through the cycle $abcda$. The work done by the gas along the path $bc$ is:\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2024_q164_1.webp]]",
    [
      "Zero",
      "30 J",
      "$-$90 J",
      "$-$60 J"
    ],
    1,
    "NEET 2024 · Thermodynamics Process",
    "Path $bc$ is an isochoric process.\n\n$\\therefore$ Work done by gas along path $bc$ is zero."
  ],
  [
    "The following graph represents the $T$-$V$ curves of an ideal gas (where $T$ is the temperature and $V$ the volume) at three pressures ${P}_1,{P}_2$ and ${P}_3$ compared with those of Charles's law represented as dotted lines.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_cedf9cd45848.webp]]\n\nThen the correct relation is :",
    [
      "${P}_3>{P}_2>{P}_1$",
      "${P}_1>{P}_3>{P}_2$",
      "${P}_2>{P}_1>{P}_3$",
      "${P}_1>{P}_2>{P}_3$"
    ],
    4,
    "NEET 2024 · Kinetic Theory of Gases And Gas Laws",
    "At same temperature, curve with higher volume corresponds to lower pressure.\n\n$$\\begin{aligned}&{V}_3>{V}_2>{V}_1 \\\\ &\\Rightarrow{P}_1>{P}_2>{P}_3\\end{aligned}$$\n\n(We draw a straight line parallel to volume axis to get this)"
  ],
  [
    "For the given cycle, the work done during isobaric process is:\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2023-manipur_q130_1.webp]]",
    [
      "200 J",
      "Zero",
      "400 J",
      "600 J"
    ],
    4,
    "NEET 2023 Manipur · Thermodynamics Process",
    "[[IMG:/assets/pyq-diagrams/physics/diag_e6f9d7ca7b6b.webp]]\n\n$\\mathrm{AB}$ is isobaric process\n\n$$\\begin{aligned}&{\\mathrm{W}}_{\\mathrm{AB}}=\\mathrm{P}({\\mathrm{V}}_2-{\\mathrm{V}}_1) \\\\ &{\\mathrm{W}}_{\\mathrm{AB}}=3\\times{10}^2(3-1) \\\\ &{\\mathrm{W}}_{\\mathrm{AB}}=3\\times 100\\times 2 \\\\ &{\\ \\mathrm{W}}_{\\mathrm{AB}}=600\\ \\mathrm{J}\\end{aligned}$$"
  ],
  [
    "A container of volume $200{\\ \\mathrm{cm}}^3$ contains 0.2 mole of hydrogen gas and 0.3 mole of argon gas. The pressure of the system at temperature $200\\ \\mathrm{K}$ ($\\mathrm{R}=8.3{\\mathrm{JK}}^{-1}{\\ \\mathrm{mol}}^{-1}$) will be :-",
    [
      "$6.15\\times{10}^5\\ \\mathrm{Pa}$",
      "$6.15\\times{10}^4\\ \\mathrm{Pa}$",
      "$4.15\\times{10}^5\\ \\mathrm{Pa}$",
      "$4.15\\times{10}^6\\ \\mathrm{Pa}$"
    ],
    4,
    "NEET 2023 Manipur · Kinetic Theory of Gases And Gas Laws",
    "$$\\begin{aligned}&{P}_{\\text{mix}}=\\frac{({\\mu}_1+{\\mu}_2){\\mathrm{RT}}_{\\text{mix}}}{{\\mathrm{V}}_{\\text{mix}}} \\\\ &=\\frac{(0.2+0.3)\\times 8.3\\times 200}{200\\times{10}^{-6}} \\\\ &=\\frac{0.5\\times 8.3\\times 200}{200\\times{10}^{-6}} \\\\ &{\\mathrm{P}}_{\\text{mix}}=4.15\\times{10}^6{\\mathrm{P}}_{\\mathrm{a}}\\end{aligned}$$"
  ],
  [
    "The temperature of a gas is $-{50}^{\\circ}\\mathrm{C}$. To what temperature the gas should be heated so that the rms speed is increased by $3$ times?",
    [
      "${3295}^{\\circ}\\mathrm{C}$",
      "$3097\\ \\mathrm{K}$",
      "$223\\ \\mathrm{K}$",
      "${669}^{\\circ}\\mathrm{C}$"
    ],
    1,
    "NEET 2023 · Kinetic Theory of Gases And Gas Laws",
    "${v}_{\\mathrm{rms}}\\propto\\sqrt{T}$\n\n$\\frac{{\\mathrm{v}}_1}{{\\mathrm{v}}_2}=\\sqrt{\\frac{{\\mathrm{T}}_1}{{\\ \\mathrm{T}}_2}}$\n\nLet initial speed is $\\mathrm{v}$\n\nAs speed is increased by $3$ times so final speed become $4v$\n\n$\\Rightarrow\\frac{\\mathrm{v}}{4\\mathrm{v}}=\\sqrt{\\frac{223}{\\ \\mathrm{T}}}$\n\n$\\mathrm{T}=3568\\ \\mathrm{K}$\n\nSo temp. in ${}^{\\circ}\\mathrm{C}=3568-273={3295}^{\\circ}\\mathrm{C}$"
  ],
  [
    "An ideal gas follows a process described by the equation $P{V}^2=C$ from the initial $({P}_1,{V}_1,{T}_1)$ to final $({P}_2,{V}_2,{T}_2)$ thermodynamic states, where C is a constant. Then",
    [
      "If ${P}_1>{P}_2$ then ${V}_1>{V}_2$",
      "If ${P}_1>{P}_2$ then ${T}_1<{T}_2$",
      "If ${V}_2>{V}_1$ then ${T}_2>{T}_1$",
      "If ${V}_2>{V}_1$ then ${T}_2<{T}_1$"
    ],
    4,
    "NEET 2022 Phase 2 · Thermodynamics Process",
    "We know,\n\n$PV=nRT$\n\nGiven, $P{V}^2=$ constant\n\n$\\Rightarrow$ If ${P}_1>{P}_2\\Rightarrow{V}_1{P}_2\\Rightarrow{T}_1>{T}_2$\n\nAlso, $(\\frac{nRT}{V}){V}^2=$ constant\n\n$TV=$ constant\n\n$\\Rightarrow$ If ${V}_2>{V}_1$ then ${T}_2<{T}_1$"
  ],
  [
    "Two rods one made of copper and other made of steel of same length and same cross sectional area are joined together. The thermal conductivity of copper and steel are 385 J s[[SUP:$-$1]] K[[SUP:$-$1]] m[[SUP:$-$1]] and 50 J s[[SUP:$-$1]] K[[SUP:$-$1]] m[[SUP:$-$1]] respectively. The free ends of copper and steel are held at 100${}^{\\circ}$C and 0${}^{\\circ}$C respectively. The temperature at the junction is, nearly :",
    [
      "${88.5}^{\\circ}C$",
      "${12}^{\\circ}C$",
      "${50}^{\\circ}C$",
      "${73}^{\\circ}C$"
    ],
    1,
    "NEET 2022 Phase 2 · Heat Transfer",
    "We know in conduction, rate of flow of heat $q=\\frac{-K.A.\\Delta T}{\\Delta x}$\n\nAs it is a case of steady state heat transfer\n\n$\\Rightarrow\\frac{-{K}_{cu}\\times A\\times[100-{T}_{j}]}{l}=\\frac{-{K}_{steel}\\times A\\times[{T}_{j}-0]}{l}$\n\nWhere T[[SUB:j]] is temperature of the junction\n\n$\\Rightarrow 385(100-{T}_{j})=50({T}_{j})$\n\n$\\Rightarrow\\frac{100}{{T}_{j}}-1=\\frac{50}{385}\\Rightarrow\\frac{100}{{T}_{j}}=1+\\frac{50}{385}\\Rightarrow\\frac{100}{{T}_{j}}=1.1298$\n\n$\\Rightarrow{T}_{j}={88.5}^{\\circ}C$"
  ],
  [
    "Three vessels of equal capacity have gases at the same temperature and pressure. The first vessel contains helium (monoatomic), the second contains fluorine (diatomic) and the third contains sulfur hexafluoride (polyatomic). The correct statement, among the following is :",
    [
      "The root mean square speed of sulfur hexafluoride is the largest",
      "All vessels contain unequal number of respective molecules",
      "The root mean square speed of molecules is same in all three cases",
      "The root mean square speed of helium is the largest"
    ],
    4,
    "NEET 2022 Phase 2 · Kinetic Theory of Gases And Gas Laws",
    "All three vessels have equal volume and same temperature and pressure.\n\nFrom ideal gas equation\n\n$PV=nRT$\n\n$nR=\\frac{PV}{T}$\n\n$n=\\frac{PV}{RT}=$ constant\n\nSo, here all three vessels contains equal number of moles and number of gas molecules.\n\nNow, ${v}_{rms}=\\sqrt{\\frac{3RT}{M}}\\Rightarrow{v}_{rms}\\propto\\frac{1}{\\sqrt{M}}$\n\nHere, rms speed of helium is the largest."
  ],
  [
    "An ideal gas undergoes four different processes from the same initial state as shown in the figure below. Those processes are adiabatic, isothermal, isobaric and isochoric. The curve which represents the adiabatic process among 1, 2, 3 and 4 is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022_q123_1.webp]]",
    [
      "1",
      "2",
      "3",
      "4"
    ],
    2,
    "NEET 2022 Phase 1 · Thermodynamics Process",
    "${(\\frac{dP}{dV})}_{adiabatic}=-\\gamma P$\n\n${(\\frac{dP}{dV})}_{isothermal}=-P$\n${(\\frac{dP}{dV})}_{adiabatic}>{(\\frac{dP}{dV})}_{isothermal}$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_6338b417d3ad.webp]]"
  ],
  [
    "The volume occupied by the molecules contained in 4.5 kg water at STP, if the intermolecular forces vanish away is",
    [
      "5.6 $\\times$ 10[[SUP:6]] m[[SUP:3]]",
      "5.6 $\\times$ 10[[SUP:3]] m[[SUP:3]]",
      "5.6 $\\times$ 10[[SUP:$-$3]] m[[SUP:3]]",
      "5.6 m[[SUP:3]]"
    ],
    4,
    "NEET 2022 Phase 1 · Kinetic Theory of Gases And Gas Laws",
    "From ideal gas equation\n\n$PV=nRT$\n\n$[n=\\frac{massofwater}{mol.wt.}=\\frac{4.5\\times{10}^3}{18}]$\n\n$V=\\frac{nRT}{P}$\n\nAt $STP\\Rightarrow T=273K$\n\n$P={10}^5$ N/m[[SUP:2]]\n\n$V=\\frac{4.5\\times{10}^3}{18}\\times\\frac{8.3\\times 273}{{10}^5}=5.66$ m[[SUP:3]]"
  ],
  [
    "Match Column - I and Column - II and choose the correct match from the given choices.\n\n[[TABLE]]\n[[TH]]Column - I || Column - II\n(A) Root mean square speed of gas molecules || (P) $\\frac{1}{3}nm{v-}^2$\n(B) Pressure exerted by ideal gas || (Q) $\\sqrt{\\frac{3RT}{M}}$\n(C) Average kinetic energy of a molecule || (R) $\\frac{5}{2}RT$\n(D) Total internal energy of 1 mole of a diatomic gas || (S) $\\frac{3}{2}{k}_{B}T$\n[[/TABLE]]",
    [
      "(A) - (R), (B) - (Q), (C) - (P), (D) - (S)",
      "(A) - (R), (B) - (P), (C) - (S), (D) - (Q)",
      "(A) - (Q), (B) - (R), (C) - (S), (D) - (P)",
      "(A) - (Q), (B) - (P), (C) - (S), (D) - (R)"
    ],
    4,
    "NEET 2021 · Kinetic Theory of Gases And Gas Laws",
    "(A) ${V}_{rms}=\\sqrt{\\frac{3RT}{M}}$\n\n(B) $P=$ $\\frac{1}{3}nm{v-}^2$\n\n(C) $E=\\frac{3}{2}kT$\n\n(D) ${E}_{Total}=n\\frac{f}{2}RT=\\frac{5}{2}RT$"
  ],
  [
    "The mean free path $\\ell$ for a gas molecule depends upon diameter, $d$ of the molecule as",
    [
      "$\\ell\\propto\\frac{1}{d}$",
      "$\\ell\\propto\\frac{1}{{d}^2}$",
      "$\\ell\\propto d$",
      "$\\ell\\propto{d}^2$"
    ],
    2,
    "NEET 2020 Phase 2 · Kinetic Theory of Gases And Gas Laws",
    "Mean free path of a gas molecule: $\\ell=\\frac{1}{\\sqrt{2}\\pi{d}^2n}$, where $n$ is the number of molecules per unit volume.\n\nFor a given gas ($n$ fixed), $\\ell\\propto\\frac{1}{{d}^2}$."
  ],
  [
    "An ideal gas equation can be written as\n\n$P=\\frac{\\rho RT}{{M}_0}$\n\nwhere $\\rho$ and ${M}_0$ are respectively,",
    [
      "number density, mass of the gas",
      "mass density, mass of the gas",
      "number density, molar mass",
      "mass density, molar mass"
    ],
    4,
    "NEET 2020 Phase 2 · Kinetic Theory of Gases And Gas Laws",
    "$PV=nRT=\\frac{m}{{M}_0}RT$, where $m$ is the mass of the gas and ${M}_0$ its molar mass.\n\n$P=\\frac{m}{V}\\cdot\\frac{RT}{{M}_0}=\\frac{\\rho RT}{{M}_0}$.\n\nSo $\\rho=m/V$ is the mass density and ${M}_0$ is the molar mass."
  ],
  [
    "The $P$-$V$ diagram for an ideal gas in a piston cylinder assembly undergoing a thermodynamic process is shown in the figure. The process is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2020-phase-2_q130_1.webp]]",
    [
      "isothermal",
      "adiabatic",
      "isochoric",
      "isobaric"
    ],
    4,
    "NEET 2020 Phase 2 · Thermodynamics Process",
    "The process line is parallel to the $V$-axis: the volume increases while the pressure stays constant.\n\nA process at constant pressure is isobaric."
  ],
  [
    "Three stars $A$, $B$, $C$ have surface temperatures ${T}_{A}$, ${T}_{B}$, ${T}_{C}$ respectively. Star $A$ appears bluish, star $B$ appears reddish and star $C$ yellowish. Hence,",
    [
      "${T}_{A}>{T}_{C}>{T}_{B}$",
      "${T}_{A}>{T}_{B}>{T}_{C}$",
      "${T}_{B}>{T}_{C}>{T}_{A}$",
      "${T}_{C}>{T}_{B}>{T}_{A}$"
    ],
    1,
    "NEET 2020 Phase 2 · Heat Transfer",
    "Wien's displacement law: ${\\lambda}_{m}T=$ constant, so $T\\propto\\frac{1}{{\\lambda}_{m}}$.\n\n${\\lambda}_{\\text{blue}}{T}_{C}>{T}_{B}$."
  ],
  [
    "The average thermal energy for a mono-atomic gas is : (k[[SUB:B]] is Boltzmann constant and T absolute temperature)",
    [
      "$\\frac{3}{2}{k}_{B}T$",
      "$\\frac{5}{2}{k}_{B}T$",
      "$\\frac{7}{2}{k}_{B}T$",
      "$\\frac{1}{2}{k}_{B}T$"
    ],
    1,
    "NEET 2020 Phase 1 · Degree of Freedom And Law of Equipartition of Energy",
    "The degree of freedom for monoatomic gas is 3. So, average thermal energy per molecule,\nK.E.[[SUB:avg]] = $\\frac{3}{2}{k}_{B}T$"
  ],
  [
    "The mean free path for a gas, with molecular diameter d and number density n can be expressed as :",
    [
      "$\\frac{1}{\\sqrt{2}n\\pi{d}^2}$",
      "$\\frac{1}{\\sqrt{2}{n}^2\\pi{d}^2}$",
      "$\\frac{1}{\\sqrt{2}{n}^2{\\pi}^2{d}^2}$",
      "$\\frac{1}{\\sqrt{2}n\\pi d}$"
    ],
    1,
    "NEET 2020 Phase 1 · Kinetic Theory of Gases And Gas Laws",
    "As per the formula,\n$\\lambda=\\frac{1}{\\sqrt{2}n\\pi{d}^2}$"
  ],
  [
    "A cylinder contains hydrogen gas at pressure 249 kPa and temperature 27${}^{\\circ}$C\nIts density is : (R = 8.3 J mol[[SUP:-1]] K[[SUP:-1]])",
    [
      "0.2 kg/m[[SUP:3]]",
      "0.1 kg/m[[SUP:3]]",
      "0.02 kg/m[[SUP:3]]",
      "0.5 kg/m[[SUP:3]]"
    ],
    1,
    "NEET 2020 Phase 1 · Kinetic Theory of Gases And Gas Laws",
    "From the ideal gas equation, PV = nRT also\nVolume (V) = $\\frac{mass(M)}{density(\\rho)}$\n\nSo, PM = $\\rho$RT\nP = 249 $\\times$ 10[[SUP:3]] N/m[[SUP:2]]\nM = 2 $\\times$ 10[[SUP:-3]] kg\nT = 300 K\n$\\rho$ = $\\frac{(249\\times{10}^3)(2\\times{10}^{-3})}{8.3\\times 300}$\n\n= 0.2 kg/m[[SUP:3]]"
  ],
  [
    "The quantities of heat required to raise the temperature of two solid copper spheres of radii r[[SUB:1]] and r[[SUB:2]] (r[[SUB:1]] = 1.5r[[SUB:2]]) through 1 K are in the ratio :",
    [
      "$\\frac{9}{4}$",
      "$\\frac{3}{2}$",
      "$\\frac{5}{3}$",
      "$\\frac{27}{8}$"
    ],
    4,
    "NEET 2020 Phase 1 · Specific Heat Capacity Calorimetry And Change of State",
    "$\\Delta Q=ms\\Delta T$\n\n$\\Delta Q=\\frac{4}{3}\\pi{r}^3\\rho s\\Delta T$\n\n$\\frac{\\Delta{Q}_1}{\\Delta{Q}_2}=\\frac{{r}_1^3}{{r}_2^3}={1.5}^3=\\frac{27}{8}$"
  ],
  [
    "Two cylinders A and B of equal capacity are connected to each other via a stop cock. A contains an ideal gas at standard temperature and pressure. B is completely evacuated. The entire systems is thermally insulated. The stop cock is suddenly opened. The Process is :",
    [
      "adiabatic",
      "isochoric",
      "isobaric",
      "isothermal"
    ],
    1,
    "NEET 2020 Phase 1 · Thermodynamics Process",
    "The system is insulated thermally. So no heat exchange takes place. Therefore the process is adiabatic."
  ],
  [
    "A deep rectangular pond of surface area $A$, containing water (density = $\\rho$), specific heat capacity = $s$), is located in a region where the outside air temperature is at a steady value of $-26{}^{\\circ}\\mathrm{C}$. The thickness of the frozen ice layer in this pond, at a certain instant is $x$.\n\nTaking the thermal conductivity of ice as $K$, and its specific latent heat of fusion as $L$, the rate of increase of the thickness of ice layer, at this instant, would be given by",
    [
      "$26K/\\rho x(L+4s)$",
      "$26K/\\rho x(L-4s)$",
      "$26K/(\\rho{x}^2L)$",
      "$26K/(\\rho xL)$"
    ],
    4,
    "NEET 2019 (Odisha) · Heat Transfer",
    "Let the thickness grow by $dx$ in time $dt$; the water freezing at the lower surface ($0{}^{\\circ}\\mathrm{C}$) gives out heat $dQ=(Adx)\\rho L$ (density of ice taken as $\\rho$).\n\nThis heat is conducted through the ice layer of thickness $x$ from $0{}^{\\circ}\\mathrm{C}$ to $-26{}^{\\circ}\\mathrm{C}$: $\\frac{dQ}{dt}=\\frac{KA[0-(-26)]}{x}=\\frac{26KA}{x}$.\n\n$A\\rho L\\frac{dx}{dt}=\\frac{26KA}{x}$\n\n$\\frac{dx}{dt}=\\frac{26K}{\\rho xL}$"
  ],
  [
    "The value of $\\gamma(=\\frac{{C}_{p}}{{C}_{v}})$, for hydrogen, helium and another ideal diatomic gas X (whose molecules are not rigid but have an additional vibrational mode), are respectively equal to,",
    [
      "$\\frac{7}{5},\\frac{5}{3},\\frac{7}{5}$",
      "$\\frac{7}{5},\\frac{5}{3},\\frac{9}{7}$",
      "$\\frac{5}{3},\\frac{7}{5},\\frac{9}{7}$",
      "$\\frac{5}{3},\\frac{7}{5},\\frac{7}{5}$"
    ],
    2,
    "NEET 2019 (Odisha) · Degree of Freedom And Law of Equipartition of Energy",
    "For $f$ degrees of freedom, $\\gamma=1+\\frac{2}{f}$.\n\nHydrogen (rigid diatomic): $f=5$, $\\gamma=\\frac{7}{5}$.\n\nHelium (monatomic): $f=3$, $\\gamma=\\frac{5}{3}$.\n\nGas X: the vibrational mode adds kinetic and potential energy terms, so $f=5+2=7$ and $\\gamma=1+\\frac{2}{7}=\\frac{9}{7}$."
  ],
  [
    "1 g of water, of volume $1\\ {\\mathrm{cm}}^3$ at $100{}^{\\circ}\\mathrm{C}$, is converted into steam at same temperature under normal atmospheric pressure ($\\simeq 1\\times{10}^5\\ \\mathrm{Pa}$). The volume of steam formed equals $1671\\ {\\mathrm{cm}}^3$. If the specific latent heat of vaporisation of water is $2256\\ \\mathrm{J}/\\mathrm{g}$, the change in internal energy is,",
    [
      "$2256\\ \\mathrm{J}$",
      "$2423\\ \\mathrm{J}$",
      "$2089\\ \\mathrm{J}$",
      "$167\\ \\mathrm{J}$"
    ],
    3,
    "NEET 2019 (Odisha) · Zeroth And First Law of Thermodynamics",
    "Heat absorbed: $\\Delta Q=mL=1\\times 2256=2256\\ \\mathrm{J}$.\n\nWork done against the atmosphere: $\\Delta W=P({V}_{\\mathrm{steam}}-{V}_{\\mathrm{water}})=1\\times{10}^5\\times(1671-1)\\times{10}^{-6}=167\\ \\mathrm{J}$.\n\nFirst law: $\\Delta U=\\Delta Q-\\Delta W=2256-167=2089\\ \\mathrm{J}$."
  ],
  [
    "In which of the following processes, heat is neither absorbed nor released by a system?",
    [
      "adiabatic",
      "isobaric",
      "isochoric",
      "isothermal"
    ],
    1,
    "NEET 2019 · Thermodynamics Process",
    "From the characteristic property of adiabatic process, there is no exchange in heat."
  ],
  [
    "Increase in tempertaure of a gas filled in a container would lead to :",
    [
      "increase in its kinetic energy",
      "decrease in intermolecular distance",
      "decrease in its pressure",
      "increase in its mass"
    ],
    1,
    "NEET 2019 · Kinetic Theory of Gases And Gas Laws",
    "Since, the increase of temperature will increase the kinetic energy for the given gas.\n\nFor the given ideal gas,\n\nU = $\\frac{F}{2}nRT$"
  ],
  [
    "A copper rod of 88 cm and an aluminium rod of unknown length have their increase in length independent of increase in temperature. The length of aluminium rod is : ($\\alpha$[[SUB:Cu]] = 1.7 × 10[[SUP:–5]] K[[SUP:–1]] and\n$\\alpha$[[SUB:Al]] = 2.2 × 10[[SUP:–5]] K[[SUP:–1]])",
    [
      "119.9 cm",
      "88 cm",
      "68 cm",
      "6.8 cm"
    ],
    3,
    "NEET 2019 · Thermometry And Thermal Expansion",
    "At any temperature\n\n${(\\Delta l)}_{Cu}={(\\Delta l)}_{Al}$\n\n${l}_{Cu}{\\alpha}_{Cu}\\Delta T={l}_{Al}{\\alpha}_{Al}\\Delta T$\n\n$\\Rightarrow$ 88 $\\times$ 1.7 $\\times$ 10[[SUP:-5]] = ${l}_{Al}$ $\\times$ 2.2 × 10[[SUP:–5]]\n\n$\\Rightarrow$ ${l}_{Al}$ = 68 cm"
  ],
  [
    "The unit of thermal conductivity is :",
    [
      "J m[[SUP:–1]] K[[SUP:–1]]",
      "W m K[[SUP:–1]]",
      "J m K[[SUP:–1]]",
      "W m[[SUP:–1]] K[[SUP:–1]]"
    ],
    4,
    "NEET 2019 · Heat Transfer",
    "We know,\n\nHeat transfer (Q) = KA$(\\frac{\\Delta T}{\\Delta x})$$\\times$t\n\nHere, K is the coefficient of thermal conductivity\n\nJ = (K)m[[SUP:2]]$\\frac{kelvin}{m}$$\\times$ s\n\n$\\therefore$ Unit of K = Wm[[SUP:–1]] K[[SUP:–1]]"
  ],
  [
    "The power radiated by a black body is P and it\nradiates maximum energy at wavelength, $\\lambda$[[SUB:0]]\n. If\nthe temperature of the black body is now\nchanged so that it radiates maximum energy at\nwavelength $\\frac{3}{4}{\\lambda}_0$, the power radiated by it\nbecomes nP. The value of n is",
    [
      "$\\frac{3}{4}$",
      "$\\frac{4}{3}$",
      "$\\frac{256}{81}$",
      "$\\frac{81}{256}$"
    ],
    3,
    "NEET 2018 · Heat Transfer",
    "From Wien's law, $\\lambda$[[SUB:max]]T = constant\n\n$\\therefore$ $\\lambda$[[SUB:max1]]T[[SUB:1]] = $\\lambda$[[SUB:max2]]T[[SUB:2]]\n\n$\\Rightarrow$ $\\lambda$[[SUB:0]]T[[SUB:1]] = $\\frac{3{\\lambda}_0}{4}$T[[SUB:2]]\n\n$\\Rightarrow$ $\\frac{{T}_2}{{T}_1}=\\frac{4}{3}$\n\nAccording to Stefan-Boltzmann law, energy emitted\n\nper unit time by a black body is Ae$\\sigma$T[[SUP:4]],\n\n$\\therefore$ P $\\propto$ T[[SUP:4]]\n\nSo $\\frac{{P}_2}{{P}_1}={(\\frac{{T}_2}{{T}_1})}^4$ = ${(\\frac{4}{3})}^4$\n\nHere, P[[SUB:2]] = nP and P[[SUB:1]] = P\n\nSo, $\\frac{nP}{P}=n={(\\frac{{T}_2}{{T}_1})}^4={(\\frac{4}{3})}^4=\\frac{256}{81}$"
  ],
  [
    "A sample of 0.1 g of water at 100°C and normal\npressure (1.013 × 10[[SUP:5]]\nN m[[SUP:–2]]) requires 54 cal\nof heat energy to convert to steam at 100°C.\nIf the volume of the steam produced is 167.1 cc,\nthe change in internal energy of the sample, is",
    [
      "104.3 J",
      "208.7 J",
      "42.2 J",
      "84.5 J"
    ],
    2,
    "NEET 2018 · Zeroth And First Law of Thermodynamics",
    "Using first law of thermodynamics,\n\n$\\Delta$Q = $\\Delta$U + $\\Delta$W\n\n$\\Rightarrow$ 54 × 4.18 = $\\Delta$U + 1.013 × 10[[SUP:5]](167.1 × 10[[SUP:–6]] – 0)\n\n$\\Rightarrow$ $\\Delta$U = 208.7 J"
  ],
  [
    "The volume (V) of a monatomic\ngas varies with its temperature\n(T), as shown in the graph. The\nratio of work done by the gas,\nto the heat absorbed by it, when\nit undergoes a change from state\nA to state B, is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2018_q127_1.webp]]",
    [
      "$\\frac{2}{5}$",
      "$\\frac{2}{3}$",
      "$\\frac{1}{3}$",
      "$\\frac{2}{7}$"
    ],
    1,
    "NEET 2018 · Thermodynamics Process",
    "Gas is monatomic, so C[[SUB:p]] = $\\frac{5}{2}R$\n\nGiven process is isobaric.\n\n$\\therefore$ dQ = nC[[SUB:p]]dT\n\nor dQ = n$(\\frac{5}{2}R)$dT\n\nAlso, dW = PdV = nRdT ($\\because$ PV = nRT)\n\n$\\therefore$ Required ratio = $\\frac{dW}{dQ}$ = $\\frac{nRdT}{n(\\frac{5}{2}R)dT}$ = $\\frac{2}{5}$"
  ],
  [
    "At what temperature will the rms speed of\noxygen molecules become just sufficient for\nescaping from the Earth’s atmosphere?\n(Given :\nMass of oxygen molecule (m) = 2.76 × 10[[SUP:–26]] kg,\nBoltzmann’s constant k[[SUB:B]]\n= 1.38 × 10[[SUP:–23]] J K[[SUP:–1]])",
    [
      "2.508 × 10[[SUP:4]] K",
      "8.360 × 10[[SUP:4]] K",
      "5.016 × 10[[SUP:4]] K",
      "1.254 × 10[[SUP:4]] K"
    ],
    2,
    "NEET 2018 · Kinetic Theory of Gases And Gas Laws",
    "Escape velocity from the Earth’s surface is\nv[[SUB:escape]] = 11200 m s[[SUP:–1]]\n\nLet at temperature T, rms speed of oxygen\nmolecules become just sufficient for escaping\nfrom the Earth’s atmosphere.\n\nAlso, V[[SUB:rms]] = V[[SUB:escape]] = $\\sqrt{\\frac{3{k}_{B}T}{{m}_{O2}}}$\n\n$\\Rightarrow$ 11200 = $\\sqrt{\\frac{3\\times 1.38\\times{10}^{-23}\\times T}{2.76\\times{10}^{-26}}}$\n\n$\\Rightarrow$ T = 8.360 × 10[[SUP:4]] K"
  ],
  [
    "Two rods A and B of different materials are welded together as shown in figure. Their thermal conductivities are K[[SUB:1]] and K[[SUB:2]]. The thermal conductivity of the composite will be\n\n[[IMG:/assets/pyq-diagrams/physics/diag_5de848992973.webp]]",
    [
      "$\\frac{3({K}_1+{K}_2)}{2}$",
      "${K}_1+{K}_2$",
      "$2({K}_1+{K}_2)$",
      "$\\frac{{K}_1+{K}_2}{2}$"
    ],
    4,
    "NEET 2017 · Heat Transfer",
    "Equivalent thermal conductivity of the composite rod in parallel combination will be,\n\n$K=\\frac{{K}_1{A}_1+{K}_2{A}_2}{{A}_1+{A}_2}=\\frac{{K}_1+{K}_2}{2}$"
  ],
  [
    "A spherical black body with a radius of 12 cm radiates 450 watt power at 500 K. If the radius were halved and the temperature doubled, the power radiated in watt would be",
    [
      "450",
      "1000",
      "1800",
      "225"
    ],
    3,
    "NEET 2017 · Heat Transfer",
    "Given r[[SUB:1]] = 12 cm , r[[SUB:2]] = 6 cm\n\nT[[SUB:1]] = 500 K and T[[SUB:2]] = 2 × 500 = 1000 K\n\nP[[SUB:1]] = 450 watt\n\nRate of power loss $P\\propto{r}^2{T}^4$\n\n$\\frac{{P}_1}{{P}_2}=\\frac{{r}_1^2{T}_1^4}{{r}_2^2{T}_2^4}$\n\n${P}_2={P}_1\\frac{{r}_1^2{T}_1^4}{{r}_2^2{T}_2^4}$\n\nSolving we get, P[[SUB:2]] = 1800 watt"
  ],
  [
    "Thermodynamic processes are indicated in the following diagram.\n\nMatch the following\n\n[[TABLE]]\n[[TH]]Column-1 || Column-2\nP. Process I || A. Adiabatic\nQ. Process II || B. Isobaric\nR. Process III || C. Isochoric\nS. Process IV || D. Isothermal\n[[/TABLE]]\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2017_q133_1.webp]]",
    [
      "P $\\rightarrow$ C,  Q $\\rightarrow$ A,  R $\\rightarrow$ D,   S $\\rightarrow$ B",
      "P $\\rightarrow$ C,  Q $\\rightarrow$ D,  R $\\rightarrow$ B,   S $\\rightarrow$ A",
      "P $\\rightarrow$ D,  Q $\\rightarrow$ B,  R $\\rightarrow$ A,   S $\\rightarrow$ C",
      "P $\\rightarrow$ A,  Q $\\rightarrow$ C,  R $\\rightarrow$ D,   S $\\rightarrow$ B"
    ],
    1,
    "NEET 2017 · Thermodynamics Process",
    "Process I volume is constant hence, it is isochoric\n\nIn process IV, pressure is constant hence, it is isobaric."
  ],
  [
    "A gas mixture consists of 2 moles of O[[SUB:2]] and 4 moles of Ar at temperature T. Neglecting all vibrational modes, the total internal energy of the system is",
    [
      "15 RT",
      "9 RT",
      "11 RT",
      "4 RT"
    ],
    3,
    "NEET 2017 · Degree of Freedom And Law of Equipartition of Energy",
    "Internal energy of the system is given by\n\n$U=\\frac{f}{2}nRT$\n\nDegree of freedom\n\nF[[SUB:diatomic]] = 5\n\nf[[SUB:monoatomic]] = 3\n\nand, number of moles n(O[[SUB:2]]) = 2\nn(Ar) = 4\n\n${U}_{total}=\\frac{5}{2}(2)RT+\\frac{3}{2}(4)RT=11RT$"
  ],
  [
    "Two identical bodies are made of a material for which the heat capacity increases with temperature. One of these is at 100[[SUP:o]]C, while the other one is at 0[[SUP:o]]C. If the two bodies are brought into contact, then, assuming no heat loss, the final common temperature is",
    [
      "50 [[SUP:o]]C",
      "more than 50 [[SUP:o]]C",
      "less than 50 [[SUP:o]]C but greater than 0 [[SUP:o]]C",
      "0 [[SUP:o]]C"
    ],
    2,
    "NEET 2016 Phase 2 · Specific Heat Capacity Calorimetry And Change of State",
    "If the final common temperature is T[[SUB:c]], C[[SUB:c]] and C[[SUB:h]] average heat capacities of cold and hot bodies then as per principle of calorimetry,\n\nheat lost = heat gained\n\nC[[SUB:h]] (100°C – T[[SUB:c]]) = C[[SUB:c]] × T[[SUB:c]]\n\nNow T[[SUB:c]] = C[[SUB:h]]/(C[[SUB:h]] + C[[SUB:c]]) × 100°C\n\n= 100/[1 + (C[[SUB:c]]/C[[SUB:h]])], where C[[SUB:c]]/C[[SUB:h]] < 1\n\nIt is seen that 1 + C[[SUB:c]]/C[[SUB:h]] < 2\n\nHence, T[[SUB:c]] > (100/2)°C or T[[SUB:c]] > 50°C"
  ],
  [
    "A body cools from a temperature 3T to 2T in 10 minutes. The room temperature is T. Assume that Newton's law of cooling is applicable. The temperature of the body at the end of next 10 minutes will be",
    [
      "$\\frac{7}{4}$ T",
      "$\\frac{3}{2}$ T",
      "$\\frac{4}{3}$ T",
      "T"
    ],
    2,
    "NEET 2016 Phase 2 · Heat Transfer",
    "According to Newton’s law of cooling,\n\n$\\frac{dT}{dt}=K(T-{T}_{s})$\n\nFor two cases,\n\n$\\frac{d{T}_1}{dt}=K({T}_1-{T}_{s})$\n\nand $\\frac{d{T}_2}{dt}=K({T}_2-{T}_{s})$\n\nHere, ${T}_{s}=T,{T}_1=\\frac{3T+2T}{2}=2.5T$\n\nand $\\frac{d{T}_1}{dt}=\\frac{3T-2T}{10}=\\frac{T}{10}$\n\n${T}_2=\\frac{2T+T'}{2}$ and $\\frac{d{T}_2}{dt}=\\frac{2T-T'}{10}$\n\nSo $\\frac{T}{10}=K(2.5T-T)$   ...(i)\n\n$\\frac{2T-T'}{10}=K(\\frac{2T+T'}{2}-T)$   ...(ii)\n\nDividing eqn. (i) by eqn. (ii), we get\n\n$\\frac{T}{2T-T'}=\\frac{(2.5T-T)}{(\\frac{2T+T'}{2}-T)}$\n\n$\\frac{2T+T'}{2}-T=(2T-T')\\times\\frac{3}{2}$\n\n$T'=3(2T-T')\\Rightarrow 4T'=6T$\n\n$\\therefore T'=\\frac{3}{2}T$"
  ],
  [
    "One mole of an ideal monatomic gas undergoes a process described by the equation PV[[SUP:3]] = constant. The heat capacity of the gas during this process is",
    [
      "$\\frac{3}{2}$ R",
      "$\\frac{5}{2}$ R",
      "2R",
      "R"
    ],
    4,
    "NEET 2016 Phase 2 · Thermodynamics Process",
    "Process described by the equation,\n\nPV[[SUP:3]] = constant\n\nFor a polytropic process, PV[[SUP:$\\alpha$]] = constant\n\n$C={C}_{V}+\\frac{R}{1-\\alpha}=\\frac{3}{2}R+\\frac{R}{1-3}=R$"
  ],
  [
    "A given sample of an ideal gas occupies a volume V at a pressure P and absolute temperature T. The mass of each molecule of the gas is m. Which of the following gives the density of the gas ?",
    [
      "P/(kT)",
      "Pm/(kT)",
      "P/(KTV)",
      "mkT"
    ],
    2,
    "NEET 2016 Phase 2 · Kinetic Theory of Gases And Gas Laws",
    "As PV = nRT\n\n$\\Rightarrow n=\\frac{PV}{RT}=\\frac{mass}{molarmass}$   ...(i)\n\nDensity, $\\rho$ = $\\frac{mass}{volume}=\\frac{(molarmass)P}{RT}=\\frac{(m{N}_{A})P}{RT}$\n[From eqn. (i)]\n\n$\\rho=\\frac{mP}{kT}$    $(\\because R={N}_{A}k)$"
  ],
  [
    "Coefficient of linear expansion of brass and steel rods are $\\alpha$[[SUB:1]] and $\\alpha$[[SUB:2]]. Lengths of brass and steel rods are $l$[[SUB:1]] and $l$[[SUB:2]] respectively. If ($l$[[SUB:1]] $-$ $l$[[SUB:2]]) is maintained same at all temperatures, which one of the following relations holds good?",
    [
      "$\\alpha$[[SUB:1]]$l$[[SUB:2]] = $\\alpha$[[SUB:2]] [[SUP:2]]$l$[[SUB:1]]",
      "$\\alpha$[[SUB:1]]$l$[[SUB:1]] = $\\alpha$[[SUB:2]]l[[SUB:2]]",
      "$\\alpha$[[SUB:1]]$l$[[SUB:2]] = $\\alpha$[[SUB:2]]$l$[[SUB:1]]",
      "$\\alpha$[[SUB:1]]$l$[[SUB:2]][[SUP:2]] = $\\alpha$[[SUB:2]]$l$[[SUB:1]][[SUP:2]]"
    ],
    2,
    "NEET 2016 Phase 1 · Thermometry And Thermal Expansion",
    "From question, $({l}_2-{l}_1)$ is maintained same at all temperatures hence change in length for both rods should be same\n\ni.e., $\\Delta{l}_1=\\Delta{l}_2$\n\nAs we know, coefficient of linear expansion,\n\n$\\alpha=\\frac{\\Delta l}{{l}_0\\Delta T}$\n\n${l}_1{\\alpha}_1\\Delta T={l}_2{\\alpha}_2\\Delta T$\n\n${l}_1{\\alpha}_1={l}_2{\\alpha}_2$"
  ],
  [
    "A piece of ice falls from a height h so that it melts completely. Only one-quarter of the heat produced is absorbed by the ice and all energy of ice gets converted into heat during its fall. The value of h [Latent heat of ice is $3.4\\times{10}^5$ J/kg and g = 10 N/Kg]",
    [
      "136 km",
      "68 km",
      "34 km",
      "544 km"
    ],
    1,
    "NEET 2016 Phase 1 · Specific Heat Capacity Calorimetry And Change of State",
    "Energy gained by the ice during its fall E = mgh\n\nAs, $\\frac{mgh}{4}=m{L}_{f}$\n\n$h=\\frac{m{L}_{f}\\times 4}{mg}=\\frac{{L}_{f}\\times 4}{g}$\n\n$=\\frac{3.4\\times{10}^5\\times 4}{10}=136000m=136km$"
  ],
  [
    "A black body is at a temperature of 5760 K. The energy of radiation emitted by the body at wavelength 250 nm is U[[SUB:1]], at wavelength 500 nm is U[[SUB:2]] and that at 1000 nm is U[[SUB:3]]. Wien's constant, b = 2.88 $\\times$ 10[[SUP:6]] nm K. Which of the following is correct ?",
    [
      "U[[SUB:1]] > U[[SUB:2]]",
      "U[[SUB:2]] > U[[SUB:1]]",
      "U[[SUB:1]] = 0",
      "U[[SUB:3]] = 0"
    ],
    2,
    "NEET 2016 Phase 1 · Heat Transfer",
    "According to wein's displacement law, maximum amount of emitted radiation corresponding to\n\n${\\lambda}_{m}=\\frac{b}{T}$\n\n${\\lambda}_{m}=\\frac{2.88\\times{10}^6nmK}{5760K}=500nm$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_75a959b9c9f8.webp]]\n\nFrom the graph U[[SUB:1]] < U[[SUB:2]] > U[[SUB:3]]"
  ],
  [
    "A gas is compressed isothermally to half its initial volume. The same gas is compressed separately through an adiabatic process until its volume is again reduced to half. Then",
    [
      "Compressing the gas isothermally or adiabatically will require the same amount of work.",
      "Which of the case (whether compression through isothermal or through adiabatic process) requires more work will depend upon the atomicity of the gas.",
      "Compressing the gas isothermally will require more work to be done.",
      "Compressing the gas through adiabatic process will require more work to be done."
    ],
    4,
    "NEET 2016 Phase 1 · Thermodynamics Process",
    "[[IMG:/assets/pyq-diagrams/physics/diag_1269b8fec5d4.webp]]\n\nV[[SUB:1]] = V, V[[SUB:2]] = V/2\n\nOn P-V diagram, Area under adiabatic curve > Area under isothermal curve.\n\nSo compressing the gas through adiabatic process will require more work to be done."
  ],
  [
    "The molecules of a given mass of a gas have r.m.s. velocity of 200 m s[[SUP:$-$1]] at 27[[SUP:o]]C and 1.0 $\\times$ 10[[SUP:5]] N m[[SUP:$-$2]] pressure. When the temperature and pressure of the gas are respectively, 127[[SUP:o]]C and 0.05 $\\times$ 10[[SUP:5]][[SUP:]] N m[[SUP:$-$2]], the r.m.s. velocity of its molecules in m s[[SUP:$-$1]] is",
    [
      "$\\frac{100\\sqrt{2}}{3}$",
      "$\\frac{100}{3}$",
      "$100\\sqrt{2}$",
      "$\\frac{400}{\\sqrt{3}}$"
    ],
    4,
    "NEET 2016 Phase 1 · Kinetic Theory of Gases And Gas Laws",
    "It is observed that the rms velocity of molecule is directly proportional to the square root of temperature, so\n\n${v}_{rms}\\propto\\sqrt{T}$\n\n$\\Rightarrow{v}_{rms}^{'}={v}_{rms}\\sqrt{\\frac{T'}{T}}$\n\nHence, ${v}_{rms}^{'}=200\\times\\sqrt{\\frac{400}{300}}=400/\\sqrt{3}$"
  ],
  [
    "The value of coefficient of volume expansion of glycerin is 5 $\\times$ 10[[SUP:$-$4]] K[[SUP:$-$1]]. The fractional change in the density of glycerin for a rise of 40[[SUP:o]]C in its temperature, is",
    [
      "0.025",
      "0.010",
      "0.015",
      "0.020"
    ],
    4,
    "AIPMT 2015 · Thermometry And Thermal Expansion",
    "Let r[[SUB:0]] and r[[SUB:T]] be densities of glycerin at 0°C and T°C respectively. Then,\n\n${\\rho}_{T}={\\rho}_0(1-\\gamma\\Delta T)$\n\nwhere $\\gamma$ is the coefficient of volume expansion of glycerine and $\\Delta T$ is rise in temperature.\n\n$\\frac{{\\rho}_{T}}{{\\rho}_0}=1-\\gamma\\Delta T\\Rightarrow\\gamma\\Delta T=1-\\frac{{\\rho}_{T}}{{\\rho}_0}$\n\nThus, $\\frac{{\\rho}_0-{\\rho}_{T}}{{\\rho}_0}=\\gamma\\Delta T$\n\nHere, $\\gamma=5\\times{10}^{-4}{K}^{-1}$ and $\\Delta T={40}^{o}C=40K$\n\n$\\therefore$ The fractional change in the density of glycerin\n\n$=\\frac{{\\rho}_0-{\\rho}_{T}}{{\\rho}_0}=\\gamma\\Delta T=(5\\times{10}^{-4}{K}^{-1})(40K)=0.020$"
  ],
  [
    "An ideal gas is compressed to half its initial volume by means of several processes. Which of the process results in the maximum work done on the gas ?",
    [
      "Isochoric",
      "Isothermal",
      "Adiabatic",
      "Isobaric"
    ],
    3,
    "AIPMT 2015 · Thermodynamics Process",
    "The P-V diagram of an ideal gas compressed from its initial volume ${V}_0$ to $\\frac{{V}_0}{2}$ by several processes is shown in the figure.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_c88920df2e09.webp]]\n\nWork done on the gas = Area under P–V curve\n\nAs area under the P–V curve is maximum for adiabatic process, so work done on the gas is maximum for adiabatic process."
  ],
  [
    "Two vessels separately contain two ideal gases A and B at the same temperature, the pressure of A being twice that of B. Under such conditions, the density of A is found to be 1.5 times the density of B. The ratio of molecular weight of A and B is",
    [
      "2",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{4}$"
    ],
    4,
    "AIPMT 2015 · Kinetic Theory of Gases And Gas Laws",
    "From PV = nRT = (m/M)RT, so P = $\\frac{\\rho RT}{M}$\n\n${P}_{A}=\\frac{{\\rho}_{A}RT}{{M}_{A}}$ and ${P}_{B}=\\frac{{\\rho}_{B}RT}{{M}_{B}}$\n\nFrom question, $\\frac{{P}_{A}}{{P}_{B}}=2$ and $\\frac{{\\rho}_{A}}{{\\rho}_{B}}=1.5$\n\n$\\frac{{P}_{A}}{{P}_{B}}=\\frac{{\\rho}_{A}}{{\\rho}_{B}}\\times\\frac{{M}_{B}}{{M}_{A}}$ $\\Rightarrow$ $2=1.5\\times\\frac{{M}_{B}}{{M}_{A}}$\n\n$\\therefore$ $\\frac{{M}_{A}}{{M}_{B}}=\\frac{1.5}{2}=\\frac{3}{4}$"
  ],
  [
    "4.0 g of a gas occupies 22.4 litres at NTP. The specific heat capacity of the gas at constant volume is 5.0 J K[[SUP:$-$1]] mol[[SUP:$-$1]]. If the speed of sound in this gas at NTP is 952 m s[[SUP:$-$1]], then the heat capacity at constant pressure is\n\n(Take gas constant R $=$ 8.3 J K[[SUP:$-$1]] mol[[SUP:$-$1]])",
    [
      "7.0 J K[[SUP:$-$1]] mol[[SUP:$-$1]]",
      "8.5 J K[[SUP:$-$1]] mol[[SUP:$-$1]]",
      "8.0 J K[[SUP:$-$1]] mol[[SUP:$-$1]]",
      "7.5 J K[[SUP:$-$1]] mol[[SUP:$-$1]]"
    ],
    3,
    "AIPMT 2015 · Kinetic Theory of Gases And Gas Laws",
    "Molar mass of the gas = 4g/mol\nSpeed of sound\n\n$V=\\sqrt{\\frac{\\gamma RT}{m}}\\Rightarrow 952=\\sqrt{\\frac{\\gamma\\times 8.3\\times 273}{4\\times{10}^{-3}}}$\n\n$\\Rightarrow\\gamma=1.6=\\frac{16}{10}=\\frac{8}{5}$\n\nAlso, $\\gamma=\\frac{{C}_{P}}{{C}_{V}}=\\frac{8}{5}$\n\n$\\Rightarrow{C}_{P}=\\frac{8\\times 5}{5}=8J{K}^{-1}mo{l}^{-1}$\n\n[C[[SUB:V]] = 5.0 JK[[SUP:–1]] given]"
  ],
  [
    "On observing light from three different starts P, Q and R, it was found that intensity of violet colour is maximum in the spectrum of P, the intensity of green colour is maximum in the spectrum of R and the intensity of red colour is maximum in the spectrum of Q. If T[[SUB:P]], T[[SUB:Q]] and T[[SUB:R]] are the respective absolute temperatures of P, Q and R, then it can be conclued from the above observations that",
    [
      "T[[SUB:P]] < T[[SUB:R]] < T[[SUB:Q]]",
      "T[[SUB:P]] < T[[SUB:Q]] < T[[SUB:R]]",
      "T[[SUB:P]] > T[[SUB:Q]] > T[[SUB:R]]",
      "T[[SUB:P]] > T[[SUB:R]] > T[[SUB:Q]]"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Heat Transfer",
    "According to Wein’s displacement law\n\n${\\lambda}_{m}T$ = constant    …(i)\n\nFor star P, intensity of violet colour is maximum.\nFor star Q, intensity of red colour is maximum.\nFor star R, intensity of green colour is maximum.\n\nAlso, ${\\lambda}_{r}>{\\lambda}_{g}>{\\lambda}_{v}$\n\nUsing equation (i), T[[SUB:r]] < T[[SUB:g]] < T[[SUB:v]]\n\nT[[SUB:Q]] < T[[SUB:R]] < T[[SUB:P]]"
  ],
  [
    "The ratio of the specific heats $\\frac{{C}_{p}}{{C}_{v}}=\\gamma$ in terms of degrees of freedom (n) is given by",
    [
      "$(1+\\frac{2}{n})$",
      "$(1+\\frac{n}{2})$",
      "$(1+\\frac{1}{n})$",
      "$(1+\\frac{n}{3})$"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Degree of Freedom And Law of Equipartition of Energy",
    "For n degrees of freedom, ${C}_{v}=\\frac{n}{2}R$\n\nAlso, ${C}_{p}-{C}_{v}=R$\n\n${C}_{p}={C}_{v}+R=\\frac{n}{2}R+R=(\\frac{n}{2}+1)R$\n\n$\\gamma=\\frac{{C}_{p}}{{C}_{v}}=\\frac{(\\frac{n}{2}+1)R}{\\frac{n}{2}R}=\\frac{n+2}{n}$\n\n$\\therefore$ $\\gamma=1+\\frac{2}{n}$"
  ],
  [
    "One mole of an ideal diatomic gas undergoes a transition from A to B along a path AB as shown in the figure.\n\nThe change in internal energy of the gas during the transition is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2015-cancelled-paper_q133_1.webp]]",
    [
      "20 J",
      "$-$ 12 kJ",
      "20 kJ",
      "$-$ 20 kJ"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Degree of Freedom And Law of Equipartition of Energy",
    "Change in internal energy from A $\\rightarrow$ B\n\n$\\Delta U=\\frac{f}{2}nR\\Delta T=\\frac{f}{2}nR({T}_{f}-{T}_{i})$\n\n$=\\frac{5}{2}\\{{P}_{f}{V}_{f}-{P}_{i}{V}_{i}\\}$\n\n(As gas is diatomic $\\therefore$ f = 5)\n\n$=\\frac{5}{2}\\{2\\times{10}^3\\times 6-5\\times{10}^3\\times 4\\}$\n\n$=\\frac{5}{2}\\{12-20\\}\\times{10}^3J=5\\times(-4)\\times{10}^3J$\n\n$\\therefore\\Delta U=-20KJ$"
  ],
  [
    "Figure below shows two paths that may be taken by a gas to go from a state A to a state C.\n\nIn process AB, 400 J of heat is added to the system and in process BC, 100 J of heat is added to the system. The heat absorbed by the system in the process AC will be\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2015-cancelled-paper_q134_1.webp]]",
    [
      "460 J",
      "300 J",
      "380 J",
      "500 J"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Thermodynamics Process",
    "[[IMG:/assets/pyq-diagrams/physics/diag_bda0f695e51f.webp]]\n\nConsidering the cyclic process ABCA\nQ[[SUB:cyclic]] = W = area of $\\Delta$ABC\n\n${Q}_{AB}+{Q}_{BC}+{Q}_{CA}=\\frac{1}{2}\\times BC\\times AB$\n\n$400+100+{Q}_{CA}=\\frac{1}{2}\\times(2\\times{10}^{-3})\\times 4\\times{10}^4$\n\n$400+100-{Q}_{AC}=40$\n\nHence, Q[[SUB:AC]] = 460 J"
  ],
  [
    "A monatomic gas at a pressure P, having a volume V expands isothermally to a volume 2V and then adiabatically to a volume 16V. The final pressure of the gas is (Take $\\gamma$ = 5/3)",
    [
      "64P",
      "32P",
      "P/64",
      "16P"
    ],
    3,
    "AIPMT 2014 · Thermodynamics Process",
    "First, isothermal expansion\n\n$PV=P'(2V);P'=\\frac{P}{2}$\n\nThen, adiabatic expansion\n\n$P'{(2V)}^{\\gamma}={P}_{f}{(16V)}^{\\gamma}$\n\n(For adiabatic process, PV[[SUP:$\\gamma$]] = constant)\n\n$\\frac{P}{2}(2V)={P}_{f}{(16V)}^{5/3}$\n\n${P}_{f}=\\frac{P}{2}{(\\frac{2V}{16V})}^{5/3}=\\frac{P}{2}{(\\frac{1}{8})}^{5/3}$\n\n$=\\frac{P}{2}{(\\frac{1}{{2}^3})}^{5/3}=\\frac{P}{2}(\\frac{1}{{2}^5})=\\frac{P}{64}$"
  ],
  [
    "A thermodynamic system undergoes cyclic process ABCDA as shown in figure. The work done by the system in the cycle is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2014_q137_1.webp]]",
    [
      "P[[SUB:0]]V[[SUB:0]]",
      "2P[[SUB:0]]V[[SUB:0]]",
      "$\\frac{{P}_0{V}_0}{2}$",
      "zero"
    ],
    4,
    "AIPMT 2014 · Thermodynamics Process",
    "[[IMG:/assets/pyq-diagrams/physics/diag_0e08ced5e5cd.webp]]\n\nIn a cyclic process work done is equal to the area under the cycle and is positive if the cycle is clockwise and negative if anticlockwise. As is clear from figure,\n\n${W}_{AEDA}=+areaof\\Delta AED=+\\frac{1}{2}{P}_0{V}_0$\n\n${W}_{BCEB}=-areaof\\Delta BCE=-\\frac{1}{2}{P}_0{V}_0$\n\nThe net work done by the system is\n\n${W}_{net}={W}_{AEDA}+{W}_{BCEB}$\n\n$=+\\frac{1}{2}{P}_0{V}_0-\\frac{1}{2}{P}_0{V}_0=0$"
  ],
  [
    "The mean free path of molecules of a gas, (radius r) is inversely proportional to",
    [
      "r[[SUP:3]]",
      "r[[SUP:2]]",
      "r",
      "$\\sqrt{r}$"
    ],
    2,
    "AIPMT 2014 · Kinetic Theory of Gases And Gas Laws",
    "Mean free path ${\\lambda}_{m}=\\frac{1}{\\sqrt{2}\\pi{d}^2n}$\n\nwhere d = diameter of molecule and d = 2r\n\n$\\therefore{\\lambda}_{m}\\propto\\frac{1}{{r}^2}$"
  ],
  [
    "Two metal rods 1 and 2 of same lengths have same temperature difference between their ends. Their thermal conductivities are K[[SUB:1]] and K[[SUB:2]] and cross sectional areas A[[SUB:1]] and A[[SUB:2]], respectively. If the rate of heat conduction in 1 is four times that in 2, then",
    [
      "K[[SUB:1]]A[[SUB:1]] = 4K[[SUB:2]]A[[SUB:2]]",
      "K[[SUB:1]]A[[SUB:1]] = 2K[[SUB:2]]A[[SUB:2]]",
      "4K[[SUB:1]]A[[SUB:1]] = K[[SUB:2]]A[[SUB:2]]",
      "K[[SUB:1]]A[[SUB:1]] = K[[SUB:2]]A[[SUB:2]]"
    ],
    1,
    "NEET 2013 (Karnataka) · Heat Transfer",
    "Let L be length of each rod. Rate of heat flow in rod 1 for the temperature difference $\\Delta T$ is\n\n${H}_1=\\frac{{K}_1{A}_1\\Delta T}{L}$\n\nRate of heat flow in rod 2 for the same difference $\\Delta T$ is\n\n${H}_2=\\frac{{K}_2{A}_2\\Delta T}{L}$\n\nAs per question, H[[SUB:1]] = 4H[[SUB:2]]\n\n$\\frac{{K}_1{A}_1\\Delta T}{L}=4\\frac{{K}_2{A}_2\\Delta T}{L}$\n\n$\\Rightarrow{K}_1{A}_1=4{K}_2{A}_2$"
  ],
  [
    "A system is taken from state a to state c by two paths adc and abc as shown in the figure. The internal energy at a is ${U}_{a}=10J$. Along the path adc the amount of heat absorbed dQ[[SUB:1]] $=$ 50 J and the work obtained dW[[SUB:1]] $=$ 20 J whereas along the path abc the heat absorbed dQ[[SUB:2]] = 36 J. The amount of work along the path abc is\n\n[[IMG:/assets/pyq-diagrams/physics/diag_b1021ae0f468.webp]]",
    [
      "10 J",
      "12 J",
      "36 J",
      "6 J"
    ],
    4,
    "NEET 2013 (Karnataka) · Thermodynamics Process",
    "From first law of thermodynamics\n\n${Q}_{adc}=\\Delta{U}_{adc}+{W}_{adc}$\n\n$50J=\\Delta{U}_{adc}+20J$\n\n$\\Delta{U}_{adc}=30J$\n\nAgain\n\n${Q}_{abc}=\\Delta{U}_{abc}+{W}_{abc}$\n\n${W}_{abc}={Q}_{abc}-\\Delta{U}_{abc}$\n\n${W}_{abc}=36J-30J$\n\n${W}_{abc}=6J$"
  ],
  [
    "Which of the following relations does not give the equation of an adiabatic process, where terms have their usual meaning?",
    [
      "P[[SUP:1$-$$\\gamma$]] T[[SUP:$\\gamma$]]  =  constant",
      "PV[[SUP:$\\gamma$]]   =  constant",
      "TV[[SUP:$\\gamma$$-$1]]  =  constant",
      "P[[SUP:$\\gamma$]]  T[[SUP:1$-$$\\gamma$]]  =  constant"
    ],
    4,
    "NEET 2013 (Karnataka) · Thermodynamics Process",
    "For an adiabatic process,\n\n$P{V}^{\\gamma}$ = constant …(i)\n\nAccording to ideal gas equation\n\n$\\mathrm{PV}=\\mathrm{nRT}\\Rightarrow P=\\frac{nRT}{V}$\n\nPutting value of P in (i), we get\n\n$\\frac{nRT}{V}{V}^{\\gamma}$ = constant; $\\therefore$ $T{V}^{\\gamma-1}$ = constant\n\nAgain from the ideal gas equation\n\n$V=\\frac{nRT}{P}$\n\nPutting value of V in (i), we get\n\n$P{(\\frac{nRT}{P})}^{\\gamma}$ = constant; ${P}^{1-\\gamma}{T}^{\\gamma}$ = constant"
  ],
  [
    "In a vessel, the gas is at pressure P. If the mass of all the molecules is halved and their speed is doubled, then the resultant pressure will be",
    [
      "2P",
      "P",
      "P/2",
      "4P"
    ],
    1,
    "NEET 2013 (Karnataka) · Kinetic Theory of Gases And Gas Laws",
    "As $P=\\frac{1}{3}\\frac{mN}{V}{v}_{rms}^2$   ...(i)\n\nwhere m is the mass of each molecule, N is the total number of molecules, V is the volume of the gas. When mass of all the molecules is halved and their speed is doubled, then the pressure will be\n\n$P'=\\frac{1}{3}(\\frac{m}{2})\\times\\frac{N}{V}\\times{(2{v}_{rms})}^2$\n\n$=\\frac{2}{3}\\frac{mN}{V}{v}_{rms}^2=2P$   (Using (i))"
  ],
  [
    "A piece of iron is heated in a flame. It first becomes dull red then becomes reddish yellow and finally turns to white hot. The correct explanation for the above observation is possible by using",
    [
      "Kirchhoff's Law",
      "Newton's Law of cooling",
      "Stefan's Law",
      "Wien's displacement Law"
    ],
    4,
    "NEET 2013 · Heat Transfer",
    "According to Wien’s displacement law\n\n${\\lambda}_{m}T$ = constant\n\n${\\lambda}_{m}=\\frac{constant}{T}$\n\nSo when a piece of iron is heated, ${\\lambda}_{m}$ decreases i.e. with rise in temperature the maximum intensity of radiation emitted gets shifted towards the shorter wavelengths. So the colour of the heated object will change that of longer wavelength (red) to that of shorter (reddish yellow) and when the temperature is sufficiently high and all wavelengths are emitted, the colour will become white."
  ],
  [
    "The molar specific heats of an ideal gas at constant pressure and volume are denoted by C[[SUB:p]] and C[[SUB:v]], respectively. If  $\\gamma$ = $\\frac{{C}_{p}}{{C}_{v}}$ and R is the universal gas constant, then C[[SUB:v]] is equal to",
    [
      "$\\frac{(\\gamma-1)}{R}$",
      "$\\gamma R$",
      "$\\frac{1+\\gamma}{1-\\gamma}$",
      "$\\frac{R}{(\\gamma-1)}$"
    ],
    4,
    "NEET 2013 · Kinetic Theory of Gases And Gas Laws",
    "In case of ideal gas\n\nC[[SUB:p]] – C[[SUB:v]] = R\n\nbut $\\gamma$ = C[[SUB:p]]/C[[SUB:v]]\n\nSo, ${C}_{v}=\\frac{R}{\\gamma-1}$"
  ],
  [
    "In the given (V $-$ T) diagram, what is the relation between pressure P[[SUB:1]] and P[[SUB:2]]?\n\n[[IMG:/assets/pyq-diagrams/physics/diag_74dd3a539141.webp]]",
    [
      "P[[SUB:2]] < P[[SUB:1]]",
      "Cannot be predicted",
      "P[[SUB:2]] = P[[SUB:1]]",
      "P[[SUB:2]] > P[[SUB:1]]"
    ],
    1,
    "NEET 2013 · Kinetic Theory of Gases And Gas Laws",
    "[[IMG:/assets/pyq-diagrams/physics/diag_74dd3a539141.webp]]\n\nAccording to ideal gas equation PV = nRT\n\n$\\Rightarrow V=\\frac{nRT}{P}$\n\nFor an isobaric process, P = constant and V $\\propto$ T\nTherefore, V – T graph is a straight line passing through origin. Slope of this line is inversely proportional to P.\nIn the given figure,\n\n(Slope)[[SUB:2]] > (Slope)[[SUB:1]]   $\\therefore$ P[[SUB:2]] < P[[SUB:1]]"
  ],
  [
    "A gas is taken through the cycle\n\nA $\\rightarrow$ B $\\rightarrow$ C $\\rightarrow$ A, as shown. What is the net work done by the gas?\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2013_q132_1.webp]]",
    [
      "Zero",
      "$-$ 2000 J",
      "2000 J",
      "1000 J"
    ],
    4,
    "NEET 2013 · Thermodynamics Process",
    "W[[SUB:net]] = Area of triangle ABC\n\n$=\\frac{1}{2}AC\\times BC$\n\n$=\\frac{1}{2}\\times 5\\times{10}^{-3}\\times 4\\times{10}^5=1000J$"
  ],
  [
    "During an adiabatic process, the pressure of a gas is found to be proportional to the cube of its temperature. The ratio of $\\frac{{C}_{p}}{{C}_{v}}$ for the gas is",
    [
      "$\\frac{5}{3}$",
      "$\\frac{3}{2}$",
      "$\\frac{4}{3}$",
      "2"
    ],
    2,
    "NEET 2013 · Kinetic Theory of Gases And Gas Laws",
    "According to question $P\\propto{T}^3$\n\nBut as we know for an adiabatic process the pressure $P\\propto{T}^{\\frac{\\gamma}{\\gamma-1}}$\n\nSo, $\\frac{\\gamma}{\\gamma-1}=3\\Rightarrow\\gamma=\\frac{3}{2}$\n\n$\\therefore$ $\\frac{{C}_{p}}{{C}_{v}}=\\frac{3}{2}$"
  ],
  [
    "The amount of heat energy required to raise the temperature of 1 g of Helium at NTP, from T[[SUB:1]]K to T[[SUB:2]]K is",
    [
      "$\\frac{3}{4}{N}_{a}{k}_{B}({T}_2-{T}_1)$",
      "$\\frac{3}{4}{N}_{a}{k}_{B}(\\frac{{T}_2}{{T}_1})$",
      "$\\frac{3}{8}{N}_{a}{k}_{B}({T}_2-{T}_1)$",
      "$\\frac{3}{2}{N}_{a}{k}_{B}({T}_2-{T}_1)$"
    ],
    3,
    "NEET 2013 · Degree of Freedom And Law of Equipartition of Energy",
    "From first law of thermodynamics\n\n$\\Delta Q=\\Delta U+\\Delta W=\\frac{3}{2}.\\frac{1}{4}R({T}_2-{T}_1)+0$\n\n$=\\frac{3}{8}{N}_{a}{K}_{B}({T}_2-{T}_1)$    $[\\because K=\\frac{R}{N}]$"
  ],
  [
    "A slab of stone of area 0.36 m[[SUP:2]] and thickness 0.1 m is exposed on the lower surface to steam at 100[[SUP:o]]C. A block of ice at 0[[SUP:o]]C rests on the upper surface of the slab. In one hour 4.8 kg of ice is melted. The thermal conductivity of slab is\n\n(Given latent heat of fusion of ice = 3.36 $\\times$ 10[[SUP:5]] J kg[[SUP:$-$1]])",
    [
      "1.24 J/m/s/[[SUP:o]]C",
      "1.29 J/m/s/[[SUP:o]]C",
      "2.05 J/m/s/[[SUP:o]]C",
      "1.02 J/m/s/[[SUP:o]]C"
    ],
    1,
    "AIPMT 2012 Mains · Heat Transfer",
    "Rate of heat given by steam = Rate of heat taken by ice\n\nwhere K = Thermal conductivity of the slab\n\nm = Mass of the ice\n\nL = Latent heat of melting/fusion\n\nA = Area of the slab\n\n$\\frac{dQ}{dt}=\\frac{KA(100-0)}{1}=m\\frac{dL}{dt}$,\n\n$\\frac{K\\times 100\\times 0.36}{0.1}=\\frac{4.8\\times 3.36\\times{10}^5}{60\\times 60}$\n\nK =1.24 J/m/s/°C"
  ],
  [
    "An ideal gas goes from state A to state B via three different processes as indicated in the P-V diagram.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_4aede25b5feb.webp]]\n\nIf Q[[SUB:1]], Q[[SUB:2]], Q[[SUB:3]] indicate the heat absorbed by the gas along the three processes and $\\Delta$U[[SUB:1]], $\\Delta$U[[SUB:2]], $\\Delta$U[[SUB:3]] indicate the change in internal energy along the three processes respectively, then",
    [
      "Q[[SUB:1]] > Q[[SUB:2]] > Q[[SUB:3]] and $\\Delta$U[[SUB:1]] = $\\Delta$U[[SUB:2]] = $\\Delta$U[[SUB:3]]",
      "Q[[SUB:3]] > Q[[SUB:2]] > Q[[SUB:1]] and $\\Delta$U[[SUB:1]] = $\\Delta$U[[SUB:2]] = $\\Delta$U[[SUB:3]]",
      "Q[[SUB:1]] = Q[[SUB:2]] = Q[[SUB:3]] and $\\Delta$U[[SUB:1]] > $\\Delta$U[[SUB:2]] > $\\Delta$U[[SUB:3]]",
      "Q[[SUB:3]] = Q[[SUB:2]] = Q[[SUB:1]] and $\\Delta$U[[SUB:1]] > $\\Delta$U[[SUB:2]] > $\\Delta$U[[SUB:3]]"
    ],
    1,
    "AIPMT 2012 Mains · Thermodynamics Process",
    "Initial and final condition is same for all process\n\n$\\Delta{U}_1=\\Delta{U}_2=\\Delta{U}_3$\n\nfrom first law of thermodynamics\n\n$\\Delta Q=\\Delta U+\\Delta W$\n\nWork done\n\n$\\Delta{W}_1>\\Delta{W}_2>\\Delta{W}_3$   (Area of P.V. graph)\n\nSo $\\Delta{Q}_1>\\Delta{Q}_2>\\Delta{Q}_3$"
  ],
  [
    "One mole of an ideal gas goes from an initial state A to final state B via two processes : It first undergoes isothermal expansion from volume V to 3V and then its volume is reduced from 3V to V at constant pressure. The correct P-V diagram representing the two process is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2012-prelims_q143_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2012-prelims_q143_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2012-prelims_q143_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2012-prelims_q143_4.webp]]"
    ],
    4,
    "AIPMT 2012 Prelims · Thermodynamics Process",
    "[[IMG:/assets/pyq-diagrams/physics/diag_15e4045c8afb.webp]]\n\nFrom the above P-V diagrams, (d) is correct, as from the question, the initial gas goes from volume V to 3V and then volume of the gas get reduced from 3V to V at constant pressure. In case of an isothermal expansion, P-V curve is rectangular hyperbola which is stated by (d)."
  ],
  [
    "A thermodynamic system is taken through the cycle ABCD as shown in figure. Heat rejected by the gas during the cycle is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2012-prelims_q144_1.webp]]",
    [
      "2PV",
      "4PV",
      "$\\frac{1}{2}$ PV",
      "PV"
    ],
    1,
    "AIPMT 2012 Prelims · Thermodynamics Process",
    "[[IMG:/assets/pyq-diagrams/physics/diag_8d05a7676d6d.webp]]\n\nIn a cyclic process,\n\n$\\Delta U=0$\n\nIn a cyclic process work done is equal to the area under the cycle and is positive if the cycle is clockwise and negative if anticlockwise.\n\n$\\therefore\\Delta$W = – Area of rectangle ABCD = – P(2V) = – 2PV\n\nAccording to first law of thermodynamics\n\n$\\Delta Q=\\Delta U+\\Delta W\\Rightarrow\\Delta Q=\\Delta W$\n\n(As $\\Delta U=0$)\n\ni.e., heat supplied to the system is equal to the work done\n\nSo heat absorbed, $\\Delta$Q = $\\Delta$W = – 2PV\n\n$\\therefore$ Heat rejected by the gas = 2PV"
  ],
  [
    "A mass of diatomic gas $(\\gamma=1.4)$ at a pressure of 2 atmospheres is compressed adiabatically so that its temperature rises from 27[[SUP:o]]C to 927[[SUP:o]]C. The pressure of the gas in the final state is",
    [
      "8 atm",
      "28 atm",
      "68.7 atm",
      "256 atm"
    ],
    4,
    "AIPMT 2011 Mains · Thermodynamics Process",
    "T[[SUB:1]] = 273 + 27 = 300K\n\nT[[SUB:2]] = 273 + 927 = 1200K\n\nFor adiabatic process,\n\n${P}^{1-\\gamma}{T}^{\\gamma}$ = constant\n\n$\\Rightarrow{{P}_1}^{1-\\gamma}{{T}_1}^{\\gamma}={{P}_2}^{1-\\gamma}{{T}_2}^{\\gamma}$\n\n$\\Rightarrow{(\\frac{{P}_2}{{P}_1})}^{1-\\gamma}={(\\frac{{T}_1}{{T}_2})}^{\\gamma}$\n\n$\\Rightarrow{(\\frac{{P}_1}{{T}_2})}^{1-\\gamma}={(\\frac{{T}_2}{{T}_1})}^{\\gamma}$\n\n${(\\frac{{P}_1}{{P}_2})}^{1-1.4}={(\\frac{1200}{300})}^{1.4}$\n\n${(\\frac{{P}_1}{{P}_2})}^{-0.4}={(4)}^{1.4}$\n\n${(\\frac{{P}_2}{{P}_1})}^{0.4}={4}^{1.4}$\n\n${P}_2={P}_1{4}^{(\\frac{1.4}{0.4})}={P}_1{4}^{(\\frac{7}{2})}$\n\n= P[[SUB:1]] (2[[SUP:7]]) = 2 × 128 = 256 atm"
  ],
  [
    "During an isothermal expansion, a confined ideal gas does $-$ 150 J of work against its surroundings. This implies that",
    [
      "150 J of heat has been removed from the gas",
      "300 J of heat has been added to the gas",
      "no heat is transferred because the process is isothermal",
      "150 J of heat has been added to the gas"
    ],
    4,
    "AIPMT 2011 Prelims · Thermodynamics Process",
    "If a process is expansion then work done is positive so answer will be (a).\n\nBut in question work done by gas is given –150J so that according to it answer will be (d)."
  ],
  [
    "When 1 kg of ice at 0[[SUP:o]]C melts to water at 0[[SUP:o]]C, the resulting change in its entropy, taking latent heat of ice to be 80 cal/g, is",
    [
      "273 cal/K",
      "8 $\\times$ 10[[SUP:4]] cal/K",
      "80 cal/K",
      "293 cal/K"
    ],
    4,
    "AIPMT 2011 Prelims · Specific Heat Capacity Calorimetry And Change of State",
    "Change in entropy is given by\n\n$dS=\\frac{dQ}{T}\\Rightarrow\\Delta S=\\frac{\\Delta Q}{T}=\\frac{m{L}_{f}}{273}$\n\n$\\Delta S=\\frac{1000\\times 80}{273}=293cal/K$"
  ],
  [
    "If c[[SUB:p]] and c[[SUB:v]] denote the specific heats (per unit mass of an ideal gas of molecular weight M, then",
    [
      "c[[SUB:p]] $-$ c[[SUB:v]] = R/M[[SUP:2]]",
      "c[[SUB:p]] $-$ c[[SUB:v]] = R",
      "c[[SUB:p]] $-$ c[[SUB:v]] = R/M",
      "c[[SUB:p]] $-$ c[[SUB:v]] = MR"
    ],
    3,
    "AIPMT 2010 Mains · Kinetic Theory of Gases And Gas Laws",
    "C[[SUB:v]] = molar specific heat of the ideal gas at constant volume\n\nC[[SUB:p]] = molar specific heat of the ideal gas at constant pressure,\n\nC[[SUB:p]]' = MC[[SUB:p]] and C[[SUB:v]]’ = MC[[SUB:v]]\n\nAlso ${C}_{p}'-{C}_{v}'=R$\n\nMC[[SUB:p]] – MC[[SUB:v]] = R\n\nC[[SUB:p]] – C[[SUB:v]] = R/M"
  ],
  [
    "A monatomic gas at pressure P[[SUB:1]] and volume V[[SUB:1]] is compressed adiabatically to ${\\frac{1}{8}}^{th}$ of its original volume. What is the final pressure of the gas?",
    [
      "64P[[SUB:1]]",
      "P[[SUB:1]]",
      "16P[[SUB:1]]",
      "32P[[SUB:1]]"
    ],
    4,
    "AIPMT 2010 Mains · Thermodynamics Process",
    "Ideal gas equation, for an adiabatic process is\n\n$P{V}^{\\gamma}=$ constant $\\Rightarrow$ ${P}_1{V}_1^{\\gamma}={P}_2{V}_2^{\\gamma}$\n\nFor monoatomic gas $\\gamma=\\frac{5}{3}$\n\n$\\therefore$ ${P}_1{V}_1^{5/3}={P}_2{(\\frac{{V}_1}{8})}^{5/3}$\n\n$\\Rightarrow$ P[[SUB:2]] = P[[SUB:1]] × (2)[[SUP:5]] = 32 P[[SUB:1]]."
  ],
  [
    "A cylindrical metallic rod in thermal contact with two reservoirs of heat at its two ends conducts an amount of heat Q in time t. The metallic rod is melted and the material is formed into a rod of half the radius of the original rod. What is the amount of heat conducted by the new rod, when placed in thermal contact with the two reservoirs in time t?",
    [
      "$\\frac{Q}{4}$",
      "$\\frac{Q}{16}$",
      "2Q",
      "$\\frac{Q}{2}$"
    ],
    2,
    "AIPMT 2010 Prelims · Heat Transfer",
    "The amount of heat flows in time t through a cylindrical metallic rod of length L and uniform area of cross-section $A(=\\pi{R}^2)$ with its ends maintained at temperatures T[[SUB:1]] and T[[SUB:2]] (T[[SUB:1]] > T[[SUB:2]]) is given by\n\n$Q=\\frac{KA({T}_1-{T}_2)t}{L}$   ...(i)\n\nwhere K is the thermal conductivity of the material of the rod.\nArea of cross-section of new rod\n\n$A'=\\pi{(\\frac{R}{2})}^2=\\frac{\\pi{R}^2}{4}=\\frac{A}{4}$   ...(ii)\n\nAs the volume of the rod remains unchanged\n\n$\\therefore$ AL = A'L'\n\nwhere L' is the length the new rod\n\n$\\Rightarrow L'=L\\frac{A}{A'}$   ...(iii)\n\n= 4L     (Using (ii))\n\nNow, the amount of heat flows in same time t in the new rod with its ends maintained at the same temperatures T[[SUB:1]] and T[[SUB:2]] is given by\n\n$Q'=\\frac{KA'({T}_1-{T}_2)t}{L'}$   ...(iv)\n\nSubstituting the values of A' and L' from equations (ii) and (iii) in the above equation, we get\n\n$Q'=\\frac{K(A/4)({T}_1-{T}_2)t}{4L}=\\frac{1}{16}\\frac{KA({T}_1-{T}_2)t}{L}=\\frac{1}{16}Q$\n\n(Using (i))"
  ],
  [
    "If $\\Delta$U and $\\Delta$W represent the increase in internal energy and work done by the system respectively in a thermodynamical process, which of the following is true ?",
    [
      "$\\Delta$U = $-$$\\Delta$W, in an adiabtic process",
      "$\\Delta$U = $\\Delta$W, in an isothermal process",
      "$\\Delta$U = $\\Delta$W, in an adiabatic process",
      "$\\Delta$U = $-$ $\\Delta$W, in an isothermal process"
    ],
    1,
    "AIPMT 2010 Prelims · Thermodynamics Process",
    "By first law of thermodynamics,\n\n$\\Delta Q=\\Delta U+\\Delta W$\n\nIn adiabatic process, $\\Delta Q=0$\n\n$\\therefore$ $\\Delta U=-\\Delta W$\n\nIn isothermal process, $\\Delta U=0$\n\n$\\therefore$ $\\Delta Q=\\Delta W$"
  ],
  [
    "The two ends of a rod of length L and a uniform cross-sectional area A are Kept at two temperatures T[[SUB:1]] and T[[SUB:2]] (T[[SUB:1]] > T[[SUB:2]]). The rate of heat transfer, $\\frac{dQ}{dt}$ through the rod in a steady state is given by :",
    [
      "$\\frac{dQ}{dt}=\\frac{k({T}_1-{T}_2)}{LA}$",
      "$\\frac{dQ}{dt}=kLA({T}_1-{T}_2)$",
      "$\\frac{dQ}{dt}=\\frac{kA({T}_1-{T}_2)}{L}$",
      "$\\frac{dQ}{dt}=\\frac{kL({T}_1-{T}_2)}{A}$"
    ],
    3,
    "AIPMT 2009 · Heat Transfer",
    "Similar to I = V/R\n\n$\\frac{dQ}{dt}=\\frac{kA}{L}({T}_1-{T}_2)$\n\nk = conductivity of the rod."
  ],
  [
    "The internal energy change in a system that has absorbed 2 kcal of heat and done 500 J of work is",
    [
      "6400 J",
      "5400 J",
      "7900 J",
      "8900 J"
    ],
    3,
    "AIPMT 2009 · Zeroth And First Law of Thermodynamics",
    "When a quantity Q of heat is supplied to a system it is used to do an amount of work W by the system and to increase the internal energy of the system by ∆U :\n\nQ = ∆U + W\n\nHere, Q given in kilo calories is converted into joule.\nTherefore Q = 2×1000×4.2 J = 8400 J\n\nThe increase in the internal energy\n\n∆U = Q – W = 8400 – 500 = 7900 J"
  ],
  [
    "In thermodynamic processes which of the following statements is not true ?",
    [
      "In an isochoric process pressure remains constant.",
      "In an isothermal process the temperature remains constant.",
      "In an adiabatic process PV[[SUP:$\\gamma$]] = constant.",
      "In an adiabatic process the system is insulated from the surroundings."
    ],
    1,
    "AIPMT 2009 · Thermodynamics Process",
    "The only statement which is not true is statement (a). A process in which the pressure remains constant is called isobaric process and not isochoric as in isochoric process the volume remains constant."
  ],
  [
    "On a new scale of temperature (which is linear) and called the W scale, the freezing and boiling points of water are 39[[SUP:o]]W and 239[[SUP:o]]W respectively. What will be the temperature on the new scale, corresponding to a temperature of 39[[SUP:o]]C on the Celsius scale ?",
    [
      "200[[SUP:o]]W",
      "139[[SUP:o]]W",
      "78[[SUP:o]]W",
      "117[[SUP:o]]W"
    ],
    4,
    "AIPMT 2008 · Thermometry And Thermal Expansion",
    "W is the temperature on new scale corresponding to 39ºC on ºC scale.\n\nSo, (C – 0)/(100 – 0) = (W – 39)/(239 – 39)\n\n$\\Rightarrow$ C/100 = (W – 39)/200\n\n$\\Rightarrow$ W = (C/100) × 200 + 39\n\n= (39/100) × 200 + 39\n\n= 78 + 39 = 117\n\nSo, temperature on new scale is 117°W corresponding to 39°C."
  ],
  [
    "At 10[[SUP:o]]C the value of the density of a fixed mass of an ideal gas divided by its pressure is x. At 110[[SUP:o]]C this ratio is",
    [
      "$\\frac{10}{110}x$",
      "$\\frac{283}{383}x$",
      "$x$",
      "$\\frac{383}{283}x$"
    ],
    2,
    "AIPMT 2008 · Kinetic Theory of Gases And Gas Laws",
    "PV = nRT\n\n$\\Rightarrow PV=\\frac{m}{M}RT$\n\n$\\Rightarrow\\frac{PV}{m}=\\frac{RT}{M}$\n\n$\\Rightarrow\\frac{P}{\\rho}=\\frac{RT}{M}$\n\n$\\Rightarrow\\frac{P}{\\rho}\\propto T$\n\n$\\therefore\\frac{\\rho}{P}\\propto\\frac{1}{T}$\n\n$\\frac{\\frac{\\rho 1}{P1}}{\\frac{\\rho 2}{P2}}=\\frac{{T}_2}{{T}_1}=\\frac{383}{283}$\n\n$\\Rightarrow\\frac{x}{\\frac{\\rho 2}{P2}}=\\frac{383}{283}$\n\n$\\therefore\\frac{{\\rho}_2}{{P}_2}=\\frac{283}{383}x$"
  ],
  [
    "If Q, E and W denote respectively the heat added, change in internal energy and the work done in a closed cyclic process, then",
    [
      "E = 0",
      "Q = 0",
      "W = 0",
      "Q = W = 0"
    ],
    1,
    "AIPMT 2008 · Zeroth And First Law of Thermodynamics",
    "Internal energy depends only on the initial and final states of temperature and not on the path. In a cyclic process, as initial and final states are the same, change in internal energy is zero. Hence E is $\\Delta$U, the change in internal energy."
  ],
  [
    "A black body at 1227[[SUP:o]]C emits radiations with maximum intensity at a wavelength of 5000 ${A}^{\\circ}$. If the temperature of the body is increased by 1000[[SUP:o]]C, the maximum intensity will be observed at",
    [
      "3000 ${A}^{\\circ}$",
      "4000${A}^{\\circ}$",
      "5000${A}^{\\circ}$",
      "6000${A}^{\\circ}$"
    ],
    1,
    "AIPMT 2006 · Heat Transfer",
    "Applying Wien's displacement law,\n\n${\\lambda}_{m}T=constant$\n\n$5000\\text{Å}\\times(1227+273)=(2227+273)\\times{\\lambda}_{m}$\n\n${\\lambda}_{m}=\\frac{5000\\times 1500}{2500}=3000\\text{Å}$"
  ],
  [
    "The molar specific heat at constant pressure of an ideal gas is (7/2) R. The ratio of specific heat at constant pressure to that at constant volume is",
    [
      "9/7",
      "7/5",
      "8/7",
      "5/7"
    ],
    2,
    "AIPMT 2006 · Degree of Freedom And Law of Equipartition of Energy",
    "${C}_{P}=\\frac{7}{2}R;{C}_{V}={C}_{P}-R$\n\n$=\\frac{7}{2}R-R=\\frac{5}{2}R$\n\n$\\frac{{C}_{P}}{{C}_{V}}=\\frac{7/2R}{5/2R}=\\frac{7}{5}$"
  ],
  [
    "Which of the following rods, (given radius r and length $l$) each made of the same material and whose ends are maintained at the same temperature will conduct most heat ?",
    [
      "r = r[[SUB:0]], $l$ = $l$[[SUB:0]]",
      "r = 2r[[SUB:0]], $l$ = $l$[[SUB:0]]",
      "r = r[[SUB:0]], $l$ = 2$l$[[SUB:0]]",
      "r = 2r[[SUB:0]], $l$ = 2$l$[[SUB:0]]"
    ],
    2,
    "AIPMT 2005 · Heat Transfer",
    "Heat conducted\n\n$=\\frac{KA({T}_1-{T}_2)t}{l}=\\frac{K\\pi{r}^2({T}_1-{T}_2)t}{l}$\n\nThe rod with the maximum ratio of A/$l$ will conduct most. Here the rod with r = 2r[[SUB:0]] and $l={l}_0$ will conduct most."
  ],
  [
    "Which of the following processes is reversible?",
    [
      "Transfer of heat by conduction",
      "Transfer of heat by radiation",
      "Isothermal compression",
      "Electrical heating of a nichrome wire."
    ],
    3,
    "AIPMT 2005 · Thermodynamics Process",
    "For a process to be reversible, it must be quasi-static. For quasi static process, all changes take place infinitely slowly. Isothermal process occur very slowly so it is quasi-static and hence it is reversible."
  ],
  [
    "The equation of state for 5 g of oxygen at a pressure P and temperature T, when occupying a volume V, will be\n\n(where R is the gas constant)",
    [
      "PV = (5/32)RT",
      "PV = 5RT",
      "PV = (5/2)RT",
      "PV = (5/16) RT"
    ],
    1,
    "AIPMT 2004 · Kinetic Theory of Gases And Gas Laws",
    "As PV = nRT\n\n$n=\\frac{m}{molecularmass}=\\frac{5}{32}$\n\n$\\Rightarrow PV=(\\frac{5}{32})RT$"
  ],
  [
    "One mole of an ideal gas at an initial temperature of T K does 6R joule of work adiabatically. If the ratio of specific heats of this gas at constant pressure and at constant volume is 5/3, the final temperature of gas will be",
    [
      "(T + 2.4) K",
      "(T $-$ 2.4) K",
      "(T + 4) K",
      "(T $-$ 4) K"
    ],
    4,
    "AIPMT 2004 · Zeroth And First Law of Thermodynamics",
    "${T}_1=T,W=6Rjoules,\\gamma=\\frac{5}{3}$\n\n$W=\\frac{{P}_1{V}_1-{P}_2{V}_2}{\\gamma-1}=\\frac{nR{T}_1-nR{T}_2}{\\gamma-1}$\n\n$=\\frac{nR({T}_1-{T}_2)}{\\gamma-1}$\n\n$n=1,{T}_1=T\\Rightarrow\\frac{R(T-{T}_2)}{5/3-1}=6R$\n\n$\\Rightarrow{T}_2=(T-4)K$"
  ],
  [
    "Consider a compound slab consisting of two different materials having equal thicknesses and thermal conductivities K and 2K, respectively. The equivalent thermal conductivity of the slab is",
    [
      "$\\frac{2}{3}K$",
      "$\\sqrt{2}K$",
      "3 K",
      "$\\frac{4}{3}K$"
    ],
    4,
    "AIPMT 2003 · Heat Transfer",
    "In series, equivalent thermal conductivity\n\n${K}_{eq}=\\frac{2{K}_1{K}_2}{{K}_1+{K}_2}$\n\n$\\Rightarrow{K}_{eq}=\\frac{2\\times K\\times 2K}{K+2K}=\\frac{4}{3}K$"
  ],
  [
    "Consider two rods of same length and different specific heats (S[[SUB:1]], S[[SUB:2]]), conductivities (K[[SUB:1]], K[[SUB:2]]) and area of cross-sections (A[[SUB:1]], A[[SUB:2]]) and both having temperatures T[[SUB:1]] and T[[SUB:2]] at their ends. If rate of loss of heat due to conduction is equal, then",
    [
      "K[[SUB:1]]A[[SUB:1]] = K[[SUB:2]]A[[SUB:2]]",
      "$\\frac{{K}_1{A}_1}{{S}_1}=\\frac{{K}_2{A}_2}{{S}_2}$",
      "K[[SUB:2]]A[[SUB:1]] = K[[SUB:1]]A[[SUB:2]]",
      "$\\frac{{K}_2{A}_1}{{S}_2}=\\frac{{K}_1{A}_2}{{S}_1}$"
    ],
    1,
    "AIPMT 2002 · Heat Transfer",
    "Rate of heat loss in rod 1 = Q[[SUB:1]] $=\\frac{{K}_1{A}_1({T}_1-{T}_2)}{{l}_1}$\n\nRate of heat loss in rod 2 = Q[[SUB:2]] $=\\frac{{K}_2{A}_2({T}_1-{T}_2)}{{l}_2}$\n\nBy problem, Q1 = Q2.\n\n$\\therefore\\frac{{K}_1{A}_1({T}_1-{T}_2)}{{l}_1}=\\frac{{K}_2{A}_2({T}_1-{T}_2)}{{l}_2}$\n\n$\\therefore$ K[[SUB:1]]A[[SUB:1]] = K[[SUB:2]]A[[SUB:2]].   $[\\because{l}_1={l}_2]$"
  ],
  [
    "A cylindrical rod having temperature T[[SUB:1]] and T[[SUB:2]] at its end. The rate of flow of heat Q[[SUB:1]] cal/sec. If all the linear dimension are doubled keeping temperature constant, then rate of flow of heat Q[[SUB:2]] will be",
    [
      "4Q[[SUB:1]]",
      "2Q[[SUB:1]]",
      "$\\frac{{Q}_1}{4}$",
      "$\\frac{{Q}_1}{2}$"
    ],
    2,
    "AIPMT 2001 · Heat Transfer",
    "Heat flow rate $\\frac{dQ}{dt}=\\frac{KA({T}_1-{T}_2)}{L}=Q$\n\nWhen linear dimensions are double.\n\n${A}_1\\propto{r}_1^2,{L}_1=L$\n\n${A}_2\\propto 4{r}_1^2,{L}_2=2L\\Rightarrow{Q}_2=2{Q}_1$"
  ],
  [
    "Gravitational force is required for",
    [
      "stirring of liquid",
      "convection",
      "conduction",
      "radiation."
    ],
    2,
    "AIPMT 2000 · Heat Transfer",
    "Gravitational force is required for convection"
  ],
  [
    "To find out degree of freedom, the expansion is",
    [
      "$f=\\frac{2}{\\gamma-1}$",
      "$f=\\frac{\\gamma+1}{2}$",
      "$f=\\frac{2}{\\gamma+1}$",
      "$f=\\frac{1}{\\gamma+1}$"
    ],
    1,
    "AIPMT 2000 · Degree of Freedom And Law of Equipartition of Energy",
    "$\\gamma=1+\\frac{2}{f}$\n\nwhere f is the degree of freedom\n\n$\\therefore$ $\\frac{2}{f}=\\gamma-1\\Rightarrow f=\\frac{2}{\\gamma-1}$"
  ],
  [
    "The gases carbon-monoxide (CO) and nitrogen at the same temperature have kinetic energies ${E}_1$ and ${E}_2$ respectively. Then",
    [
      "${E}_1={E}_2$",
      "${E}_1>{E}_2$",
      "${E}_1<{E}_2$",
      "${E}_1$ and ${E}_2$ cannot be compared"
    ],
    1,
    "AIPMT 2000 · Degree of Freedom And Law of Equipartition of Energy",
    "By the law of equipartition, each degree of freedom carries $\\frac{1}{2}kT$ of energy per molecule.\n\nCO and ${\\mathrm{N}}_2$ are both diatomic with 5 degrees of freedom, so the average kinetic energy per molecule is $\\frac{5}{2}kT$ for each.\n\nIt depends only on temperature (not on the molecular mass, which is 28 u for both anyway), so at the same temperature ${E}_1={E}_2$."
  ],
  [
    "If $1\\ \\mathrm{g}$ of steam is mixed with $1\\ \\mathrm{g}$ of ice, then the resultant temperature of the mixture is",
    [
      "${270}^{\\circ}\\mathrm{C}$",
      "${230}^{\\circ}\\mathrm{C}$",
      "${100}^{\\circ}\\mathrm{C}$",
      "${50}^{\\circ}\\mathrm{C}$"
    ],
    3,
    "AIPMT 1999 · Specific Heat Capacity Calorimetry And Change of State",
    "Take ice at ${0}^{\\circ}\\mathrm{C}$ and steam at ${100}^{\\circ}\\mathrm{C}$; ${L}_{f}=80\\ \\mathrm{cal}/\\mathrm{g}$, ${L}_{v}=540\\ \\mathrm{cal}/\\mathrm{g}$.\n\nHeat to melt the ice and warm the water to ${100}^{\\circ}\\mathrm{C}$: $1\\times 80+1\\times 1\\times 100=180\\ \\mathrm{cal}$.\n\nHeat given by complete condensation of the steam: $1\\times 540=540\\ \\mathrm{cal}>180\\ \\mathrm{cal}$.\n\nSo only $\\frac{180}{540}=\\frac{1}{3}\\ \\mathrm{g}$ of steam condenses and the mixture stays at ${100}^{\\circ}\\mathrm{C}$."
  ],
  [
    "The coefficients of linear expansions of brass and steel are ${\\alpha}_1$ and ${\\alpha}_2$ respectively. When we take a brass rod of length ${l}_1$ and a steel rod of length ${l}_2$ at ${0}^{\\circ}\\mathrm{C}$, then the difference in their lengths $({l}_2-{l}_1)$ will remain the same at all temperatures if",
    [
      "${\\alpha}_1{l}_1={\\alpha}_2{l}_2$",
      "${\\alpha}_1{l}_2={\\alpha}_2{l}_1$",
      "${\\alpha}_1^2{l}_2={\\alpha}_2^2{l}_1$",
      "${\\alpha}_1{l}_2^2={\\alpha}_2{l}_1^2$"
    ],
    1,
    "AIPMT 1999 · Thermometry And Thermal Expansion",
    "For a temperature rise $\\Delta T$: $\\Delta{l}_1={l}_1{\\alpha}_1\\Delta T$ and $\\Delta{l}_2={l}_2{\\alpha}_2\\Delta T$.\n\nThe difference $({l}_2-{l}_1)$ stays constant only if both rods expand by the same amount: $\\Delta{l}_1=\\Delta{l}_2$.\n\n${l}_1{\\alpha}_1\\Delta T={l}_2{\\alpha}_2\\Delta T\\Rightarrow{\\alpha}_1{l}_1={\\alpha}_2{l}_2$"
  ],
  [
    "An ideal gas at ${27}^{\\circ}\\mathrm{C}$ is compressed adiabatically to $\\frac{8}{27}$ of its original volume. The rise in temperature is $(\\gamma=\\frac{5}{3})$",
    [
      "${475}^{\\circ}\\mathrm{C}$",
      "${402}^{\\circ}\\mathrm{C}$",
      "${275}^{\\circ}\\mathrm{C}$",
      "${375}^{\\circ}\\mathrm{C}$"
    ],
    4,
    "AIPMT 1999 · Thermodynamics Process",
    "Given: ${T}_1=300\\ \\mathrm{K}$, $\\frac{{V}_1}{{V}_2}=\\frac{27}{8}$, $\\gamma-1=\\frac{2}{3}$.\n\nAdiabatic process: $T{V}^{\\gamma-1}=\\text{constant}\\Rightarrow{T}_2={T}_1{(\\frac{{V}_1}{{V}_2})}^{\\gamma-1}$\n\n${T}_2=300\\times{(\\frac{27}{8})}^{2/3}=300\\times\\frac{9}{4}=675\\ \\mathrm{K}$\n\nRise $=675-300=375\\ \\mathrm{K}$, i.e. ${375}^{\\circ}\\mathrm{C}$ (a temperature difference is the same on both scales)."
  ],
  [
    "The degrees of freedom of a molecule of a triatomic gas are",
    [
      "2",
      "4",
      "6",
      "8"
    ],
    3,
    "AIPMT 1999 · Degree of Freedom And Law of Equipartition of Energy",
    "A (non-linear) triatomic molecule can move along the three coordinate axes and can also rotate about all three axes.\n\nDegrees of freedom $=3$ (translational) $+3$ (rotational) $=6$, vibrations being neglected."
  ],
  [
    "If the ratio of specific heat of a gas at constant pressure to that at constant volume is $\\gamma$, the change in internal energy of a mass of gas, when the volume changes from $V$ to $2V$ at constant pressure $P$ is",
    [
      "$\\frac{R}{(\\gamma-1)}$",
      "$PV$",
      "$\\frac{PV}{(\\gamma-1)}$",
      "$\\frac{\\gamma PV}{(\\gamma-1)}$"
    ],
    3,
    "AIPMT 1998 · Thermodynamics Process",
    "For $n$ moles of an ideal gas, $\\Delta U=n{C}_{V}\\Delta T$ with ${C}_{V}=\\frac{R}{\\gamma-1}$.\n\nAt constant pressure, $P\\Delta V=nR\\Delta T\\Rightarrow nR\\Delta T=P(2V-V)=PV$.\n\n$\\Delta U=\\frac{nR\\Delta T}{\\gamma-1}=\\frac{PV}{\\gamma-1}$"
  ],
  [
    "We consider a thermodynamic system. If $\\Delta U$ represents the increase in its internal energy and $W$ the work done by the system, which of the following statements is true?",
    [
      "$\\Delta U=-W$ in an adiabatic process",
      "$\\Delta U=W$ in an isothermal process",
      "$\\Delta U=-W$ in an isothermal process",
      "$\\Delta U=W$ in an adiabatic process"
    ],
    1,
    "AIPMT 1998 · Zeroth And First Law of Thermodynamics",
    "First law of thermodynamics: $Q=\\Delta U+W$.\n\nAdiabatic process: $Q=0\\Rightarrow\\Delta U=-W$.\n\nIsothermal process (ideal gas): $\\Delta U=0$ and $Q=W$, so $\\Delta U=\\pm W$ does not hold in general."
  ],
  [
    "The radiant energy from the sun, incident normally at the surface of earth is $20\\ \\mathrm{kcal}/{\\mathrm{m}}^2\\min$. What would have been the radiant energy, incident normally on the earth, if the sun had a temperature, twice of the present one?",
    [
      "$160\\ \\mathrm{kcal}/{\\mathrm{m}}^2\\min$",
      "$40\\ \\mathrm{kcal}/{\\mathrm{m}}^2\\min$",
      "$320\\ \\mathrm{kcal}/{\\mathrm{m}}^2\\min$",
      "$80\\ \\mathrm{kcal}/{\\mathrm{m}}^2\\min$"
    ],
    3,
    "AIPMT 1998 · Heat Transfer",
    "By Stefan's law the power radiated by the sun is $\\propto{T}^4$, so the energy received on the earth is also $\\propto{T}^4$.\n\n$\\frac{E'}{E}={(\\frac{2T}{T})}^4=16$\n\n$E'=16\\times 20=320\\ \\mathrm{kcal}/{\\mathrm{m}}^2\\min$"
  ],
  [
    "A black body is at a temperature of 500 K. It emits energy at a rate which is proportional to",
    [
      "$(500{)}^3$",
      "$(500{)}^4$",
      "$500$",
      "$(500{)}^2$"
    ],
    2,
    "AIPMT 1997 · Heat Transfer",
    "Stefan–Boltzmann law: a black body of area $A$ at absolute temperature $T$ radiates energy at the rate $E=\\sigma A{T}^4$.\n\nSo the rate of emission is proportional to ${T}^4=(500{)}^4$."
  ],
  [
    "A sample of gas expands from volume ${V}_1$ to ${V}_2$. The amount of work done by the gas is greatest, when the expansion is",
    [
      "adiabatic",
      "equal in all cases",
      "isothermal",
      "isobaric"
    ],
    4,
    "AIPMT 1997 · Thermodynamics Process",
    "Work done by the gas is the area under its $P$–$V$ curve from ${V}_1$ to ${V}_2$.\n\nStarting from the same state, the pressure stays constant in an isobaric expansion, falls as $P\\propto 1/V$ in an isothermal expansion and falls faster, $P\\propto 1/{V}^{\\gamma}$, in an adiabatic expansion.\n\nSo the isobaric curve lies highest and has the largest area under it: ${W}_{\\mathrm{isobaric}}>{W}_{\\mathrm{isothermal}}>{W}_{\\mathrm{adiabatic}}$."
  ],
  [
    "An ideal gas, undergoing adiabatic change, has which of the following pressure temperature relationship?",
    [
      "${P}^{\\gamma}{T}^{1-\\gamma}$ = constant",
      "${P}^{1-\\gamma}{T}^{\\gamma}$ = constant",
      "${P}^{\\gamma-1}{T}^{\\gamma}$ = constant",
      "${P}^{\\gamma}{T}^{\\gamma-1}$ = constant"
    ],
    2,
    "AIPMT 1996 · Thermodynamics Process",
    "For an adiabatic change $P{V}^{\\gamma}$ = constant.\n\nFor an ideal gas $V=\\frac{nRT}{P}$, so $V\\propto\\frac{T}{P}$.\n\n$P{(\\frac{T}{P})}^{\\gamma}$ = constant $\\Rightarrow{P}^{1-\\gamma}{T}^{\\gamma}$ = constant."
  ],
  [
    "A diatomic gas initially at ${18}^{\\circ}\\mathrm{C}$ is compressed adiabatically to one eighth of its original volume. The temperature after compression will be",
    [
      "${395.4}^{\\circ}\\mathrm{C}$",
      "${144}^{\\circ}\\mathrm{C}$",
      "${18}^{\\circ}\\mathrm{C}$",
      "${887.4}^{\\circ}\\mathrm{C}$"
    ],
    1,
    "AIPMT 1996 · Thermodynamics Process",
    "Adiabatic process: $T{V}^{\\gamma-1}$ = constant; for a diatomic gas $\\gamma=\\frac{7}{5}=1.4$.\n\n${T}_1=18+273=291\\ \\mathrm{K}$, $\\frac{{V}_1}{{V}_2}=8$.\n\n${T}_2={T}_1{(\\frac{{V}_1}{{V}_2})}^{\\gamma-1}=291\\times{8}^{0.4}=291\\times{2}^{1.2}\\approx 291\\times 2.297\\approx 668.4\\ \\mathrm{K}$.\n\n${T}_2=668.4-273={395.4}^{\\circ}\\mathrm{C}$."
  ],
  [
    "At 0 K which of the following properties of a gas will be zero?",
    [
      "vibrational energy",
      "density",
      "kinetic energy",
      "potential energy"
    ],
    3,
    "AIPMT 1996 · Kinetic Theory of Gases And Gas Laws",
    "In the kinetic theory the mean kinetic energy of a molecule is proportional to the absolute temperature ($\\frac{3}{2}kT$ for translation).\n\nAt $T=0\\ \\mathrm{K}$ molecular motion stops, so the kinetic energy of the gas becomes zero.\n\nIts mass and volume remain, so the density is not zero, and the intermolecular potential energy is not zero either."
  ],
  [
    "Heat is flowing through two cylindrical rods of the same material. The diameters of the rods are in the ratio $1:2$ and the lengths in the ratio $2:1$. If the temperature difference between the ends is same, then ratio of the rate of flow of heat through them will be",
    [
      "$2:1$",
      "$8:1$",
      "$1:1$",
      "$1:8$"
    ],
    4,
    "AIPMT 1995 · Heat Transfer",
    "Rate of heat flow by conduction: $H=\\frac{KA\\Delta T}{l}$ with $A=\\frac{\\pi{d}^2}{4}$.\n\nSame material ($K$) and same $\\Delta T$, so $H\\propto\\frac{{d}^2}{l}$.\n\n$\\frac{{H}_1}{{H}_2}={(\\frac{{d}_1}{{d}_2})}^2\\times\\frac{{l}_2}{{l}_1}={(\\frac{1}{2})}^2\\times\\frac{1}{2}=\\frac{1}{8}$.\n\nSo ${H}_1:{H}_2=1:8$."
  ],
  [
    "In an adiabatic change, the pressure and temperature of a monatomic gas are related as $P\\propto{T}^{C}$, where $C$ equals",
    [
      "$\\frac{3}{5}$",
      "$\\frac{5}{3}$",
      "$\\frac{2}{5}$",
      "$\\frac{5}{2}$"
    ],
    4,
    "AIPMT 1994 · Thermodynamics Process",
    "Adiabatic change of an ideal gas: ${P}^{1-\\gamma}{T}^{\\gamma}$ = constant, so $P\\propto{T}^{\\gamma/(\\gamma-1)}$.\n\nFor a monatomic gas $\\gamma=\\frac{5}{3}$: $C=\\frac{5/3}{5/3-1}=\\frac{5/3}{2/3}=\\frac{5}{2}$."
  ],
  [
    "If the temperature of the sun is doubled, the rate of energy received on earth will be increased by a factor of",
    [
      "2",
      "4",
      "8",
      "16"
    ],
    4,
    "AIPMT 1993 · Heat Transfer",
    "The sun radiates like a black body: its power is $P=\\sigma(4\\pi{R}_{s}^2){T}^4\\propto{T}^4$.\n\nThe earth's distance and cross-section are unchanged, so the energy received per second on earth is proportional to $P$, i.e. to ${T}^4$.\n\nWhen $T$ becomes $2T$ the rate increases by a factor ${2}^4=16$."
  ],
  [
    "Which of the following is not thermodynamical function?",
    [
      "Enthalpy",
      "Work done",
      "Gibbs energy",
      "Internal energy"
    ],
    2,
    "AIPMT 1993 · Zeroth And First Law of Thermodynamics",
    "A thermodynamic (state) function depends only on the state of the system, not on the path by which the state was reached.\n\nInternal energy $U$, enthalpy $H=U+PV$ and Gibbs energy $G=H-TS$ are state functions.\n\nWork done equals the area under the $P$–$V$ curve, which differs from path to path, so it is not a state function."
  ],
  [
    "110 joule of heat is added to a gaseous system whose internal energy is 40 J, then the amount of external work done is",
    [
      "$150\\ \\mathrm{J}$",
      "$70\\ \\mathrm{J}$",
      "$110\\ \\mathrm{J}$",
      "$40\\ \\mathrm{J}$"
    ],
    2,
    "AIPMT 1993 · Zeroth And First Law of Thermodynamics",
    "Here 40 J is the increase in internal energy: $\\Delta U=40\\ \\mathrm{J}$, with $\\Delta Q=110\\ \\mathrm{J}$.\n\nFirst law: $\\Delta Q=\\Delta U+W$.\n\n$W=110-40=70\\ \\mathrm{J}$."
  ],
  [
    "An ideal gas $A$ and a real gas $B$ have their volumes increased from $V$ to $2V$ under isothermal conditions. The increase in internal energy",
    [
      "will be same in both $A$ and $B$",
      "will be zero in both the gases",
      "of $B$ will be more than that of $A$",
      "of $A$ will be more than that of $B$"
    ],
    3,
    "AIPMT 1993 · Zeroth And First Law of Thermodynamics",
    "The internal energy of an ideal gas depends only on its temperature, so in an isothermal expansion $\\Delta{U}_{A}=0$.\n\nThe molecules of a real gas attract one another, so its internal energy also contains a (negative) intermolecular potential energy that depends on the spacing of the molecules, i.e. on the volume.\n\nOn expansion, work is done against these attractions and this potential energy rises even at constant temperature; for a van der Waals gas $U=n{C}_{V}T-\\frac{a{n}^2}{V}$, so $\\Delta{U}_{B}=\\frac{a{n}^2}{2V}>0$.\n\nSo the increase in internal energy of $B$ is more than that of $A$."
  ],
  [
    "The number of translational degrees of freedom for a diatomic gas is",
    [
      "2",
      "3",
      "5",
      "6"
    ],
    2,
    "AIPMT 1993 · Degree of Freedom And Law of Equipartition of Energy",
    "The centre of mass of any molecule can move independently along $x$, $y$ and $z$, so every gas molecule, mono-, di- or polyatomic, has 3 translational degrees of freedom.\n\nA diatomic molecule also has 2 rotational degrees of freedom (5 in all at ordinary temperatures), but the translational number is 3."
  ],
  [
    "Mercury thermometer can be used to measure temperature upto",
    [
      "${260}^{\\circ}\\mathrm{C}$",
      "${100}^{\\circ}\\mathrm{C}$",
      "${360}^{\\circ}\\mathrm{C}$",
      "${500}^{\\circ}\\mathrm{C}$"
    ],
    3,
    "AIPMT 1992 · Thermometry And Thermal Expansion",
    "A mercury thermometer works only while mercury is a liquid, i.e. between its freezing point (about $-{39}^{\\circ}\\mathrm{C}$) and its boiling point (about ${357}^{\\circ}\\mathrm{C}$).\n\nSo its upper limit is about ${360}^{\\circ}\\mathrm{C}$."
  ],
  [
    "A thermodynamic system is taken from state $A$ to $B$ along $ACB$ and is brought back to $A$ along $BDA$ as shown in the $PV$ diagram. The net work done during the complete cycle is given by the area\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1992_q131_1.webp]]",
    [
      "${P}_1ACB{P}_2{P}_1$",
      "$ACBB'A'A$",
      "$ACBDA$",
      "$ADBB'A'A$"
    ],
    3,
    "AIPMT 1992 · Thermodynamics Process",
    "On a $P$–$V$ diagram the work in a process is the area under its curve, positive for expansion and negative for compression.\n\nAlong $ACB$ (expansion): ${W}_1=+$ area $ACBB'A'A$.\n\nAlong $BDA$ (compression): ${W}_2=-$ area $ADBB'A'A$.\n\nNet work ${W}_1+{W}_2$ = area enclosed by the loop, i.e. area $ACBDA$."
  ],
  [
    "If for a gas, $\\frac{R}{{C}_{V}}=0.67$, this gas is made up of molecules which are",
    [
      "diatomic",
      "mixture of diatomic and polyatomic molecules",
      "monoatomic",
      "polyatomic"
    ],
    3,
    "AIPMT 1992 · Degree of Freedom And Law of Equipartition of Energy",
    "${C}_{V}=\\frac{R}{0.67}\\approx 1.5R=\\frac{3}{2}R$; equivalently $\\gamma=1+\\frac{R}{{C}_{V}}=1.67=\\frac{5}{3}$.\n\n${C}_{V}=\\frac{f}{2}R$ gives $f=3$: only translational degrees of freedom, so the gas is monatomic.\n\n(For a diatomic gas ${C}_{V}=\\frac{5}{2}R$ and $\\frac{R}{{C}_{V}}=0.4$.)"
  ],
  [
    "For hydrogen gas ${C}_{P}-{C}_{V}=a$ and for oxygen gas ${C}_{P}-{C}_{V}=b$, so the relation between $a$ and $b$ is given by",
    [
      "$a=16b$",
      "$16b=a$",
      "$a=4b$",
      "$a=b$"
    ],
    4,
    "AIPMT 1991 · Zeroth And First Law of Thermodynamics",
    "For one mole of any ideal gas, Mayer's relation gives ${C}_{P}-{C}_{V}=R$ (${C}_{P}$, ${C}_{V}$ molar heat capacities).\n\nSo $a=R$ for hydrogen and $b=R$ for oxygen, i.e. $a=b$.\n\n(Only if ${C}_{P}$, ${C}_{V}$ were specific heats per gram would $a=\\frac{R}{2}$ and $b=\\frac{R}{32}$, giving $a=16b$.)"
  ],
  [
    "Three containers of the same volume contain three different gases. The masses of the molecules are ${m}_1$, ${m}_2$ and ${m}_3$ and the number of molecules in their respective containers are ${N}_1$, ${N}_2$ and ${N}_3$. The gas pressure in the containers are ${P}_1$, ${P}_2$ and ${P}_3$ respectively. All the gases are now mixed and put in one of these containers. The pressure $P$ of the mixture will be",
    [
      "$P<({P}_1+{P}_2+{P}_3)$",
      "$P=\\frac{{P}_1+{P}_2+{P}_3}{3}$",
      "$P={P}_1+{P}_2+{P}_3$",
      "$P>({P}_1+{P}_2+{P}_3)$"
    ],
    3,
    "AIPMT 1991 · Kinetic Theory of Gases And Gas Laws",
    "The gases do not react and the temperature is unchanged, so in the same volume $V$ each gas exerts the same pressure as it did alone: ${P}_{i}=\\frac{{N}_{i}kT}{V}$.\n\nTotal pressure: $P=\\frac{({N}_1+{N}_2+{N}_3)kT}{V}={P}_1+{P}_2+{P}_3$.\n\nThis is Dalton's law of partial pressures."
  ],
  [
    "A thermodynamic process is shown in the figure. The pressure and volumes corresponding to some points in the figure are ${P}_{A}=3\\times{10}^4\\ \\mathrm{Pa}$; ${V}_{A}=2\\times{10}^{-3}\\ {\\mathrm{m}}^3$; ${P}_{B}=8\\times{10}^4\\ \\mathrm{Pa}$; ${V}_{D}=5\\times{10}^{-3}\\ {\\mathrm{m}}^3$.\n\nIn the process $AB$, 600 J of heat is added to the system and in process $BC$, 200 J of heat is added to the system. The change in internal energy of the system in process $AC$ would be\n\n[[IMG:/assets/pyq-diagrams/physics/diag_fa23e9cdddee.webp]]",
    [
      "$560\\ \\mathrm{J}$",
      "$800\\ \\mathrm{J}$",
      "$600\\ \\mathrm{J}$",
      "$640\\ \\mathrm{J}$"
    ],
    1,
    "AIPMT 1991 · Zeroth And First Law of Thermodynamics",
    "From the figure, $AB$ is isochoric (${V}_{B}={V}_{A}=2\\times{10}^{-3}\\ {\\mathrm{m}}^3$) and $BC$ is isobaric at ${P}_{B}=8\\times{10}^4\\ \\mathrm{Pa}$ up to ${V}_{C}={V}_{D}=5\\times{10}^{-3}\\ {\\mathrm{m}}^3$.\n\nHeat along $ABC$: $Q=600+200=800\\ \\mathrm{J}$.\n\nWork along $ABC$: ${W}_{AB}=0$, ${W}_{BC}={P}_{B}({V}_{C}-{V}_{B})=8\\times{10}^4\\times 3\\times{10}^{-3}=240\\ \\mathrm{J}$.\n\n$\\Delta{U}_{ABC}=Q-W=800-240=560\\ \\mathrm{J}$.\n\nInternal energy is a state function, so $\\Delta{U}_{AC}=\\Delta{U}_{ABC}=560\\ \\mathrm{J}$."
  ],
  [
    "Relation between pressure ($P$) and energy ($E$) of a gas is",
    [
      "$P=\\frac{2}{3}E$",
      "$P=\\frac{1}{3}E$",
      "$P=E$",
      "$P=3E$"
    ],
    1,
    "AIPMT 1991 · Kinetic Theory of Gases And Gas Laws",
    "Kinetic theory: $P=\\frac{1}{3}\\frac{Nm{v}^2-}{V}$.\n\nThe translational kinetic energy per unit volume is $E=\\frac{1}{2}\\frac{Nm{v}^2-}{V}$.\n\nSo $P=\\frac{2}{3}\\times\\frac{1}{2}\\frac{Nm{v}^2-}{V}=\\frac{2}{3}E$ ($E$ = kinetic energy per unit volume)."
  ],
  [
    "A Centigrade and a Fahrenheit thermometer are dipped in boiling water. The water temperature is lowered until the Fahrenheit thermometer registers ${140}^{\\circ}\\mathrm{F}$. What is the fall in temperature as registered by the centigrade thermometer?",
    [
      "${80}^{\\circ}\\mathrm{C}$",
      "${60}^{\\circ}\\mathrm{C}$",
      "${40}^{\\circ}\\mathrm{C}$",
      "${30}^{\\circ}\\mathrm{C}$"
    ],
    3,
    "AIPMT 1990 · Thermometry And Thermal Expansion",
    "$\\frac{C}{100}=\\frac{F-32}{180}\\Rightarrow C=\\frac{5}{9}(140-32)=\\frac{5}{9}\\times 108={60}^{\\circ}\\mathrm{C}$.\n\nBoiling water was at ${100}^{\\circ}\\mathrm{C}$, so the centigrade thermometer falls by $100-60={40}^{\\circ}\\mathrm{C}$."
  ],
  [
    "Thermal capacity of 40 g of aluminium ($s=0.2\\ \\mathrm{cal}/\\mathrm{gK}$) is",
    [
      "$168\\ \\mathrm{J}/\\mathrm{K}$",
      "$672\\ \\mathrm{J}/\\mathrm{K}$",
      "$840\\ \\mathrm{J}/\\mathrm{K}$",
      "$33.6\\ \\mathrm{J}/\\mathrm{K}$"
    ],
    4,
    "AIPMT 1990 · Specific Heat Capacity Calorimetry And Change of State",
    "Thermal capacity $=ms=40\\times 0.2=8\\ \\mathrm{cal}/\\mathrm{K}$.\n\nWith $1\\ \\mathrm{cal}=4.2\\ \\mathrm{J}$: $8\\times 4.2=33.6\\ \\mathrm{J}/\\mathrm{K}$."
  ],
  [
    "One mole of an ideal gas requires 207 J heat to rise the temperature by 10 K when heated at constant pressure. If the same gas is heated at constant volume to raise the temperature by the same 10 K, the heat required is\n\n(Given the gas constant $R=8.3\\ \\mathrm{J}/\\mathrm{mole}\\mathrm{K}$)",
    [
      "$198.7\\ \\mathrm{J}$",
      "$29\\ \\mathrm{J}$",
      "$215.3\\ \\mathrm{J}$",
      "$124\\ \\mathrm{J}$"
    ],
    4,
    "AIPMT 1990 · Zeroth And First Law of Thermodynamics",
    "At constant pressure: ${Q}_{P}=n{C}_{P}\\Delta T\\Rightarrow{C}_{P}=\\frac{207}{1\\times 10}=20.7\\ \\mathrm{J}{\\mathrm{mol}}^{-1}{\\mathrm{K}}^{-1}$.\n\nMayer's relation: ${C}_{V}={C}_{P}-R=20.7-8.3=12.4\\ \\mathrm{J}{\\mathrm{mol}}^{-1}{\\mathrm{K}}^{-1}$.\n\nAt constant volume: ${Q}_{V}=n{C}_{V}\\Delta T=1\\times 12.4\\times 10=124\\ \\mathrm{J}$."
  ],
  [
    "According to kinetic theory of gases, at absolute zero of temperature",
    [
      "water freezes",
      "liquid helium freezes",
      "molecular motion stops",
      "liquid hydrogen freezes"
    ],
    3,
    "AIPMT 1990 · Kinetic Theory of Gases And Gas Laws",
    "In the kinetic theory the mean kinetic energy of a molecule is $\\frac{3}{2}kT$, so at $T=0\\ \\mathrm{K}$ it is zero: molecular motion stops.\n\nThe other options are not what the theory says about absolute zero: water freezes at 273 K and hydrogen at about 14 K, while helium stays liquid down to 0 K at ordinary pressure."
  ],
  [
    "For a certain gas the ratio of specific heats is given to be $\\gamma=1.5$. For this gas",
    [
      "${C}_{V}=3R/J$",
      "${C}_{P}=3R/J$",
      "${C}_{P}=5R/J$",
      "${C}_{V}=5R/J$"
    ],
    2,
    "AIPMT 1990 · Zeroth And First Law of Thermodynamics",
    "$\\frac{{C}_{P}}{{C}_{V}}=1.5\\Rightarrow{C}_{V}=\\frac{2}{3}{C}_{P}$.\n\nMayer's relation in heat units ($J$ = mechanical equivalent of heat): ${C}_{P}-{C}_{V}=\\frac{R}{J}$.\n\n${C}_{P}-\\frac{2}{3}{C}_{P}=\\frac{{C}_{P}}{3}=\\frac{R}{J}\\Rightarrow{C}_{P}=\\frac{3R}{J}$ (and ${C}_{V}=\\frac{2R}{J}$)."
  ],
  [
    "A polyatomic gas with $n$ degrees of freedom has a mean energy per molecule given by",
    [
      "$\\frac{nkT}{N}$",
      "$\\frac{nkT}{2N}$",
      "$\\frac{nkT}{2}$",
      "$\\frac{3kT}{2}$"
    ],
    3,
    "AIPMT 1989 · Degree of Freedom And Law of Equipartition of Energy",
    "Law of equipartition of energy: each degree of freedom of a molecule has mean energy $\\frac{1}{2}kT$.\n\nWith $n$ degrees of freedom the mean energy per molecule is $n\\times\\frac{1}{2}kT=\\frac{nkT}{2}$.\n\n($\\frac{3}{2}kT$ is only the translational part.)"
  ],
  [
    "At constant volume temperature is increased then",
    [
      "collision on walls will be less",
      "number of collisions per unit time will increase",
      "collisions will be in straight lines",
      "collisions will not change"
    ],
    2,
    "AIPMT 1989 · Kinetic Theory of Gases And Gas Laws",
    "The rms speed ${v}_{\\mathrm{rms}}=\\sqrt{\\frac{3kT}{m}}$ increases with temperature.\n\nAt constant volume the number of molecules per unit volume is fixed, so the faster molecules hit the walls (and one another) more often: the number of collisions per unit time increases.\n\nThis is also why the pressure rises with temperature at constant volume."
  ],
  [
    "10 gm of ice cubes at ${0}^{\\circ}\\mathrm{C}$ are released in a tumbler (water equivalent 55 g) at ${40}^{\\circ}\\mathrm{C}$. Assuming that negligible heat is taken from the surroundings, the temperature of water in the tumbler becomes nearly ($L=80\\ \\mathrm{cal}/\\mathrm{g}$)",
    [
      "${31}^{\\circ}\\mathrm{C}$",
      "${22}^{\\circ}\\mathrm{C}$",
      "${19}^{\\circ}\\mathrm{C}$",
      "${15}^{\\circ}\\mathrm{C}$"
    ],
    2,
    "AIPMT 1988 · Specific Heat Capacity Calorimetry And Change of State",
    "Let the final temperature be $\\theta$.\n\nHeat taken by the ice (melting, then warming the melt water from ${0}^{\\circ}\\mathrm{C}$ to $\\theta$): $10\\times 80+10\\times 1\\times\\theta$.\n\nHeat given by the tumbler and its contents (water equivalent 55 g) cooling from ${40}^{\\circ}\\mathrm{C}$ to $\\theta$: $55\\times 1\\times(40-\\theta)$.\n\n$800+10\\theta=2200-55\\theta\\Rightarrow 65\\theta=1400$.\n\n$\\theta={21.5}^{\\circ}\\mathrm{C}\\approx{22}^{\\circ}\\mathrm{C}$."
  ],
  [
    "Two containers $A$ and $B$ are partly filled with water and closed. The volume of $A$ is twice that of $B$ and it contains half the amount of water in $B$. If both are at the same temperature, the water vapour in the containers will have pressure in the ratio of",
    [
      "$1:2$",
      "$1:1$",
      "$2:1$",
      "$4:1$"
    ],
    2,
    "AIPMT 1988 · Kinetic Theory of Gases And Gas Laws",
    "In a closed container with liquid water present, evaporation continues until it balances condensation, so the vapour above the water is saturated.\n\nSaturated vapour pressure depends only on the temperature, not on the amount of water or the volume of the space above it.\n\nBoth containers are at the same temperature, so the vapour pressures are equal: $1:1$."
  ],
  [
    "First law of thermodynamics is consequence of conservation of",
    [
      "work",
      "energy",
      "heat",
      "all of these"
    ],
    2,
    "AIPMT 1988 · Zeroth And First Law of Thermodynamics",
    "First law: $\\Delta Q=\\Delta U+W$, i.e. the heat supplied to a system goes partly into raising its internal energy and partly into the work it does.\n\nThis is the law of conservation of energy applied to thermodynamic systems.\n\nHeat and work are not separately conserved, since one can be converted into the other."
  ],
  [
    "A Carnot engine has an efficiency of $50\\%$ when its source is at a temperature ${327}^{\\circ}\\mathrm{C}$. The temperature of the sink is :-",
    [
      "${15}^{\\circ}\\mathrm{C}$",
      "${100}^{\\circ}\\mathrm{C}$",
      "${200}^{\\circ}\\mathrm{C}$",
      "${27}^{\\circ}\\mathrm{C}$"
    ],
    4,
    "NEET 2023 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Efficiency of carnot engine\n\n$$\\begin{aligned}&\\%\\eta=(1-\\frac{{T}_{\\text{sink}}}{{\\mathrm{T}}_{\\text{source}}})\\times 100 \\\\ &{T}_{\\text{source}}={327}^{\\circ}\\mathrm{C}=600\\ \\mathrm{K} \\\\ &50=(1-\\frac{{\\mathrm{T}}_{\\text{sink}}}{600})\\times 100 \\\\ &\\frac{1}{2}=1-\\frac{{\\mathrm{T}}_{\\text{sink}}}{600} \\\\ &{\\ \\mathrm{T}}_{\\text{Sink}}=300\\ \\mathrm{K}\\end{aligned}$$\n\nSo temp. of sink is ${}^{\\circ}\\mathrm{C}=300-273={27}^{\\circ}\\mathrm{C}$"
  ],
  [
    "The efficiency of a Carnot engine depends upon",
    [
      "the temperature of the source only",
      "the temperature of the sink only",
      "the temperatures of the source and sink",
      "the volume of the cylinder of the engine"
    ],
    3,
    "NEET 2020 Phase 2 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Efficiency of a Carnot engine: $\\eta=1-\\frac{{T}_2}{{T}_1}$, where ${T}_1$ is the source temperature and ${T}_2$ the sink temperature.\n\nIt depends only on these two temperatures, not on the working substance or the volume of the cylinder."
  ],
  [
    "The efficiency of an ideal heat engine working\nbetween the freezing point and boiling point\nof water, is",
    [
      "26.8%",
      "20%",
      "6.25%",
      "12.5%"
    ],
    1,
    "NEET 2018 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Efficiency of ideal heat engine,\n\n$\\eta=(1-\\frac{{T}_2}{{T}_1})$\n\nFreezing point of water = 0[[SUP:o]]C = 273 K\n\nBoiling point of water = 100[[SUP:o]]C = (100 + 273) K\n= 373 K\n\n$\\therefore$ Sink temperature, T[[SUB:2]]\n= 0[[SUP:o]]C = 0 + 273 = 273 K\n\n$\\therefore$ Source temperature, T[[SUB:1]]\n= 100[[SUP:o]]C = 100 + 273 = 373 K\n\nPercentage efficiency, %$\\eta=(1-\\frac{{T}_2}{{T}_1})\\times 100$\n\n= $(1-\\frac{273}{373})\\times 100$\n\n= $(\\frac{100}{373})\\times 100$ = 26.8%"
  ],
  [
    "A carnot engine having an efficiency of $\\frac{1}{10}$ as heat engine, is used as a refrigerator. If the work done on the system is 10 J, the amount of energy absorbed from the reservoir at lower temperature is",
    [
      "90 J",
      "99 J",
      "100 J",
      "1 J"
    ],
    1,
    "NEET 2017 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Given, efficiency of engine, $\\eta=\\frac{1}{10}$\n\nwork done on system W = 10J\n\nCoefficient of performance of refrigerator\n\n$\\beta=\\frac{{Q}_2}{W}=\\frac{1-\\eta}{\\eta}=\\frac{1-\\frac{1}{10}}{\\frac{1}{10}}=\\frac{\\frac{9}{10}}{\\frac{1}{10}}=9$\n\nEnergy absorbed from reservoir\n\n${Q}_2=\\beta w$\n\n${Q}_2=9\\times 10=90J$"
  ],
  [
    "The temperature inside a refrigerator is t[[SUB:2]] [[SUP:o]]C and the room temperature is t[[SUB:1]] [[SUP:o]]C. The amount of heat delivered to the room for each joule of electrical energy consumed ideally will be",
    [
      "$\\frac{{t}_1}{{t}_1-{t}_2}$",
      "$\\frac{{t}_1+273}{{t}_1-{t}_2}$",
      "$\\frac{{t}_2+273}{{t}_1-{t}_2}$",
      "$\\frac{{t}_1+{t}_2}{{t}_1+273}$"
    ],
    2,
    "NEET 2016 Phase 2 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Temperature inside refrigerator = t[[SUB:2]] °C\n\nRoom temperature = t[[SUB:1]] °C\n\nFor refrigerator,\n\n$\\frac{\\mathrm{Heatgiventohightemperature}({Q}_1)}{\\mathrm{Heattakenfromlowertemperature}({Q}_2)}=\\frac{{T}_1}{{T}_2}$\n\n$\\frac{{Q}_1}{{Q}_2}=\\frac{{t}_1+273}{{t}_2+273}$\n\n$\\Rightarrow\\frac{{Q}_1}{{Q}_1-W}=\\frac{{t}_1+273}{{t}_2+273}$\n\n$\\Rightarrow 1-\\frac{W}{{Q}_1}=\\frac{{t}_2+273}{{t}_1+273}$\n\n$\\Rightarrow\\frac{W}{{Q}_1}=\\frac{{t}_1-{t}_2}{{t}_1+273}$\n\nThe amount of heat delivered to the room for each joule of electrical energy (W = 1 J)\n\n${Q}_1=\\frac{{t}_1+273}{{t}_1-{t}_2}$"
  ],
  [
    "A refrigerator works between 4[[SUP:o]]C and 30[[SUP:o]]C. It is required to remove 600 calories of heat every second in order to keep the temperature of the refrigerated space constant. The power required is (Take 1 cal = 4.2 Joules)",
    [
      "236.5 W",
      "2365 W",
      "2.365 W",
      "23.65 W"
    ],
    1,
    "NEET 2016 Phase 1 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Now $COP=\\frac{{L}_{Q}}{Power}=\\frac{{T}_{L}}{{T}_{H}-{T}_{L}}$\n\n$\\Rightarrow Power=\\frac{{L}_{Q}\\times({T}_{H}-{T}_{L})}{{T}_{L}}$\n\n= (600 × 4.2) × 26/277 = 236.53 W"
  ],
  [
    "The coefficient of performance of a refrigerator is 5. If the temperature inside freezer is $-$20[[SUP:o]]C, the temperature of the surroundings to which it rejects heat is",
    [
      "11[[SUP:o]]C",
      "21[[SUP:o]]C",
      "31[[SUP:o]]C",
      "41[[SUP:o]]C"
    ],
    3,
    "AIPMT 2015 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Coefficient of performance,\n\n$Cop=\\frac{{T}_2}{{T}_1-{T}_2}$\n\n$5=\\frac{273-20}{{T}_1-(273-20)}=\\frac{253}{{T}_1-253}$\n\n5T[[SUB:1]] – (5 × 253) = 253\n\n5T[[SUB:1]] = 253 + (5 × 253) = 1518\n\n$\\therefore$ ${T}_1=\\frac{1518}{5}=303.6$\n\n$\\Rightarrow$ T[[SUB:1]] = 303.6 – 273 = 30.6 $\\cong$ 31°C"
  ],
  [
    "A Carnot engine, having an efficiency of $\\eta=\\frac{1}{10}$ as heat engine, is used as a refrigerator. If the work done on the system is 10 J, the amount of energy absorbed from the reservoir at lower temperature is",
    [
      "90 J",
      "1 J",
      "100 J",
      "99 J"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Given, efficiency of engine, $\\eta=\\frac{1}{10}$\n\nwork done on system W = 10J\n\nCoefficient of performance of refrigerator\n\n$\\beta=\\frac{{Q}_2}{W}=\\frac{1-\\eta}{\\eta}=\\frac{1-\\frac{1}{10}}{\\frac{1}{10}}=\\frac{\\frac{9}{10}}{\\frac{1}{10}}=9$\n\nEnergy absorbed from reservoir\n\n${Q}_2=\\beta w$\n\n${Q}_2=9\\times 10=90J$"
  ],
  [
    "Two Carnot engines A and B are operated in series. The engine A receives heat from the source at temperature T[[SUB:1]] and rejects the heat to the sink at temperature T. The second engine B receives the heat at temperature T and rejects to its sink at temperature T[[SUB:2]]. For what values of T the efficiencies of the two engines are equal",
    [
      "$\\frac{{T}_1-{T}_2}{2}$",
      "${T}_1{T}_2$",
      "$\\sqrt{{T}_1{T}_2}$",
      "$\\frac{{T}_1+{T}_2}{2}$"
    ],
    3,
    "NEET 2013 (Karnataka) · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Efficiency of engine A, ${\\eta}_1=1-\\frac{T}{{T}_1}$\n\nEfficiency of engine B, ${\\eta}_2=1-\\frac{{T}_2}{T}$\n\nHere, ${\\eta}_1={\\eta}_2$\n\n$\\therefore\\frac{T}{{T}_1}=\\frac{{T}_2}{T}\\Rightarrow T=\\sqrt{{T}_1{T}_2}$"
  ],
  [
    "An engine has an efficiency of 1/6. When the temperature of sink is reduced by 62[[SUP:o]]C, its efficiency is doubled. Temperatures of the source is",
    [
      "37[[SUP:o]]C",
      "62[[SUP:o]]C",
      "99[[SUP:o]]C",
      "124[[SUP:o]]C."
    ],
    3,
    "AIPMT 2007 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Since efficiency of engine is $\\eta=1-\\frac{{T}_2}{{T}_1}$\n\nAccording to problem,\n\n$\\frac{1}{6}=1-\\frac{{T}_2}{{T}_1}$   ...(i)\n\nWhen the temperature of the sink is reduced by 62°C, its efficiency is doubled\n\n$2(\\frac{1}{6})=1-\\frac{{T}_2-62}{{T}_1}$   ...(ii)\n\nSolving (i) and (ii)\nT[[SUB:2]] = 372 K\n\nT[[SUB:1]] = 99°C = Temperature of source."
  ],
  [
    "A Carnot engine whose sink is at 300 K has an efficiency of 40%. By how much should the temperature of source be increased so as to increase its efficiency by 50% of original efficiency ?",
    [
      "380 K",
      "275 K",
      "325 K",
      "250 K"
    ],
    4,
    "AIPMT 2006 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "We know that efficiency of Carnot Engine\n\n$=\\frac{{T}_1-{T}_2}{{T}_1}$\n\nwhere, T[[SUB:1]] is temp. of source & T[[SUB:2]] is temp. of sink\n\n$\\therefore 0.40=\\frac{{T}_1-300}{{T}_1}\\Rightarrow{T}_1-300=0.40{T}_1$\n\n$0.6{T}_1=300\\Rightarrow{T}_1=\\frac{300}{0.6}=\\frac{3000}{6}=500K$\n\nNow efficiency to be increased by 50%\n\n$\\therefore$ $0.60=\\frac{{T}_1-300}{{T}_1}\\Rightarrow{T}_1-300=0.6{T}_1$\n\n$0.4{T}_1=300\\Rightarrow{T}_1=\\frac{300}{0.4}=\\frac{300\\times 10}{4}=750$\n\nIncrease in temp = 750 – 500 = 250 K"
  ],
  [
    "An ideal gas heat engine operates in Carnot cycle between 227[[SUP:o]]C and 127[[SUP:o]]C. It absorbs 6 $\\times$ 10[[SUP:4]] cal of heat at higher temperature. Amount of heat converted to work is",
    [
      "4.8 $\\times$ 10[[SUP:4]] cal",
      "6 $\\times$ 10[[SUP:4]] cal",
      "2.4 $\\times$ 10[[SUP:4]] cal",
      "1.2 $\\times$ 10[[SUP:4]] cal."
    ],
    4,
    "AIPMT 2005 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "$1-\\frac{{T}_2}{{T}_1}=1-\\frac{{Q}_2}{{Q}_1}$\n\n$\\Rightarrow 1-\\frac{400}{500}=1-\\frac{{Q}_2}{6\\times{10}^4}$\n\n$\\Rightarrow\\frac{4}{5}=\\frac{{Q}_2}{6\\times{10}^4}\\Rightarrow{Q}_2=4.8\\times{10}^4cal$\n\nNet heat converted into work\n\n$=6.0\\times{10}^4-4.8\\times{10}^4=1.2\\times{10}^4cal$"
  ],
  [
    "An ideal gas heat engine operates in a Carnot cycle between 227[[SUP:o]]C and 127[[SUP:o]]C. It absorbs 6 kcal at the higher temperature. The amount of heat (in kcal) converted into work is equal to",
    [
      "4.8",
      "3.5",
      "1.6",
      "1.2"
    ],
    4,
    "AIPMT 2003 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Efficiency of Carnot engine\n\n$=\\frac{W}{{Q}_1}=1-\\frac{{T}_2}{{T}_1}$\n\n$\\frac{W}{6}=1-\\frac{400}{500}=\\frac{1}{5}\\Rightarrow W=\\frac{6}{5}=1.2kcal$"
  ],
  [
    "The efficiency of Carnot engine is 50% and temperature of sink is 500 K. If temperature of source is kept constant and its efficiency raised to 60%, then the required temperature of sink will be",
    [
      "100 K",
      "600 K",
      "400 K",
      "500 K"
    ],
    3,
    "AIPMT 2002 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Efficiency ($\\eta$) of a Carnot engine is given by\n$\\eta=1-\\frac{{T}_2}{{T}_1}$, where T[[SUB:1]] is the temperature of the source and T[[SUB:2]] is the temperature of the sink.\n\nHere, T[[SUB:2]] = 500 K\n\n$\\therefore$ $0.5=1-\\frac{500}{{T}_1}\\Rightarrow{T}_1=1000K$\n\nNow, $\\eta=0.6=1-\\frac{{T}_2'}{1000}$ (T[[SUB:2]]' is the new sink\ntemperature)\n\n$\\Rightarrow{T}_2'=400K$"
  ],
  [
    "A scientist says that the efficiency of his heat engine which work at source temperature 127[[SUP:o]]C and sink temperature 27[[SUP:o]]C is 26%, then",
    [
      "it is impossible",
      "it is possible but less probable",
      "it is quite probable",
      "data are incomplete."
    ],
    1,
    "AIPMT 2001 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Efficiency is maximum in Carnot engine which is an ideal engine.\n\n$\\because\\eta=\\frac{400-300}{400}\\times 100\\%=25\\%$\n\n$\\therefore$ efficiency 26% is impossible for his heat engine."
  ],
  [
    "The (W/Q) of a Carnot engine is 1/6, now the temperature of sink is reduced by 62[[SUP:o]]C, then this ratio becomes twice, therefore the initial temperature of the sink and source are respectively",
    [
      "33[[SUP:o]]C, 67[[SUP:o]]C",
      "37[[SUP:o]]C, 99[[SUP:o]]C",
      "67[[SUP:o]]C, 33[[SUP:o]]C",
      "97 K, 37 K"
    ],
    2,
    "AIPMT 2000 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "Initially the efficiency of the engine was\n$\\frac{1}{6}$ which increases to $\\frac{1}{3}$ when the sink temperature reduces by 62º C.\n\n$\\eta=\\frac{1}{6}=1-\\frac{{T}_2}{{T}_1}$ when T[[SUB:2]] = sink temperature\n, T[[SUB:1]] = source temperature\n\n$\\Rightarrow{T}_2=\\frac{5}{6}{T}_1$\n\nSecondly,\n\n$\\frac{1}{3}=1-\\frac{{T}_2-62}{{T}_1}=1-\\frac{{T}_2}{{T}_1}+\\frac{62}{{T}_1}$\n\n$=1-\\frac{5}{6}+\\frac{62}{{T}_1}$\n\n$\\Rightarrow{T}_1=62\\times 6=372K=372-273={99}^{o}C$\n\n& ${T}_2=\\frac{5}{6}\\times 372=310K=310-273={37}^{o}C$"
  ],
  [
    "The efficiency of a Carnot engine operating with reservoir temperature of ${100}^{\\circ}\\mathrm{C}$ and $-{23}^{\\circ}\\mathrm{C}$ will be",
    [
      "$\\frac{373+250}{373}$",
      "$\\frac{373-250}{373}$",
      "$\\frac{100+23}{100}$",
      "$\\frac{100-23}{100}$"
    ],
    2,
    "AIPMT 1997 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "The temperatures in the Carnot formula must be absolute: ${T}_1=100+273=373\\ \\mathrm{K}$, ${T}_2=-23+273=250\\ \\mathrm{K}$.\n\n$\\eta=1-\\frac{{T}_2}{{T}_1}=\\frac{{T}_1-{T}_2}{{T}_1}=\\frac{373-250}{373}$ (about 33%)."
  ],
  [
    "The value of critical temperature in terms of van der Waals' constant $a$ and $b$ is given by",
    [
      "${T}_{C}=\\frac{8a}{27Rb}$",
      "${T}_{C}=\\frac{27a}{8Rb}$",
      "${T}_{C}=\\frac{a}{2Rb}$",
      "${T}_{C}=\\frac{a}{27Rb}$"
    ],
    1,
    "AIPMT 1996 · Kinetic Theory of Gases And Gas Laws · Out of Syllabus",
    "van der Waals equation for one mole: $(P+\\frac{a}{{V}^2})(V-b)=RT$.\n\nAt the critical point the isotherm has a point of inflexion: $\\frac{\\partial P}{\\partial V}=0$ and $\\frac{{\\partial}^2P}{\\partial{V}^2}=0$.\n\nSolving these gives ${V}_{C}=3b$ and ${P}_{C}=\\frac{a}{27{b}^2}$.\n\nThen ${T}_{C}=\\frac{1}{R}({P}_{C}+\\frac{a}{{V}_{C}^2})({V}_{C}-b)=\\frac{1}{R}(\\frac{a}{27{b}^2}+\\frac{a}{9{b}^2})(2b)=\\frac{8a}{27Rb}$."
  ],
  [
    "An ideal Carnot engine, whose efficiency is 40%, receives heat at 500 K. If its efficiency is 50%, then the intake temperature for the same exhaust temperature is",
    [
      "$800\\ \\mathrm{K}$",
      "$900\\ \\mathrm{K}$",
      "$600\\ \\mathrm{K}$",
      "$700\\ \\mathrm{K}$"
    ],
    3,
    "AIPMT 1995 · Heat Engine Second Law of Thermodynamics And Carnot Engine · Out of Syllabus",
    "$\\eta=1-\\frac{{T}_2}{{T}_1}$.\n\nFirst case: $0.4=1-\\frac{{T}_2}{500}\\Rightarrow{T}_2=300\\ \\mathrm{K}$ (exhaust temperature).\n\nSecond case: $0.5=1-\\frac{300}{{T}_1^{'}}\\Rightarrow{T}_1^{'}=600\\ \\mathrm{K}$."
  ]
];

export const phy10Pyqs: Question[] = buildChapterPyqs('phy-ch10', RAW_PYQS);
