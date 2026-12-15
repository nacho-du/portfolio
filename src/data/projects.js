export const PROJECTS = [


  {
    slug: "kinova-gen3-controllers",
    title: "End-Effector Controllers",
    org: "Mechanical Computational Applications in Vision and Robotics",
    hidden: false,
    thumb: "robot",
    blurb: "Inverse-kinematics-based controllers for a 7-DoF Kinova Gen3 manipulator, tracking end-effector trajectories with redundancy resolution.",
    highlights: ["Position + orientation trajectory tracking", "Null-space motion with fixed EE", "Redundancy resolution at task level", "Validated in simulation"],

    card: {
      image: "projects/kinova-gen3-hero.png",
      description:
        "Implemented inverse-kinematics-based controllers for a Kinova Gen3 manipulator to track end-effector position and orientation trajectories, plus null-space motion while holding the end-effector fixed.",
      tags: [
        "Robotics",
        "MATLAB",
        "Inverse Kinematics",
        "Trajectory Tracking",
        "Null-Space Control",
      ],
    },

    heroImage: "projects/kinova-gen3-hero.png",
    timeframe: "Fall 2025",
    role: "",
    tools: [
      "MATLAB",
      "Robotics System Toolbox",
      "rigidBodyTree",
      "Inverse Kinematics",
      "Forward Kinematics",
      "Null-Space Control",
    ],
    overview:
      "This project implements controllers that generate three distinct end-effector behaviors on a Kinova Gen3 robotic manipulator: Cartesian position trajectory tracking, orientation trajectory tracking with approximately fixed position, and null-space motion while maintaining a fixed end-effector position. The robot is modeled in MATLAB using rigidBodyTree, with inverse kinematics solved at each waypoint and warm-started from the previous solution to improve smoothness and computational efficiency. Plots and animations validate tracking performance and constraint maintenance.",

    cards: [
      {
        title: "Task 1: Position Tracking",
        body:
          "Tracked a prescribed Cartesian position trajectory while leaving orientation unconstrained. Inverse kinematics was solved at each waypoint using a weighting scheme prioritizing position accuracy to produce smooth motion along the desired path.",
      },
      {
        title: "Task 2: Orientation Tracking",
        body:
          "Tracked a desired orientation trajectory while keeping end-effector position approximately fixed. Equal weighting between position and orientation constraints produced controlled end-effector rotation with minimal position deviation.",
      },
      {
        title: "Task 3: Null-Space Motion",
        body:
          "Implemented a null-space controller to generate internal joint motion while regulating the end-effector near a fixed Cartesian location. A corrective term prevents drift, demonstrating redundancy resolution without violating the primary constraint.",
      },
    ],

    sections: [
      {
        heading: "Modeling & Method",
        body:
          "The Kinova Gen3 is represented in MATLAB using rigidBodyTree. At each waypoint, inverse kinematics computes joint configurations that satisfy the task objective, with warm-starting from the prior solution to improve smoothness and efficiency. Forward kinematics are used for visualization and for generating plots of end-effector position and orientation.",
      },
      {
        heading: "Validation & Results",
        body:
          "Tracking performance is validated with plots of end-effector position and orientation across waypoints/time for each task, along with animations showing the manipulator motion. Task 1 demonstrates accurate Cartesian motion, Task 2 demonstrates controlled orientation change with near-fixed position, and Task 3 demonstrates null-space motion while maintaining end-effector constraints.",
      },
    ],

    gallery: [
      {
        src: "projects/kinova-task1-position.png",
        alt: "Task 1 end-effector position tracking plot",
      },
      {
        src: "projects/kinova-task2-orientation.png",
        alt: "Task 2 end-effector orientation tracking plot",
      },
      {
        src: "projects/kinova-task3-nullspace.png",
        alt: "Task 3 null-space motion validation plot",
      },
    ],

    reportUrl: "reports/MECH_4332_Final_Report.pdf",
  },
    
  {
    slug: "sun-tracker",
    title: "Sun Tracker",
    org: "MECH 3103 – Mechatronics Lab (UTEP)",
    hidden: false,

    thumb: "sun",
    blurb: "3D Printed Sunflower-inspired, low-cost dual-axis solar tracker using photoresistors and PID control to follow light source.",
    highlights: ["Dual-axis tracking", "Photoresistor differential sensing", "Tuned PID control loops", "Low-cost repeatable build"],

    card: {
      image: "projects/flower-full.png",
      description:
        "A 3D printed sunflower-inspired, low-cost solar tracking system that uses photoresistors and PID control to follow light source across two axes.",
      tags: [
        "Mechatronics",
        "Arduino",
        "PID Control",
        "Solar Tracking",
        "3D Printing",
      ],
    },

    heroImage: "projects/flower-full.png",
    timeframe: "Fall 2025",
    role:"Role - Design and Implementation",
    tools: [
      "Arduino Uno",
      "FDM 3D Printing",
      "Photoresistors (LDRs)",
      "PID Control",
      "Servo Motors (SG-90)",
      "Autodesk Fusion 360",
      
    ],
    overview:
      "Sun Tracker is a two-axis solar tracking system inspired by the natural motion of a sunflower. The system uses four photoresistors to detect light direction and a closed-loop PID controller to drive pan and tilt servo motors. While the project emphasized low-cost components and accessible fabrication methods, it successfully demonstrated sensor-driven control logic, PID tuning, and the challenges of integrating mechanical, electrical, and software subsystems into a single mechatronic system.",

    cards: [
      {
        title: "Design Objective",
        body:
          "Create an affordable solar tracking system capable of detecting sunlight direction and smoothly adjusting its orientation using a PID-controlled closed-loop system.",
      },
      {
        title: "Control Strategy",
        body:
          "Four photoresistors arranged in a cross configuration measure light intensity differences. These values are processed by a PID controller to generate smooth pan and tilt motions using two servo motors.",
      },
      {
        title: "System Integration",
        body:
          "The project integrates custom 3D-printed mechanical components, Arduino-based electronics, and real-time control code, highlighting the interaction between hardware constraints and control performance.",
      },
    ],

    sections: [
      {
        heading: "Sensor & Control System",
        body:
          "Light direction is determined using four LDRs positioned at the top, bottom, left, and right of the flower head. Differences between averaged sensor readings generate error signals that are processed by a PID controller with proportional, integral, and derivative terms, along with a dead-band to reduce noise.",
      },
      {
        heading: "Mechanical Design & Prototyping",
        body:
          "The mechanical structure consists of multiple custom 3D-printed components including the base, stem, flower head, and gear assemblies. Several design iterations addressed issues such as wall thickness, stress concentrations, and pivot strength.",
      },
      {
        heading: "Results & Lessons Learned",
        body:
          "The project demonstrated successful sensor acquisition and PID-based control logic. Key lessons included the importance of weight distribution, wiring clearance, torque requirements, and accounting for real-world tolerances when designing mechatronic systems.",
      },
    ],

    gallery: [
      {
        src: "projects/flower-full.png",
        alt: "Fully assembled sunflower-inspired solar tracking system",
      },
      {
        src: "projects/flower-section.png",
        alt: "Section view of the solar tracker showing internal components",
      },
    ],

    reportUrl: "reports/MECH_3103_Final_Project.pdf",
  },

  {
    slug: "filament-recycler",
    hidden: false,
    noDetail : true,
    thumb: "filament",
    blurb: "Designed a processing line to recycle 25+ kg of used PLA, troubleshot and tuned a PID heating system enabling continuous extrusion.",
    highlights: ["25+ kg PLA recycled to filament", "Continuous-melt thermal control", "PID troubleshooting under load", "End-to-end process design"],
    title: "Filament Recycler",
    org: "UTEP Greenfund",

    // ---- Card content (homepage) ----
    card: {
      image: "projects/filament-recycler.JPEG",
      description:
        "Designed a processing line to recycle 25+ kg of used PLA, troubleshot and tuned a PID heating system enabling continuous extrusion.",
      tags: ["Additive Manufacturing", "PID Control", "Design"],
    },

    // ---- Detail page content ----
    heroImage: "projects/filament-recycler.JPEG",
    timeframe: "2025",
    role: "Design + troubleshooting",
    tools: ["Fusion 360", "3D Printing", "PID Control", "Prototyping"],
    overview:
      "Designed a processing line to recycle 25+ kg of used PLA and troubleshot a PID heating system to enable continuous melting.",
    cards: [
      {
        title: "Goal",
        body:
          "Create a reliable process to recycle used PLA into usable filament by building a repeatable processing workflow.",
      },
      {
        title: "What We built",
        body:
          "A processing line concept plus iterative improvements to support continuous melting and stable operation.",
      },
      {
        title: "Key outcome",
        body:
          "Implement filament recycling program to the UTEP Makerspace for use by the general student body ",
      },
    ],
    sections: [
      {
        heading: "Problem",
        body:
          "The challenge was turning real used PLA into consistent material while keeping the system stable and repeatable. Control and thermal behavior were key constraints. While maintaining filament within proper dimensions for use.",
      },
      {
        heading: "Approach",
        body:
          "I iterated on process steps and focused on diagnosing PID heating behavior to improve continuous melting. Changes were tested and refined based on performance.",
      },
      {
        heading: "Results",
        body:
          "The process supported recycling 25+ kg of PLA and improved continuity during melting by addressing heating/control issues.",
      },
    ],
    gallery: [
      { src: "projects/filament-recycler.JPEG", alt: "Filament recycler overview" },
      // Add more images later:
      // { src: "/projects/filament-recycler/2.jpg", alt: "PID setup" },
    ],
  },


  {
  // ── Identity ──────────────────────────────────────────────
  slug: "university-rover-challenge",
  title: "University Rover Challenge",
  org: "ORION Robotics · UTEP",
  hidden: false,

  // ── Homepage card ─────────────────────────────────────────
  blurb: "Leading a 91-member student team building a Mars rover for the University Rover Challenge 2027, after a year of R&D designing the team's first custom robotic arm.",

  highlights: [
    "Lead a 91-member multidisciplinary team",
    "Ran a record-breaking recruiting drive",
    "Review all design decisions as PM",
    "Designed a fully custom modular robotic arm (2025–26)",
  ],

  card: {
    image: "projects/URC_team.jpg",
    tags: ["Robotics", "Project Management", "SolidWorks", "Fusion 360"],
  },

  // ── Detail page ───────────────────────────────────────────
  heroImage: "projects/URC_team.jpg",
  timeframe: "Jan 2026 – Present",
  role: "Team Captain & Project Manager",

  tools: ["SolidWorks", "Fusion 360", "FDM 3D Printing", "Project Management", "LaTeX", "MS Teams"],

  overview:
    "The University Rover Challenge is an international competition run by the Mars Society, where student teams build a rover for four missions: astrobiology, delivery, equipment servicing and autonomy. I joined ORION Robotics during a research and development year, designing the team's first custom robotic arm, and now lead the team as captain and project manager for URC 2027.",

  cards: [
    {
      title: "The Competition",
      body: "Rovers must stay under 50 kg and a $26k budget. Teams pass two design reviews to make the top-36 cut and compete at the Mars Desert Research Station in Utah.",
    },
    {
      title: "Leading ORION",
      body: "I run a 91-member team split into subteams. I review every design choice, give feedback, and make the final call on key decisions, and I handle the schedule, budget and purchasing.",
    },
    {
      title: "The Rover",
      body: "A 4-wheel swerve drive that turns in place and a multi-joint robotic arm, built to handle all four missions in the Utah desert.",
    },
  ],

  sections: [
    {
      heading: "Team Leadership",
      body: "As captain and PM, I organize the team into subteams, run all-hands meetings and track progress through regular reports. I review the subteams' design work, give feedback, and have the final say on many technical decisions. This fall I led a recruiting drive that brought in one of the largest groups of new members our department has seen, growing ORION to 91 students across multiple disciplines.",
    },
    {
      heading: "Rover Hardware",
      body: "I selected the motors for the entire rover, from the wheels and steering to the robotic arm. Each choice balanced torque against weight and cost, so the rover stays within the competition's 50 kg mass limit and $26k budget.",
    },
    {
      heading: "Previous Role: Arm Designer (2025–26)",
      body: "During the R&D year, I designed a fully custom robotic arm in SolidWorks and Fusion 360 with a modular, tool-free attachment interface, so end effectors can be swapped quickly in the field. I fabricated its structural parts with FDM 3D printing, iterating material, infill and print orientation for strength and weight.",
    },
  ],

  // gallery: [],
},

  {
    // ── Identity ──────────────────────────────────────────────
    slug: "pick-and-sort",
    title: "Pick & Sort: Vision-Assisted Recycling Robot",
    org: "MECH 4346 – Mechatronics (UTEP) · Team of 5",
    hidden: false,

    // ── Homepage card ─────────────────────────────────────────
    blurb: "A camera-guided rover that finds and collects trash, paired with a computer-vision station that sorts each item into plastic, metal, paper or general waste.",
    highlights: [
      "All 26 bottles, cans and paper balls sorted correctly",
      "Rover delivered 8 of 10 items in its best run",
      "YOLO classifier trained on 1,038 of our own photos",
      "Unsure items fail safe to general waste",
    ],
    card: {
      image: "projects/pick-and-sort-hero.jpg",
      tags: ["Computer Vision", "ESP32", "YOLO", "ROS 2"],
    },

    // ── Detail page ───────────────────────────────────────────
    heroImage: "projects/pick-and-sort-hero.jpg",
    timeframe: "Fall 2026",
    role: "Team Lead · Software & Integration",
    tools: [
      "ESP32", "XIAO ESP32S3 Sense", "Arduino Uno", "Python", "YOLO11n-cls",
      "OpenCV", "PyTorch", "ROS 2 Jazzy", "Gazebo", "Fusion 360", "goBILDA", "FDM 3D Printing",
    ],
    overview:
      "Recycling only works when waste is sorted correctly, and that step is usually left to people. Pick & Sort automates both halves of the job: a rover patrols an area, spots trash with an onboard camera, sweeps it into a hopper and brings it back, and a sorting station identifies each item with a trained image classifier. I led the team and built all of the software and the integration between the rover, the station and the simulation.",

    cards: [
      {
        title: "Find",
        body: "The rover's XIAO camera learns the floor color and treats anything standing on it as trash. It only reports where an item is, never what it is.",
      },
      {
        title: "Sort",
        body: "A laptop runs a YOLO11n classifier that identifies each item as plastic, metal or paper and sorts it into the matching bin.",
      },
      {
        title: "Fail Safe",
        body: "If the model isn't confident enough, the item goes to general waste instead of risking a wrong recycling bin.",
      },
    ],

    sections: [
      {
        heading: "How the Rover Works",
        body: "An ESP32 runs the rover: wheel encoders with a PI speed loop, a distance sensor, and a state machine that goes patrol, approach, collect, return, dock and dump. A funnel and topple bar guide items into a spinning brush that pulls them into a one-item hopper, and an IR beam confirms the catch. A Wi-Fi page on a phone shows the live camera and has a joystick for taking manual control at any time.",
      },
      {
        heading: "How the Station Works",
        body: "We trained the classifier on our own photos of the demo items, taken on the station's orange background under fixed lighting, rather than on a public dataset. The confidence threshold was set by testing random objects that weren't in training. Splitting the work into two separate vision jobs keeps each one simple: the rover only finds items, and the station only identifies them.",
      },
      {
        heading: "Simulation",
        body: "Before the hardware was ready, I built ROS 2 / Gazebo simulations using the real CAD meshes. The full-loop simulation cleared 25 of 25 test arenas with no missed docks, and the rover firmware passed 229 simulated missions before it ran on the real robot.",
      },
      {
        heading: "Results & Lessons",
        body: "In its best run in the enclosed arena, the rover collected and delivered 8 of 10 objects, 5 of them on the first try, in about 12 minutes. Across three station trials, all 26 demo items were sorted correctly: 9 water bottles, 7 soda cans and 10 paper balls. The weak spot was unknown objects: 2 of 4 went to general waste, but 2 still got a recycling label, so next steps are an explicit \"other\" class and sorting into physical bins on a moving belt.",
      },
    ],

    gallery: [
      { src: "projects/pick-and-sort-arena.jpg", alt: "Rover in the test arena with a paper ball in its hopper" },
      { src: "projects/pick-and-sort-front.jpg", alt: "Front intake: topple bar, brush and find camera" },
      { src: "projects/pick-and-sort-top.jpg", alt: "Top view of the ESP32, motor drivers and wiring" },
      { src: "projects/pick-and-sort-showcase.jpg", alt: "Presenting the rover at the AME Symposium" },
      { src: "projects/pick-and-sort-rovercam.jpg", alt: "Team selfie through the rover's find camera (overlay added)" },
    ],

    videoUrl: "https://youtu.be/I90yT5_AQfU",
    posterUrl: "reports/Pick_and_Sort_Poster.pdf",
  },

  // Add New Projects above here
];

