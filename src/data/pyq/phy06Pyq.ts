import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Bob $B$ of mass $m$ at rest is hanging vertically from the ceiling via a massless string of length 10 m , as shown in the figure. Point mass $A$ of mass $m$ travelling horizontally with speed $10{\\ \\mathrm{ms}}^{-1}$ hits bob $B$ elastically. The bob $B$ rises $h$ meter after the collision. Taking the acceleration due to gravity $g=10{\\ \\mathrm{ms}}^{-2}$ and neglecting the size of the bob, the value of $h$ is:\n\n[[IMG:/assets/pyq-diagrams/physics/diag_fcae1721939f.webp]]",
    [
      "2.5",
      "8",
      "7",
      "5"
    ],
    4,
    "RE-NEET 2026 · Collision",
    "• To reach the horizontal position, velocity of bob should be $=10\\sqrt{2}\\ \\mathrm{m}/\\mathrm{s}$\n\n• Velocity of bob and point mass will be interchanged after elastic collision\n\nBy conservation of energy\n\n$$\\begin{aligned}&mgh=\\frac{1}{2}m{v}^2 \\\\ &h=\\frac{{v}^2}{2g} \\\\ &h=\\frac{(10{)}^2}{2\\times 10} \\\\ &h=5\\ \\mathrm{m}\\end{aligned}$$"
  ],
  [
    "A frictionless circular wire of unit radius is fixed on the horizontal plane. Two-point particles of unit mass start moving simultaneously from point $A(\\theta=\\frac{\\pi}{2})$ with identical uniform angular speeds in opposite directions, and meet again at point $B(\\theta=-\\frac{\\pi}{2})$. During this time, which of the following figures schematically represent the magnitude of the total linear momentum $P$ of the system, as a function of $\\theta$ ?\n\n[[IMG:/assets/pyq-diagrams/physics/diag_6e85be55a915.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/physics/diag_ec4fc0e4170a.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_80072da026b3.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_b00fa9bbe0aa.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_f1fcc7a737eb.webp]]"
    ],
    4,
    "RE-NEET 2026 · Motion of Center of Mass",
    "[[IMG:/assets/pyq-diagrams/physics/diag_61b692b03ee0.webp]]\n\n$$\\begin{aligned}&\\begin{aligned}&{\\vec{P}}_{\\text{net}}=-mv\\sin\\theta\\hat{i}-mv\\cos\\theta\\hat{j}+mv\\sin\\theta\\hat{i}-mv\\cos\\theta\\hat{j} \\\\ &{\\vec{P}}_{\\text{net}}=-2mv\\cos\\theta\\hat{j} \\\\ &\\text{at}\\theta=\\frac{\\pi}{2},{\\vec{P}}_{\\text{net}}=0,\\text{at}\\theta=-\\frac{\\pi}{2},{\\vec{P}}_{\\text{net}}=0\\end{aligned} \\\\ &\\text{So most appropriate graph is}\\end{aligned}$$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_4b65c56b3ba6.webp]]"
  ],
  [
    "A ball of mass 0.5 kg is dropped from a height of 40 m . The ball hits the ground and rises to a height of 10 m . The impulse imparted to the ball during its collision with the ground is (Take $g=9.8\\ \\mathrm{m}/{\\mathrm{s}}^2$ )",
    [
      "0",
      "84 NS",
      "21 NS",
      "7 NS"
    ],
    3,
    "NEET 2025 · Impulse Momentum Theorem",
    "[[IMG:/assets/pyq-diagrams/physics/diag_3dca7a3874cb.webp]]\n\n$$\\begin{aligned}&{v}_1=\\sqrt{2g{h}_1} \\\\ &=\\sqrt{2\\times 9.8\\times 40} \\\\ &{v}_1=\\sqrt{784}=28\\ \\mathrm{m}{\\ \\mathrm{s}}^{-1} \\\\ &\\text{and}{v}_2=\\sqrt{2g{h}_2}=\\sqrt{2\\times 9.8\\times 10} \\\\ &=\\sqrt{196}=14\\ \\mathrm{m}{\\ \\mathrm{s}}^{-1} \\\\ &\\text{Impulse}=\\Delta\\vec{p}=m({\\vec{v}}_{f}-{\\vec{v}}_{i})=m({\\vec{v}}_2-{\\vec{v}}_1) \\\\ &=\\frac{1}{2}(14-(-28)) \\\\ &=21\\mathrm{NS}\\end{aligned}$$"
  ],
  [
    "Two bodies $A$ and $B$ of same mass undergo completely inelastic one dimensional collision. The body $A$ moves with velocity ${v}_1$ while body $B$ is at rest before collision. The velocity of the system after collision is ${v}_2$. The ratio ${v}_1:{v}_2$ is",
    [
      "$1:2$",
      "$2:1$",
      "$4:1$",
      "$1:4$"
    ],
    2,
    "NEET 2024 · Collision",
    "In a completely inelastic collision, the two bodies stick together and move with a common final velocity. Here, before the collision, body $A$ is moving with a velocity ${v}_1$ and body $B$ is at rest. The conservation of momentum must hold true because no external forces are acting on the system.\n\nThe momentum before the collision is only due to body $A$ since body $B$ is at rest. Therefore, the total initial momentum ${p}_{\\text{initial}}$ of the system is given by:\n\n${p}_{\\text{initial}}={m}_{A}{v}_1+{m}_{B}{v}_0=m{v}_1+0=m{v}_1$\n\nwhere:\n\n• ${m}_{A}$ and ${m}_{B}$ are the masses of bodies $A$ and $B$ respectively,\n\n• $m$ is the mass of each body,\n\n• ${v}_1$ is the velocity of body $A$,\n\n• ${v}_0=0$ is the velocity of body $B$ because it is initially at rest.\n\nSince they undergo a completely inelastic collision, bodies $A$ and $B$ stick together after the collision and hence move with a common velocity ${v}_2$. The total mass of the combined system post-collision is ${m}_{A}+{m}_{B}=m+m=2m$. The momentum after the collision is given by:\n\n${p}_{\\text{final}}=({m}_{A}+{m}_{B}){v}_2=2m{v}_2$\n\nApplying the conservation of momentum (since no external force implies momentum is conserved), we equate ${p}_{\\text{initial}}$ and ${p}_{\\text{final}}$:\n\n$m{v}_1=2m{v}_2$\n\nDividing through by $m$ yields:\n\n${v}_1=2{v}_2$\n\nThus, solving for the ratio $\\frac{{v}_1}{{v}_2}$ gives:\n\n$\\frac{{v}_1}{{v}_2}=2$\n\nTherefore, the ratio of ${v}_1$ to ${v}_2$ is $2:1$, making the correct answer:\n\nOption B: $2:1$"
  ],
  [
    "A bullet of mass $m$ hits a block of mass $M$ elastically. The transfer of energy is the maximum, when :",
    [
      "$M=m$",
      "$M=2m$",
      "$M<<m$",
      "$M>>m$"
    ],
    1,
    "NEET 2023 Manipur · Collision",
    "In elastic collision maximum energy is transfer when $M=m$"
  ],
  [
    "Two particles A and B initially at rest, move towards each other under mutual force of attraction. At an instance when the speed of A is v and speed of B is 3v, the speed of centre of mass is :",
    [
      "2v",
      "zero",
      "v",
      "4v"
    ],
    2,
    "NEET 2023 Manipur · Impulse Momentum Theorem",
    "Final velocity of centre of mass = Initial velocity of centre of mass = 0 because net external force on system is zero."
  ],
  [
    "A $1\\ \\mathrm{kg}$ object strikes a wall with velocity $1\\ \\mathrm{m}{\\ \\mathrm{s}}^{-1}$ at an angle of ${60}^{\\circ}$ with the wall and reflects at the same angle. If it remains in contact with wall for $0.1\\ \\mathrm{s}$, then the force exerted on the wall is :",
    [
      "$30\\sqrt{3}\\ \\mathrm{N}$",
      "Zero",
      "$10\\sqrt{3}\\ \\mathrm{N}$",
      "$20\\sqrt{3}\\ \\mathrm{N}$"
    ],
    3,
    "NEET 2023 Manipur · Impulse Momentum Theorem",
    "[[IMG:/assets/pyq-diagrams/physics/diag_00da2cc507fb.webp]]\n\n$F=|\\frac{\\Delta\\vec{p}}{\\Delta t}|=\\frac{2mv\\sin\\theta}{\\mathrm{t}}=\\frac{2(1)(1)\\sin{60}^{\\circ}}{0.1}=10\\sqrt{3}\\ \\mathrm{N}$"
  ],
  [
    "The distance covered by a body of mass 5 g having linear momentum 0.3 kg m/s in 5 s is :",
    [
      "0.3 m",
      "300 m",
      "30 m",
      "3 m"
    ],
    2,
    "NEET 2022 Phase 2 · Impulse Momentum Theorem",
    "$P=mv$\n\n$0.3=5\\times{10}^{-3}v$\n\n$v=\\frac{300}{5}$\n\n$v=60$ m/s\n\n$S=v\\times t$\n\n$=60\\times 5$\n\n$=300$ m"
  ],
  [
    "Given below are two statements : One is labelled as Assertion (A) and the other is labelled as Reason (R).\n\nAssertion (A) : When a fire cracker (rocket) explodes in mid air, its fragments fly in such a way that they continue moving in the same path, which the fire cracker would have followed, had it not exploded.\n\nReason (R) : Explosion of cracker (rocket) occurs due to internal force only and no external force acts for this explosion.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below",
    [
      "(A) is not correct but (R) is correct",
      "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
      "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
      "(A) is correct but (R) is not correct"
    ],
    1,
    "NEET 2022 Phase 2 · Motion of Center of Mass",
    "As per Newton's II law for a system\n\n${\\overrightarrow{F}}_{external}=\\frac{d\\overrightarrow{P}}{dt}=m\\frac{d{\\overrightarrow{v}}_{com}}{dt}$\n\nAs explosion occurs due to internal forces only, the velocity of centre of mass would remain unchanged. This means that the centre of mass would continue to travel along same path as it was moving before explosion.\n\nThe fragments can however move individually along various directions.\n\nThus (A) is not correct and (R) is correct."
  ],
  [
    "A shell of mass m is at rest initially. It explodes into three fragments having mass in the ratio 2 : 2 : 1. If the fragments having equal mass fly off along mutually perpendicular directions with speed v, the speed of the third (lighter) fragment is :",
    [
      "v",
      "$\\sqrt{2}$v",
      "2$\\sqrt{2}$v",
      "3$\\sqrt{2}$v"
    ],
    3,
    "NEET 2022 Phase 1 · Motion of Center of Mass",
    "Momentum of the system would remain conserved.\n\nInitial momentum = 0\n\nFinal momentum should also be zero.\n\nLet masses be 2m, 2m and m\n\nMomentum along x-direction = 2mv$\\hat{i}$\n\nMomentum along y-direction = 2mv$\\hat{j}$\n\nNet momentum = $\\sqrt{{(2mv)}^2+{(2mv)}^2}=\\sqrt{2}.2$ mv\n\nNow, 2$\\sqrt{2}$mv = mv'\n\nv' = 2$\\sqrt{2}$v"
  ],
  [
    "Two objects of mass 10 kg and 20 kg respectively are connected to the two ends of a rigid rod of length 10 m with negligible mass. The distance of the center of mass of the system from the 10 kg mass is :",
    [
      "$\\frac{10}{3}$ m",
      "$\\frac{20}{3}$ m",
      "10 m",
      "5 m"
    ],
    2,
    "NEET 2022 Phase 1 · Center of Mass of Discrete Particles",
    "[[IMG:/assets/pyq-diagrams/physics/diag_b286a16a462e.webp]]\n\n${X}_{cm}=\\frac{{m}_1{x}_1+{m}_2{x}_2}{{m}_1+{m}_2}$\n\n$=\\frac{10\\times 0+20\\times 10}{10+20}$\n\n$=\\frac{200}{30}$\n\n$=\\frac{20}{3}$ m"
  ],
  [
    "A ball of mass 0.15 kg is dropped from a height 10m, strikes the ground and rebounds to the same height. The magnitude of impulse imparted to the ball is (g = 10 m/s[[SUP:2]]) nearly :",
    [
      "1.4 kg m/s",
      "0 kg m/s",
      "4.2 kg m/s",
      "2.1 kg m/s"
    ],
    3,
    "NEET 2021 · Impulse Momentum Theorem",
    "To calculate the impulse imparted to the ball, we need to look at the change in momentum during the collision with the ground. The impulse $I$ can be determined by the following relationship:\n\n$I=\\Delta p$\n\nWhere:\n\n• $\\Delta p$ is the change in momentum.\n\n• Momentum $p$ is defined as the product of the mass $m$ of an object and its velocity $v$.\n\nSince the ball rebounds to the same height, its speed just before it hits the ground and just after it leaves the ground will be the same (ignoring air resistance), although the direction of the velocity will change.\n\nLet's calculate the speed of the ball just before the impact. The ball drops from a height $h$ with initial velocity $u=0$ m/s. Using the kinematic equation for constant acceleration under gravity $g$, we have:\n\n${v}^2={u}^2+2gh$\n\nPlugging in the values for $u=0$, $g=10$ m/s[[SUP:2]], and $h=10$ m, we get:\n\n${v}^2={0}^2+2\\cdot 10\\cdot 10$\n\n${v}^2=200$\n\n$v=\\sqrt{200}$\n\n$v=10\\sqrt{2}$ m/s\n\nSince the ball bounces back to the same height, its speed on the way up just after the collision will be $10\\sqrt{2}$ m/s but in the opposite direction.\n\nThe change in velocity $\\Delta v$ is:\n\n$\\Delta v={v}_{\\text{final}}-{v}_{\\text{initial}}$\n\n$\\Delta v=10\\sqrt{2}-(-10\\sqrt{2})$\n\n$\\Delta v=20\\sqrt{2}$ m/s\n\nGiven that the mass $m$ is 0.15 kg, we can now calculate $\\Delta p$:\n\n$\\Delta p=m\\Delta v$\n\n$\\Delta p=0.15\\cdot 20\\sqrt{2}$\n\n$\\Delta p=3\\sqrt{2}$\n\n$\\Delta p\\approx 3\\cdot 1.414$\n\n$\\Delta p\\approx 4.242$ kg m/s\n\nThe magnitude of the impulse imparted to the ball is therefore approximately 4.242 kg m/s, which most closely matches:\n\nOption C: 4.2 kg m/s."
  ],
  [
    "Three identical spheres, each of mass $M$, are placed at the corners of a right angle triangle with mutually perpendicular sides equal to 2 m (see figure). Taking the point of intersection of the two mutually perpendicular sides as the origin, find the position vector of centre of mass.\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2020-phase-2_q135_1.webp]]",
    [
      "$\\frac{4}{3}(\\hat{i}+\\hat{j})$",
      "$2(\\hat{i}+\\hat{j})$",
      "$(\\hat{i}+\\hat{j})$",
      "$\\frac{2}{3}(\\hat{i}+\\hat{j})$"
    ],
    4,
    "NEET 2020 Phase 2 · Center of Mass of Discrete Particles",
    "The three masses are at $(0,0)$, $(2,0)$ and $(0,2)$ (in m).\n\n${x}_{cm}=\\frac{M(0)+M(2)+M(0)}{3M}=\\frac{2}{3}\\ \\mathrm{m}$\n\n${y}_{cm}=\\frac{M(0)+M(0)+M(2)}{3M}=\\frac{2}{3}\\ \\mathrm{m}$\n\n${\\vec{r}}_{cm}=\\frac{2}{3}(\\hat{i}+\\hat{j})\\ \\mathrm{m}$"
  ],
  [
    "Two particles of mass 5 kg and 10 kg respectively are attached to the two ends of a rigid rod of length 1 m with negligible mass.\nThe centre of mass of the system from the 5 kg particle is nearly at a distance of :",
    [
      "50 cm",
      "67 cm",
      "80 cm",
      "33 cm"
    ],
    2,
    "NEET 2020 Phase 1 · Center of Mass of Discrete Particles",
    "[[IMG:/assets/pyq-diagrams/physics/diag_3300d389ae67.webp]]\n\nLet's assume both the particles are lying on X-axis.\nLet the 5 kg particle is at the origin.\nThen the X-coordinate of the centre of mass of the system is,\n\n${x}_{cm}=\\frac{{m}_1{x}_1+{m}_2{x}_2}{{m}_1+{m}_2}$\n\n= $\\frac{5\\times 0+100\\times 10}{5+10}$\n\n= 66.66 cm $\\simeq$ 67 cm"
  ],
  [
    "An object flying in air with velocity $(20\\hat{i}+25\\hat{j}-12\\hat{k})$ suddenly breaks into two pieces whose masses are in the ratio 1 : 5. The smaller mass flies off with a velocity $(100\\hat{i}+35\\hat{j}+8\\hat{k})$. The velocity of the larger piece will be,",
    [
      "$-20\\hat{i}-15\\hat{j}-80\\hat{k}$",
      "$4\\hat{i}+23\\hat{j}-16\\hat{k}$",
      "$-100\\hat{i}-35\\hat{j}-8\\hat{k}$",
      "$20\\hat{i}+15\\hat{j}-80\\hat{k}$"
    ],
    2,
    "NEET 2019 (Odisha) · Motion of Center of Mass",
    "Let the masses be $m$ and $5m$ (total $6m$). The break-up is caused by internal forces (the impulse of gravity during the sudden break is negligible), so momentum is conserved:\n\n$6m(20\\hat{i}+25\\hat{j}-12\\hat{k})=m(100\\hat{i}+35\\hat{j}+8\\hat{k})+5m\\vec{v}$\n\n$5\\vec{v}=(120\\hat{i}+150\\hat{j}-72\\hat{k})-(100\\hat{i}+35\\hat{j}+8\\hat{k})=20\\hat{i}+115\\hat{j}-80\\hat{k}$\n\n$\\vec{v}=4\\hat{i}+23\\hat{j}-16\\hat{k}$"
  ],
  [
    "A particle of mass $5m$ at rest suddenly breaks on its own into three fragments. Two fragments of mass $m$ each move along mutually perpendicular direction with speed $v$ each. The energy released during the process is,",
    [
      "$\\frac{4}{3}m{v}^2$",
      "$\\frac{3}{5}m{v}^2$",
      "$\\frac{5}{3}m{v}^2$",
      "$\\frac{3}{2}m{v}^2$"
    ],
    1,
    "NEET 2019 (Odisha) · Motion of Center of Mass",
    "Mass of the third fragment $=5m-2m=3m$. The initial momentum is zero:\n\n$mv\\hat{i}+mv\\hat{j}+3m{\\vec{v}}_3=0\\Rightarrow{\\vec{v}}_3=-\\frac{v}{3}(\\hat{i}+\\hat{j})$, ${v}_3=\\frac{\\sqrt{2}}{3}v$\n\nEnergy released = kinetic energy of the fragments:\n\n$E=\\frac{1}{2}m{v}^2+\\frac{1}{2}m{v}^2+\\frac{1}{2}(3m)(\\frac{2{v}^2}{9})=m{v}^2+\\frac{m{v}^2}{3}$\n\n$E=\\frac{4}{3}m{v}^2$"
  ],
  [
    "Body A of mass 4m moving with speed u collides with another body B of mass 2 m, at rest. The collision is head on and elastic in nature. After the collision the fraction of energy lost by the colliding body A is :",
    [
      "$\\frac{5}{9}$",
      "$\\frac{4}{9}$",
      "$\\frac{8}{9}$",
      "$\\frac{1}{9}$"
    ],
    3,
    "NEET 2019 · Collision",
    "[[IMG:/assets/pyq-diagrams/physics/diag_88bb3304bf87.webp]]\n\nAs linear momentum is conserved before and after the collision,\n\n$\\therefore$ 4m $\\times$ u = 4m $\\times$ v[[SUB:1]] + 2m $\\times$ v[[SUB:2]]\n\n$\\Rightarrow$ 2u = 2v[[SUB:1]] + v[[SUB:2]] ......(1)\n\nAs collision is elastic so e = 1\n\nWe know, e = $\\frac{{v}_2-{v}_1}{{u}_1-{u}_2}$\n\n$\\Rightarrow$ 1 = $\\frac{{v}_2-{v}_1}{u-0}$\n\n$\\Rightarrow$ u = v[[SUB:2]] - v[[SUB:1]] ....(2)\n\nSubtracting (2) from (1), we get\n\nu = 3v[[SUB:1]]\n\n$\\Rightarrow$ v[[SUB:1]] = $\\frac{u}{3}$\n\nAfter the collision the fraction of energy lost by the colliding body A is\n\n= $\\frac{\\frac{1}{2}(4m){u}^2-\\frac{1}{2}(4m){(\\frac{u}{3})}^2}{\\frac{1}{2}(4m){u}^2}$\n\n= $\\frac{1-\\frac{1}{9}}{1}$ = $\\frac{8}{9}$"
  ],
  [
    "A moving block having mass m, collides with\nanother stationary block having mass 4m. The\nlighter block comes to rest after collision. When\nthe initial velocity of the lighter block is v, then\nthe value of coefficient of restitution (e) will be",
    [
      "0.5",
      "0.25",
      "0.8",
      "0.4"
    ],
    2,
    "NEET 2018 · Collision",
    "From the law of conservation of linear\nmomentum,\n\nmomentum before collision = momentum after\ncollision, so\n\nmv + 4m × 0 = m × 0 + 4mv′\n\nmv = 4mv′ or v = 4v′\n\nCoefficient of restitution,\n\ne = $\\frac{v'}{v}=\\frac{\\frac{v}{4}}{v}$ = 0.25"
  ],
  [
    "Which of the following statements are correct ?\n\n(1) Centre of mass of a body always coincides with the centre of gravity of the body.\n\n(2) Centre of mass of a body is the point at which the total gravitational torque on the body is zero.\n\n(3) A couple on a body produces both translational and rotational motion in a body\n\n(4) Mechanical advantage greater than one means that small effort can be used to lift a large load.",
    [
      "(1) and (2)",
      "(2) and (3)",
      "(3) and (4)",
      "(2) and (4)"
    ],
    4,
    "NEET 2017 · Center of Mass of Discrete Particles",
    "Centre of mass of a body is the point where the whole mass can be taken to be concentrated; in a uniform gravitational field it coincides with the centre of gravity, about which the total gravitational torque is zero.\nIn a non-uniform field the two points need not coincide, so statement (1) (\"always coincides\") is incorrect.\nStatement (2) is correct: the total gravitational torque about the centre of mass is zero.\nA couple has zero net force, so it produces only rotational motion, not translational motion. Hence statement (3) is incorrect.\nMechanical advantage greater than one means the system needs an effort smaller than the load, so a small effort can lift a large load. Hence statement (4) is correct.\nCorrect statements: (2) and (4), option D."
  ],
  [
    "A rigid ball of mass m strikes a rigid wall at 60[[SUP:o]] and gets reflected without loss of speed as shown in the figure. The value of impulse imparted by the wall on the ball will be :\n\n[[IMG:/assets/pyq-diagrams/physics/diag_4547a3d2c49a.webp]]",
    [
      "$mV$",
      "2 $mV$",
      "$\\frac{mV}{2}$",
      "$\\frac{mV}{3}$"
    ],
    1,
    "NEET 2016 Phase 2 · Impulse Momentum Theorem",
    "[[IMG:/assets/pyq-diagrams/physics/diag_17968b994f6f.webp]]\n\nGiven, p[[SUB:i]] = p[[SUB:f]] = mV\n\nChange in momentum of the ball\n\n$={\\overrightarrow{p}}_{f}-{\\overrightarrow{p}}_{i}$\n\n$=(-{p}_{fx}\\hat{i}-{p}_{fy}\\hat{j})-(-{p}_{ix}\\hat{i}-{p}_{iy}\\hat{j})$\n\n$=-\\hat{i}({p}_{fx}+{p}_{ix})-\\hat{j}({p}_{fy}+{p}_{iy})$\n\n$=-2{p}_{ix}\\hat{i}=-mV\\hat{i}[\\because{p}_{fy}-{p}_{iy}=0]$\n\nHere, p[[SUB:ix]] = p[[SUB:fx]] = p[[SUB:i]]cos 60° = $\\frac{mV}{2}$\n\n$\\because$ Impulse imparted by the wall = change in the\nmomentum of the ball = mV."
  ],
  [
    "A bullet of mass 10 g moving horizontally with a velocity of 400 m s[[SUP:$-$1]] strikes a wood block of mass 2 kg which is suspended by light inextensible string of length 5 m. As a result, the centre of gravity of the block is found to rise a vertical distance of 10 cm. The speed of the bullet after it emerges out horizontally from the block will be",
    [
      "100 m s[[SUP:$-$1]]",
      "80 m s[[SUP:$-$1]]",
      "120 m s[[SUP:$-$1]]",
      "160 m s[[SUP:$-$1]]"
    ],
    3,
    "NEET 2016 Phase 2 · Collision",
    "Mass of bullet, m = 10 g = 0.01 kg\n\nInitial speed of bullet, u = 400 m s[[SUP:–1]]\n\nMass of block, M = 2 kg\n\nLength of string, l = 5 m\n\nSpeed of the block after collision = v1\n\nSpeed of the bullet on emerging from block, v = ?\n\n[[IMG:/assets/pyq-diagrams/physics/diag_709b8b464e42.webp]]\n\nUsing energy conservation principle for the block,\n\n(KE + PE)[[SUB:Reference]] = (KE + PE)[[SUB:h]]\n\n$\\Rightarrow\\frac{1}{2}M{v}_1^2=Mghor,{v}_1=\\sqrt{2gh}$\n\n${v}_1=\\sqrt{2\\times 10\\times 0.1}=\\sqrt{2}m{s}^{-1}$\n\nUsing momentum conservation principle for block\nand bullet system,\n\n(M × 0 + mu)[[SUB:Before collision]] = (M × v[[SUB:1]] + mv)[[SUB:After collision]]\n\n$\\Rightarrow 0.01\\times 400=2\\sqrt{2}+0.01\\times v$\n\n$\\Rightarrow v=\\frac{4-2\\sqrt{2}}{0.01}=117.15m{s}^{-1}\\approx 120m{s}^{-1}$"
  ],
  [
    "Two identical balls A and B having velocities of 0.5 m s[[SUP:$-$1]] and $-$0.3 m s[[SUP:$-$1]] respectively collide elastically in one dimension. The velocities of B and A after the collision respectively will be :",
    [
      "$-$0.5 m s[[SUP:$-$1]] and 0.3 m s[[SUP:$-$1]]",
      "0.5 m s[[SUP:$-$1]] and $-$0.3 m s[[SUP:$-$1]]",
      "$-$0.3 m s[[SUP:$-$1]] and 0.5 m s[[SUP:$-$1]]",
      "0.3 m s[[SUP:$-$1]] and 0.5 m s[[SUP:$-$1]]"
    ],
    2,
    "NEET 2016 Phase 2 · Collision",
    "Masses of the balls are same and collision\nis elastic, so their velocity will be interchanged after\ncollision."
  ],
  [
    "On a frictionless surface, a block of mass M moving at speed v collides elastically with another block of same mass M which is initially at rest. After collision the first block moves at an angle $\\theta$ to its initial direction and has a speed $\\frac{v}{3}.$ The second block's speed after the collision is",
    [
      "$\\frac{3}{\\sqrt{2}}v$",
      "$\\frac{\\sqrt{3}}{2}v$",
      "$\\frac{2\\sqrt{2}}{3}v$",
      "$\\frac{3}{4}v$"
    ],
    3,
    "AIPMT 2015 · Collision",
    "The situation is shown in the figure.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_3e947d17adaa.webp]]\n\nLet v' be speed of second block after the collision.\nAs the collision is elastic, so kinetic energy is\nconserved.\n\nAccording to conservation of kinetic energy,\n\n$\\frac{1}{2}M{v}^2+0=\\frac{1}{2}M{(\\frac{v}{3})}^2+\\frac{1}{2}Mv{}^{'2}$\n\n${v}^2=\\frac{{v}^2}{9}+v{}^{'2}$\n\n$\\Rightarrow v{}^{'2}={v}^2-\\frac{{v}^2}{9}=\\frac{9{v}^2-{v}^2}{9}=\\frac{8}{9}{v}^2$\n\n$v'=\\sqrt{\\frac{8}{9}{v}^2}=\\frac{\\sqrt{8}}{3}v=\\frac{2\\sqrt{2}}{3}v$"
  ],
  [
    "Two particles of masses m[[SUB:1]], m[[SUB:2]] move with initial velocities u[[SUB:1]] and u[[SUB:2]]. On collision, one of the particles gets excited to higher level, after absorbing energy $\\varepsilon$. If final velocities of particles be v[[SUB:1]] and v[[SUB:2]] then we must have :",
    [
      "$\\frac{1}{2}$m[[SUB:1]]u${}_1^2$ + $\\frac{1}{2}$ m[[SUB:2]]u${}_2^2$ $-$ $\\varepsilon$ = $\\frac{1}{2}$ m[[SUB:1]]v${}_1^2$ + $\\frac{1}{2}$m[[SUB:2]]v${}_2^2$",
      "$\\frac{1}{2}$m${}_1^2$u${}_1^2$ + $\\frac{1}{2}$m${}_2^2$u${}_2^2$ + $\\varepsilon$ = $\\frac{1}{2}$m${}_1^2$v${}_1^2$ + $\\frac{1}{2}$m${}_2^2$v${}_2^2$",
      "m${}_1^2$u[[SUB:1]] + m${}_2^2$u[[SUB:2]] $-$ $\\varepsilon$ = m${}_1^2$v[[SUB:1]] + m${}_2^2$v[[SUB:2]]",
      "$\\frac{1}{2}$m[[SUB:1]]u${}_1^2$ + $\\frac{1}{2}$m[[SUB:2]]u${}_2^2$ = $\\frac{1}{2}$m[[SUB:1]]v${}_1^2$ + $\\frac{1}{2}$m[[SUB:2]]v${}_2^2$ $-$ $\\varepsilon$"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Collision",
    "By law of conservation of energy,\n\nK.E[[SUB:f]] = K.E[[SUB:i]] – excitation energy (e)\n\n$\\therefore$ $\\frac{1}{2}{m}_1{v}_1^2+\\frac{1}{2}{m}_2{v}_2^2=\\frac{1}{2}{m}_1{u}_1^2+\\frac{1}{2}{m}_2{u}_2^2-\\varepsilon$"
  ],
  [
    "Two spherical bodies of mass M and 5M and radii R and 2R are released in free space with initial separation between their centres equal to 12R. If they attract each other due to gravitational force only, then the distance covered by the smaller body before collision is :",
    [
      "7.5R",
      "1.5R",
      "2.5R",
      "4.5R"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Collision",
    "[[IMG:/assets/pyq-diagrams/physics/diag_14ded8c7d769.webp]]\n\nLet the distance moved by spherical body of mass M is x[[SUB:1]] and by spherical body of mass 5m is x[[SUB:2]].\n\nAs their C.M. will remain stationary\n\n$\\therefore$ (M) (x[[SUB:1]]) = (5M) (x[[SUB:2]]) $\\Rightarrow$ x[[SUB:1]] = 5x[[SUB:2]]\n\nx[[SUB:1]] + x[[SUB:2]] = 9R\n\nSo, x[[SUB:1]] = 7.5 R"
  ],
  [
    "The force F acting on a particle of mass m is indicated by the force-time graph shown below. The change in momentum of the particle over the time interval from zero to 8 s is :\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2014_q126_1.webp]]",
    [
      "24 N s",
      "20 N s",
      "12 N s",
      "6 N s"
    ],
    3,
    "AIPMT 2014 · Impulse Momentum Theorem",
    "[[IMG:/assets/pyq-diagrams/physics/diag_28b3a66cf2d3.webp]]\n\nChange in momentum = Area under F-t graph\nin that interval\n\n= Area of $\\Delta$ABC – Area of rectangle CDEF\n+ Area of rectangle FGHI\n\n= $\\frac{1}{2}$ $\\times$ 2 $\\times$ 6 - 3 $\\times$ 2 + 4 $\\times$ 3 = 12 N s"
  ],
  [
    "A body of mass (4m) is lying in x-y plane at rest. It suddenly explodes into three pieces. Two pieces, each of mass (m) move perpendicular to each other with equal speeds (v). The total kinetic energy generated due to explosion is :",
    [
      "mv[[SUP:2]]",
      "$\\frac{3}{2}$mv[[SUP:2]]",
      "2mv[[SUP:2]]",
      "4mv[[SUP:2]]"
    ],
    2,
    "AIPMT 2014 · Impulse Momentum Theorem",
    "By conservation of linear momentum\n\n$2m{v}_1=\\sqrt{2}mv\\Rightarrow{v}_1=\\frac{v}{\\sqrt{2}}$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_ff990ad4e435.webp]]\n\nAs two masses of each of mass m move\nperpendicular to each other.\n\nTotal KE generated\n\n$=\\frac{1}{2}m{v}^2+\\frac{1}{2}m{v}^2+\\frac{1}{2}(2m){v}_1^2$\n\n$=m{v}^2+\\frac{m{v}^2}{2}=\\frac{3}{2}m{v}^2$"
  ],
  [
    "A person holding a rifle (mass of person and rifle together is 100 kg) stands on a smooth surface and fires 10 shots horizontally, in 5 s. Each bullet has a mass of 10 g with a muzzle velocity of 800 m s[[SUP:$-$1]]. The final velocity acquired by the person and the average force exerted on the person are :",
    [
      "$-$0.08 ms[[SUP:$-$1]], 16 N",
      "$-$0.8 ms[[SUP:$-$1]], 8 N",
      "$-$1.6 ms[[SUP:$-$1]], 16 N",
      "$-$1.6 ms[[SUP:$-$1]], 8 N"
    ],
    2,
    "NEET 2013 (Karnataka) · Impulse Momentum Theorem",
    "By conservation of momentum, MV + nmv = 0, so $V=\\frac{-nmv}{M}=\\frac{-10\\times 0.01\\times 800}{100}=-0.8$ m/s.\nThe average force is the rate of change of momentum: $F=\\frac{nmv}{t}=\\frac{10\\times 0.01\\times 800}{5}=16$ N.\nSo the force works out to 16 N, and the 8 N printed in option B looks like an error in the paper. Option B is the keyed answer because its velocity is correct."
  ],
  [
    "An explosion breaks a rock into three parts in a horizontal plane. Two of them go off at right angles to each other. The first part of mass 1 kg moves with a speed of 12 m s[[SUP:$-$1]] and the second part of mass 2 kg moves with 8 m s[[SUP:$-$1]] speed. If the third part flies off with 4 m s[[SUP:$-$1]] speed, then its mass is :",
    [
      "7 kg",
      "17 kg",
      "3 kg",
      "5 kg"
    ],
    4,
    "NEET 2013 · Impulse Momentum Theorem",
    "The situation is as shown in the figure.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_9b2812619b82.webp]]\n\nAccording to law of conservation of linear momentum\n\n${\\overrightarrow{p}}_1+{\\overrightarrow{p}}_2+{\\overrightarrow{p}}_3=0$\n\n$\\therefore$ ${\\overrightarrow{p}}_3=-({\\overrightarrow{p}}_1+{\\overrightarrow{p}}_2)$\n\nHere, ${\\overrightarrow{p}}_1=(1kg)(12m{s}^{-1})\\hat{i}=12\\hat{i}kgm{s}^{-1}$\n\n${\\overrightarrow{p}}_2=(2kg)(8m{s}^{-1})\\hat{j}=16\\hat{j}kgm{s}^{-1}$\n\n$\\therefore{\\overrightarrow{p}}_3=-(12\\hat{i}+16\\hat{j})kgm{s}^{-1}$\n\nThe magnitude of p[[SUB:3]] is\n\n${p}_3=\\sqrt{{(12)}^2+{(16)}^2}=20kgm{s}^{-1}$\n\n$\\therefore{m}_3=\\frac{{p}_3}{{v}_3}=\\frac{20kgm{s}^{-1}}{4m{s}^{-1}}=5kg$"
  ],
  [
    "Three masses are placed on the x-axis : 300 g at origin, 500 g at x = 40 cm and 400 g at x = 70cm. The distance of the centre of mass from the orgin is :",
    [
      "40 cm",
      "45 cm",
      "50 cm",
      "30 cm"
    ],
    1,
    "AIPMT 2012 Mains · Center of Mass of Discrete Particles",
    "The distance of the centre of mass of the system of\nthree masses from the origin O is\n\n${X}_{CM}=\\frac{{m}_1{x}_1+{m}_2{x}_2+{m}_3{x}_3}{{m}_1+{m}_2+{m}_3}$\n\n$=\\frac{300\\times 0+500\\times 40+400\\times 70}{300+500+400}$\n\n$=\\frac{500\\times 40+400\\times 70}{1200}=\\frac{400[50+70]}{1200}$\n\n$=\\frac{50+70}{3}=\\frac{120}{3}=40cm$"
  ],
  [
    "Two spheres A and B of masses m[[SUB:1]] and m[[SUB:2]] respectively collide. A is at rest initially and B is moving with velocity v along x-axis. After collision B has a velocity $\\frac{v}{2}$ in a direction perpendicular to the original direction. The mass A moves after collision in the direction :",
    [
      "same as that of B",
      "opposite to that of B",
      "$\\theta$ = tan[[SUP:$-$1]] $(\\frac{1}{2})$ to the x-axis",
      "$\\theta$ = tan[[SUP:$-$1]]$(-\\frac{1}{2})$ to the x-axis"
    ],
    4,
    "AIPMT 2012 Prelims · Collision",
    "[[IMG:/assets/pyq-diagrams/physics/diag_22823c7f244e.webp]]\n\nconservation of linear momentum along\nx-direction\n\n${m}_2v={m}_1{v}_{x}\\Rightarrow\\frac{{m}_2v}{{m}_1}={v}_{x}$\n\nalong y-direction\n\n$0={m}_2\\times\\frac{v}{2}+{m}_1{v}_{y}\\Rightarrow{v}_{y}=-\\frac{{m}_2v}{2{m}_1}$\n\nNote: Let A moves in the direction, which\nmakes an angle $\\theta$ with initial direction i.e.\n\n$\\tan\\theta=\\frac{{v}_{y}}{{v}_{x}}=\\frac{-\\frac{m2v}{2m1}}{\\frac{m2v}{m1}}$\n\n$\\tan\\theta=-\\frac{1}{2}\\Rightarrow\\theta={\\tan}^{-1}(-\\frac{1}{2})$ to the x-axis."
  ],
  [
    "Two persons of masses 55 kg and 65 kg respectively, are at the opposite ends of a boat. The length of the boat is 3.0 m and weights 100 kg. The 55 kg man walks up to the 65 kg man and sits with him. If the boat is in still water the centre of mass of the system shifts by :",
    [
      "3.0 m",
      "2.3 m",
      "zero",
      "0.75 m"
    ],
    3,
    "AIPMT 2012 Prelims · Center of Mass of Discrete Particles",
    "[[IMG:/assets/pyq-diagrams/physics/diag_7ba6ea038fee.webp]]\n\nAs no external force acts on the system,\ntherefore centre of mass will not shift."
  ],
  [
    "A mass m moving horizontally (along the x-axis) with velocity $v$ collides and sticks to a mass of 3m moving vertically upwards (along the y-axis) with velocity 2$v$. The final velocity of the combination is",
    [
      "$\\frac{3}{2}v\\hat{i}+\\frac{1}{4}v\\hat{j}$",
      "$\\frac{1}{4}v\\hat{i}+\\frac{3}{2}v\\hat{j}$",
      "$\\frac{1}{3}v\\hat{i}+\\frac{2}{3}v\\hat{j}$",
      "$\\frac{2}{3}v\\hat{i}+\\frac{1}{3}v\\hat{j}$"
    ],
    2,
    "AIPMT 2011 Mains · Collision",
    "[[IMG:/assets/pyq-diagrams/physics/diag_14936cbac6f6.webp]]\n\nAccording to conservation of momentum, we get\n\n$mv\\hat{i}+(3m)2v\\hat{j}=(m+3m)\\overrightarrow{v'}$\n\nwhere $\\overrightarrow{v'}$ is the final velocity after collision\n\n$\\overrightarrow{v'}=\\frac{1}{4}v\\hat{i}+\\frac{6}{4}v\\hat{j}=\\frac{1}{4}v\\hat{i}+\\frac{3}{2}v\\hat{j}$"
  ],
  [
    "A ball moving with velocity 2 m/s collides head on with another stationary ball of double the mass. If the coefficient of restitution is 0.5, then their velocities (in m/s) after collision will be",
    [
      "0, 1",
      "1, 1",
      "1, 0.5",
      "0, 2"
    ],
    1,
    "AIPMT 2010 Prelims · Collision",
    "Here, m[[SUB:1]]\n= m, m[[SUB:2]]\n= 2m, u[[SUB:1]]\n= 2 m/s, u[[SUB:2]]\n= 0\n\nCoefficient of restitution, e = 0.5\n\nLet v[[SUB:1]]\nand v[[SUB:2]]\nbe their respective velocities after\ncollision.\n\nApplying the law of conservation of linear\nmomentum, we get\n\nm[[SUB:1]]u[[SUB:1]]\n+ m[[SUB:2]]u[[SUB:2]]\n= m[[SUB:1]]\nv[[SUB:1]]\n+ m[[SUB:2]]\nv[[SUB:2]]\n\n$\\therefore$ m × 2 + 2m × 0 = m × v[[SUB:1]]\n+ 2m × v[[SUB:2]]\n\nor 2m = mv[[SUB:1]] + 2mv[[SUB:2]] or 2 = (v[[SUB:1]] + 2v[[SUB:2]]) ...(i)\n\nBy definition of coefficient of restitution,\n\n$e=\\frac{{v}_2-{v}_1}{{u}_1-{u}_2}$\n\nor e(u[[SUB:1]] – u[[SUB:2]]) = v[[SUB:2]] – v[[SUB:1]] $\\Rightarrow$ 0.5(2 –\n0) = v[[SUB:2]] – v[[SUB:1]] ...(ii)\n\nSolving equations (i) and (ii), we get\n\nv[[SUB:1]] = 0 m/s, v[[SUB:2]] = 1 m/s"
  ],
  [
    "Two particles which are initially at rest, move towards each other under the action of their internal attraction. If their speeds are v and 2v at any instant, then the speed of centre of mass of the system will be :",
    [
      "2v",
      "zero",
      "1.5 v",
      "v"
    ],
    2,
    "AIPMT 2010 Prelims · Motion of Center of Mass",
    "If no external force actson a system of\nparticles, the centre of mass remains at rest. So,\nspeed of centre of mass is zero."
  ],
  [
    "A man of 50 kg mass is standing in a gravity free space at a height of 10 m above the floor. He throws a stone of 0.5 kg mass downwards with a speed 2 m/s. When the stone reaches the floor, the distance of the man above the floor will be",
    [
      "9.9 m",
      "10.1 m",
      "10 m",
      "20 m"
    ],
    2,
    "AIPMT 2010 Prelims · Motion of Center of Mass",
    "Since the man is in gravity free space, force on man + stone system is zero.\n\nTherefore centre of mass of the system remains at rest. Let the man goes x m above when the stone reaches the floor, then\n\nM[[SUB:man]] × x = M[[SUB:stone]] × 10\n\n$x=\\frac{0.5}{50}\\times 10$\n\nx = 0.1 m\n\nTherefore final height of man above floor = 10 + x = 10 + 0.1 = 10.1 m"
  ],
  [
    "An explosion blows a rock into three parts. Two parts go off at right angles to each other. These two are, 1 kg first part moving with a velocity of 12 m s[[SUP:$-$1]] and 2 kg second part moving with a velocity 8 m s[[SUP:$-$1]]. If the third part flies off with a velocity of 4 m s[[SUP:$-$1]], its mass would be :",
    [
      "7 kg",
      "17 kg",
      "3 kg",
      "5 kg"
    ],
    4,
    "AIPMT 2009 · Impulse Momentum Theorem",
    "When an explosion breaks a rock, by the\nlaw of conservation of momentum, initial\nmomentum is zero and for the three pieces,\n\n[[IMG:/assets/pyq-diagrams/physics/diag_33c5d847b6aa.webp]]\n\nTotal momentum of the two pieces 1 kg and 2 kg\n\n$=\\sqrt{{12}^2+{16}^2}=20kgm{s}^{-1}$\n\nThe third piece has the same momentum and in the\ndirection opposite to the resultant of these two\nmomentum.\n\n$\\therefore$ Momentum of the third piece = 20 kg ms[[SUP:–1]]\n\nVelocity = 4 ms[[SUP:–1]]\n\n$\\therefore$ Mass of the 3[[SUP:rd]] piece = $\\frac{mv}{v}=\\frac{20}{4}$ = 5 kg"
  ],
  [
    "Two bodies of mass 1 kg and 3 kg have position vectors $\\hat{i}+2\\hat{j}+\\hat{k}$ and $-3\\hat{i}-2\\hat{j}+\\hat{k}$, respectively. The center of mass of this system has a position vector :",
    [
      "$-2\\hat{i}-\\hat{j}+\\hat{k}$",
      "$2\\hat{i}-\\hat{j}-2\\hat{k}$",
      "$-\\hat{i}+\\hat{j}+\\hat{k}$",
      "$-2\\hat{i}+2\\hat{k}$"
    ],
    1,
    "AIPMT 2009 · Center of Mass of Discrete Particles",
    "The position vector of the centre of mass of two particle system is given by\n\n$\\overrightarrow{R}=\\frac{{m}_1{R}_1\\rightarrow\\leftarrow+{m}_2{R}_2\\rightarrow\\leftarrow}{({m}_1+{m}_2)}$\n\n$=\\frac{1}{4}[-8\\hat{i}-4\\hat{j}+4\\hat{k}]=-2\\hat{i}-\\hat{j}+\\hat{k}$"
  ],
  [
    "A particle of mass m is projected with velocity v making an angle of 45[[SUP:o]] with the horizontal. When the particle lands on the level ground the magnitude of the change in its momentum will be :",
    [
      "$mv\\sqrt{2}$",
      "zero",
      "2mv",
      "mv / $\\sqrt{2}$"
    ],
    1,
    "AIPMT 2008 · Impulse Momentum Theorem",
    "The magnitude of the resultant velocity at\nthe point of projection and the landing point is\nsame.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_6faac9ca8613.webp]]\n\nClearly, change in momentum along horizontal\n(i.e along x-axis)\n\n= mvcos$\\theta$ – mvcos$\\theta$ = 0\n\nChange in momentum along vertical (i.e. along\ny–axis) = mv sin$\\theta$ – (–mv sin$\\theta$)\n\n= 2 mvsin$\\theta$ = 2mv × sin 45°\n\n= $2mv\\times\\frac{1}{\\sqrt{2}}=\\sqrt{2}mv$\n\nHence, resultant change in momentum = $\\sqrt{2}mv$"
  ],
  [
    "A shell of mass 200 gm is ejected from a gun of mass 4 kg by an explosion that generates 1.05 kJ of energy. The initial velocity of the shell is :",
    [
      "40 ms[[SUP:$-$1]]",
      "120 ms[[SUP:$-$1]]",
      "100 ms[[SUP:$-$1]]",
      "80 ms[[SUP:$-$1]]"
    ],
    3,
    "AIPMT 2008 · Impulse Momentum Theorem",
    "As per laws of conservation of momentum\nand energy, if v and V represents initial velocity of\nshell of mass m and recoil velocity of gun of mass M\nrespectively, then\n\nmv + MV = 0\n\n$V=-(\\frac{m}{M})v$\n\n$=-(\\frac{0.2}{4})v=-\\frac{v}{20}m/s$\n\nHere (–) sign shows that recoil velocity of gun is\nopposite to velocity of shell.\n\nThe energy of explosion is used to impart kinetic\nenergy to shell and gun so that we have\n\n$\\frac{1}{2}$ (mv[[SUP:2]] + MV[[SUP:2]]) = 1.05 × 10[[SUP:3]]\n\n$\\frac{1}{2}$ [0.2v[[SUP:2]]\n+ (4v[[SUP:2]] / 400)] = 1.05 ×10[[SUP:3]]\n\n$\\Rightarrow$ v[[SUP:2]] = 10[[SUP:4]]\n\n$\\Rightarrow$ v = 100 m/s"
  ],
  [
    "A 0.5 kg ball moving with a speed of 12 m/s strikes a hand wall at an angle of 30[[SUP:o]] with the wall. It is reflected with the same speed at the same angle. If the ball is in contact with the wall for 0.25 seconds, the average force acting on the wall is :",
    [
      "96 N",
      "48 N",
      "24 N",
      "12 N"
    ],
    3,
    "AIPMT 2006 · Impulse Momentum Theorem",
    "[[IMG:/assets/pyq-diagrams/physics/diag_e189f7964306.webp]]\n\nResolving the velocities in vertical and\nhorizontal directions, resolved parts of first\nvelocity\n\n[[IMG:/assets/pyq-diagrams/physics/diag_5355b696af78.webp]]\n\nv cos$\\theta$ perpendicular to the wall and v sinq\nparallel to the wall. In the second case, they are\n–v sin$\\theta$ & v cos$\\theta$ respectively. Here, –ve sign is\nbecause direction is opposite to the earlier ones.\nSo we see a net change in velocity perpendicular\nto way\n= v sin$\\theta$ – (–v sin$\\theta$) = 2v sin$\\theta$\n\nThis change has occured in 0.25 sec, so, rate of\n\nchange of velocity = $\\frac{2v\\sin\\theta}{0.25}$\n\n$=\\frac{2\\times 12\\times\\sin{30}^{\\circ}}{0.25}\\Rightarrow\\frac{24\\times 1}{2\\times 0.25}=48$\n\nThus, acceleration a = 48 m/sec[[SUP:2]]\n\nForce applied = m $\\times$ a = 0.5 × 48 = 24 N"
  ],
  [
    "A bomb of mass 30 kg at rest explodes into two pieces of masses 18 kg and 12 kg. The velocity of 18 kg mass is 6 m s[[SUP:$-$1]]. The kinetic energy of the other mass is :",
    [
      "324 J",
      "486 J",
      "256 J",
      "524 J"
    ],
    2,
    "AIPMT 2005 · Impulse Momentum Theorem",
    "As per law of conservation of linear momentum\n\nm[[SUB:1]]v[[SUB:1]] + m[[SUB:2]]v[[SUB:2]] = 0\n\n$\\Rightarrow{v}_2=(-\\frac{{m}_1}{{m}_2}){v}_1$\n\n$\\Rightarrow{v}_2=(-\\frac{18}{12})6=-9m/s$\n\nNow, kinetic energy of second piece\n\n$K.E=\\frac{1}{2}(m{v}_2^2)$\n\n$=\\frac{1}{2}\\times 12\\times{(-9)}^2$\n\n$\\therefore$ K.E = 486 J"
  ],
  [
    "Consider a system of two particles having masses m[[SUB:1]] and m[[SUB:2]]. If the particle of mass m[[SUB:1]] is pushed towards the mass centre of particles through a distance d. by what distance would be particle of mass m[[SUB:2]] move so as to keep the mass centre of particles at the original position?",
    [
      "$\\frac{{m}_1}{{m}_1+m{}_2}$d",
      "$\\frac{{m}_1}{{m}_2}$d",
      "d",
      "$\\frac{{m}_2}{{m}_1}$d"
    ],
    2,
    "AIPMT 2004 · Center of Mass of Discrete Particles",
    "$C.M=\\frac{{m}_1{x}_1+{m}_2{x}_2}{{m}_1+{m}_2}$   ...(i)\n\nAfter changing position of m[[SUB:1]] and to keep the position of C.M. same\n\n$C.M=\\frac{{m}_1({x}_1-d)+{m}_2({x}_2+{d}_2)}{{m}_1+{m}_2}$\n\n$\\Rightarrow 0=\\frac{{m}_1d+{m}_2{d}_2}{{m}_1+{m}_2}$\n\n[Substituting value of C.M. from (i)]\n\n$\\Rightarrow{d}_2=\\frac{{m}_1}{{m}_2}d$"
  ],
  [
    "A stationary particle explodes into two particles of masses m[[SUB:1]] and m[[SUB:2]] which move in opposite directions with velocities v[[SUB:1]] and v[[SUB:2]]. The ratio of their kinetic energies E[[SUB:1]]/E[[SUB:2]] is :",
    [
      "m[[SUB:2]]/m[[SUB:1]]",
      "m[[SUB:1]]/m[[SUB:2]]",
      "1",
      "m[[SUB:1]]v[[SUB:2]]/m[[SUB:2]]v[[SUB:1]]"
    ],
    1,
    "AIPMT 2003 · Collision",
    "From conservation law of momentum,\nbefore collision and after collision linear\nmomentum (p) will be same. That is,\n\ninitial momentum = final momentum.\n\n$\\Rightarrow$ 0 = m[[SUB:1]]v[[SUB:1]] – m[[SUB:2]]v[[SUB:2]] $\\Rightarrow$ m[[SUB:1]]v[[SUB:1]] = m[[SUB:2]]v[[SUB:2]]\n\np[[SUB:1]] = p[[SUB:2]]\n\nNow, $E=\\frac{{p}^2}{2m}$\n\n$\\therefore$ $\\frac{{E}_1}{{E}_2}=\\frac{{p}_1^2}{2{m}_1}\\times\\frac{2{m}_2}{{p}_2^2}$\n\n$\\Rightarrow\\frac{{E}_1}{{E}_2}=\\frac{{m}_2}{{m}_1}[{p}_1={p}_2]$"
  ],
  [
    "If kinetic energy of a body is increased by 300% then percentage change in momentum will be :",
    [
      "100%",
      "150%",
      "265%",
      "73.2%"
    ],
    1,
    "AIPMT 2002 · Impulse Momentum Theorem",
    "Let m be the mass of the body and v[[SUB:1]] and v[[SUB:2]] be the initial and final velocities of the body respectively.\n\n$\\therefore$ Initial kinetic energy = $\\frac{1}{2}m{v}_1^2$\n\nFinal kinetic energy = $\\frac{1}{2}m{v}_2^2$\n\nInitial kinetic energy is increased 300% to get the\nfinal kinetic energy.\n\n$\\therefore$ $\\frac{1}{2}m{v}_2^2=\\frac{1}{2}(1+\\frac{300}{100})m{v}_1^2$\n\n$\\Rightarrow$ v[[SUB:2]] = 2v[[SUB:1]] or v[[SUB:2]]/v[[SUB:1]] = 2 ... (i)\n\nInitial momentum = p[[SUB:1]] = mv[[SUB:1]]\n\nFinal momentum = p[[SUB:2]] = mv[[SUB:2]]\n\n$\\therefore$$\\frac{{p}_2}{{p}_1}=\\frac{m{v}_2}{m{v}_1}=\\frac{{v}_2}{{v}_1}=2$\n\n$\\therefore$ ${p}_2=2{p}_1=(1+\\frac{100}{100}){p}_1$\n\nSo momentum has increased 100%."
  ],
  [
    "A rod of length is 3 m and its mass acting per unit length is directly proportional to distance x from one of its end then its centre of gravity from that end will be at :",
    [
      "1.5 m",
      "2 m",
      "2.5 m",
      "3.0 m."
    ],
    2,
    "AIPMT 2002 · Center of Mass of Continuous Mass Distribution",
    "Let us consider an elementary length dx at a distance x from one end.\n\nIt’s mass = k ·x ·dx\n\n[k = proportionality constant]\n\nThen centre of gravity of the rod x[[SUB:c]] is given by\n\n${x}_{c}=\\frac{{\\int}_0^3kxdx.x}{{\\int}_0^3kxdx}=\\frac{{\\int}_0^3{x}^2dx}{{\\int}_0^3xdx}=\\frac{{\\frac{x3}{3}|}_0^3}{{\\frac{x2}{2}|}_0^3}$\n\n$\\Rightarrow{x}_{c}=\\frac{\\frac{27}{3}}{\\frac{9}{2}}=2$\n\n$\\therefore$ Centre of gravity of the rod will be at distance of 2 m from one end."
  ],
  [
    "Three identical metal balls each of radius $r$ are placed touching each other on a horizontal surface such that an equilateral triangle is formed with centres of three balls joined. The centre of mass of the system is located at",
    [
      "horizontal surface",
      "centre of one of the balls",
      "line joining the centres of any two balls",
      "point of intersection of the medians"
    ],
    4,
    "AIPMT 1999 · Center of Mass of Discrete Particles",
    "The mass of each uniform ball can be taken at its centre, so we have three equal masses at the vertices of an equilateral triangle.\n\n${\\vec{r}}_{\\mathrm{cm}}=\\frac{m{\\vec{r}}_1+m{\\vec{r}}_2+m{\\vec{r}}_3}{3m}=\\frac{{\\vec{r}}_1+{\\vec{r}}_2+{\\vec{r}}_3}{3}$, which is the centroid of the triangle.\n\nThe centroid is the point of intersection of the medians (at height $r$ above the surface)."
  ],
  [
    "A bullet is fired from a gun. The force on the bullet is given by\n\n$F=600-2\\times{10}^5t$\n\nwhere $F$ is in newton and $t$ in second. The force on the bullet becomes zero as soon as it leaves the barrel. What is the average impulse imparted to the bullet?",
    [
      "$8\\ \\mathrm{Ns}$",
      "Zero",
      "$0.9\\ \\mathrm{Ns}$",
      "$1.8\\ \\mathrm{Ns}$"
    ],
    3,
    "AIPMT 1998 · Impulse Momentum Theorem",
    "The bullet leaves the barrel when $F=0$: $600-2\\times{10}^5t=0\\Rightarrow t=3\\times{10}^{-3}\\ \\mathrm{s}$.\n\nImpulse $J={\\int}_0^{t}Fdt=600t-{10}^5{t}^2$.\n\n$J=600\\times 3\\times{10}^{-3}-{10}^5\\times 9\\times{10}^{-6}=1.8-0.9=0.9\\ \\mathrm{Ns}$"
  ],
  [
    "Two equal masses ${m}_1$ and ${m}_2$ moving along the same straight line with velocities $+3\\ \\mathrm{m}/\\mathrm{s}$ and $-5\\ \\mathrm{m}/\\mathrm{s}$ respectively collide elastically. Their velocities after the collision will be respectively",
    [
      "$+4\\ \\mathrm{m}/\\mathrm{s}$ for both",
      "$-3\\ \\mathrm{m}/\\mathrm{s}$ and $+5\\ \\mathrm{m}/\\mathrm{s}$",
      "$-4\\ \\mathrm{m}/\\mathrm{s}$ and $+4\\ \\mathrm{m}/\\mathrm{s}$",
      "$-5\\ \\mathrm{m}/\\mathrm{s}$ and $+3\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    4,
    "AIPMT 1998 · Collision",
    "Let the final velocities be ${v}_1$ and ${v}_2$ (masses equal, $m$ each).\n\nMomentum conservation: ${v}_1+{v}_2=3+(-5)=-2$.\n\nElastic collision ($e=1$): ${v}_2-{v}_1={u}_1-{u}_2=3-(-5)=8$.\n\nSolving: ${v}_2=3\\ \\mathrm{m}/\\mathrm{s}$, ${v}_1=-5\\ \\mathrm{m}/\\mathrm{s}$; equal masses simply exchange velocities."
  ],
  [
    "A rubber ball is dropped from a height of $5\\ \\mathrm{m}$ on a planet where the acceleration due to gravity is not known. On bouncing it rises to $1.8\\ \\mathrm{m}$. The ball loses its velocity on bouncing by a factor of",
    [
      "$\\frac{16}{25}$",
      "$\\frac{2}{5}$",
      "$\\frac{3}{5}$",
      "$\\frac{9}{25}$"
    ],
    2,
    "AIPMT 1998 · Collision",
    "Speed just before hitting: ${v}_1=\\sqrt{2g{h}_1}$; speed just after bouncing (to rise to ${h}_2$): ${v}_2=\\sqrt{2g{h}_2}$.\n\n$\\frac{{v}_2}{{v}_1}=\\sqrt{\\frac{{h}_2}{{h}_1}}=\\sqrt{\\frac{1.8}{5}}=\\sqrt{0.36}=0.6=\\frac{3}{5}$ (the unknown $g$ cancels).\n\nFractional loss of velocity $=\\frac{{v}_1-{v}_2}{{v}_1}=1-\\frac{3}{5}=\\frac{2}{5}$"
  ],
  [
    "A metal ball of mass $2\\ \\mathrm{kg}$ moving with speed of $36\\ \\mathrm{km}/\\mathrm{h}$ has a head on collision with a stationary ball of mass $3\\ \\mathrm{kg}$. If after collision, both the balls move as a single mass, then the loss in K.E. due to collision is",
    [
      "$100\\ \\mathrm{J}$",
      "$140\\ \\mathrm{J}$",
      "$40\\ \\mathrm{J}$",
      "$60\\ \\mathrm{J}$"
    ],
    4,
    "AIPMT 1997 · Collision",
    "$u=36\\ \\mathrm{km}/\\mathrm{h}=10\\ \\mathrm{m}/\\mathrm{s}$.\n\nMomentum conservation: $2\\times 10=(2+3)v\\Rightarrow v=4\\ \\mathrm{m}/\\mathrm{s}$.\n\nInitial KE $=\\frac{1}{2}\\times 2\\times{10}^2=100\\ \\mathrm{J}$; final KE $=\\frac{1}{2}\\times 5\\times{4}^2=40\\ \\mathrm{J}$.\n\nLoss in KE $=100-40=60\\ \\mathrm{J}$."
  ],
  [
    "The centre of mass of system of particles does not depend on",
    [
      "position of the particles",
      "relative distances between the particles",
      "masses of the particles",
      "forces acting on the particle"
    ],
    4,
    "AIPMT 1997 · Center of Mass of Discrete Particles",
    "${\\vec{r}}_{cm}=\\frac{\\sum{m}_{i}{\\vec{r}}_{i}}{\\sum{m}_{i}}$ depends only on the masses and their positions (and hence on their relative distances).\n\nForces do not appear in it; they only decide how the centre of mass moves."
  ],
  [
    "A moving body of mass $m$ and velocity $3\\ \\mathrm{km}/\\mathrm{hour}$ collides with a rest body of mass $2m$ and sticks to it. Now the combined mass starts to move. What will be the combined velocity?",
    [
      "$3\\ \\mathrm{km}/\\mathrm{hour}$",
      "$4\\ \\mathrm{km}/\\mathrm{hour}$",
      "$1\\ \\mathrm{km}/\\mathrm{hour}$",
      "$2\\ \\mathrm{km}/\\mathrm{hour}$"
    ],
    3,
    "AIPMT 1996 · Collision",
    "Momentum conservation: $m\\times 3+2m\\times 0=(m+2m)v$.\n\n$v=\\frac{3m}{3m}=1\\ \\mathrm{km}/\\mathrm{hour}$."
  ],
  [
    "Two identical balls $A$ and $B$ having velocities of $0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $-0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ respectively collide elastically in one dimension. The velocities of $B$ and $A$ after the collision respectively will be",
    [
      "$-0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $-0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$-0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$"
    ],
    2,
    "AIPMT 1994 · Collision",
    "For a 1-D elastic collision, ${v}_{A}^{'}=\\frac{({m}_{A}-{m}_{B}){u}_{A}+2{m}_{B}{u}_{B}}{{m}_{A}+{m}_{B}}$; with ${m}_{A}={m}_{B}$ this gives ${v}_{A}^{'}={u}_{B}$ and similarly ${v}_{B}^{'}={u}_{A}$.\n\nEqual masses simply exchange velocities: ${v}_{A}^{'}=-0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$, ${v}_{B}^{'}=0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$.\n\nVelocities of $B$ and $A$: $0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $-0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$."
  ],
  [
    "Two identical balls $A$ and $B$ having velocities of $0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $-0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ respectively collide elastically in one dimension. The velocities of $B$ and $A$ after the collision respectively will be",
    [
      "$-0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $-0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$-0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$"
    ],
    2,
    "AIPMT 1991 · Collision",
    "For a 1-D elastic collision, ${v}_{A}^{'}=\\frac{({m}_{A}-{m}_{B}){u}_{A}+2{m}_{B}{u}_{B}}{{m}_{A}+{m}_{B}}$; with ${m}_{A}={m}_{B}$ this gives ${v}_{A}^{'}={u}_{B}$ and similarly ${v}_{B}^{'}={u}_{A}$.\n\nEqual masses simply exchange velocities: ${v}_{A}^{'}=-0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$, ${v}_{B}^{'}=0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$.\n\nVelocities of $B$ and $A$: $0.5\\ \\mathrm{m}{\\mathrm{s}}^{-1}$ and $-0.3\\ \\mathrm{m}{\\mathrm{s}}^{-1}$."
  ],
  [
    "A particle of mass $m$ is moving with a uniform velocity ${v}_1$. It is given an impulse such that its velocity becomes ${v}_2$. The impulse is equal to",
    [
      "$m[|{v}_2|-|{v}_1|]$",
      "$\\frac{1}{2}m[{v}_2^2-{v}_1^2]$",
      "$m[{v}_1+{v}_2]$",
      "$m[{v}_2-{v}_1]$"
    ],
    4,
    "AIPMT 1990 · Impulse Momentum Theorem",
    "Impulse equals the change in linear momentum.\n\n$J=m{v}_2-m{v}_1=m[{v}_2-{v}_1]$ (as vectors).\n\nOption 1 uses only magnitudes, and option 2 is the change in kinetic energy, not in momentum."
  ],
  [
    "The coefficient of restitution $e$ for a perfectly elastic collision is",
    [
      "1",
      "0",
      "$\\infty$",
      "$-1$"
    ],
    1,
    "AIPMT 1988 · Collision",
    "$e=\\frac{\\text{relative velocity of separation}}{\\text{relative velocity of approach}}$.\n\nIn a perfectly elastic collision the bodies separate with the same relative speed with which they approach, so $e=1$.\n\n($e=0$ corresponds to a perfectly inelastic collision.)"
  ]
];

export const phy06Pyqs: Question[] = buildChapterPyqs('phy-ch6', RAW_PYQS);
