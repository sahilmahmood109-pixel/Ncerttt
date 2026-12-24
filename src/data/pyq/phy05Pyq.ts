import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "A particle of mass $M$ moves along a horizontal $x$ axis from $x=0$ to $x=L$. The coefficient of kinetic friction varies as a function of $x$ as ${\\mu}_{k}(x)={\\mu}_0-\\alpha x$, where ${\\mu}_0$, $\\alpha$ are constants of appropriate dimensions, so that ${\\mu}_{k}(L)=0$. The total work done by the frictional force during the motion is $n{\\mu}_0MgL$, where $g$ is the acceleration due to gravity. The value of $n$ is:",
    [
      "$\\frac{1}{2}$",
      "3",
      "1",
      "$\\frac{1}{3}$"
    ],
    1,
    "RE-NEET 2026 · Work",
    "Given ${\\mu}_{k}(x)={\\mu}_0-\\alpha x$ and ${\\mu}_{k}(L)=0={\\mu}_0-\\alpha L\\Rightarrow{\\mu}_0=\\alpha L$ Magnitude of work done by frictional force, ${W}_{f}=\\int d{W}_{f}$ where $d{W}_{f}={f}_{k}dx={\\mu}_{k}Ndx={\\mu}_{k}Mgdx=({\\mu}_0-\\alpha x)Mgdx$\n\n$$\\begin{aligned}&\\therefore{W}_{f}={\\int}_0^{L}{\\mu}_0Mgdx-{\\int}_0^{L}\\alpha Mgxdx={\\mu}_0Mg[x{]}_0^{L}-\\alpha Mg{[\\frac{{x}^2}{2}]}_0^{L} \\\\ &\\Rightarrow n{\\mu}_0MgL={\\mu}_0MgL-(\\frac{{\\mu}_0}{L})Mg(\\frac{{L}^2}{2})=\\frac{{\\mu}_0MgL}{2} \\\\ &\\Rightarrow n=\\frac{1}{2}\\end{aligned}$$"
  ],
  [
    "The power of a crane, which lifts a mass of 1000 kg to a height of 20 m in 10 s is: $(g=9.8\\ \\mathrm{m}/{\\mathrm{s}}^2)$",
    [
      "19.6 W",
      "39.2 W",
      "19.6 kW",
      "39.2 kW"
    ],
    3,
    "NEET 2026 · Power",
    "$$\\begin{aligned}&\\text{Power}=\\frac{\\text{Work}}{\\text{Time}} \\\\ &=\\frac{mgh}{t} \\\\ &=\\frac{{10}^3\\times 9.8\\times 20}{10}=19.6\\ \\mathrm{kW}\\end{aligned}$$"
  ],
  [
    "The kinetic energies of two similar cars $A$ and $B$ are 100 J and 225 J respectively. On applying brakes, car $A$ stops after 1000 m and car $B$ stops after 1500 m . If ${F}_{A}$ and ${F}_{B}$ are the forces applied by the brakes on cars $A$ and $B$ respectively, then the ratio of $\\frac{{F}_{A}}{{F}_{B}}$ is",
    [
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$",
      "$\\frac{3}{2}$",
      "$\\frac{2}{3}$"
    ],
    4,
    "NEET 2025 · Energy",
    "According to the work-energy theorem, the work done by the braking force is equal to the change in kinetic energy. Thus, for each car, we have:\n\n$FS=\\Delta KE$\n\nThis can be rearranged to:\n\n$-FS={k}_{f}-{k}_{i}\\Rightarrow FS={k}_{i}-{k}_{f}$\n\nFor both cars, since the final kinetic energy ${k}_{f}$ is zero when they stop, the equation simplifies to:\n\n$FS={k}_{i}$\n\nFor car $A$ and car $B$, the forces ${F}_{A}$ and ${F}_{B}$ applied by the brakes satisfy:\n\n${F}_{A}\\cdot{S}_{A}={k}_{A}\\text{and}{F}_{B}\\cdot{S}_{B}={k}_{B}$\n\nSolving for the ratio of the forces:\n\n$\\frac{{F}_{A}}{{F}_{B}}=\\frac{{k}_{A}}{{k}_{B}}\\times\\frac{{S}_{B}}{{S}_{A}}$\n\nSubstituting the given kinetic energies and stopping distances:\n\n$\\frac{{F}_{A}}{{F}_{B}}=\\frac{100}{225}\\times\\frac{1500}{1000}$\n\nThis simplifies to:\n\n$=\\frac{150}{225}=\\frac{2}{3}$\n\nThus, the ratio of the forces $\\frac{{F}_{A}}{{F}_{B}}$ is $\\frac{2}{3}$."
  ],
  [
    "An object moving along horizontal $x$-direction with kinetic energy $10\\ \\mathrm{J}$ is displaced through $x=(3\\hat{i})\\mathrm{m}$ by the force $\\vec{F}=(-2\\hat{i}+3\\hat{j})\\mathrm{N}$. The kinetic energy of the object at the end of the displacement $x$ is",
    [
      "$10\\ \\mathrm{J}$",
      "$16\\ \\mathrm{J}$",
      "$4\\ \\mathrm{J}$",
      "$6\\ \\mathrm{J}$"
    ],
    3,
    "NEET 2024 (Re-Examination) · Work",
    "To find the kinetic energy of the object at the end of the displacement, we need to calculate the work done by the force $\\vec{F}$ on the object during its displacement. The work done by a force is given by the dot product of the force and the displacement vectors:\n\n$W=\\vec{F}\\cdot\\vec{d}$\n\nHere, the force $\\vec{F}$ is given as:\n\n$\\vec{F}=-2\\hat{i}+3\\hat{j}\\mathrm{N}$\n\nAnd the displacement $\\vec{d}$ is given as:\n\n$\\vec{d}=3\\hat{i}\\mathrm{m}$\n\nThe dot product of the two vectors is calculated as follows:\n\n$W=(-2\\hat{i}+3\\hat{j})\\cdot(3\\hat{i})$\n\nSince the $\\hat{j}$ component of the force does not contribute to the work done in the $x$-direction, it can be ignored. Thus, the dot product yields:\n\n$W=-2\\cdot 3\\mathrm{N}\\cdot\\mathrm{m}=-6\\mathrm{J}$\n\nThe negative sign indicates that the force does work against the direction of displacement. Now, the initial kinetic energy of the object is:\n\n${K}_{i}=10\\mathrm{J}$\n\nThe work-energy theorem relates the work done on an object to its change in kinetic energy:\n\n$W={K}_{f}-{K}_{i}$\n\nRearranging for the final kinetic energy ${K}_{f}$ gives:\n\n${K}_{f}={K}_{i}+W$\n\nSubstituting the known values:\n\n${K}_{f}=10\\mathrm{J}+(-6\\mathrm{J})$\n\nThis simplifies to:\n\n${K}_{f}=4\\mathrm{J}$\n\nHence, the kinetic energy of the object at the end of the displacement is Option C: $4\\ \\mathrm{J}$."
  ],
  [
    "An object falls from a height of $10\\ \\mathrm{m}$ above the ground. After striking the ground it loses $50\\%$ of its kinetic energy. The height upto which the object can rebound from the ground is:",
    [
      "$7.5\\ \\mathrm{m}$",
      "$10\\ \\mathrm{m}$",
      "$2.5\\ \\mathrm{m}$",
      "$5\\ \\mathrm{m}$"
    ],
    4,
    "NEET 2024 (Re-Examination) · Energy",
    "To solve this problem, we need to consider the principles of energy conservation and the behavior of the object during the rebound. Let's break it down step-by-step:\n\n1. When the object falls from a height of $10\\ \\mathrm{m}$, it converts its potential energy to kinetic energy at the point of impact. The potential energy (PE) just before hitting the ground can be calculated using the formula:\n\n$PE=mgh$\n\nwhere:\n\n• $m$ is the mass of the object\n\n• $g$ is the acceleration due to gravity ($9.8\\ \\mathrm{m}/{\\mathrm{s}}^2$)\n\n• $h$ is the height ($10\\ \\mathrm{m}$)\n\nThe kinetic energy (KE) of the object just before impact is equal to the potential energy it had at the height of $10\\ \\mathrm{m}$, because of the conservation of energy principle.\n\n2. Upon hitting the ground, the object loses $50\\%$ of its kinetic energy. Therefore, the kinetic energy after the impact is:\n\n$K{E}_{after\\ impact}=\\frac{1}{2}K{E}_{before\\ impact}$\n\n3. The object will now rebound to a height where its kinetic energy is converted back to potential energy. Let this height be ${h}_{rebound}$. The potential energy at this rebound height is:\n\n$P{E}_{rebound}=mg{h}_{rebound}$\n\nSince the kinetic energy after the impact is $\\frac{1}{2}mgh$, we set this equal to the potential energy at the rebound height:\n\n$\\frac{1}{2}mgh=mg{h}_{rebound}$\n\nBy canceling out the mass $m$ and the gravitational constant $g$, we get:\n\n$\\frac{1}{2}h={h}_{rebound}$\n\nSubstituting $h=10\\ \\mathrm{m}$, we find:\n\n$\\frac{1}{2}\\times 10\\ \\mathrm{m}={h}_{rebound}$\n\n${h}_{rebound}=5\\ \\mathrm{m}$\n\nTherefore, the height up to which the object can rebound from the ground is $5\\ \\mathrm{m}$. The correct answer is:\n\nOption D $5\\ \\mathrm{m}$"
  ],
  [
    "At any instant of time $t$, the displacement of any particle is given by $2t-1$ ($\\mathrm{SI}$ unit) under the influence of force of $5\\ \\mathrm{N}$. The value of instantaneous power is (in $\\mathrm{SI}$ unit):",
    [
      "10",
      "5",
      "7",
      "6"
    ],
    1,
    "NEET 2024 · Power",
    "To find the instantaneous power delivered by a force, we can use the formula:\n\n$P=\\vec{F}\\cdot\\vec{v}$\n\nwhere $P$ is the power, $\\vec{F}$ is the force vector, and $\\vec{v}$ is the velocity vector of the particle.\n\nIn this question, the force exerted is given as a constant $5N$. Since no direction is specified, and the displacement is given in a scalar form, we assume the force acts along the direction of displacement. Therefore, we can treat the vectors as scalars for simplicity.\n\nThe displacement of the particle is given by:\n\n$x=2t-1$\n\nThe velocity, $\\vec{v}$, is the derivative of displacement with respect to time. Deriving the displacement equation with respect to time $t$ gives:\n\n$v=\\frac{dx}{dt}=\\frac{d}{dt}(2t-1)=2$\n\nThe instantaneous power can now be calculated as:\n\n$P=F\\cdot v=5\\times 2=10\\text{Watts}$\n\nThus, the instantaneous power delivered by the force at any time $t$ is $10\\text{Watts}$.\n\nThe correct answer is Option A: 10."
  ],
  [
    "A particle moves with a velocity $(5\\hat{i}-3\\hat{j}+6\\hat{k})\\ {\\mathrm{ms}}^{-1}$ horizontally under the action of constant force $(10\\hat{\\mathrm{i}}+10\\hat{\\mathrm{j}}+20\\hat{\\mathrm{k}})\\mathrm{N}$. The instantaneous power supplied to the particle is :",
    [
      "$200\\ \\mathrm{W}$",
      "Zero",
      "$100\\ \\mathrm{W}$",
      "$140\\ \\mathrm{W}$"
    ],
    4,
    "NEET 2023 Manipur · Power",
    "$$\\begin{aligned}&P=\\vec{F}\\cdot\\vec{V} \\\\ &P=(10\\hat{i}+10\\hat{j}+20\\hat{k})\\cdot(5\\hat{i}-3\\hat{j}+6\\hat{k}) \\\\ &P=50-30+120 \\\\ &P=140\\ \\mathrm{W}\\end{aligned}$$"
  ],
  [
    "The potential energy of a long spring when stretched by $2\\ \\mathrm{cm}$ is U. If the spring is stretched by $8\\ \\mathrm{cm}$, potential energy stored in it will be :",
    [
      "4U",
      "8U",
      "16U",
      "2U"
    ],
    3,
    "NEET 2023 · Energy",
    "The potential energy (U) stored in a spring when it is stretched or compressed is given by the formula:\n\n$U=\\frac{1}{2}k{x}^2$\n\nwhere:\n\n•\n$k$ is the spring constant,\n\n• $x$ is the displacement from the spring's equilibrium position (i.e., how much the spring is stretched or compressed).\n\nIf the spring is initially stretched by $2$ cm (or $0.02$ meters, since we generally use SI units for these calculations), the potential energy stored can be represented as:\n\n$U=\\frac{1}{2}k(0.02{)}^2$\n\nWhen the spring is stretched by $8$ cm (or $0.08$ meters), the new potential energy $U'$ becomes:\n\n$U'=\\frac{1}{2}k(0.08{)}^2$\n\nTo find the relation between $U'$ and $U$, we can divide the expression for $U'$ by that of $U$:\n\n$\\frac{U'}{U}=\\frac{\\frac{1}{2}k(0.08{)}^2}{\\frac{1}{2}k(0.02{)}^2}$\n\nSimplifying this quotient gives:\n\n$\\frac{U'}{U}={(\\frac{0.08}{0.02})}^2={(4)}^2=16$\n\nThus, if the spring's displacement is increased from $2$ cm to $8$ cm, the potential energy stored in the spring increases by a factor of $16$, meaning:\n\n$U'=16U$"
  ],
  [
    "The restoring force of a spring with a block attached to the free end of the spring is represented by",
    [
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022-phase-2_q134_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022-phase-2_q134_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022-phase-2_q134_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022-phase-2_q134_4.webp]]"
    ],
    1,
    "NEET 2022 Phase 2 · Power",
    "[[IMG:/assets/pyq-diagrams/physics/diag_2f10416e54c4.webp]]\n\n$F\\propto-x$\n\n$F=-kx$\n\nWhere F is restoring force\n\nx is displacement of block from equilibrium position\n\n[[IMG:/assets/pyq-diagrams/physics/diag_9df28b1510c5.webp]]"
  ],
  [
    "An electric lift with a maximum load of 2000 kg (lift + passengers) is moving up with a constant speed of 1.5 ms[[SUP:$-$1]]. The frictional force opposing the motion is 3000 N. The minimum power delivered by the motor to the lift in watts is : (g = 10 ms[[SUP:$-$2]])",
    [
      "23000",
      "20000",
      "34500",
      "23500"
    ],
    3,
    "NEET 2022 Phase 1 · Power",
    "F[[SUB:up]] = 2000 g + 3000\n\n= 23000 N\n\nMinimum power P[[SUB:min]] = $\\overrightarrow{F}$ . $\\overrightarrow{v}$\n\nP[[SUB:min]] = Fv = 23000 $\\times$ $\\frac{3}{2}$\n\n= 34500 W"
  ],
  [
    "The energy that will be ideally radiated by a 100 kW transmitter in 1 hour is",
    [
      "36 $\\times$ 10[[SUP:7]] J",
      "36 $\\times$ 10[[SUP:4]] J",
      "36 $\\times$ 10[[SUP:5]] J",
      "1 $\\times$ 10[[SUP:5]] J"
    ],
    1,
    "NEET 2022 Phase 1 · Power",
    "Energy = Power $\\times$ time\n\nE = 100 $\\times$ 10[[SUP:3]] $\\times$ 3600\n\n= 36 $\\times$ 10[[SUP:7]] J"
  ],
  [
    "A particle is released from height S from the surface of the Earth. At a certain height its kinetic energy is three times its potential energy. The height from the surface of earth and the speed of the particle at that instant are respectively -",
    [
      "$\\frac{S}{4},\\sqrt{\\frac{3gS}{2}}$",
      "$\\frac{S}{4},\\frac{3gS}{2}$",
      "$\\frac{S}{4},\\frac{\\sqrt{3gS}}{2}$",
      "$\\frac{S}{2},\\frac{\\sqrt{3gS}}{2}$"
    ],
    1,
    "NEET 2021 · Energy",
    "Take the surface of the Earth as the reference level for potential energy.\n\nInitially, the particle is released from height $S$, so\n\n• Initial potential energy $=mgS$\n\n• Initial kinetic energy $=0$\n\nSo, total mechanical energy is\n\n$E=mgS$\n\nNow suppose at some instant the particle is at height $h$ above the surface.\n\nThen,\n\n• Potential energy at that instant $=mgh$\n\n• Kinetic energy at that instant is given to be three times the potential energy:\n\n$K=3U=3mgh$\n\nUsing conservation of mechanical energy:\n\n$K+U=mgS$\n\nSubstitute $K=3mgh$ and $U=mgh$:\n\n$3mgh+mgh=mgS$\n\n$4mgh=mgS$\n\n$h=\\frac{S}{4}$\n\nSo the height from the surface is\n\n$\\frac{S}{4}$\n\nNow find the speed at that instant.\n\nSince\n\n$K=\\frac{1}{2}m{v}^2$\n\nand also\n\n$K=3mgh$\n\nSo,\n\n$\\frac{1}{2}m{v}^2=3mgh$\n\nCancel $m$:\n\n$\\frac{1}{2}{v}^2=3gh$\n\n${v}^2=6gh$\n\nNow put $h=\\frac{S}{4}$:\n\n${v}^2=6g\\cdot\\frac{S}{4}=\\frac{3gS}{2}$\n\nTherefore,\n\n$v=\\sqrt{\\frac{3gS}{2}}$\n\nHence, the correct answer is:\n\n$\\underline{\\frac{S}{4},\\ \\sqrt{\\frac{3gS}{2}}}$\n\nSo, Option A is correct."
  ],
  [
    "Water falls from a height of 60m at the rate of 15 kg/s to operate a turbine. The losses due to frictional force are 10% of the input energy. How much power is generated by the turbine? (g = 10 m/s[[SUP:2]])",
    [
      "7.0 kW",
      "10.2 kW",
      "8.1 kW",
      "12.3 kW"
    ],
    3,
    "NEET 2021 · Power",
    "E = mgh\n\nP[[SUB:input]] = $\\frac{mgh}{t}$\n\n$=\\frac{15\\times 10\\times 60}{1}=9000=9$ kW\n\n10% loss = 0.9 $\\times$ 10[[SUP:3]]\n\nP[[SUB:output]] = 9 $\\times$ 10[[SUP:3]] $-$ 0.9 $\\times$ 10[[SUP:3]] = 8.1 kW"
  ],
  [
    "An object of mass 500 g, initially at rest, is acted upon by a variable force whose X-component varies with X in the manner shown. The velocities of the object at the points X = 8 m and X = 12 m, would have the respective values of (nearly)\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2019-odisha_q150_1.webp]]",
    [
      "18 m/s and 20.6 m/s",
      "18 m/s and 24.4 m/s",
      "23 m/s and 24.4 m/s",
      "23 m/s and 20.6 m/s"
    ],
    4,
    "NEET 2019 (Odisha) · Work",
    "Work–energy theorem: $\\Delta K=W$ = area under the $F$–$x$ graph; $m=0.5\\ \\mathrm{kg}$, initial $K=0$.\n\nFrom $x=0$ to $8\\ \\mathrm{m}$: $W=20\\times 5+10\\times 3=130\\ \\mathrm{J}$\n\n$\\frac{1}{2}(0.5){v}_8^2=130\\Rightarrow{v}_8=\\sqrt{520}\\approx 22.8\\approx 23\\ \\mathrm{m}/\\mathrm{s}$\n\nFrom 8 m to 10 m the force is negative, area $\\approx-(20\\times 2+\\frac{1}{2}\\times 2\\times 5)=-45\\ \\mathrm{J}$; from 10 m to 12 m it is $+10\\times 2=+20\\ \\mathrm{J}$.\n\n$\\frac{1}{2}(0.5){v}_{12}^2=130-45+20=105\\Rightarrow{v}_{12}=\\sqrt{420}\\approx 20.5\\ \\mathrm{m}/\\mathrm{s}$, i.e. nearly 20.6 m/s\n\nThe net work from 8 m to 12 m is negative, so ${v}_{12}$ must be less than ${v}_8$; only 23 m/s and about 20.6 m/s fit."
  ],
  [
    "A force F = 20 + 10y acts on a particle in y-direction where F is in newton and y in meter. Work done by this force to move the particle from y = 0 to y = 1 m is :",
    [
      "5 J",
      "25 J",
      "20 J",
      "30 J"
    ],
    2,
    "NEET 2019 · Work",
    "Work done under the given variable force is :\n\nW = ${\\int}_{{y}_1}^{{y}_2}Fdy$\n\nHere, y[[SUB:1]] = 0, y[[SUB:2]] = 1 m\n\n$\\therefore$ W = ${\\int}_0^1(20+10y)dy$\n\n= ${[20y+\\frac{10{y}^2}{2}]}_0^1$ = 25 J"
  ],
  [
    "Consider a drop of rain water having mass 1 g falling from a height of 1 km. It hits the ground with a speed of 50 m s[[SUP:$-$1]]. Take 'g' constant with a value 10 m s[[SUP:$-$2]]. The work done by the (i) gravitational force and the (ii) resistive force of air is",
    [
      "(i) 1.25 j   (ii) $-$8.25 J",
      "(i) 100 j (ii) 8.75 J",
      "(i) 10 j   (ii) $-$8.75 J",
      "(i) $-$10 j   (ii) $-$8.25 J"
    ],
    3,
    "NEET 2017 · Work",
    "From work-energy theorem,\n\nW[[SUB:g]] + W[[SUB:a]] = $\\Delta$K.E\n\nor mgh + W[[SUB:a]] = $\\frac{1}{2}m{v}^2-0$\n\n${10}^{-3}\\times 10\\times{10}^3+{W}_{a}=\\frac{1}{2}\\times{10}^{-3}\\times{(50)}^2$\n\n$\\Rightarrow{W}_{a}=-8.75J$\n\nwhich is the work done due to air resistance\n\nWork done due to gravity = mgh\n\n= 10[[SUP:–3]] × 10 × 10[[SUP:3]] = 10 J"
  ],
  [
    "A particle moves from a point $(-2\\hat{i}+5\\hat{j})$ to $(4\\hat{j}+3\\hat{k})$ when a force of $(4\\hat{i}+3\\hat{j})$ N is applied. How much work has been done by the force ?",
    [
      "8 J",
      "11 J",
      "5 J",
      "2 J"
    ],
    3,
    "NEET 2016 Phase 2 · Work",
    "Here $\\overrightarrow{{r}_1}=(-2\\hat{i}+5\\hat{j})m$\n\n$\\overrightarrow{{r}_2}=(4\\hat{j}+3\\hat{k})m$\n\n$\\overrightarrow{F}=(4\\hat{i}+3\\hat{j})N$\n\nWork done by force F in moving from $\\overrightarrow{{r}_1}$ and $\\overrightarrow{{r}_2}$\n\n$W=\\overrightarrow{F}(\\overrightarrow{{r}_2}-\\overrightarrow{{r}_1})$\n\n$\\Rightarrow W=(4\\hat{i}+3\\hat{j})(4\\hat{j}+3\\hat{k}+2\\hat{i}-5\\hat{j})$\n\n$\\Rightarrow W=(4\\hat{i}+3\\hat{j}).(2\\hat{i}-\\hat{j}+3\\hat{k})$\n\n$\\Rightarrow W=8+(-3)=5J$"
  ],
  [
    "A particle of mass 10 g moves along a circle of radius 6.4 cm with a constant tangential acceleration. What is the magnitude of this acceleration if the kinetic energy of the particle becomes equal to 8 $\\times$ 10[[SUP:$-$4]] J by the end of the second revolution after the beginning of the motion ?",
    [
      "0.18 m/s[[SUP:2]]",
      "0.2 m/s[[SUP:2]]",
      "0.1 m/s[[SUP:2]]",
      "0.15 m/s[[SUP:2]]"
    ],
    3,
    "NEET 2016 Phase 1 · Energy",
    "Given: Mass of particle, M = 10g $=\\frac{10}{1000}kg$\n\nradius of circle R = 6.4 cm\n\nKinetic energy E of particle = 8 × 10[[SUP:–4]]J\n\nacceleration a[[SUB:t]]= ?\n\n$\\frac{1}{2}m{v}^2=E\\Rightarrow\\frac{1}{2}(\\frac{10}{1000}){v}^2=8\\times{10}^{-4}$\n\n$\\Rightarrow{v}^2=16\\times{10}^{-2}$\n\n$\\Rightarrow v=4\\times{10}^{-1}=0.4m/s$\n\nNow, using\n\nv[[SUP:2]] = u[[SUP:2]] + 2a[[SUB:t]]s (s = 4$\\pi$R)\n\n${(0.4)}^2={0}^2+2{a}_{t}(4\\times\\frac{22}{7}\\times\\frac{6.4}{100})$\n\n$\\Rightarrow{a}_{t}={(0.4)}^2\\times\\frac{7\\times 100}{8\\times 22\\times 6.4}=0.1m/{s}^2$"
  ],
  [
    "A body of mass 1 kg begins to move under the action of a time dependent force $\\overrightarrow{F}=(2t\\hat{i}+3{t}^2\\hat{J})N,$ where $\\hat{i}$ and $\\hat{j}$ are unit vectors along x and y axis. What power will be developed by the force at the time t ?",
    [
      "(2t[[SUP:3]] + 3t[[SUP:4]]) W",
      "(2t[[SUP:3]] + 3t[[SUP:5]]) W",
      "(2t[[SUP:2]] + 3t[[SUP:3]]) W",
      "(2t[[SUP:2]] + 4t[[SUP:4]]) W"
    ],
    2,
    "NEET 2016 Phase 1 · Power",
    "Given force $(\\overrightarrow{F})=2t\\hat{i}+3{t}^2\\hat{j}$\n\nAccording to Newton's second law of motion,\n\n$m\\frac{d\\overrightarrow{v}}{dt}=2t\\hat{i}+3{t}^2\\hat{j}(m=1kg)$\n\n$\\Rightarrow{\\int}_0^{\\overrightarrow{v}}d\\overrightarrow{v}={\\int}_0^{t}(2t\\hat{i}+3{t}^2\\hat{j})dt$\n\n$\\Rightarrow v={t}^2\\hat{i}+{t}^3\\hat{j}$\n\nPower (P) = $\\overrightarrow{F}.\\overrightarrow{v}(2t\\hat{i}+3{t}^2\\hat{j})({t}^2\\hat{i}+{t}^3\\hat{j})$\n\n= (2t[[SUP:3]] + 3t[[SUP:5]])W"
  ],
  [
    "What is the minimum velocity with which a body of mass m must enter a vertical loop of radius R so that it can complete the loop?",
    [
      "$\\sqrt{3gR}$",
      "$\\sqrt{5gR}$",
      "$\\sqrt{gR}$",
      "$\\sqrt{2gR}$"
    ],
    2,
    "NEET 2016 Phase 1 · Energy",
    "To complete the loop a body must enter a\nvertical loop of radius R with the minimum velocity v = $\\sqrt{5gR}$."
  ],
  [
    "The heart of a man pumps 5 litres of blood through the arteries per minute at a pressure of 150 mm of mercury. If the density of mercury be 13.6 $\\times$ 10[[SUP:3]] kg/m[[SUP:3]] and g = 10 m/s[[SUP:2]] then the power (in watt) is",
    [
      "3.0",
      "1.50",
      "1.70",
      "2.35"
    ],
    3,
    "AIPMT 2015 · Power",
    "Here, Volume of blood pumped by man’s\nheart,\n\nV = 5 litres = 5 × 10[[SUP:–3]] m[[SUP:3]]\n($\\because$ 1 litre = 10–3 m[[SUP:3]])\n\nTime in which this volume of blood pumps,\nt = 1 min = 60 s\n\nPressure at which the blood pumps,\n\nP = 150 mm of Hg = 0.15 m of Hg\n\n= (0.15 m)(13.6 × 10[[SUP:3]] kg/m[[SUP:3]])(10 m/s[[SUP:2]]) ($\\because$ $P=h\\rho g$)\n\n= 20.4 × 103 N/m[[SUP:2]]\n\n$\\therefore$ Power of the heart = $\\frac{PV}{t}$\n\n$=\\frac{(20.4\\times{10}^3N/{m}^2)(5\\times{10}^{-3}{m}^3)}{60s}=1.70W$"
  ],
  [
    "A ball is thrown vertically downwards from a height of 20 m with an initial velocity v[[SUB:0]]. It collides with the ground, losses 50 percent of its energy in collision and rebounds to the same height. The initial velocity v[[SUB:0]] is\n\n(Take g = 10 m s[[SUP:$-$2]])",
    [
      "28 m s[[SUP:$-$1]]",
      "10 m s[[SUP:$-$1]]",
      "14 m s[[SUP:$-$1]]",
      "20 m s[[SUP:$-$1]]"
    ],
    4,
    "AIPMT 2015 · Energy",
    "[[IMG:/assets/pyq-diagrams/physics/diag_543baa9e370b.webp]]\n\nWhen ball collides with the ground it loses\nits 50% of energy\n\n$\\frac{K.{E}_{f}}{K.{E}_{i}}=\\frac{1}{2}\\Rightarrow\\frac{\\frac{1}{2}m{V}_{f}^2}{\\frac{1}{2}m{V}_{i}^2}=\\frac{1}{2}$\n\n$\\Rightarrow\\frac{{V}_{f}}{{V}_{i}}=\\frac{1}{\\sqrt{2}}$\n\n$\\Rightarrow\\frac{\\sqrt{2gh}}{\\sqrt{{V}_0^2+2gh}}=\\frac{1}{\\sqrt{2}}$\n\nor $4gh={V}_0^2+2gh$\n\n$\\therefore$ V[[SUB:0]] = 20 ms[[SUP:–1]]"
  ],
  [
    "A particle of mass m is driven by a machine that delivers a constant power k watts. If the particle starts from rest the force on the particle at time t is",
    [
      "$\\sqrt{2mk}{t}^{-1/2}$",
      "$\\frac{1}{2}\\sqrt{mk}{t}^{-1/2}$",
      "$\\sqrt{\\frac{mk}{2}}{t}^{-1/2}$",
      "$\\sqrt{mk}{t}^{-1/2}$"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Power",
    "As we know power P = $\\frac{dw}{dt}$\n\n$\\Rightarrow w=Pt=\\frac{1}{2}m{V}^2$\n\nSo, $v=\\sqrt{\\frac{2Pt}{m}}$\n\nHence, acceleration $a=\\frac{dV}{dt}=\\sqrt{\\frac{2P}{m}}.\\frac{1}{2\\sqrt{t}}$\n\nTherefore, force on the particle at time ‘t’\n\n$=ma=\\sqrt{\\frac{2K{m}^2}{m}}.\\frac{1}{2\\sqrt{t}}=\\sqrt{\\frac{Km}{2t}}=\\sqrt{\\frac{mK}{2}}{t}^{-1/2}$"
  ],
  [
    "A block of mass 10 kg, moving in x direction with a constant speed of 10 m s[[SUP:$-$1]], is subjected to a retarding force F = 0.1x J/m during its travel from x = 20 m to 30 m. Its final KE will be",
    [
      "275 J",
      "250 J",
      "475 J",
      "450 J"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Energy",
    "Here, m = 10 kg, v[[SUB:i]]\n= 10 ms[[SUP:–1]]\n\nInitial kinetic energy of the block is\n\n${K}_{i}=\\frac{1}{2}m{v}_{i}^2=\\frac{1}{2}\\times(10kg)\\times{(10m{s}^{-1})}^2=500J$\n\nWork done by retarding force\n\n$W={\\int}_{{x}_1}^{{x}_2}{{F}_{r}dx={\\int}_{20}^{30}-0.1xdx=-0.1[\\frac{{x}^2}{2}]}_{20}^{30}$\n\n$=-0.1[\\frac{900-400}{2}]=-25J$\n\nAccording to work-energy theorem,\n\nW = K[[SUB:f]]\n– K[[SUB:i]]\n\nK[[SUB:f]]\n= W + K[[SUB:i]]\n= – 25 J + 500 J = 475 J"
  ],
  [
    "Two similar springs P and Q have spring constants K[[SUB:P]] and K[[SUB:Q]], such that K[[SUB:P]] > K[[SUB:Q]]. They are stretched first by the same amount (case a), then by the same force (case b). The work done by the springs W[[SUB:P]] and W[[SUB:Q]] are related as, in case (a) and case (b) respectively",
    [
      "W[[SUB:P]] > W[[SUB:Q]]; W[[SUB:Q]] > W[[SUB:P]]",
      "W[[SUB:P]] < W[[SUB:Q]]; W[[SUB:Q]] < W[[SUB:P]]",
      "W[[SUB:P]] = W[[SUB:Q]]; W[[SUB:P]] > W[[SUB:Q]]",
      "W[[SUB:P]] = W[[SUB:Q]]; W[[SUB:P]] = W[[SUB:Q]]"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Work",
    "Here, K[[SUB:P]]\n> K[[SUB:Q]]\n\nCase (a) : Elongation (x) in each spring is same.\n\n${W}_{P}=\\frac{1}{2}{K}_{P}{x}^2,{W}_{Q}=\\frac{1}{2}{K}_{Q}{x}^2$\n\n$\\therefore{W}_{P}>{W}_{Q}$\n\nCase (b) : Force of elongation is same.\n\nSo, ${x}_1=\\frac{F}{{K}_{P}}$ and ${x}_2=\\frac{F}{{K}_{Q}}$\n\n${W}_{P}=\\frac{1}{2}{K}_{P}{x}_1^2=\\frac{1}{2}\\frac{{F}^2}{{K}_{P}}$\n\n${W}_{Q}=\\frac{1}{2}{K}_{Q}{x}_2^2=\\frac{1}{2}\\frac{{F}^2}{{K}_{Q}}$\n\n$\\therefore{W}_{P}<{W}_{Q}$"
  ],
  [
    "A particle with total energy E is moving in a potential energy region U(x). Motion of the particle is restricted to the region when",
    [
      "U(x) < E",
      "U(x) = 0",
      "U(x) $\\le$ E",
      "U(x) > E"
    ],
    3,
    "NEET 2013 (Karnataka) · Energy",
    "As the particle is moving in a potential\nenergy region.\n\n$\\therefore$ Kinetic energy $\\ge$ 0\n\nAnd, total energy E = K.E. + P.E.\n\n$\\Rightarrow$ U(x) $\\le$ E"
  ],
  [
    "One coolie takes 1 minute to raise a suitcase through a height of 2 m but the second coolie takes 30 s to raise the same suitcase to the same height. The powers of two coolies are in the ratio",
    [
      "1 : 3",
      "2 : 1",
      "3 : 1",
      "1 : 2"
    ],
    4,
    "NEET 2013 (Karnataka) · Power",
    "Power, $(p)=\\frac{Workdone}{Timetaken}$\n\nHere work done (= mgh) is same in both cases.\n\n$\\therefore\\frac{{P}_1}{{P}_2}=\\frac{{t}_2}{{t}_1}=\\frac{30s}{1\\min}=\\frac{30s}{60s}=\\frac{1}{2}$"
  ],
  [
    "A uniform force of $(3\\hat{i}+\\hat{j})$ newton acts on a particle of mass 2 kg. Hence the particle is displaced from position $(2\\hat{i}+\\hat{k})$ metre to position $(4\\hat{i}+3\\hat{j}-\\hat{k})$ metre. The work done by the force on the particle is",
    [
      "13 J",
      "15 J",
      "9 J",
      "6 J"
    ],
    3,
    "NEET 2013 · Work",
    "Here, $\\overrightarrow{F}=(3\\hat{i}+\\hat{j})N$\n\nInitial position, $\\overrightarrow{{r}_1}=(2\\hat{i}+\\hat{k})m$\n\nFinal position, $\\overrightarrow{{r}_2}=(4\\hat{i}+3\\hat{j}-\\hat{k})m$\n\nDisplacement, $\\overrightarrow{r}=\\overrightarrow{{r}_2}-\\overrightarrow{{r}_1}$\n\n$\\overrightarrow{r}=(4\\hat{i}+3\\hat{j}-\\hat{k})m-(2\\hat{i}+\\hat{k})m=2\\hat{i}+3\\hat{j}-2\\hat{k}m$\n\nWork done, $W=\\overrightarrow{F}.\\overrightarrow{r}=(3\\hat{i}+\\hat{j}).(2\\hat{i}+3\\hat{j}-2\\hat{k})=6+3=9J$"
  ],
  [
    "A car of mass m starts from rest and accelerates so that the instantaneous power delivered to the car has a constant magnitude P[[SUB:0]]. The instantaneous velocity of this car is proportional to",
    [
      "t[[SUP:2]]P[[SUB:0]]",
      "t[[SUP:1/2]]",
      "t[[SUP:$-$1/2]]",
      "$\\frac{t}{\\sqrt{m}}$"
    ],
    2,
    "AIPMT 2012 Mains · Power",
    "Constant power of car P[[SUB:0]] = F.V = ma.v\n\n${P}_0=m\\frac{dv}{dt}.v$\n\nP[[SUB:0]]dt = mvdv Integrating\n\n${P}_0.t=\\frac{m{v}^2}{2}$\n\n$v=\\sqrt{\\frac{2{P}_0t}{m}}$\n\n$\\because$ P[[SUB:0]] , m and 2 are constant\n\n$\\therefore$ $v\\propto\\sqrt{t}$"
  ],
  [
    "The potential energy of a particle in a force field is $U=\\frac{A}{{r}^2}-\\frac{B}{r}$ where A and B are positive constants and r is the distance of particle from the centre of the field. For stable equilibrium, the distance of the particle is",
    [
      "$\\frac{B}{2A}$",
      "$\\frac{2A}{B}$",
      "$\\frac{A}{B}$",
      "$\\frac{B}{A}$"
    ],
    2,
    "AIPMT 2012 Prelims · Energy",
    "Here, $U=\\frac{A}{{r}^2}-\\frac{B}{r}$\n\nFor equilibrium, $\\frac{dU}{dr}=0$\n\n$\\therefore-\\frac{2A}{{r}^3}+\\frac{B}{{r}^2}=0$\n\n$\\Rightarrow\\frac{2A}{{r}^3}=\\frac{B}{{r}^2}\\Rightarrow r=\\frac{2A}{B}$\n\nFor stable equilibrium, $\\frac{{d}^2U}{d{r}^2}>0$\n\n$\\frac{{d}^2U}{d{r}^2}=\\frac{6A}{{r}^4}-\\frac{2B}{{r}^3}$\n\n${\\frac{{d}^2U}{d{r}^2}|}_{r=(2A/B)}=\\frac{6A{B}^4}{16{A}^4}-\\frac{2{B}^4}{8{A}^3}=\\frac{{B}^4}{8{A}^3}>0$\n\nSo for stable equilibrium, the distance of the particle\nis $\\frac{2A}{B}$."
  ],
  [
    "The potential energy of a system increases if work is done",
    [
      "upon the system by a nonconservative force",
      "by the system against a conservative force.",
      "by the system against a nonconservative force.",
      "upon the system by a conservative force."
    ],
    2,
    "AIPMT 2011 Prelims · Energy",
    "The change in potential energy $\\Delta U$ of a system associated with an internal conservative force is defined as the negative of the work done by the conservative force ${W}_{\\text{c}}$:\n\n$\\Delta U=-{W}_{\\text{c}}$\n\nThe work done against a conservative force is equal and opposite to the work done by the conservative force, so ${W}_{\\text{against}}=-{W}_{\\text{c}}=\\Delta U$.\n\nTherefore, the potential energy of the system increases ($\\Delta U>0$) when work is done by the system against a conservative force.\n\nHence, the correct option is (B)."
  ],
  [
    "A body projected vertically from the earth reaches a height equal to earth's radius before returning to the earth. The power exerted by the gravitational force is greatest",
    [
      "at the highest position of the body",
      "at the instant just before the body hits the earth.",
      "it remains constant all through.",
      "at the instant just after the body is projected."
    ],
    2,
    "AIPMT 2011 Prelims · Power",
    "Power, P = $\\overrightarrow{F}.\\overrightarrow{v}=Fv\\cos\\theta$\n\nJust before hitting the earth $\\theta$ = 0°. Hence, the power\nexerted by the gravitational force is greatest at the\ninstant just before the body hits the earth."
  ],
  [
    "Force F on a particle moving in a straight line varies with distance d as shown in figure.\n\nThe work done on the particle during its displacement of 12 m is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2011-prelims_q132_1.webp]]",
    [
      "18 J",
      "21 J",
      "26 J",
      "13 J"
    ],
    4,
    "AIPMT 2011 Prelims · Work",
    "[[IMG:/assets/pyq-diagrams/physics/diag_56852620e8bb.webp]]\n\nWork done = Area under (F-d) graph\n\n= Area of rectangle ABCD + Area of triangle DCE\n\n= $2\\times(7-3)+\\frac{1}{2}\\times 2\\times(12-7)=8+5=13J$"
  ],
  [
    "A particle of mass M, starting from rest, undergoes uniform acceleration. If the speed acquired in time T is V, the power delivered to the particle is",
    [
      "$\\frac{M{V}^2}{T}$",
      "$\\frac{1}{2}\\frac{M{V}^2}{{T}^2}$",
      "$\\frac{M{V}^2}{{T}^2}$",
      "$\\frac{1}{2}\\frac{M{V}^2}{T}$"
    ],
    4,
    "AIPMT 2010 Mains · Power",
    "Power delivered in time T is\n\nP = F·V = MaV\n\nor $P=MV\\frac{dV}{dT}\\Rightarrow PdT=MVdV$\n\n$\\Rightarrow PT=\\frac{M{V}^2}{2}$ or $P=\\frac{1}{2}\\frac{M{V}^2}{T}$"
  ],
  [
    "An engine pumps water through a hose pipe. Water passes through the pipe and leaves it with a velocity of 2 m/s. The mass per unit length of water in the pipe is 100 kg/m. What is the power of the engine?",
    [
      "400 W",
      "200 W",
      "100 W",
      "800 W"
    ],
    4,
    "AIPMT 2010 Prelims · Power",
    "Here,\n\nMass per unit length of water, $\\mu$ = 100 kg/m\n\nVelocity of water, v = 2 m/s\n\nPower of the engine, P = $\\mu$v[[SUP:3]] = (100 kg/m) (2 m/s)[[SUP:3]]\n\n= 800 W"
  ],
  [
    "A block of mass M is attached to the lower end of a vertical spring. The spring is hung from a ceiling and has force constant value k. The mass is released from rest with the spring initially unstretched. The maximum extension produced in the length of the spring will be",
    [
      "2Mg/k",
      "4Mg/k",
      "Mg/2k",
      "Mg/k"
    ],
    1,
    "AIPMT 2009 · Energy",
    "When the mass attached to a spring fixed\nat the other end is allowed to fall suddenly, it\nextends the spring by x. Potential energy lost by\nthe mass is gained by the spring.\n\n$Mgx=\\frac{1}{2}k{x}^2\\Rightarrow x=\\frac{2Mg}{k}$"
  ],
  [
    "A body of mass 1 kg is thrown upwards with a velocity 20 m/s. It momentarily comes to rest after attaining a height of 18 m. How much energy is lost due to air friction? (g = 10 m/s[[SUP:2]])",
    [
      "30 J",
      "40 J",
      "10 J",
      "20 J"
    ],
    4,
    "AIPMT 2009 · Energy",
    "Initial velocity u = 20 m/s; m = 1 kg\n\nKinetic energy = maximum potential energy\n\nInitial kinetic energy = $\\frac{1}{2}\\times 1\\times{20}^2=200J$\n\nMgh (max) = 200 J\n\n$\\therefore$ h = 20 m\n\nThe height travelled by the body, h' = 18 m\n\n$\\therefore$ Loss of energy due to air friction = mgh – mgh'\n\n$\\Rightarrow$ Energy lost = 200 J – 1 × 10 × 18 J = 20 J."
  ],
  [
    "An engine pumps water continuously through a hose. Water leaves the hose with a velocity v and m is the mass per unit length of the water jet. What is the rate at which kinetic energy is imparted to water?",
    [
      "mv[[SUP:3]]",
      "$\\frac{1}{2}m{v}^2$",
      "$\\frac{1}{2}{m}^2{v}^2$",
      "$\\frac{1}{2}m{v}^3$"
    ],
    4,
    "AIPMT 2009 · Energy",
    "Let m be the mass per unit length, so the rate\nof mass leaving the hose per sec = mv\n\nRate of kinetic energy K.E = $\\frac{1}{2}(mv){v}^2=\\frac{1}{2}m{v}^3$"
  ],
  [
    "Water falls from a height of 60 m at the rate of 15 kg/s to operate a turbine. The losses due to frictional forces are 10% of energy. How much power is generated by the turbine ? (g = 10 m/s[[SUP:2]])",
    [
      "12.3 kW",
      "7.0 kW",
      "8.1 kW",
      "10.2 kW"
    ],
    3,
    "AIPMT 2008 · Power",
    "It is seen that input power to turbine will be\nthe potential energy due to water falling in a second\nwhich is equal to\n\nmgh = 15×10×60\n\n= 9000 watt\n\nNow power generated by turbine is 10% less than\nabove value equal to\n\n(9000 – 900) watt = 8100 watt\n\n= 8.1 kW"
  ],
  [
    "A vertical spring with force constant k is fixed on a table. A ball of mass m at a height h above the free upper end of the spring falls vertically on the spring so that the spring is compressed by a distance d. The net work done in the process is",
    [
      "mg(h + d) $-$ $\\frac{1}{2}$kd[[SUP:2]]",
      "mg(h $-$ d) $-$ $\\frac{1}{2}$kd[[SUP:2]]",
      "mg(h $-$ d) + $\\frac{1}{2}$kd[[SUP:2]]",
      "mg(h + d) + $\\frac{1}{2}$kd[[SUP:2]]"
    ],
    1,
    "AIPMT 2007 · Energy",
    "As seen, gravitational potential energy of the\nball gets converted into elastic potential energy of\nthe spring.\n\n$mg(h+d)=\\frac{1}{2}k{d}^2$\n\nW[[SUB:net]] = work done by gravity + work done by spring\n\n$\\Rightarrow$ W[[SUB:net]] = mg(h + d) - $\\frac{1}{2}k{d}^2$"
  ],
  [
    "300 J of work is done in sliding a 2 kg block up an inclined plane of height 10 m. Work done against friction is (Take g = 10 m/s[[SUP:2]])",
    [
      "1000 J",
      "200 J",
      "100 J",
      "zero"
    ],
    3,
    "AIPMT 2006 · Work",
    "Loss in potential energy = mgh\n\n= 2 × 10 × 10 = 200 J.\n\nGain in kinetic energy = work done = 300 J\n\n$\\therefore$ Work done against friction = 300 – 200 = 100 J"
  ],
  [
    "The potential energy of a long spring when stretched by 2 cm is U. If the spring is stretched by 8 cm the potential energy stored in it is",
    [
      "U/4",
      "4U",
      "8U",
      "16U"
    ],
    4,
    "AIPMT 2006 · Energy",
    "Potential energy of a spring\n\n= $\\frac{1}{2}$ $\\times$ force constant $\\times$ (extension)[[SUP:2]]\n\n$\\therefore$ Potential energy $\\propto$ (extension)[[SUP:2]]\n\nor, $\\frac{{U}_1}{{U}_2}={(\\frac{{x}_1}{{x}_2})}^2$ or, $\\frac{{U}_1}{{U}_2}={(\\frac{2}{8})}^2$\n\n$\\Rightarrow\\frac{{U}_1}{{U}_2}=\\frac{1}{16}$\n\n$\\Rightarrow{U}_2=16{U}_1=16U(\\because{U}_1=U)$"
  ],
  [
    "A body of mass 3 kg is under a constant force which causes a displacement s in metres in it, given by the relation s = $\\frac{1}{3}$t[[SUP:2]], where t is in seconds. Work done by the force in 2 seconds is",
    [
      "$\\frac{19}{5}J$",
      "$\\frac{5}{19}J$",
      "$\\frac{3}{8}J$",
      "$\\frac{8}{3}J$"
    ],
    4,
    "AIPMT 2006 · Work",
    "Acceleration = d[[SUP:2]]s/dt[[SUP:2]]\n\n= 2/3 m/s[[SUP:2]]\n\nNow force acting on body = mass × acceleration\n\nF = 3 × (2/3) = 2 Newton\n\nHence displacement in 2 secs\n\n= (1/3) × 2 × 2 = 4/3 m\n\nFinally, work done = 2 × 4/3 = 8/3 J"
  ],
  [
    "A force F acting\n\non an object varies with distance x as shown here. The force is in N and x in m. The work done by the force in moving the object from x = 0 to x = 6 m is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2005_q139_1.webp]]",
    [
      "18.0 J",
      "13.5 J",
      "9.0 J",
      "4.5 J"
    ],
    2,
    "AIPMT 2005 · Work",
    "[[IMG:/assets/pyq-diagrams/physics/diag_ecbca0ce99b6.webp]]\n\nWork done = area under F-x graph\n\n= area of trapezium OABC\n\n= $\\frac{1}{2}(3+6)(3)=13.5J$"
  ],
  [
    "A particle of mass m[[SUB:1]] is moving with a velocity v[[SUB:1]] and another particle of mass m[[SUB:2]] is moving with a velocity v[[SUB:2]]. Both of them have the same momentum but their different kinetic energies are E[[SUB:1]] and E[[SUB:2]] respectively. If m[[SUB:1]] > m[[SUB:2]] then :",
    [
      "E[[SUB:1]] < E[[SUB:2]]",
      "$\\frac{{E}_1}{{E}_2}=\\frac{{m}_1}{{m}_2}$",
      "E[[SUB:1]] > E[[SUB:2]]",
      "E[[SUB:1]] = E[[SUB:2]]"
    ],
    1,
    "AIPMT 2004 · Energy",
    "Kinetic energy = $\\frac{{p}^2}{2m}$\n\n$\\frac{{E}_1}{{E}_2}=\\frac{{p}_1^2/2{m}_1}{{p}_2^2/2{m}_2}\\Rightarrow\\frac{{E}_1}{{E}_2}=\\frac{{m}_2}{{m}_1}$ as m[[SUB:1]]\n> m[[SUB:2]]\n\n$\\therefore$ E[[SUB:1]] < E[[SUB:2]]"
  ],
  [
    "A ball of mass 2 kg and another of mass 4 kg are dropped together from a 60 feet tall building. After a fall of 30 feet each towards earth, their respective kinetic energies will be in the ratio of",
    [
      "$\\sqrt{2}$ : 1",
      "1 : 4",
      "1 : 2",
      "1 : $\\sqrt{2}$"
    ],
    3,
    "AIPMT 2004 · Energy",
    "From the question, as height is same for both\nballs, so their velocities on reaching the ground will\nbe same.\n\nHence in such case kinetic energy ∝ mass\n\nSo, $\\frac{K.{E}_1}{K.{E}_2}=\\frac{{m}_1}{{m}_2}=\\frac{1}{2}$"
  ],
  [
    "A mass of 0.5 kg moving with a speed of 1.5 m/s on horizontal smooth surface, collides with a nearly weightless spring of force constant k = 50 N/m. The maximum compression of the spring would be\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2004_q137_1.webp]]",
    [
      "0.15 m",
      "0.12 m",
      "1.5 m",
      "0.5 m"
    ],
    1,
    "AIPMT 2004 · Energy",
    "It is observed that if mass collides with spring\nin such case, spring will be compressed, so kinetic\nenergy of mass will be equal to that of spring's\npotential energy.\n\nFurther, if y is the compression, then\n\n$\\frac{1}{2}m{v}^2=\\frac{1}{2}k{y}^2$\n\n$\\Rightarrow\\frac{1}{2}(0.5){(1.5)}^2=\\frac{1}{2}(50){y}^2$\n\n$\\therefore$ y = 0.15 m"
  ],
  [
    "A particle moves along a circle of radius $(\\frac{20}{\\pi})$ m with constant tangential acceleration. If the velocity of the particle is 80 m/s at the end of the second revolution after motion has begun, the tangential acceleration is",
    [
      "40 m/s[[SUP:2]]",
      "640$\\pi$ m/s[[SUP:2]]",
      "160$\\pi$ m/s[[SUP:2]]",
      "40$\\pi$ m/s[[SUP:2]]"
    ],
    1,
    "AIPMT 2003 · Energy",
    "Radius $r=\\frac{20}{\\pi}$ m. Distance covered in two revolutions, $s=2\\times 2\\pi r=2\\times 2\\pi\\times\\frac{20}{\\pi}=80$ m\n\nTangential acceleration is constant, so ${v}^2={u}^2+2{a}_{t}s$\n\n${80}^2=0+2\\times{a}_{t}\\times 80$\n\n$\\therefore{a}_{t}=40$ m/s[[SUP:2]]"
  ],
  [
    "When a long spring is stretched by 2 cm, its potential energy is U. If the spring is stretched by 10 cm, the potential energy stored in it will be",
    [
      "U/5",
      "5U",
      "10U",
      "25U"
    ],
    4,
    "AIPMT 2003 · Energy",
    "If k be the spring constant, then\n\n$U=\\frac{1}{2}\\times k\\times{(2)}^2=2k$\n\n${U}_{final}=\\frac{1}{2}\\times k\\times{(10)}^2=50k$\n\n$\\Rightarrow\\frac{U}{{U}_{final}}=\\frac{2k}{50k}=\\frac{1}{25}$\n\n$\\Rightarrow{U}_{final}=25U$"
  ],
  [
    "A child is sitting on a swing. Its minimum and maximum heights from the ground 0.75 m and 2 m respectively, its maximum speed will be",
    [
      "10 m/s",
      "5 m/s",
      "8 m/s",
      "15 m/s"
    ],
    2,
    "AIPMT 2001 · Energy",
    "Drop in P.E. = maximum K.E.\n\nmg(2 – 0.75) = $\\frac{1}{2}$mv[[SUP:2]]\n\n$\\Rightarrow$ v = $\\sqrt{2g(1.25)}=5m/s$"
  ],
  [
    "Two springs A and B having spring constant K[[SUB:A]] and K[[SUB:B]] (K[[SUB:A]] = 2K[[SUB:B]]) are stretched by applying force of equal magnitude. If energy stored in spring A is E[[SUB:A]] then energy stored in B will be",
    [
      "2E[[SUB:A]]",
      "E[[SUB:A]]/4",
      "E[[SUB:A]]/2",
      "4E[[SUB:A]]"
    ],
    1,
    "AIPMT 2001 · Energy",
    "Energy = $\\frac{1}{2}K{x}^2=\\frac{1}{2}\\frac{{F}^2}{K}$\n\n$\\frac{{K}_{A}}{{K}_{B}}=2$\n\n$\\therefore$ $\\frac{{E}_{A}}{{E}_{B}}=\\frac{1}{2}\\Rightarrow{E}_{B}=2{E}_{A}$"
  ],
  [
    "A particle is projected making an angle of 45[[SUP:o]] with horizontal having kinetic energy K. The kinetic energy at highest point will be",
    [
      "$\\frac{K}{\\sqrt{2}}$",
      "$\\frac{K}{2}$",
      "2K",
      "K"
    ],
    2,
    "AIPMT 2001 · Energy",
    "Kinetic energy of the ball = K and angle\nof projection ($\\theta$) = 45[[SUP:o]]\n\nVelocity of the ball at the highest point = v cos $\\theta$\n\n$=v\\cos{45}^{o}=\\frac{v}{\\sqrt{2}}$\n\nTherefore kinetic energy of the ball\n\n$\\Rightarrow$ $\\frac{1}{2}m\\times(\\frac{v}{\\sqrt{2}})=\\frac{1}{4}m{v}^2=\\frac{K}{2}$"
  ],
  [
    "If $\\overrightarrow{F}=(60\\hat{i}+15\\hat{j}-3\\hat{k})$ N and $\\overrightarrow{v}=(2\\hat{i}-4\\hat{j}+5\\hat{k})$ m/s, then instantaneous power is",
    [
      "195 watt",
      "45 watt",
      "75 watt",
      "100 watt."
    ],
    2,
    "AIPMT 2000 · Power",
    "P = $\\overrightarrow{F}.\\overrightarrow{v}=(60\\hat{i}+15\\hat{j}-3\\hat{k}).(2\\hat{i}-4\\hat{j}+5\\hat{k})$\n\n= 120 – 60 – 15 = 45 watts."
  ],
  [
    "A mass of 1 kg is thrown up with a velocity of 100 m/s. After 5 seconds, it explodes into two parts. One part of mass 400 g comes down with a velocity 25 m/s. The velocity of other part is (Take g = 10 ms[[SUP:$-$2]])",
    [
      "40 m/s",
      "50 m/s",
      "100 m/s",
      "60 m/s"
    ],
    3,
    "AIPMT 2000 · Energy",
    "Velocity after 5 sec,\n\nv = u – gt\n= 100 – 10 × 5 = 50 m/s\n\nBy conservation of momentum\n\n1 × 50 = 0.4 × (–25) + 0.6 × v'\n\n60 = 0.6 × v' $\\Rightarrow$ v' = 100 m/s upwards"
  ],
  [
    "Two bodies with kinetic energies in the ratio $4:1$ are moving with equal linear momentum. The ratio of their masses is",
    [
      "$1:2$",
      "$1:1$",
      "$4:1$",
      "$1:4$"
    ],
    4,
    "AIPMT 1999 · Energy",
    "Kinetic energy in terms of momentum: $K=\\frac{{p}^2}{2m}$.\n\nFor equal $p$: $m\\propto\\frac{1}{K}$.\n\n$\\frac{{m}_1}{{m}_2}=\\frac{{K}_2}{{K}_1}=\\frac{1}{4}$, i.e. ${m}_1:{m}_2=1:4$"
  ],
  [
    "A force acts on a $3.0\\ \\mathrm{g}$ particle in such a way that the position of the particle as a function of time is given by $x=3t-4{t}^2+{t}^3$, where $x$ is in metre and $t$ in second. The work done during the first $4\\ \\mathrm{s}$ is",
    [
      "$570\\ \\mathrm{mJ}$",
      "$450\\ \\mathrm{mJ}$",
      "$490\\ \\mathrm{mJ}$",
      "$528\\ \\mathrm{mJ}$"
    ],
    4,
    "AIPMT 1998 · Work",
    "Velocity: $v=\\frac{dx}{dt}=3-8t+3{t}^2$.\n\nAt $t=0$: ${v}_1=3\\ \\mathrm{m}/\\mathrm{s}$; at $t=4\\ \\mathrm{s}$: ${v}_2=3-32+48=19\\ \\mathrm{m}/\\mathrm{s}$.\n\nBy the work-energy theorem, $W=\\frac{1}{2}m({v}_2^2-{v}_1^2)$.\n\n$W=\\frac{1}{2}\\times 3\\times{10}^{-3}\\times(361-9)=1.5\\times{10}^{-3}\\times 352=0.528\\ \\mathrm{J}=528\\ \\mathrm{mJ}$"
  ],
  [
    "A particle is projected making an angle of ${45}^{\\circ}$ with horizontal having kinetic energy $K$. The kinetic energy at highest point will be",
    [
      "$\\frac{K}{\\sqrt{2}}$",
      "$\\frac{K}{2}$",
      "$2K$",
      "$K$"
    ],
    2,
    "AIPMT 1997 · Energy",
    "At the highest point only the horizontal component of velocity remains: $v=u\\cos{45}^{\\circ}=\\frac{u}{\\sqrt{2}}$.\n\n$K'=\\frac{1}{2}m{(\\frac{u}{\\sqrt{2}})}^2=\\frac{1}{2}(\\frac{1}{2}m{u}^2)=\\frac{K}{2}$."
  ],
  [
    "Two bodies of masses $m$ and $4m$ are moving with equal kinetic energies. The ratio of their linear momenta is",
    [
      "$1:2$",
      "$1:4$",
      "$4:1$",
      "$1:1$"
    ],
    1,
    "AIPMT 1997 · Energy",
    "$p=\\sqrt{2mK}$, so for equal $K$, $p\\propto\\sqrt{m}$.\n\n$\\frac{{p}_1}{{p}_2}=\\sqrt{\\frac{m}{4m}}=\\frac{1}{2}$, i.e. $1:2$."
  ],
  [
    "A body moves a distance of $10\\ \\mathrm{m}$ along a straight line under the action of a $5\\ \\mathrm{N}$ force. If the work done is $25\\ \\mathrm{J}$, then angle between the force and direction of motion of the body is",
    [
      "${60}^{\\circ}$",
      "${75}^{\\circ}$",
      "${30}^{\\circ}$",
      "${45}^{\\circ}$"
    ],
    1,
    "AIPMT 1997 · Work",
    "$W=Fs\\cos\\theta\\Rightarrow 25=5\\times 10\\times\\cos\\theta$.\n\n$\\cos\\theta=\\frac{1}{2}\\Rightarrow\\theta={60}^{\\circ}$."
  ],
  [
    "The potential energy between two atoms, in a molecule, is given by $U(x)=\\frac{a}{{x}^{12}}-\\frac{b}{{x}^6}$ where $a$ and $b$ are positive constants and $x$ is the distance between the atoms. The atom is in stable equilibrium, when",
    [
      "$x={(\\frac{2a}{b})}^{1/6}$",
      "$x={(\\frac{11a}{5b})}^{1/6}$",
      "$x=0$",
      "$x={(\\frac{a}{2b})}^{1/6}$"
    ],
    1,
    "AIPMT 1995 · Energy",
    "At equilibrium $F=-\\frac{dU}{dx}=0$.\n\n$\\frac{dU}{dx}=-\\frac{12a}{{x}^{13}}+\\frac{6b}{{x}^7}=0\\Rightarrow{x}^6=\\frac{2a}{b}$.\n\nThere $\\frac{{d}^2U}{d{x}^2}=\\frac{156a}{{x}^{14}}-\\frac{42b}{{x}^8}=\\frac{78b-42b}{{x}^8}=\\frac{36b}{{x}^8}>0$, so $U$ is a minimum and the equilibrium is stable.\n\n$x={(\\frac{2a}{b})}^{1/6}$."
  ],
  [
    "A body, constrained to move in $y$-direction, is subjected to a force given by $\\vec{F}=(-2\\hat{i}+15\\hat{j}+6\\hat{k})\\ \\mathrm{N}$. The work done by this force in moving the body through a distance of $10\\hat{j}\\ \\mathrm{m}$ along $y$-axis, is",
    [
      "$150\\ \\mathrm{J}$",
      "$20\\ \\mathrm{J}$",
      "$190\\ \\mathrm{J}$",
      "$160\\ \\mathrm{J}$"
    ],
    1,
    "AIPMT 1994 · Work",
    "$W=\\vec{F}\\cdot\\vec{s}=(-2\\hat{i}+15\\hat{j}+6\\hat{k})\\cdot(10\\hat{j})$.\n\nOnly the $y$-component does work: $W=15\\times 10=150\\ \\mathrm{J}$."
  ],
  [
    "The kinetic energy acquired by a mass $m$ in travelling distance $d$, starting from rest, under the action of a constant force is directly proportional to",
    [
      "$m$",
      "${m}^0$",
      "$\\sqrt{m}$",
      "$1/\\sqrt{m}$"
    ],
    2,
    "AIPMT 1994 · Energy",
    "By the work–energy theorem, kinetic energy gained = work done $=Fd$.\n\nFor a given $F$ and $d$ it does not depend on $m$: $K\\propto{m}^0$."
  ],
  [
    "A position dependent force, $F=(7-2x+3{x}^2)\\ \\mathrm{N}$ acts on a small body of mass $2\\ \\mathrm{kg}$ and displaces it from $x=0$ to $x=5\\ \\mathrm{m}$. The work done in joule is",
    [
      "135",
      "270",
      "35",
      "70"
    ],
    1,
    "AIPMT 1994 · Work",
    "$W={\\int}_0^5(7-2x+3{x}^2)dx={[7x-{x}^2+{x}^3]}_0^5$.\n\n$W=35-25+125=135\\ \\mathrm{J}$ (the mass is not needed)."
  ],
  [
    "When a body moves with a constant speed along a circle",
    [
      "no work is done on it",
      "no acceleration is produced in it",
      "its velocity remains constant",
      "no force acts on it"
    ],
    1,
    "AIPMT 1994 · Work",
    "The centripetal force is always perpendicular to the velocity, so it does no work and the kinetic energy stays constant.\n\nThe direction of velocity keeps changing, so the velocity is not constant: there is a centripetal acceleration ${v}^2/r$ and a net force towards the centre."
  ],
  [
    "Two masses of $1\\ \\mathrm{g}$ and $9\\ \\mathrm{g}$ are moving with equal kinetic energies. The ratio of the magnitudes of their respective linear momenta is",
    [
      "$1:9$",
      "$9:1$",
      "$1:3$",
      "$3:1$"
    ],
    3,
    "AIPMT 1993 · Energy",
    "$p=\\sqrt{2mK}$, so for equal $K$, $p\\propto\\sqrt{m}$.\n\n$\\frac{{p}_1}{{p}_2}=\\sqrt{\\frac{1}{9}}=\\frac{1}{3}$, i.e. $1:3$."
  ],
  [
    "A position dependent force, $F=(7-2x+3{x}^2)\\ \\mathrm{N}$ acts on a small body of mass $2\\ \\mathrm{kg}$ and displaces it from $x=0$ to $x=5\\ \\mathrm{m}$. The work done in joule is",
    [
      "135",
      "270",
      "35",
      "70"
    ],
    1,
    "AIPMT 1992 · Work",
    "$W={\\int}_0^5(7-2x+3{x}^2)dx={[7x-{x}^2+{x}^3]}_0^5$.\n\n$W=35-25+125=135\\ \\mathrm{J}$ (the mass is not needed)."
  ],
  [
    "How much water a pump of $2\\ \\mathrm{kW}$ can raise in one minute to a height of $10\\ \\mathrm{m}$? (take $g=10\\ \\mathrm{m}/{\\mathrm{s}}^2$)",
    [
      "1000 litres",
      "1200 litres",
      "100 litres",
      "2000 litres"
    ],
    2,
    "AIPMT 1990 · Power",
    "Work done by the pump in time $t$: $Pt=mgh$.\n\n$m=\\frac{Pt}{gh}=\\frac{2000\\times 60}{10\\times 10}=1200\\ \\mathrm{kg}$.\n\n$1\\ \\mathrm{kg}$ of water has a volume of 1 litre, so the pump raises 1200 litres."
  ],
  [
    "Two bodies of masses $m$ and $4m$ are moving with equal kinetic energies. The ratio of their linear momenta is",
    [
      "$1:2$",
      "$1:4$",
      "$4:1$",
      "$1:1$"
    ],
    1,
    "AIPMT 1989 · Energy",
    "$p=\\sqrt{2mK}$, so for equal $K$, $p\\propto\\sqrt{m}$.\n\n$\\frac{{p}_1}{{p}_2}=\\sqrt{\\frac{m}{4m}}=\\frac{1}{2}$, i.e. $1:2$."
  ],
  [
    "A bullet of mass $10\\ \\mathrm{g}$ leaves a rifle at an initial velocity of $1000\\ \\mathrm{m}/\\mathrm{s}$ and strikes the earth at the same level with a velocity of $500\\ \\mathrm{m}/\\mathrm{s}$. The work done in joule overcoming the resistance of air will be",
    [
      "375",
      "3750",
      "5000",
      "500"
    ],
    2,
    "AIPMT 1989 · Work",
    "The bullet lands at the same level, so gravity does no net work.\n\nWork done against air resistance = loss of kinetic energy $=\\frac{1}{2}m({u}^2-{v}^2)$.\n\n$=\\frac{1}{2}\\times 0.01\\times({10}^6-2.5\\times{10}^5)=0.005\\times 7.5\\times{10}^5=3750\\ \\mathrm{J}$."
  ]
];

export const phy05Pyqs: Question[] = buildChapterPyqs('phy-ch5', RAW_PYQS);