/*
  PROJECT TEMPLATE — copy everything between the dashed lines into the
  PROJECTS array above (just above "Add New Projects above here"),
  then add its slug to PROJECT_ORDER below.

  // ─────────────────────────────────────────────────────────────
  // PROJECT TEMPLATE  —  copy this block, fill in, delete comments
  // ─────────────────────────────────────────────────────────────
  {
    // ── Identity ──────────────────────────────────────────────
    slug: "your-project-slug",    // becomes the URL: /projects/your-project-slug
    title: "Your Project Title",  // shown on card and detail page header
    org: "Class, Lab, or Personal Project", // shown as subtitle on detail page
    hidden: false,                // true = remove from homepage entirely

    // ── Flags ─────────────────────────────────────────────────
    notable: false,               // true = brass "Notable" badge on card image
    noDetail: false,              // true = card is not clickable, no detail page needed

    // ── Homepage card ─────────────────────────────────────────
    blurb: "One punchy sentence. What the project is and why it matters.",
    // blurb: 1 sentence · 20–35 words. Shown under the title on the homepage card.
    // Lead with what you built, end with the key result or purpose.

    highlights: [
      "Specific result or technique — keep each under ~8 words",
      "Another concrete outcome or method",
      "A third point (3–4 highlights is ideal)",
    ],
    // highlights: 3–4 items · 5–10 words each. Bullet list on the card below the blurb.
    // Be specific — numbers, methods, and outcomes beat vague descriptors.

    card: {
      image: "projects/your-image.jpg", // place file in /public/projects/
      tags: ["Tool 1", "Tool 2", "Tool 3", "Tool 4"],
      // tags: 3–5 items · 1–3 words each. Chips at the bottom of the card (first 4 shown).
    },

    // ── Detail page ───────────────────────────────────────────
    heroImage: "projects/your-image.jpg", // large image at top of detail page
    timeframe: "Fall 2025",               // e.g. "Jan 2026 – Present"
    role: "Your Role",                    // e.g. "Lead Designer", "Project Manager" · 2–4 words

    tools: [
      "Tool 1", "Tool 2", "Tool 3",
      // full list — all shown on detail page. 1–3 words each.
    ],

    overview:
      "2–3 sentences for the detail page opener. More expansive than the blurb — " +
      "describe what was built, the context, and the key outcome.",
    // overview: 2–3 sentences · 50–80 words. Expands on the blurb for someone who clicked through.
    // Cover: what it is, why it was built, and what the main result was.

    // cards = 3-column highlight boxes at the top of the detail page body.
    // Use for the 3 most important aspects: goal, method, outcome.
    cards: [
      { title: "Goal / Problem",    body: "What were you trying to solve or build?" },
      { title: "Approach / Method", body: "How did you approach it? Key decisions made." },
      { title: "Result / Outcome",  body: "What was the result? Quantify if possible." },
    ],
    // cards: exactly 3 · title = 2–4 words · body = 1–2 sentences, 20–40 words each.

    // sections = long-form write-up below the cards.
    // Each gets a heading and a paragraph. 2–3 sections is typical.
    sections: [
      { heading: "Section Heading", body: "Detailed paragraph about this aspect of the project." },
      { heading: "Section Heading", body: "Detailed paragraph about this aspect of the project." },
    ],
    // sections: 2–3 entries · heading = 2–4 words · body = 2–4 sentences, 50–100 words each.
    // Good headings: "Design Process", "Control Strategy", "Results & Lessons", "My Role".

    // gallery = images shown in the detail page gallery grid.
    gallery: [
      { src: "projects/your-image.jpg",   alt: "Describe what is shown in the image" },
      { src: "projects/your-image-2.jpg", alt: "Describe what is shown" },
    ],
    // gallery: 2–4 images. alt text = 5–10 words describing the image content.

    // ── Optional links ────────────────────────────────────────
    // reportUrl: "reports/your-report.pdf", // uncomment if you have a PDF report
    // repoUrl: "https://github.com/...",    // uncomment if you have a public repo
  },
*/

// Controls display order on the homepage. Add a new slug here when you add a project.
export const PROJECT_ORDER = [
  "pick-and-sort",
  "university-rover-challenge",
  "kinova-gen3-controllers",
  "sun-tracker",
  "filament-recycler",
];


export function getProject(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectIndex(slug) {
  return PROJECTS.findIndex((p) => p.slug === slug);
}

/**
 * Prev/Next navigation for ProjectDetail
 * - Wrap-around: from first -> prev = last, from last -> next = first
 * If you prefer NO wrap-around, tell me and I'll switch it back.
 */
// Projects that should appear in prev/next navigation:
// listed in PROJECT_ORDER, not hidden, and have a detail page.
function getNavProjects() {
  return PROJECT_ORDER
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p) => p && !p.hidden && !p.noDetail);
}

export function getPrevNext(slug) {
  const list = getNavProjects();
  const idx = list.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };

  return {
    prev: list[(idx - 1 + list.length) % list.length],
    next: list[(idx + 1) % list.length],
  };
}
