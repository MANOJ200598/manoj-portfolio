// Edit this file to update the site. No component changes needed.
const gh = 'https://github.com/MANOJ200598'

export const profile = {
  name: 'Manoj Sajjan',
  email: 'manmith21@gmail.com',
  github: gh,
  linkedin: 'https://www.linkedin.com/in/manojsajjan',
  resume: '/Manoj_Sajjan_Resume.pdf',
}

export const hardware = [
  {
    title: 'Kelvyx Energy: Affordable BMS',
    status: 'In development',
    visual: 'bms',
    text: 'Our newly started startup. I am currently focused on building a battery management system for small-sector vehicles, with a target cost of ₹4,000–5,000.',
    tags: ['Battery Management', 'Small EVs', 'Startup'],
    links: [['Kelvyx website', 'https://kelvyxenergy-nine.vercel.app']],
  },
  {
    title: 'NexaRescue: Smart Mine Safety Rover',
    status: 'SIH 2026 · Proposed system, early prototyping',
    images: [
      ['sub-front', 'Ground substation prototype enclosure with display'],
      ['sub-inside', 'Inside the substation: wiring, boards and battery'],
      ['sub-side', 'Substation side view with ventilation slots'],
      ['app-live', 'Air quality app: live readings'],
      ['app-trends', 'Air quality app: trend charts'],
      ['imu', 'IMU 3D route mapping simulation'],
    ],
    text: 'Team Nexcavate’s concept for underground mine safety: gas monitoring, worker tracking and rover-based inspection. The repository holds substation prototype photos and IMU route simulations. Rover and safety-belt hardware are planned.',
    tags: ['CH32V203', 'ESP32-S3', 'SX1262 LoRa', 'Edge AI', 'IMU'],
    links: [['GitHub', `${gh}/NexaRescue`]],
  },
  {
    title: 'Encoder-Based DC Motor Controller',
    status: 'Design and simulation',
    visual: 'bridge',
    text: 'Designing an H-bridge controller with IR2110S gate drivers and MOSFETs. Targeting PID speed control and encoder-based position control, and studying switching losses in LTspice.',
    tags: ['CH32V203C6T6', 'IR2110S', 'MOSFETs', 'PID', 'LTspice'],
    links: [],
  },
  {
    title: 'e-Yantra Robotics Competition, IIT Bombay',
    status: '2026–27 · Stage 1',
    visual: 'maze',
    text: 'Stage 1 work on the PacBot and Echo-Balancer themes: autonomous maze navigation, PID-based control, simulation and algorithmic problem-solving.',
    tags: ['PacBot', 'Echo-Balancer', 'PID', 'Simulation'],
    links: [],
  },
]

export const others = [
  { title: 'AWS Scalable Web App', text: 'VPC, load balancer and Auto Scaling practice build.', href: `${gh}/aws-scalable-web-application` },
  { title: 'AWS VPC Architecture', text: 'Public and private subnets with a NAT Gateway.', href: `${gh}/aws-vpc-public-private-architecture` },
  { title: 'SeasonalLife (SeasonOS)', text: 'Wellness platform using React and Spring Boot.', href: `${gh}/SeasonalLife` },
  { title: 'Quiz App', text: 'A small software project.' },
]

export const skills = [
  ['Embedded Systems', 'chip', ['STM32', 'ESP32', 'CH32V203', 'Embedded C', 'Sensor Interfacing', 'PWM', 'PID', 'UART', 'SPI', 'I²C']],
  ['Electronics', 'wave', ['Power Electronics', 'MOSFETs', 'Gate Drivers', 'Motor Drives', 'Electrical Machines', 'Digital Electronics', 'Circuit Analysis']],
  ['Design & Simulation', 'board', ['MATLAB', 'Simulink', 'LTspice', 'KiCad', 'PCB Design']],
  ['Programming', 'code', ['C', 'C++', 'Python']],
  ['Cloud (secondary)', 'cloud', ['AWS EC2', 'S3', 'IAM', 'VPC']],
]
