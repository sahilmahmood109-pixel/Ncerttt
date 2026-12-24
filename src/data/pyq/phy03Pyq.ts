import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Let ${\\omega}_1,{\\omega}_2$ and ${\\omega}_3$ be the angular speed of the second hand, minute hand and hour hand of a smoothly running analog clock, respectively. If ${x}_1,{x}_2$ and ${x}_3$ are their respective angular distances in 1 minute then the factor which remains constant $(k)$ is",
    [
      "$\\frac{{\\omega}_1}{{x}_1}=\\frac{{\\omega}_2}{{x}_2}=\\frac{{\\omega}_3}{{x}_3}=k$",
      "${\\omega}_1{x}_1={\\omega}_2{x}_2={\\omega}_3{x}_3=k$",
      "${\\omega}_1{x}_1^2={\\omega}_2{x}_2^2={\\omega}_3{x}_3^2=k$",
      "${\\omega}_1^2{x}_1={\\omega}_2^2{x}_2={\\omega}_3^2{x}_3=k$"
    ],
    1,
    "NEET 2024 (Re-Examination) · Uniform Circular Motion",
    "$$\\begin{aligned}&{\\omega}_1=\\frac{2\\pi}{60};{x}_1=\\frac{2\\pi}{60}\\times 60=2\\pi \\\\ &{\\omega}_2=\\frac{2\\pi}{3600};{x}_2=\\frac{2\\pi}{3600}\\times 60=\\frac{2\\pi}{60} \\\\ &{\\omega}_3=\\frac{2\\pi}{3600\\times 12};{x}_3=\\frac{2\\pi}{3600\\times 12}\\times 60=\\frac{2\\pi}{720} \\\\ &\\frac{{\\omega}_1}{{x}_1}=\\frac{{\\omega}_2}{{x}_2}=\\frac{{\\omega}_3}{{x}_3}=\\frac{1}{60}=k\\end{aligned}$$"
  ],
  [
    "A particle moving with uniform speed in a circular path maintains:",
    [
      "Constant velocity",
      "Constant acceleration",
      "Constant velocity but varying acceleration",
      "Varying velocity and varying acceleration"
    ],
    4,
    "NEET 2024 · Uniform Circular Motion",
    "When a particle moves along a circular path with a uniform speed, it is important to understand the motion characteristics in terms of both velocity and acceleration. Velocity is a vector quantity which means it has both magnitude and direction, while acceleration is the rate of change of velocity with respect to time.\n\nFirst, let's analyze the velocity:\n\nAlthough the speed (magnitude of the velocity vector) remains constant in uniform circular motion, the direction of the velocity vector continuously changes as the particle progresses along the circle. Since velocity includes both the magnitude and the direction, any change in either results in a change in velocity. Consequently, in uniform circular motion, the velocity of the particle is not constant but varies due to the continuous change in direction.\n\nNext, consider the acceleration:\n\nIn circular motion, there is always an acceleration directed towards the center of the circle, known as centripetal acceleration. This acceleration is responsible for changing the direction of the velocity vector, thereby keeping the particle moving in a circle, despite the speed being constant. The formula for centripetal acceleration is:\n\n${a}_{c}=\\frac{{v}^2}{r}$\n\nwhere $v$ is the speed of the particle and $r$ is the radius of the circle. This acceleration is always directed towards the center of the circle and varies with the square of the speed and inversely with the radius of the circle.\n\nTherefore, given that both the velocity and acceleration change, the correct choice is:\n\nOption D - Varying velocity and varying acceleration\n\nIt states that in uniform circular motion, both the velocity and acceleration of the particle vary – velocity due to continuous changes in direction and acceleration due to its consistent inward (centripetal) direction towards the center of the circle."
  ],
  [
    "The position of a particle is given by\n\n$\\vec{r}(t)=4t\\hat{i}+2{t}^2\\hat{j}+5\\hat{k}$\n\nwhere $\\mathrm{t}$ is in seconds and $\\mathrm{r}$ in metre. Find the magnitude and direction of velocity $v(t)$, at $t=1\\ \\mathrm{s}$, with respect to $\\mathrm{x}$-axis",
    [
      "$4\\sqrt{2}{\\ \\mathrm{ms}}^{-1},{45}^{\\circ}$",
      "$4\\sqrt{2}{\\ \\mathrm{ms}}^{-1},{60}^{\\circ}$",
      "$3\\sqrt{2}{\\ \\mathrm{ms}}^{-1},{30}^{\\circ}$",
      "$3\\sqrt{2}{\\ \\mathrm{ms}}^{-1},{45}^{\\circ}$"
    ],
    1,
    "NEET 2023 Manipur · Motion in A Plane With Constant Acceleration",
    "$$\\begin{aligned}&\\overrightarrow{\\mathrm{V}}=\\frac{\\mathrm{d}\\overrightarrow{\\mathrm{r}}}{\\mathrm{dt}}=4\\hat{\\mathrm{i}}+4\\mathrm{t}\\hat{\\mathrm{j}}+0\\hat{\\mathrm{k}} \\\\ &\\text{at}\\mathrm{t}=1\\sec \\\\ &\\overrightarrow{\\mathrm{V}}=4\\hat{\\mathrm{i}}+4(1)\\hat{\\mathrm{j}} \\\\ &|\\overrightarrow{\\mathrm{V}}|=\\sqrt{{4}^2+{4}^2}=4\\sqrt{2} \\\\ &\\tan\\alpha=\\frac{4}{4}=1 \\\\ &\\alpha={45}^{\\circ}\\end{aligned}$$"
  ],
  [
    "A ball is projected from point A with velocity $20\\ \\mathrm{m}{\\ \\mathrm{s}}^{-1}$ at an angle ${60}^{\\circ}$ to the horizontal direction. At the highest point $\\mathrm{B}$ of the path (as shown in figure), the velocity $\\mathrm{v}\\mathrm{m}{\\mathrm{s}}^{-1}$ of the ball will be:\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2023-manipur_q141_1.webp]]",
    [
      "20",
      "$10\\sqrt{3}$",
      "Zero",
      "10"
    ],
    4,
    "NEET 2023 Manipur · Projectile Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_15998cb1bd00.webp]]\n\nAt the top most point of its trajectory particle will have only horizontal component of velocity\n\n$$\\begin{aligned}&\\mathrm{V}\\text{at top}=v\\cos\\theta \\\\ &=20\\times\\frac{1}{2} \\\\ &=10\\ \\mathrm{m}/\\mathrm{s}\\end{aligned}$$"
  ],
  [
    "A particle is executing uniform circular motion with velocity $\\vec{v}$ and acceleration $\\vec{a}$. Which of the following is true?",
    [
      "$\\vec{v}$ is a constant; $\\vec{a}$ is not a constant",
      "$\\vec{v}$ is not a constant; $\\vec{a}$ is not a constant",
      "$\\vec{v}$ is a constant; $\\vec{a}$ is a constant",
      "$\\vec{v}$ is not a constant; $\\vec{a}$ is a constant"
    ],
    2,
    "NEET 2023 Manipur · Uniform Circular Motion",
    "Direction of velocity and centripetal acceleration changes continuously so $\\vec{v}$ is not constant and $\\vec{a}$ is not a constant."
  ],
  [
    "A bullet is fired from a gun at the speed of $280{\\ \\mathrm{ms}}^{-1}$ in the direction ${30}^{\\circ}$ above the horizontal. The maximum height attained by the bullet is\n\n$(g=9.8{\\ \\mathrm{ms}}^{-2},\\sin{30}^{\\circ}=0.5)$:-",
    [
      "2000 m",
      "1000 m",
      "3000 m",
      "2800 m"
    ],
    2,
    "NEET 2023 · Projectile Motion",
    "${\\mathrm{H}}_{\\max}=\\frac{{\\mathrm{u}}^2{\\sin}^2\\theta}{2g}$\n\n$=\\frac{(280{)}^2{(\\sin{30}^{\\circ})}^2}{2(9.8)}$\n\n$=1000\\ \\mathrm{m}$"
  ],
  [
    "A cricket ball is thrown by a player at a speed of 20 m/s in a direction 30${}^{\\circ}$ above the horizontal. The maximum height attained by the ball during its motion is\n\n(g = 10 m/s[[SUP:2]])",
    [
      "25 m",
      "5 m",
      "10 m",
      "20 m"
    ],
    2,
    "NEET 2022 Phase 2 · Projectile Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_cde78fa7e67f.webp]]\n\nMaximum height reached by the ball\n\n$H=\\frac{{v}^2{\\sin}^2\\theta}{2g}$\n\n$=\\frac{{(20)}^2{\\sin}^2{30}^{\\circ}}{2g}$\n\n$H=5m$"
  ],
  [
    "A ball is projected with a velocity, 10 ms[[SUP:$-$1]], at an angle of 60${}^{\\circ}$ with the vertical direction. Its speed at the highest point of its trajectory will be",
    [
      "Zero",
      "5$\\sqrt{3}$ ms[[SUP:$-$1]]",
      "5 ms[[SUP:$-$1]]",
      "10 ms[[SUP:$-$1]]"
    ],
    2,
    "NEET 2022 Phase 1 · Projectile Motion",
    "At highest point vertical component of velocity become zero.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_a12fa2f0e2e6.webp]]\n\nAt highest point speed of object = 10cos30${}^{\\circ}$\n\n= 5$\\sqrt{3}$ m/s"
  ],
  [
    "A particle moving in a circle of radius R with a uniform speed takes a time T to complete one revolution.\n\nIf this particle were projected with the same speed at an angle '$\\theta$' to the horizontal, the maximum height attained by it equals 4R. The angle of projection, $\\theta$, is then given by :",
    [
      "$\\theta={\\sin}^{-1}{(\\frac{2g{T}^2}{{\\pi}^2R})}^{1/2}$",
      "$\\theta={\\cos}^{-1}{(\\frac{g{T}^2}{{\\pi}^2R})}^{1/2}$",
      "$\\theta={\\cos}^{-1}{(\\frac{{\\pi}^2R}{g{T}^2})}^{1/2}$",
      "$\\theta={\\sin}^{-1}{(\\frac{{\\pi}^2R}{g{T}^2})}^{1/2}$"
    ],
    1,
    "NEET 2021 · Projectile Motion",
    "$T=\\frac{2\\pi R}{V}$\n\n$V=\\frac{2\\pi R}{T}$\n\n$H=\\frac{{u}^2{\\sin}^2\\theta}{2g}$\n\n$4R=\\frac{4{\\pi}^2{R}^2{\\sin}^2\\theta}{{T}^22g}$\n\n${\\sin}^2\\theta=\\frac{8R{T}^2g}{4{\\pi}^2{R}^2}$\n\n$\\sin\\theta=\\sqrt{\\frac{2{T}^2g}{{\\pi}^2R}}$\n\n$\\theta={\\sin}^{-1}{(\\frac{2{T}^2g}{{\\pi}^2R})}^{1/2}$"
  ],
  [
    "A car starts from rest and accelerates at 5m/s[[SUP:2]]. At t = 4 s, a ball is dropped out of a window by a person sitting in the car. What is the velocity and acceleration of the ball at t = 6 s? (Take g = 10 m/s[[SUP:2]])",
    [
      "20$\\sqrt{2}$ m/s, 10 m/s[[SUP:2]]",
      "20 m/s, 5 m/s[[SUP:2]]",
      "20 m/s, 0",
      "20$\\sqrt{2}$ m/s, 0"
    ],
    1,
    "NEET 2021 · Motion in A Plane With Constant Acceleration",
    "u = 0\n\na = 5\n\nt = 4\n\nvelocity of car at t = 4 sec is\n\nV = u + at\n\nV = 0 + 5 $\\times$ 4\n\nV = 20 m/s\n\nFor ball :\n\nAt t = 4 s, A ball is dropped out of a window so\nvelocity of ball at this instant is 20 ms–1 along\nhorizontal.\n\nAfter 2 seconds of motion :\n\nHorizontal velocity of ball , V[[SUB:x]] = 20 m/sec\n\nV[[SUB:y]] = u + gt\n\n= 10 $\\times$ 2\n\nVertical velocity of ball, V[[SUB:y]] = 20 m/sec\n\nSo magnitude of velocity of ball\n\nV = $\\sqrt{{V}_{x}^2+{V}_{y}^2}$ = 20$\\sqrt{2}$\n\nand Acceleration of ball at t = 6 s is g = 10 m/sec[[SUP:2]]\nAs ball is under free fall."
  ],
  [
    "A particle starting from rest, moves in a circle of radius '$r$'. It attains a velocity of ${V}_0$ m/s in the ${n}^{\\mathrm{th}}$ round. Its angular acceleration will be,",
    [
      "$\\frac{{V}_0^2}{4\\pi nr}\\ \\mathrm{rad}/{\\mathrm{s}}^2$",
      "$\\frac{{V}_0}{n}\\ \\mathrm{rad}/{\\mathrm{s}}^2$",
      "$\\frac{{V}_0^2}{2\\pi n{r}^2}\\ \\mathrm{rad}/{\\mathrm{s}}^2$",
      "$\\frac{{V}_0^2}{4\\pi n{r}^2}\\ \\mathrm{rad}/{\\mathrm{s}}^2$"
    ],
    4,
    "NEET 2019 (Odisha) · Uniform Circular Motion",
    "Take the angular acceleration $\\alpha$ as constant. In $n$ rounds the angle turned is $\\theta=2\\pi n$ and the final angular speed is $\\omega=\\frac{{V}_0}{r}$.\n\n${\\omega}^2={\\omega}_0^2+2\\alpha\\theta\\Rightarrow\\frac{{V}_0^2}{{r}^2}=0+2\\alpha(2\\pi n)$\n\n$\\alpha=\\frac{{V}_0^2}{4\\pi n{r}^2}\\ \\mathrm{rad}/{\\mathrm{s}}^2$"
  ],
  [
    "Two bullets are fired horizontally and simultaneously towards each other from roof tops of two buildings 100 m apart and of same height of 200 m, with the same velocity of 25 m/s. When and where will the two bullets collide? ($g=10\\ \\mathrm{m}/{\\mathrm{s}}^2$)",
    [
      "They will not collide",
      "After 2 s at a height of 180 m",
      "After 2 s at a height of 20 m",
      "After 4 s at a height of 120 m"
    ],
    2,
    "NEET 2019 (Odisha) · Projectile Motion",
    "Both bullets start at the same height at the same instant and fall alike, so they are always at the same height; they meet when their horizontal distances add up to 100 m.\n\n$25t+25t=100\\Rightarrow t=2\\ \\mathrm{s}$\n\nVertical fall in 2 s: $y=\\frac{1}{2}g{t}^2=\\frac{1}{2}\\times 10\\times{2}^2=20\\ \\mathrm{m}$\n\nHeight above the ground $=200-20=180\\ \\mathrm{m}$ (they are still in the air: a 200 m fall takes $\\sqrt{40}\\approx 6.3\\ \\mathrm{s}$)."
  ],
  [
    "The speed of a swimmer in still water is 20 m/s. The speed of river water is 10 m/s and is flowing due east. If he is standing on the south bank and wishes to cross the river along the shortest path, the angle at which he should make his strokes w.r.t. north is given by :",
    [
      "0[[SUP:o]]",
      "60[[SUP:o]]",
      "45[[SUP:o]] west",
      "30[[SUP:o]] west"
    ],
    4,
    "NEET 2019 · Relative Velocity in Two Dimensions",
    "[[IMG:/assets/pyq-diagrams/physics/diag_593a25a6fc4d.webp]]\n\nV[[SUB:SR]] = 20 m/s\n\nV[[SUB:RG]] = 10 m/s\n\n${\\overrightarrow{V}}_{SG}={\\overrightarrow{V}}_{SR}+{\\overrightarrow{V}}_{RG}$\n\nsin $\\theta$ = $|\\frac{{\\overrightarrow{V}}_{RG}}{{\\overrightarrow{V}}_{SR}}|$ = $\\frac{10}{20}$ = $\\frac{1}{2}$\n\n$\\Rightarrow$ θ = 30° west-side"
  ],
  [
    "When an object is shot from the bottom of a long smooth inclined plane kept at an angle 60[[SUP:o]] with horizontal, it can travel a distance x[[SUB:1]] along the plane. But when the inclination is decreased to 30[[SUP:o]] and the same object is shot with the same velocity, it can travel x[[SUB:2]] distance. Then x[[SUB:1]] : x[[SUB:2]] will be :",
    [
      "1 : $\\sqrt{2}$",
      "$\\sqrt{2}$ : 1",
      "1 : $\\sqrt{3}$",
      "1 : 2$\\sqrt{3}$"
    ],
    3,
    "NEET 2019 · Projectile Motion",
    "Assume initial velocity = u\n\n[[IMG:/assets/pyq-diagrams/physics/diag_0825cb21f65d.webp]]\n\n[[IMG:/assets/pyq-diagrams/physics/diag_be4ed3b6d45a.webp]]\n\nIn first case, Moved distance, (x[[SUB:1]]) = $\\frac{{u}^2}{2g\\sin{60}^{o}}$\n\nIn second case, Moved distance, (x[[SUB:2]]) = $\\frac{{u}^2}{2g\\sin{30}^{o}}$\n\n$\\therefore$ $\\frac{{x}_1}{{x}_2}=\\frac{\\sin{30}^{o}}{\\sin{60}^{o}}$ = $\\frac{1\\times 2}{2\\times\\sqrt{3}}$ = $\\frac{1}{\\sqrt{3}}$"
  ],
  [
    "A particle moving with velocity\n$\\overrightarrow{V}$ is acted by three forces shown by the vector triangle PQR. The velocity of the particle will :\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2019_q154_1.webp]]",
    [
      "remain constant",
      "increase",
      "decrease",
      "change according to the smallest force $QR\\rightarrow\\leftarrow$"
    ],
    1,
    "NEET 2019 · Vectors",
    "From the given diagram, the forces are forming\nclosed loop in same order.\n\n$\\therefore$ F[[SUB:net]] = $\\overrightarrow{0}$\n\n$\\Rightarrow$ $m\\frac{dv}{dt}$ = $\\overrightarrow{0}$\n\n$\\Rightarrow$ $\\overrightarrow{v}$ = constant."
  ],
  [
    "The x and y coordinates of the particle at any time are x = 5t $-$ 2t[[SUP:2]] and y = 10t respectively, where x and y are in metres and t in seconds. The acceleration of the particle at t = 2 s is",
    [
      "5 m s[[SUP:$-$2]]",
      "$-$4 m s[[SUP:$-$2]]",
      "$-$8 m s[[SUP:$-$2]]",
      "0"
    ],
    2,
    "NEET 2017 · Motion in A Plane With Constant Acceleration",
    "x = 5t $-$ 2t[[SUP:2]] and y = 10t\n\n$\\frac{dx}{dt}$ = 5 - 4t, $\\frac{dy}{dt}$ = 10\n\n$\\therefore$ v[[SUB:x]] = 5 - 4t, v[[SUB:y]] = 10\n\n$\\frac{d{v}_{x}}{dt}$ = - 4, $\\frac{d{v}_{y}}{dt}$ = 0\n\n$\\therefore$ ${a}_{x}$ = - 4, ${a}_{y}$ = 0\n\n$\\overrightarrow{a}={a}_{x}\\hat{i}+{a}_{y}\\hat{j}$ = $-4\\hat{i}$ m/s[[SUP:2]]\n\n$\\therefore$ Acceleration of the particle at t = 2 s is - 4 m/s[[SUP:2]]"
  ],
  [
    "In the given figure, a = 15 m s[[SUP:$-$2]] represents the total acceleration of particle moving in the clockwise direction in a circle of radius R = 2.5 m at a given instant of time. The speed of the particle is\n\n[[IMG:/assets/pyq-diagrams/physics/diag_08fa61df06c1.webp]]",
    [
      "4.5 m s[[SUP:$-$1]]",
      "5.0 m s[[SUP:$-$1]]",
      "5.7 m s[[SUP:$-$1]]",
      "6.2 m s[[SUP:$-$1]]"
    ],
    3,
    "NEET 2016 Phase 2 · Uniform Circular Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_a2de5495d7e2.webp]]\n\nHere ${a}_{c}=a\\cos{30}^{o}$ = 15 $\\times$ $\\frac{\\sqrt{3}}{2}$ m/s[[SUP:2]]\n\nWe know, ${a}_{c}=\\frac{{v}^2}{R}$\n\n$\\Rightarrow$ $v=\\sqrt{{a}_{c}R}$ = $\\sqrt{15\\times\\frac{\\sqrt{3}}{2}\\times 2.5}$ = 5.7 m/s"
  ],
  [
    "If the magnitude of sum of two vectors is equal to the magnitude of difference of the two vectors, the angle between these vectors is",
    [
      "45[[SUP:o]]",
      "180[[SUP:o]]",
      "0[[SUP:o]]",
      "90[[SUP:o]]"
    ],
    4,
    "NEET 2016 Phase 1 · Vectors",
    "Let the two vectors are $\\overrightarrow{A}$ and $\\overrightarrow{B}.$\n\nGiven that, $|\\overrightarrow{A}+\\overrightarrow{B}|=|\\overrightarrow{A}-\\overrightarrow{B}|$\n\n$\\therefore$ $\\sqrt{{A}^2+{B}^2+2AB\\cos\\theta}$ = $\\sqrt{{A}^2+{B}^2-2AB\\cos\\theta}$\n\n$\\Rightarrow$ $4AB\\cos\\theta$ = 0\n\n$\\because$ $4AB$ $\\neq$ 0\n\n$\\therefore$ $\\cos\\theta$ = 0\n\n$\\Rightarrow$ $\\theta$ = 90[[SUP:o]]"
  ],
  [
    "A particle moves so that its position vector is given by $\\overrightarrow{r}=\\cos\\omega t\\hat{x}+\\sin\\omega t\\hat{y},$ where $\\omega$ is a constant.\n\nWhich of the following is true?",
    [
      "Velocity is perpendicular to $\\overrightarrow{r}$ and acceleration is directed towards the origin.",
      "Velocity is perpendicular to $\\overrightarrow{r}$ and acceleration is directed away from the origin.",
      "Velocity and acceleration both are perpendicular to $\\overrightarrow{r}$",
      "Velocity and acceleration both are parallel to $\\overrightarrow{r}$"
    ],
    1,
    "NEET 2016 Phase 1 · Uniform Circular Motion",
    "$\\overrightarrow{r}=\\cos\\omega t\\hat{x}+\\sin\\omega t\\hat{y},$\n\n$\\therefore$ $\\overrightarrow{v}=-\\omega\\sin\\omega t\\hat{x}+\\omega\\cos\\omega t\\hat{y}$\n\nand $\\overrightarrow{a}=-{\\omega}^2\\cos\\omega t\\hat{x}-{\\omega}^2\\sin\\omega t\\hat{y}$ = $-{\\omega}^2\\overrightarrow{r}$\n\n$\\overrightarrow{r}.\\overrightarrow{v}$ = 0\n\n$\\Rightarrow$ $\\overrightarrow{r}\\perp\\overrightarrow{v}$\n\nAs position vector $(\\overrightarrow{r})$ is directly away from the origin, so, acceleration ($-{\\omega}^2\\overrightarrow{r}$) is directed towards the origin."
  ],
  [
    "If vectors $\\overrightarrow{A}=\\cos\\omega t\\hat{i}+\\sin\\omega t\\hat{j}$ and $\\overrightarrow{B}=\\cos\\frac{\\omega t}{2}\\hat{i}+\\sin\\frac{\\omega t}{2}\\hat{j}$ are functions of time, then the value of t at which they are orthogonal to each other is",
    [
      "$t=\\frac{\\pi}{\\omega}$",
      "t $=$ 0",
      "$t=\\frac{\\pi}{4\\omega}$",
      "$t=\\frac{\\pi}{2\\omega}$"
    ],
    1,
    "AIPMT 2015 · Vectors",
    "Two vectors $A-$ and $B-$ are orthogonal to\neach other, if their scalar product is zero\ni.e. $A-$.$B-$ = 0.\n\nHere, $A-=\\cos\\omega t\\hat{i}+\\sin\\omega t\\hat{j}$\n\nand $B-=\\cos\\frac{\\omega t}{2}\\hat{i}+\\sin\\frac{\\omega t}{2}\\hat{j}$\n\n$\\therefore A-.B-=(\\cos\\omega t\\hat{i}+\\sin\\omega t\\hat{j})(\\cos\\frac{\\omega t}{2}\\hat{i}+\\sin\\frac{\\omega t}{2}\\hat{j})$\n\n= $\\cos\\omega t\\cos\\frac{\\omega t}{2}+\\sin\\omega t\\sin\\frac{\\omega t}{2}$\n\n$(\\because\\hat{i}.\\hat{i}=\\hat{j}.\\hat{j}=1and\\hat{i}.\\hat{j}=\\hat{j}.\\hat{i}=0)$\n\n= $\\cos(\\omega t-\\frac{\\omega t}{2})$\n\n($\\because\\cos(A-B)=cosAcosB+sinAsinB$)\n\nBut $A-.B-=0$ (as $A-$ and $B-$ are orthogonal to each\nother)\n\n$\\therefore\\cos(\\omega t-\\frac{\\omega t}{2})=0$\n\n$\\cos(\\omega t-\\frac{\\omega t}{2})=\\cos\\frac{\\pi}{2}or\\omega t-\\frac{\\omega t}{2}=\\frac{\\pi}{2}$\n\n$\\frac{\\omega t}{2}=\\frac{\\pi}{2}ort=\\frac{\\pi}{\\omega}$"
  ],
  [
    "The position vector of a particle $\\overrightarrow{R}$ as a function of time is given by $\\overrightarrow{R}$ = 4sin(2$\\pi$t)$\\hat{i}$ + 4cos(2$\\pi$t)$\\hat{j}$. Where R is in meters, t is in seconds and $\\hat{i}$ and $\\hat{j}$ denote unit vectors along x-and y-directions, respectively. Which one of the following statements is wrong for the motion of particle?",
    [
      "Magnitude of the velocity of particle is 8 meter/second.",
      "Path of the particle is a circle of radius 4 meter.",
      "Acceleration vector is along $-$$\\overrightarrow{R}$.",
      "Magnitude of acceleration vector is $\\frac{{v}^2}{R}$\nwhere v is the velocity of particle."
    ],
    1,
    "AIPMT 2015 · Uniform Circular Motion",
    "Here, $\\overrightarrow{R}=4\\sin(2\\pi t)\\hat{i}+4\\cos(2\\pi t)\\hat{j}$\n\nThe velocity of the particle is\n\n$\\overrightarrow{v}=\\frac{d\\overrightarrow{R}}{dt}=\\frac{d}{dt}[4\\sin(2\\pi t)\\hat{i}+4\\cos(2\\pi t)\\hat{j}]$\n\n$=8\\pi cos(2\\pi t)\\hat{i}-8\\pi sin(2\\pi t)\\hat{j}$\n\nIts magnitude is\n\n$|\\overrightarrow{v}|=\\sqrt{{(8\\pi\\cos(2\\pi t))}^2+{(-8\\pi\\sin(2\\pi t))}^2}$\n\n$=\\sqrt{64{\\pi}^2{\\cos}^2(2\\pi t)+64{\\pi}^2{\\sin}^2(2\\pi t)}$\n\n$=\\sqrt{64{\\pi}^2[{\\cos}^2(2\\pi t)+{\\sin}^2(2\\pi t)]}$\n\n$=\\sqrt{64{\\pi}^2}$     (as sin[[SUP:2]]$\\theta$ + cos[[SUP:2]]$\\theta$ = 1)\n\n= 8$\\pi$ m/s"
  ],
  [
    "Two particles A and B, move with constant velocities $\\overrightarrow{{v}_1}$ and $\\overrightarrow{{v}_2}$. At the initial moment their position vectors are $\\overrightarrow{{r}_1}$ and $\\overrightarrow{{r}_2}$ respectively. The condition for particles A and B for their collision is",
    [
      "${\\overrightarrow{r}}_1\\times{\\overrightarrow{v}}_1={\\overrightarrow{r}}_2\\times{\\overrightarrow{v}}_2$",
      "${\\overrightarrow{r}}_1-{\\overrightarrow{r}}_2={\\overrightarrow{v}}_1-{\\overrightarrow{v}}_2$",
      "$\\frac{{\\overrightarrow{r}}_1-{\\overrightarrow{r}}_2}{|{\\overrightarrow{r}}_1-{\\overrightarrow{r}}_2|}=\\frac{{\\overrightarrow{v}}_2-{\\overrightarrow{v}}_1}{|{\\overrightarrow{v}}_2-{\\overrightarrow{v}}_1|}$",
      "${\\overrightarrow{r}}_1.{\\overrightarrow{v}}_1={\\overrightarrow{r}}_2.{\\overrightarrow{v}}_2$"
    ],
    3,
    "AIPMT 2015 · Relative Velocity in Two Dimensions",
    "For collision ${\\overrightarrow{V}}_{B/A}$ should be along\n\n$B\\rightarrow A-({\\overrightarrow{r}}_{A/B})$\n\nSo, $\\frac{\\overrightarrow{{V}_2}-\\overrightarrow{{V}_1}}{|\\overrightarrow{{V}_2}-\\overrightarrow{{V}_1}|}=\\frac{\\overrightarrow{{r}_1}-\\overrightarrow{{r}_2}}{|\\overrightarrow{{r}_1}-\\overrightarrow{{r}_2}|}$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_b2748a44f919.webp]]"
  ],
  [
    "A ship A is moving Westwards with a speed of 10 km h[[SUP:$-$1]] and a ship B 100 km South of A, is moving Northwards with a speed of 10 km h[[SUP:$-$1]]. The time after which the distance between them becomes shortest, is",
    [
      "$5\\sqrt{2}$ h",
      "$10\\sqrt{2}$ h",
      "0 h",
      "5 h"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Relative Velocity in Two Dimensions",
    "${\\overrightarrow{V}}_{A}=10(-\\hat{i})$\n\n${\\overrightarrow{V}}_{B}=10(\\hat{j})$\n\n${\\overrightarrow{V}}_{BA}=10\\hat{\\mathrm{j}}+10\\hat{i}=10\\sqrt{2}\\mathrm{km}/\\mathrm{h}$\n\nDistance OB = 100 cos 45° = 50$\\sqrt{2}$ km\n\n[[IMG:/assets/pyq-diagrams/physics/diag_d34a93978cb6.webp]]\n\nTime taken to reach the shortest distance between\n\nA and B = $\\frac{OB}{{V}_{BA}\\rightarrow\\leftarrow}=\\frac{50\\sqrt{2}}{10\\sqrt{2}}=5h$"
  ],
  [
    "A projectile is fired from the surface of the earth with a velocity of 5 m s[[SUP:$-$1]] and angle $\\theta$\nwith the horizontal. Another projectile fired from another planet with a velocity of 3 m s[[SUP:$-$1]] at the same angle follows a trajectory which is identical with the trajectory of the projectile fired from the earth. The value of the acceleration due to gravity on the planet is (in m s[[SUP:$-$2]]) is\n\n(Given g = 9.8 m s[[SUP:$-$2]])",
    [
      "3.5",
      "5.9",
      "16.3",
      "110.8"
    ],
    1,
    "AIPMT 2014 · Projectile Motion",
    "The equation of trajectory is\n\n$y=x\\tan\\theta-\\frac{g{x}^2}{2{u}^2{\\cos}^2\\theta}$\n\nwhere $\\theta$ is the angle of projection and u is the\nvelocity with which projectile is projected.\nFor equal trajectories and for same angles of\nprojection,\n\n$\\frac{g}{{u}^2}$ = constant\n\nAccording to the question, $\\frac{9.8}{{5}^2}=\\frac{g'}{{3}^2}$\n\nwhere g' is acceleration due to gravity on the planet.\n\n$g'=\\frac{9.8\\times 9}{25}=3.5m{s}^{-2}$"
  ],
  [
    "A particle is moving such that its position coordinates (x, y) are (2 m, 3 m) at time t = 0, (6 m, 7 m)\n\nat time t = 2 s and (13 m, 14 m) at time t = 5 s.\n\nAverage velocity vector $({\\overrightarrow{v}}_{av})$ from t = 0 to t = 5 s is",
    [
      "$\\frac{1}{5}(13\\hat{i}+14\\hat{j})$",
      "$\\frac{7}{3}(\\hat{i}+\\hat{j})$",
      "$2(\\hat{i}+\\hat{j})$",
      "$\\frac{11}{5}(\\hat{i}+\\hat{j})$"
    ],
    4,
    "AIPMT 2014 · Motion in A Plane With Constant Acceleration",
    "${v}_{av}\\rightarrow\\leftarrow=\\frac{\\Delta\\overrightarrow{r}(displacement)}{\\Delta t(timetaken)}$\n\n$=\\frac{(13-2)\\hat{i}+(14-3)\\hat{j}}{5-0}=\\frac{11}{5}(i+j)$"
  ],
  [
    "Vectors $\\overrightarrow{A},\\overrightarrow{B}$ and $\\overrightarrow{C}$ are such that $\\overrightarrow{A}.\\overrightarrow{B}=0$ and $\\overrightarrow{A}.\\overrightarrow{C}=0$. Then the vector parallel to $\\overrightarrow{A}$ is",
    [
      "$\\overrightarrow{A}\\times\\overrightarrow{B}$",
      "$\\overrightarrow{B}+\\overrightarrow{C}$",
      "$\\overrightarrow{B}\\times\\overrightarrow{C}$",
      "$\\overrightarrow{B}$ and $\\overrightarrow{C}$"
    ],
    3,
    "NEET 2013 (Karnataka) · Vectors",
    "Vector triple product of three vectors $\\overrightarrow{A}$, $\\overrightarrow{B}$ and $\\overrightarrow{C}$ is\n\n$\\overrightarrow{A}\\times(\\overrightarrow{B}\\times\\overrightarrow{C})=(\\overrightarrow{A}.\\overrightarrow{C})\\overrightarrow{B}-(\\overrightarrow{A}.\\overrightarrow{B})\\overrightarrow{C}$\n\nGiven: $\\overrightarrow{A}.\\overrightarrow{B}=0,\\overrightarrow{A}.\\overrightarrow{C}=0$\n\n$\\therefore$$\\overrightarrow{A}\\times(\\overrightarrow{B}\\times\\overrightarrow{C})=0$\n\nThus the vector $\\overrightarrow{A}$\nis parallel to vector $\\overrightarrow{B}\\times\\overrightarrow{C}$\n."
  ],
  [
    "The velocity of a projectile at the initial point A is $(2\\hat{i}+3\\hat{j})$ m/s. Its velocity (in m/s) at point B is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2013_q118_1.webp]]",
    [
      "$2\\hat{i}-3\\hat{j}$",
      "$2\\hat{i}+3\\hat{j}$",
      "$-$$2\\hat{i}-3\\hat{j}$",
      "$-$$2\\hat{i}+3\\hat{j}$"
    ],
    1,
    "NEET 2013 · Projectile Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_13a823897513.webp]]\n\nAt point B X component of velocity remains\nunchanged while Y component reverses its\ndirection.\n\n$\\therefore$ The velocity of the projectile at point B is\n$2\\hat{i}-3\\hat{j}$ m/s."
  ],
  [
    "The horizontal range and the maximum height of a projectile are equal. The angle of projection of the projectile is",
    [
      "$\\theta$ = tan[[SUP:$-$1]]$(\\frac{1}{4})$",
      "$\\theta$ = tan[[SUP:$-$1]](4)",
      "$\\theta$ = tan[[SUP:$-$1]](2)",
      "$\\theta$ = 45[[SUP:o]]"
    ],
    2,
    "AIPMT 2012 Prelims · Projectile Motion",
    "Horizontal range\n\n$R=\\frac{{u}^2\\sin 2\\theta}{g}$     ......(1)\n\nMaximum height\n\n$H=\\frac{{u}^2{\\sin}^2\\theta}{2g}$       .....(2)\n\nAccording to the problem\nR = H\n\n$\\frac{{u}^2\\sin 2\\theta}{g}$ = $\\frac{{u}^2{\\sin}^2\\theta}{2g}$\n\n$\\Rightarrow 2\\sin\\theta\\cos\\theta=\\frac{{\\sin}^2\\theta}{2}$\n\n$2\\cos\\theta=\\frac{\\sin\\theta}{2}$\n\n$\\Rightarrow\\cot\\theta=\\frac{1}{4}$\n\n$\\Rightarrow\\tan\\theta=4$\n\n$\\Rightarrow\\theta={\\tan}^{-1}(4)$"
  ],
  [
    "A particle has initial velocity $(2\\overrightarrow{i}+3\\overrightarrow{j})$ and acceleration $(0.3\\overrightarrow{i}+0.2\\overrightarrow{j})$. The magnitude of velocity after 10 seconds will be",
    [
      "$9\\sqrt{2}$",
      "$5\\sqrt{2}$",
      "5 units",
      "9 units"
    ],
    2,
    "AIPMT 2012 Prelims · Motion in A Plane With Constant Acceleration",
    "$\\overrightarrow{v}=\\overrightarrow{u}+\\overrightarrow{a}t=(2\\overrightarrow{i}+3\\overrightarrow{j})+(0.3\\overrightarrow{i}+0.2\\overrightarrow{j})\\times 10$\n\n$=5\\overrightarrow{i}+5\\overrightarrow{j}$\n\n$\\therefore|\\overrightarrow{v}|=\\sqrt{{5}^2+{5}^2}=5\\sqrt{2}$ units"
  ],
  [
    "A projectile is fired at an angle of 45[[SUP:o]] with the horizontal. Elevation angle of the projectile at its highest point as seen from the point of projection, is",
    [
      "45[[SUP:o]]",
      "60[[SUP:o]]",
      "tan[[SUP:$-$1]] $(\\frac{1}{2})$",
      "tan[[SUP:$-$1]] $(\\frac{\\sqrt{3}}{2})$"
    ],
    3,
    "AIPMT 2011 Mains · Projectile Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_e0c6d052431b.webp]]\n\nLet $\\phi$ be elevation angle of the projectile at its\nhighest point as seen from the point of projection\nO and $\\theta$ be angle of projection with the horizontal.\n\nFrom figure, tan$\\phi$ = $\\frac{H}{R/2}$      ....(1)\n\nIn case of projectile motion\n\nMaximum height H = $\\frac{{u}^2{\\sin}^2\\theta}{2g}$\n\nHorizontal range, R = $\\frac{{u}^2\\sin\\theta}{g}$\n\nSubstituting these values of H and R in (1), we get\n\n$\\tan\\phi=\\frac{\\frac{u2\\sin 2\\theta}{2g}}{\\frac{u2\\sin 2\\theta}{2g}}$\n\n$\\tan\\phi=\\frac{{\\sin}^2\\theta}{\\sin 2\\theta}=\\frac{{\\sin}^2\\theta}{2\\sin\\theta\\cos\\theta}$\n\n= $\\frac{1}{2}\\tan\\theta$\n\n$\\tan\\phi=\\frac{1}{2}\\tan{45}^{\\circ}=\\frac{1}{2}$\n\nHere, $\\theta$ = 45°\n\n$\\therefore$ $\\tan\\phi=\\frac{1}{2}\\tan{45}^{\\circ}=\\frac{1}{2}$    $(\\because\\tan{45}^{\\circ}=1)$\n\n$\\phi={\\tan}^{-1}(\\frac{1}{2})$"
  ],
  [
    "A particle moves in a circle of radius 5 cm with constant speed and time period 0.2$\\pi$ s. The acceleration of the particle is",
    [
      "15 m/s[[SUP:2]]",
      "25 m/s[[SUP:2]]",
      "36 m/s[[SUP:2]]",
      "5 m/s[[SUP:2]]"
    ],
    4,
    "AIPMT 2011 Prelims · Uniform Circular Motion",
    "Centripetal acceleration ${a}_{c}={\\omega}^2r$\n\n$={(\\frac{2\\pi}{T})}^2r$\n\n$={(\\frac{2\\pi}{0.2\\pi})}^2\\times 5\\times{10}^{-2}=5$ m/s[[SUP:2]]"
  ],
  [
    "A missile is fired for maximum range with an initial velocity of 20 m/s. If g = 10 m/s[[SUP:2]], the range of the missile is",
    [
      "40 m",
      "50 m",
      "60 m",
      "20 m"
    ],
    1,
    "AIPMT 2011 Prelims · Projectile Motion",
    "For maximum range, the angle of projection,\n$\\theta$ = 45°.\n\n$\\therefore R=\\frac{{u}^2\\sin 2\\theta}{g}$\n\n$=\\frac{{(20)}^2\\sin(2\\times{45}^{\\circ})}{10}$\n\n$=\\frac{400\\times 1}{10}=40m$"
  ],
  [
    "A body is moving with velocity 30 m/s towards east . After 10 seconds its velocity becomes 40 m/s towards north. The average acceleration of the body is",
    [
      "1 m/s[[SUP:2]]",
      "7 m/s[[SUP:2]]",
      "$\\sqrt{7}$ m/s[[SUP:2]]",
      "5 m/s[[SUP:2]]"
    ],
    4,
    "AIPMT 2011 Prelims · Motion in A Plane With Constant Acceleration",
    "[[IMG:/assets/pyq-diagrams/physics/diag_9a05b1786abb.webp]]\n\nVelocity towards east direction, $\\overrightarrow{{v}_1}=30\\hat{i}$ m/s\n\nVelocity towards north direction, $\\overrightarrow{{v}_2}=40\\hat{j}$ m/s\n\nChange in velocity, $\\Delta\\overrightarrow{v}={\\overrightarrow{v}}_2-{\\overrightarrow{v}}_1$ = $(40\\hat{j}-30\\hat{i})$\n\n$\\therefore|\\Delta\\overrightarrow{v}|=|40\\hat{j}-30\\hat{i}|=50m/s$\n\nAverage acceleration, ${\\overrightarrow{a}}_{av}$ = $\\frac{changeinvelocity}{Timeinterval}$\n\n${\\overrightarrow{a}}_{av}=\\frac{{\\overrightarrow{v}}_2-{\\overrightarrow{v}}_1}{\\Delta t}=\\frac{\\Delta\\overrightarrow{v}}{\\Delta t}$\n\n$|{\\overrightarrow{a}}_{av}|=\\frac{|\\Delta\\overrightarrow{v}|}{\\Delta t}=\\frac{50m/s}{10s}=5m/{s}^2$"
  ],
  [
    "The speed of a projectile at its maximum height is half of its initial speed. The angle of projection is",
    [
      "60[[SUP:o]]",
      "15[[SUP:o]]",
      "30[[SUP:o]]",
      "45[[SUP:o]]"
    ],
    1,
    "AIPMT 2010 Mains · Projectile Motion",
    "Let v be velocity of a projectile at maximum\nheight H.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_c466e3612125.webp]]\n\nv = ucos$\\theta$\n\nAccording to given problem, $v=\\frac{u}{2}$\n\n$\\therefore$ $\\frac{u}{2}=u\\cos\\theta\\Rightarrow\\cos\\theta=\\frac{1}{2}\\Rightarrow\\theta={60}^{\\circ}$"
  ],
  [
    "A particle moves in x-y plane according to rule x = asin$\\omega$t and y = acos$\\omega$t. The particle follows",
    [
      "an elliptical path",
      "a circular path",
      "a parabolic path",
      "a straight line path inclined equally to x and y-axes"
    ],
    2,
    "AIPMT 2010 Mains · Uniform Circular Motion",
    "$x=a\\sin\\omega t$ or $\\frac{x}{a}=\\sin\\omega t$    ....(1)\n\n$y=a\\cos\\omega t$ or $\\frac{y}{a}=\\cos\\omega t$    ....(2)\n\nSquaring and adding, we get\n\n$\\frac{{x}^2}{{a}^2}+\\frac{{y}^2}{{a}^2}=1$    ($\\therefore$ ${\\cos}^2\\omega t+{\\sin}^2\\omega t=1$)\n\nor ${x}^2+{y}^2={a}^2$\n\nThis is the equation of a circle. Hence particle\nfollows a circular path."
  ],
  [
    "A particle has initial velocity $(3\\hat{i}+4\\hat{j})$ and has acceleration $(0.4\\hat{i}+0.3\\hat{j}).$ Its speed after 10 s is",
    [
      "7 units",
      "$7\\sqrt{2}$ units",
      "8.5 units",
      "10 units"
    ],
    2,
    "AIPMT 2010 Prelims · Motion in A Plane With Constant Acceleration",
    "$\\overrightarrow{u}=3\\hat{i}+4\\hat{j}$,  $\\overrightarrow{a}=0.4\\hat{i}+0.3\\hat{j}$\n\n$\\Rightarrow{u}_{x}=3units,{u}_{y}=4units$\n\n${a}_{x}=0.4units,{a}_{y}=0.3units$\n\n$\\therefore$ v[[SUB:x]]= u[[SUB:x]] + a[[SUB:x]] $\\times$ 10 = 3 + 4 = 7 units\n\nand v[[SUB:y]] = 4 + 0.3 $\\times$ 10 = 4 + 3 = 7 units\n\n$\\therefore v=\\sqrt{{v}_{x}^2+{v}_{y}^2}=7\\sqrt{2}$ units"
  ],
  [
    "Six vectors, $\\overrightarrow{a}$ through $\\overrightarrow{f}$ have the magnitudes and directions indicated in the figure. Which of the following statements is true ?\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2010-prelims_q141_1.webp]]",
    [
      "$\\overrightarrow{b}+\\overrightarrow{c}=\\overrightarrow{f}$",
      "$\\overrightarrow{d}+\\overrightarrow{c}=\\overrightarrow{f}$",
      "$\\overrightarrow{d}+\\overrightarrow{e}=\\overrightarrow{f}$",
      "$\\overrightarrow{b}+\\overrightarrow{e}=\\overrightarrow{f}$"
    ],
    3,
    "AIPMT 2010 Prelims · Vectors",
    "Using the law of vector addition, ($\\overrightarrow{d}+\\overrightarrow{e}$) is as shown in the fig.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_4730f80befd9.webp]]\n\n$\\therefore\\overrightarrow{d}+\\overrightarrow{e}=\\overrightarrow{f}$"
  ],
  [
    "$\\overrightarrow{A}$ and $\\overrightarrow{B}$ are two vectors and $\\theta$ is the angle between them, if $|\\overrightarrow{A}\\times\\overrightarrow{B}|=\\sqrt{3}(\\overrightarrow{A}.\\overrightarrow{B}),$ the value of $\\theta$ is",
    [
      "45[[SUP:o]]",
      "30[[SUP:o]]",
      "90[[SUP:o]]",
      "60[[SUP:o]]"
    ],
    4,
    "AIPMT 2007 · Vectors",
    "$|\\overrightarrow{A}\\times\\overrightarrow{B}|=\\sqrt{3}(\\overrightarrow{A}.\\overrightarrow{B})$\n\n$\\therefore$ $AB\\sin\\theta=\\sqrt{3}AB\\cos\\theta$\n\nor $\\tan\\theta=\\sqrt{3}$ or $\\theta={\\tan}^{-1}\\sqrt{3}={60}^{\\circ}$;"
  ],
  [
    "A particle starting from the origin (0, 0) moves in a straight line in the (x, y) plane. Its coordinates at a later time are $(\\sqrt{3},3)$. The path of the particle makes with the x-axis an angle of",
    [
      "45[[SUP:o]]",
      "60[[SUP:o]]",
      "0[[SUP:o]]",
      "30[[SUP:o]]."
    ],
    2,
    "AIPMT 2007 · Motion in A Plane With Constant Acceleration",
    "[[IMG:/assets/pyq-diagrams/physics/diag_97a250ca1e1d.webp]]\n\nLet $\\theta$ be the angle\nwhich the particle makes\nwith an x-axis.\n\nFrom figure,\n\n$\\tan\\theta=\\frac{3}{\\sqrt{3}}=\\sqrt{3}$\n\n$\\Rightarrow\\theta={\\tan}^{-1}(\\sqrt{3})={60}^{\\circ}$"
  ],
  [
    "For angles of projection of a projectile at angle (45[[SUP:o]] $-$ $\\theta$) and (45[[SUP:o]] + $\\theta$), the horizontal range described by the projectile are in the ratio of",
    [
      "2 : 1",
      "1 : 1",
      "2 : 3",
      "1 : 2."
    ],
    2,
    "AIPMT 2006 · Projectile Motion",
    "(45º – $\\theta$) & (45º + $\\theta$) are complementary\nangles as 45º – $\\theta$ + 45º + $\\theta$ = 90º. We know that if\nangle of projection of two projectiles make\ncomplementary angles, their ranges are equal.\nIn this case also, the range will be same. So the\nratio is 1 : 1."
  ],
  [
    "The vectors $\\overrightarrow{A}$ and $\\overrightarrow{B}$ are such that $|\\overrightarrow{A}+\\overrightarrow{B}|=|\\overrightarrow{A}-\\overrightarrow{B}|.$ The angle between the two vectors is",
    [
      "45[[SUP:o]]",
      "90[[SUP:o]]",
      "60[[SUP:o]]",
      "75[[SUP:o]]"
    ],
    2,
    "AIPMT 2006 · Vectors",
    "${|\\overrightarrow{A}+\\overrightarrow{B}|}^2={|\\overrightarrow{A}-\\overrightarrow{B}|}^2$\n\n$={|\\overrightarrow{A}|}^2+{|\\overrightarrow{B}|}^2+2\\overrightarrow{A}\\overrightarrow{B}={A}^2+{B}^2+2AB\\cos\\theta$\n\n$={|\\overrightarrow{A}-\\overrightarrow{B}|}^2={|\\overrightarrow{A}|}^2+{|\\overrightarrow{B}|}^2-2\\overrightarrow{A}.\\overrightarrow{B}$\n\n$={A}^2+{B}^2-2AB\\cos\\theta$\n\nSo, A[[SUP:2]] + B[[SUP:2]] + 2AB cos $\\theta$\n\n= A[[SUP:2]] + B[[SUP:2]] – 2AB cos $\\theta$\n\n4AB cos$\\theta$ = 0 $\\Rightarrow$ cos$\\theta$ = 0\n\n$\\theta$ = 90º\n\nSo, angle between A & B is 90º."
  ],
  [
    "Two boys are standing at the ends A and B of a ground where AB = a. The boy at B starts running in a direction perpendicular to AB with velocity v[[SUB:1]]. The boy at A starts running simultaneously with velocity v and catches the other in a time t, where t is",
    [
      "$\\frac{a}{\\sqrt{{v}^2+{{v}_1}^2}}$",
      "$\\frac{a}{v+{v}_1}$",
      "$\\frac{a}{v-{v}_1}$",
      "$\\sqrt{\\frac{{a}^2}{{v}^2-{{v}_1}^2}}$"
    ],
    4,
    "AIPMT 2005 · Relative Velocity in Two Dimensions",
    "[[IMG:/assets/pyq-diagrams/physics/diag_413189c1f943.webp]]\n\nVelocity of A relative to B is given by\n\n${v}_{A/B}\\rightarrow\\leftarrow=\\overrightarrow{{v}_{A}}-\\overrightarrow{{v}_{B}}=\\overrightarrow{v}-\\overrightarrow{{v}_1}$    ...(i)\n\nBy taking x-components of equation (i), we get\n\n$0=v\\sin\\theta-{v}_1\\Rightarrow\\sin\\theta=\\frac{{v}_1}{v}$    ...(ii)\n\nBy taking Y-components of equation (i), we get\n\n${v}_{y}=v\\cos\\theta$    ...(iii)\n\nTime taken by boy at A to catch the boy at B is\ngiven by\n\nt = $\\frac{\\mathrm{Relative}displacementalongY-axis}{\\mathrm{Relative}velocityalongY-axis}$\n\n= $\\frac{a}{v\\cos\\theta}=\\frac{a}{v.\\sqrt{1-{\\sin}^2\\theta}}=\\frac{a}{v.\\sqrt{1-{(\\frac{v1}{v})}^2}}$\n\n[From equation (ii)]\n\n= $\\frac{a}{v.\\sqrt{\\frac{v2-v21}{v2}}}=\\frac{a}{\\sqrt{{v}^2-{v}_1^2}}$\n\n= $\\sqrt{\\frac{{a}^2}{{v}^2-{v}_1^2}}$"
  ],
  [
    "If a vector $2\\hat{i}+3\\hat{j}+8\\hat{k}$ is perpendicular to the vector $4\\hat{j}-4\\hat{i}+\\alpha\\hat{k},$ then the value of $\\alpha$ is",
    [
      "1/2",
      "$-$ 1/2",
      "1",
      "$-$ 1."
    ],
    2,
    "AIPMT 2005 · Vectors",
    "For two vectors to be perpendicular to each\nother\n\n$\\overrightarrow{A}.\\overrightarrow{B}=0$\n\n$(2\\hat{i}+3\\hat{j}+8\\hat{k}).(4\\hat{j}-4\\hat{i}+\\alpha\\hat{k})=0$\n\n–8 + 12 + 8$\\alpha$ = 0\n\n$\\alpha=-\\frac{4}{8}=-\\frac{1}{2}$"
  ],
  [
    "If $|\\overrightarrow{A}\\times\\overrightarrow{B}|=\\sqrt{3}\\overrightarrow{A}.\\overrightarrow{B}$ then the value of $|\\overrightarrow{A}+\\overrightarrow{B}|$ is",
    [
      "(A[[SUP:2]] + B[[SUP:2]] + AB)[[SUP:1/2]]",
      "${({A}^2+{B}^2+\\frac{AB}{\\sqrt{3}})}^{1/2}$",
      "A + B",
      "(A[[SUP:2]] + B[[SUP:2]] + $\\sqrt{3}$AB)[[SUP:1/2]]."
    ],
    1,
    "AIPMT 2004 · Vectors",
    "$|\\overrightarrow{A}\\times\\overrightarrow{B}|=AB\\sin\\theta$\n\n$\\overrightarrow{A}\\overrightarrow{B}=AB\\cos\\theta$\n\n$|\\overrightarrow{A}\\times\\overrightarrow{B}|=\\sqrt{3}\\overrightarrow{A}\\overrightarrow{B}$\n\n$\\Rightarrow AB\\sin\\theta=\\sqrt{3}AB\\cos\\theta$\n\n$\\Rightarrow\\tan\\theta=\\sqrt{3}$    $\\therefore\\theta$ = 60[[SUP:o]]\n\n$\\therefore$ $|\\overrightarrow{A}+\\overrightarrow{B}|=\\sqrt{{A}^2+{B}^2+2AB\\cos{60}^{\\circ}}$\n\n$=\\sqrt{{A}^2+{B}^2+AB}$ = (A[[SUP:2]] + B[[SUP:2]] + AB)[[SUP:1/2]]"
  ],
  [
    "The vector sum of two forces is perpendicular to their vector differences. In that case, the forces",
    [
      "are equal to each other",
      "are equal to each other in magnitude",
      "are not equal to each other in magnitude",
      "cannot be predicted."
    ],
    2,
    "AIPMT 2003 · Vectors",
    "Given : $(\\overrightarrow{{F}_1}+\\overrightarrow{{F}_2})\\perp(\\overrightarrow{{F}_1}-\\overrightarrow{{F}_2})$\n\n$(\\overrightarrow{{F}_1}+\\overrightarrow{{F}_2}).(\\overrightarrow{{F}_1}-\\overrightarrow{{F}_2})=0$\n\n${F}_1^2-{F}_2^2-\\overrightarrow{{F}_1}.\\overrightarrow{{F}_2}+\\overrightarrow{{F}_2}.\\overrightarrow{{F}_1}=0$\n\n$\\Rightarrow{F}_1^2={F}_2^2$   (i.e. F[[SUB:1]], F[[SUB:2]] are equal to each other in magnitude.)"
  ],
  [
    "A particle A is dropped from a height and another particle B is projected in horizontal direction with speed of 5 m/sec from the same height then correct statement is",
    [
      "particle A will reach at ground first with respect to particle B",
      "particle B will reach at ground first with respect to particle A",
      "both particles will reach at ground simultaneously",
      "both particles will reach at ground with same speed."
    ],
    3,
    "AIPMT 2002 · Projectile Motion",
    "Time required to reach the ground is\ndependent on the vertical motion of the particle.\nVertical motion of both the particles A and B are\nexactly same. Although particle B has an initial\nvelocity, but that is in horizontal direction and it\nhas no component in vertical (component of a vector\nat a direction of 90[[SUP:o]] = 0) direction. Hence they will\nreach the ground simultaneously."
  ],
  [
    "If $|\\overrightarrow{A}+\\overrightarrow{B}|=|\\overrightarrow{A}|+|\\overrightarrow{B}|$ then angle between A and B will be",
    [
      "90[[SUP:o]]",
      "120[[SUP:o]]",
      "0[[SUP:o]]",
      "60[[SUP:o]]."
    ],
    3,
    "AIPMT 2001 · Vectors",
    "$|\\overrightarrow{A}+\\overrightarrow{B}|=|\\overrightarrow{A}|+|\\overrightarrow{B}|$\nif $\\overrightarrow{A}\\parallel\\overrightarrow{B}$.\n$\\therefore$ $\\theta$ = 0[[SUP:o]]"
  ],
  [
    "Two particles having mass M and m are moving in a circular path having radius R and r. If their time period are same then the ratio of angular velocity will be",
    [
      "$\\frac{r}{R}$",
      "$\\frac{R}{r}$",
      "1",
      "$\\sqrt{\\frac{R}{r}}$"
    ],
    3,
    "AIPMT 2001 · Uniform Circular Motion",
    "$\\omega=\\frac{2\\pi}{t}$. As t is same\n\n$\\therefore$ $\\frac{{\\omega}_1}{{\\omega}_2}=1$"
  ],
  [
    "The width of river is 1 km. The velocity of boat is 5 km/hr. The boat covered the width of river along the shortest path in 15 min. Then the velocity of river stream is",
    [
      "3 km/hr",
      "4 km/hr",
      "$\\sqrt{29}$ km/hr",
      "$\\sqrt{41}$ km/hr."
    ],
    1,
    "AIPMT 2000 · Relative Velocity in Two Dimensions",
    "${v}_{\\mathrm{Resultant}}=\\frac{1km}{1/4hr}=4km/hr$\n\n$\\therefore$ ${v}_{River}=\\sqrt{{5}^2-{4}^2}=3km/hr$"
  ],
  [
    "Two projectiles of same mass and with same velocity are thrown at an angle 60[[SUP:o]] and 30[[SUP:o]] with the horizontal, then which will remain same",
    [
      "time of flight",
      "range of projectile",
      "maximum height acquired",
      "all of them."
    ],
    2,
    "AIPMT 2000 · Projectile Motion",
    "Given, u[[SUB:1]] = u[[SUB:2]] = u, ${\\theta}_1$ = 60º, ${\\theta}_2$ = 30º\n\nIn 1[[SUP:st]] case, we know that range\n\n${R}_1=\\frac{{u}^2\\sin 2({60}^{\\circ})}{g}=\\frac{{u}^2\\sin{120}^{\\circ}}{g}$\n\n$=\\frac{{u}^2\\sin({90}^{\\circ}+{30}^{\\circ})}{g}$\n\n$=\\frac{{u}^2(\\cos{30}^{\\circ})}{g}=\\frac{{u}^2\\sqrt{3}}{2g}$\n\nIn 2[[SUP:nd]] case, when ${\\theta}_2$ = 30° , then\n\n${R}_2=\\frac{{u}^2\\sin{60}^{\\circ}}{g}=\\frac{{u}^2\\sqrt{3}}{2g}$\n\n$\\Rightarrow{R}_1={R}_2$"
  ],
  [
    "A man is slipping on a frictionless inclined plane and a bag falls down from the same height. Then the velocity of both is related as",
    [
      "${v}_{B}>{v}_{m}$",
      "${v}_{B}<{v}_{m}$",
      "${v}_{B}={v}_{m}$",
      "${v}_{B}$ and ${v}_{m}$ can't be related."
    ],
    3,
    "AIPMT 2000 · Motion in A Plane With Constant Acceleration",
    "Vertical acceleration in both the cases is\ng, whereas horizontal velocity is constant."
  ],
  [
    "A solid sphere and a hollow sphere are thrown horizontally from a cliff with equal velocities, respectively. Then which sphere reaches first on earth?",
    [
      "Solid sphere",
      "Hollow sphere",
      "Both sphere simultaneously",
      "We cannot say because masses of spheres are not given"
    ],
    3,
    "AIPMT 2000 · Projectile Motion",
    "Both spheres are thrown horizontally, so the initial vertical component of velocity of each is zero.\n\nThe vertical motion is under gravity alone and does not depend on mass, size or whether the sphere is solid or hollow (air resistance neglected).\n\n$h=\\frac{1}{2}g{t}^2\\Rightarrow t=\\sqrt{\\frac{2h}{g}}$, the same for both, so both reach the ground together."
  ],
  [
    "A person swims in a river aiming to reach exactly opposite point on the bank of a river. His speed of swimming is $0.5\\ \\mathrm{m}/\\mathrm{s}$ at an angle ${120}^{\\circ}$ with the direction of flow of water. The speed of water in stream is",
    [
      "$1.0\\ \\mathrm{m}/\\mathrm{s}$",
      "$0.5\\ \\mathrm{m}/\\mathrm{s}$",
      "$0.25\\ \\mathrm{m}/\\mathrm{s}$",
      "$0.43\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    3,
    "AIPMT 1999 · Relative Velocity in Two Dimensions",
    "Let the speed of water be $u$. To reach the exactly opposite point, the resultant velocity must have no component along the flow.\n\nComponent of the swimmer's velocity along the flow $=0.5\\cos{120}^{\\circ}=-0.25\\ \\mathrm{m}/\\mathrm{s}$.\n\n$u+0.5\\cos{120}^{\\circ}=0\\Rightarrow u=0.25\\ \\mathrm{m}/\\mathrm{s}$"
  ],
  [
    "Two racing cars of masses ${m}_1$ and ${m}_2$ are moving in circles of radii ${r}_1$ and ${r}_2$ respectively. Their speeds are such that each makes a complete circle in the same time $t$. The ratio of the angular speeds of the first to the second car is",
    [
      "$1:1$",
      "${m}_1:{m}_2$",
      "${r}_1:{r}_2$",
      "${m}_1{m}_2:{r}_1{r}_2$"
    ],
    1,
    "AIPMT 1999 · Uniform Circular Motion",
    "Angular speed $\\omega=\\frac{2\\pi}{T}$, where $T$ is the time for one complete circle.\n\nBoth cars have $T=t$, so ${\\omega}_1={\\omega}_2=\\frac{2\\pi}{t}$.\n\n${\\omega}_1:{\\omega}_2=1:1$, independent of the masses and radii."
  ],
  [
    "The speed of a boat is $5\\ \\mathrm{km}/\\mathrm{h}$ in still water. It crosses a river of width $1.0\\ \\mathrm{km}$ along the shortest possible path in $15\\ \\min$. The velocity of the river water is (in $\\mathrm{km}/\\mathrm{h}$)",
    [
      "5",
      "1",
      "3",
      "4"
    ],
    3,
    "AIPMT 1998 · Relative Velocity in Two Dimensions",
    "Given: speed of boat in still water ${v}_{b}=5\\ \\mathrm{km}/\\mathrm{h}$, width $d=1.0\\ \\mathrm{km}$, time $t=15\\ \\min=\\frac{1}{4}\\ \\mathrm{h}$.\n\nAlong the shortest path (straight across) the resultant velocity is perpendicular to the bank: $v=\\frac{d}{t}=\\frac{1.0}{1/4}=4\\ \\mathrm{km}/\\mathrm{h}$.\n\nThe boat's velocity relative to water is the hypotenuse: ${v}_{b}^2={v}^2+{v}_{r}^2$.\n\n${v}_{r}=\\sqrt{{5}^2-{4}^2}=\\sqrt{9}=3\\ \\mathrm{km}/\\mathrm{h}$"
  ],
  [
    "Two particles $A$ and $B$ are connected by a rigid rod $AB$. The rod slides along perpendicular rails as shown here. The velocity of $A$ to the right is $10\\ \\mathrm{m}/\\mathrm{s}$. What is the velocity of $B$ when angle $\\alpha={60}^{\\circ}$?\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1998_q121_1.webp]]",
    [
      "$9.8\\ \\mathrm{m}/\\mathrm{s}$",
      "$10\\ \\mathrm{m}/\\mathrm{s}$",
      "$5.8\\ \\mathrm{m}/\\mathrm{s}$",
      "$17.3\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    3,
    "AIPMT 1998 · Vectors",
    "Let the rod have length $L$, with $OA=x$ and $OB=y$. In the figure $\\alpha$ is the angle between the rod and the horizontal rail at $A$, so $x=L\\cos\\alpha$, $y=L\\sin\\alpha$.\n\nThe rod is rigid: ${x}^2+{y}^2={L}^2$. Differentiating with respect to time, $x\\frac{dx}{dt}+y\\frac{dy}{dt}=0$.\n\n$|{v}_{B}|={v}_{A}\\frac{x}{y}={v}_{A}\\cot\\alpha=10\\times\\cot{60}^{\\circ}=\\frac{10}{\\sqrt{3}}$\n\n$|{v}_{B}|\\approx 5.77\\ \\mathrm{m}/\\mathrm{s}\\approx 5.8\\ \\mathrm{m}/\\mathrm{s}$ (downwards)"
  ],
  [
    "Identify the vector quantity among the following",
    [
      "distance",
      "angular momentum",
      "heat",
      "energy"
    ],
    2,
    "AIPMT 1997 · Vectors",
    "Angular momentum $\\vec{L}=\\vec{r}\\times\\vec{p}$ has both magnitude and direction (along the axis of rotation), so it is a vector.\n\nDistance, heat and energy have magnitude only; they are scalars."
  ],
  [
    "The vectors $\\vec{A}$ and $\\vec{B}$ are such that $|\\vec{A}+\\vec{B}|=|\\vec{A}-\\vec{B}|$. The angle between the two vectors is",
    [
      "${45}^{\\circ}$",
      "${90}^{\\circ}$",
      "${60}^{\\circ}$",
      "${75}^{\\circ}$"
    ],
    2,
    "AIPMT 1996 · Vectors",
    "Squaring both sides: ${A}^2+{B}^2+2AB\\cos\\theta={A}^2+{B}^2-2AB\\cos\\theta$\n\n$4AB\\cos\\theta=0\\Rightarrow\\cos\\theta=0$\n\n$\\theta={90}^{\\circ}$"
  ],
  [
    "A body is whirled in a horizontal circle of radius 20 cm. It has an angular velocity of 10 rad/s. What is its linear velocity at any point on circular path?",
    [
      "20 m/s",
      "$\\sqrt{2}$ m/s",
      "10 m/s",
      "2 m/s"
    ],
    4,
    "AIPMT 1996 · Uniform Circular Motion",
    "$r=20\\ \\mathrm{cm}=0.20\\ \\mathrm{m}$, $\\omega=10\\ \\mathrm{rad}/\\mathrm{s}$\n\nLinear velocity: $v=\\omega r=10\\times 0.20=2\\ \\mathrm{m}/\\mathrm{s}$"
  ],
  [
    "The position vector of a particle is $\\vec{r}=(a\\cos\\omega t)\\hat{i}+(a\\sin\\omega t)\\hat{j}$. The velocity of the particle is",
    [
      "directed towards the origin",
      "directed away from the origin",
      "parallel to the position vector",
      "perpendicular to the position vector"
    ],
    4,
    "AIPMT 1995 · Uniform Circular Motion",
    "$\\vec{v}=\\frac{d\\vec{r}}{dt}=(-a\\omega\\sin\\omega t)\\hat{i}+(a\\omega\\cos\\omega t)\\hat{j}$\n\n$\\vec{v}\\cdot\\vec{r}=-{a}^2\\omega\\sin\\omega t\\cos\\omega t+{a}^2\\omega\\sin\\omega t\\cos\\omega t=0$\n\nSo the velocity is perpendicular to the position vector (tangent to the circle of radius $a$)."
  ],
  [
    "The angular speed of a flywheel making 120 revolutions/minute is",
    [
      "$4\\pi$ rad/s",
      "$4{\\pi}^2$ rad/s",
      "$\\pi$ rad/s",
      "$2\\pi$ rad/s"
    ],
    1,
    "AIPMT 1995 · Uniform Circular Motion",
    "Frequency $\\nu=\\frac{120}{60}=2$ revolutions per second\n\n$\\omega=2\\pi\\nu=2\\pi\\times 2=4\\pi\\ \\mathrm{rad}/\\mathrm{s}$"
  ],
  [
    "The angle between the two vectors $\\vec{A}=3\\hat{i}+4\\hat{j}+5\\hat{k}$ and $\\vec{B}=3\\hat{i}+4\\hat{j}-5\\hat{k}$ will be",
    [
      "${90}^{\\circ}$",
      "${180}^{\\circ}$",
      "zero",
      "${45}^{\\circ}$"
    ],
    1,
    "AIPMT 1994 · Vectors",
    "Scalar product: $\\vec{A}\\cdot\\vec{B}=(3)(3)+(4)(4)+(5)(-5)=9+16-25=0$\n\nSo $\\cos\\theta=\\frac{\\vec{A}\\cdot\\vec{B}}{AB}=0\\Rightarrow\\theta={90}^{\\circ}$"
  ],
  [
    "A boat is sent across a river with a velocity of $8\\ \\mathrm{km}{\\mathrm{h}}^{-1}$. If the resultant velocity of boat is $10\\ \\mathrm{km}{\\mathrm{h}}^{-1}$, then velocity of river is",
    [
      "$12.8\\ \\mathrm{km}{\\mathrm{h}}^{-1}$",
      "$6\\ \\mathrm{km}{\\mathrm{h}}^{-1}$",
      "$8\\ \\mathrm{km}{\\mathrm{h}}^{-1}$",
      "$10\\ \\mathrm{km}{\\mathrm{h}}^{-1}$"
    ],
    2,
    "AIPMT 1994 · Relative Velocity in Two Dimensions",
    "The boat's velocity relative to water ($8\\ \\mathrm{km}{\\mathrm{h}}^{-1}$, across the river) is perpendicular to the river velocity $u$ (along the bank).\n\nResultant: ${10}^2={8}^2+{u}^2$\n\n$u=\\sqrt{100-64}=6\\ \\mathrm{km}{\\mathrm{h}}^{-1}$"
  ],
  [
    "A boat is sent across a river with a velocity of $8\\ \\mathrm{km}{\\mathrm{h}}^{-1}$. If the resultant velocity of boat is $10\\ \\mathrm{km}{\\mathrm{h}}^{-1}$, then velocity of river is",
    [
      "$12.8\\ \\mathrm{km}{\\mathrm{h}}^{-1}$",
      "$6\\ \\mathrm{km}{\\mathrm{h}}^{-1}$",
      "$8\\ \\mathrm{km}{\\mathrm{h}}^{-1}$",
      "$10\\ \\mathrm{km}{\\mathrm{h}}^{-1}$"
    ],
    2,
    "AIPMT 1993 · Relative Velocity in Two Dimensions",
    "The boat's velocity relative to water ($8\\ \\mathrm{km}{\\mathrm{h}}^{-1}$, across the river) is perpendicular to the river velocity $u$ (along the bank).\n\nResultant: ${10}^2={8}^2+{u}^2$\n\n$u=\\sqrt{100-64}=6\\ \\mathrm{km}{\\mathrm{h}}^{-1}$"
  ],
  [
    "If a body $A$ of mass $M$ is thrown with velocity $v$ at an angle of ${30}^{\\circ}$ to the horizontal and another body $B$ of the same mass is thrown with the same speed at an angle of ${60}^{\\circ}$ to the horizontal, the ratio of horizontal range of $A$ to $B$ will be",
    [
      "1 : 3",
      "1 : 1",
      "$1:\\sqrt{3}$",
      "$\\sqrt{3}:1$"
    ],
    2,
    "AIPMT 1992 · Projectile Motion",
    "Horizontal range $R=\\frac{{v}^2\\sin 2\\theta}{g}$ (independent of mass)\n\n$\\frac{{R}_{A}}{{R}_{B}}=\\frac{\\sin{60}^{\\circ}}{\\sin{120}^{\\circ}}=1$\n\nComplementary angles of projection (${30}^{\\circ}$ and ${60}^{\\circ}$) give equal ranges, so the ratio is $1:1$."
  ],
  [
    "The resultant of $\\vec{A}\\times 0$ will be equal to",
    [
      "zero",
      "$A$",
      "zero vector",
      "unit vector"
    ],
    3,
    "AIPMT 1992 · Vectors",
    "Multiplying a vector by the scalar zero gives a vector of zero magnitude.\n\nThe result is still a vector, the null or zero vector $\\vec{0}$, not the scalar zero."
  ],
  [
    "A particle of mass $M$ is moving in a horizontal circle of radius $R$ with uniform speed $v$. When it moves from one point to a diametrically opposite point, its",
    [
      "kinetic energy change by $M{v}^2/4$",
      "momentum does not change",
      "momentum change by $2Mv$",
      "kinetic energy changes by $M{v}^2$"
    ],
    3,
    "AIPMT 1992 · Uniform Circular Motion",
    "The speed is constant, so the kinetic energy does not change.\n\nAt the diametrically opposite point the velocity is reversed: ${\\vec{v}}_2=-{\\vec{v}}_1$.\n\n$|\\Delta\\vec{p}|=|M{\\vec{v}}_2-M{\\vec{v}}_1|=2Mv$."
  ],
  [
    "The vectors $\\vec{A}$ and $\\vec{B}$ are such that $|\\vec{A}+\\vec{B}|=|\\vec{A}-\\vec{B}|$. The angle between the two vectors is",
    [
      "${45}^{\\circ}$",
      "${90}^{\\circ}$",
      "${60}^{\\circ}$",
      "${75}^{\\circ}$"
    ],
    2,
    "AIPMT 1991 · Vectors",
    "Squaring both sides: ${A}^2+{B}^2+2AB\\cos\\theta={A}^2+{B}^2-2AB\\cos\\theta$\n\n$4AB\\cos\\theta=0\\Rightarrow\\cos\\theta=0$\n\n$\\theta={90}^{\\circ}$"
  ],
  [
    "If a body $A$ of mass $M$ is thrown with velocity $v$ at an angle of ${30}^{\\circ}$ to the horizontal and another body $B$ of the same mass is thrown with the same speed at an angle of ${60}^{\\circ}$ to the horizontal, the ratio of horizontal range of $A$ to $B$ will be",
    [
      "1 : 3",
      "1 : 1",
      "$1:\\sqrt{3}$",
      "$\\sqrt{3}:1$"
    ],
    2,
    "AIPMT 1990 · Projectile Motion",
    "Horizontal range $R=\\frac{{v}^2\\sin 2\\theta}{g}$ (independent of mass)\n\n$\\frac{{R}_{A}}{{R}_{B}}=\\frac{\\sin{60}^{\\circ}}{\\sin{120}^{\\circ}}=1$\n\nComplementary angles of projection (${30}^{\\circ}$ and ${60}^{\\circ}$) give equal ranges, so the ratio is $1:1$."
  ],
  [
    "An electric fan has blades of length 30 cm measured from the axis of rotation. If the fan is rotating at 120 rpm, the acceleration of a point on the tip of the blade is",
    [
      "$1600\\ \\mathrm{m}{\\mathrm{s}}^{-2}$",
      "$47.4\\ \\mathrm{m}{\\mathrm{s}}^{-2}$",
      "$23.7\\ \\mathrm{m}{\\mathrm{s}}^{-2}$",
      "$50.55\\ \\mathrm{m}{\\mathrm{s}}^{-2}$"
    ],
    2,
    "AIPMT 1990 · Uniform Circular Motion",
    "$\\omega=2\\pi\\times\\frac{120}{60}=4\\pi\\ \\mathrm{rad}/\\mathrm{s}$, $r=0.30\\ \\mathrm{m}$\n\nAt constant speed the tip has only centripetal acceleration:\n\n$a={\\omega}^2r=16{\\pi}^2\\times 0.30\\approx 47.4\\ \\mathrm{m}{\\mathrm{s}}^{-2}$"
  ],
  [
    "The maximum range of a gun of horizontal terrain is 16 km. If $g=10\\ \\mathrm{m}{\\mathrm{s}}^{-2}$, then muzzle velocity of a shell must be",
    [
      "$160\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$200\\sqrt{2}\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$400\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$800\\ \\mathrm{m}{\\mathrm{s}}^{-1}$"
    ],
    3,
    "AIPMT 1990 · Projectile Motion",
    "Maximum range (at ${45}^{\\circ}$): ${R}_{\\max}=\\frac{{u}^2}{g}$\n\n${u}^2={R}_{\\max}g=16000\\times 10=1.6\\times{10}^5\\ {\\mathrm{m}}^2{\\mathrm{s}}^{-2}$\n\n$u=400\\ \\mathrm{m}{\\mathrm{s}}^{-1}$"
  ],
  [
    "If the angle between the vectors $\\vec{A}$ and $\\vec{B}$ is $\\theta$, the value of the product $(\\vec{B}\\times\\vec{A})\\cdot\\vec{A}$ is equal to",
    [
      "$B{A}^2\\sin\\theta$",
      "$B{A}^2\\cos\\theta$",
      "$B{A}^2\\sin\\theta\\cos\\theta$",
      "zero"
    ],
    4,
    "AIPMT 1989 · Vectors",
    "$\\vec{B}\\times\\vec{A}$ is perpendicular to the plane of $\\vec{A}$ and $\\vec{B}$, hence perpendicular to $\\vec{A}$.\n\nThe dot product of two perpendicular vectors is zero: $(\\vec{B}\\times\\vec{A})\\cdot\\vec{A}=|\\vec{B}\\times\\vec{A}|A\\cos{90}^{\\circ}=0$"
  ],
  [
    "A bus is moving on a straight road towards north with a uniform speed of 50 km/hour then it turns left through ${90}^{\\circ}$. If the speed remains unchanged after turning, the increase in the velocity of bus in the turning process is",
    [
      "70.7 km/hr along south-west direction",
      "zero",
      "50 km/hr along west",
      "70.7 km/hr along north-west direction"
    ],
    1,
    "AIPMT 1989 · Vectors",
    "Take east along $\\hat{i}$ and north along $\\hat{j}$. Initially ${\\vec{v}}_1=50\\hat{j}$; turning left from north the bus moves west: ${\\vec{v}}_2=-50\\hat{i}$\n\n$\\Delta\\vec{v}={\\vec{v}}_2-{\\vec{v}}_1=-50\\hat{i}-50\\hat{j}$\n\n$|\\Delta\\vec{v}|=50\\sqrt{2}\\approx 70.7\\ \\mathrm{km}/\\mathrm{h}$\n\nBoth components are negative (towards west and towards south), so $\\Delta\\vec{v}$ points south-west."
  ],
  [
    "The magnitude of vectors $\\vec{A}$, $\\vec{B}$ and $\\vec{C}$ are 3, 4 and 5 units respectively. If $\\vec{A}+\\vec{B}=\\vec{C}$, the angle between $\\vec{A}$ and $\\vec{B}$ is",
    [
      "$\\pi/2$",
      "${\\cos}^{-1}(0.6)$",
      "${\\tan}^{-1}(7/5)$",
      "$\\pi/4$"
    ],
    1,
    "AIPMT 1988 · Vectors",
    "Since $\\vec{C}=\\vec{A}+\\vec{B}$: ${C}^2={A}^2+{B}^2+2AB\\cos\\theta$\n\n$25=9+16+24\\cos\\theta\\Rightarrow\\cos\\theta=0$\n\nSo $\\theta=\\pi/2$ ($\\vec{A}$ and $\\vec{B}$ are perpendicular)."
  ],
  [
    "A stone tied to the end of a string of 1 m long is whirled in a horizontal circle with a constant speed. If the stone makes 22 revolutions in 44 seconds, what is the magnitude and direction of acceleration of the stone ?",
    [
      "${\\pi}^2$ m s[[SUP:$-$2]] and direction along the radius towards the centre",
      "${\\pi}^2$ m s[[SUP:$-$2]] and direction along the radius away from the centre",
      "${\\pi}^2$ m s[[SUP:$-$2]] and direction along the tangent to the circle",
      "${\\pi}^2$/4 ms[[SUP:$-$2]] and direction along the radius towards the centre."
    ],
    1,
    "AIPMT 2005 · Uniform Circular Motion",
    "${a}_{r}={\\omega}^2R$ & ${a}_{t}=\\frac{dv}{dt}=0$\n\nor, a[[SUB:r]] = (2$\\pi$n)[[SUP:2]]R = 4${\\pi}^2$n[[SUP:2]]R\n\n= $4{\\pi}^2{(\\frac{22}{44})}^2{(1)}^2$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_cf263975ef05.webp]]\n\na[[SUB:net]]= a[[SUB:r]] = ${\\pi}^2$ms[[SUP:–2]] and direction along the radius\ntowards the centre."
  ]
];

export const phy03Pyqs: Question[] = buildChapterPyqs('phy-ch3', RAW_PYQS);
