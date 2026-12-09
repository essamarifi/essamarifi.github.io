// ============================================================
//  All portfolio content lives here (in English).
//  Dutch, Arabic, German and French versions of this text are in i18n.js.
//  Empty lists/fields are hidden automatically.
// ============================================================
window.PROFILE = {
  // Company brand (shown in the logo, menu, page titles and footer)
  brand: "ArEVicom",
  brandLine: "Electrical engineering & consulting",

  // Your personal identity (shown in the intro, profile and "at a glance" card)
  name: "Essam Arifi",
  title: "Consulting Electrical Test Engineer",
  headline: "Power Electronics · High-Voltage Testing · Energy Storage · Renewable Energy",
  location: "Arnhem, the Netherlands",
  photo: "", // e.g. "assets/photo.jpg" — leave empty to show monogram

  // The big headline at the top of the page
  tagline: "Here, ideas are developed, problems are solved, and concepts are brought to reality.",

  // The description under the big headline
  intro:
    "Essam Arifi is a consulting electrical test engineer who helps companies and private clients turn ideas into working systems and solve electrical problems across power electronics, high-voltage transformers, high-power machines and generators, battery energy storage and renewable energy.",

  // Consultation request form (the "Consult" section near the top)
  consult: {
    email: "essamarifi2@outlook.com", // requests are emailed to this address
    heading: "Have an electrical challenge? Let's solve it.",
    text: "Describe your issue or idea and I'll get back to you by email.",
    services: [
      "Electrical testing & commissioning",
      "Troubleshooting & failure analysis",
      "Power electronics & energy storage design review",
      "High-voltage transformers, machines & generators",
      "Renewable energy & grid connection questions",
      "Short-term and long-term project support"
    ],
    topics: ["Testing", "Troubleshooting", "Design / development", "Idea or prototype", "Other"],

    // Ways to work together — shown on the Consult, Expertise and Research pages.
    // icon options: chat, clock, calendar (plus the expertise icons). "key" must stay unique.
    engagements: [
      {
        key: "consult",
        icon: "chat",
        title: "Consultation",
        duration: "Hours to a few days",
        text: "Expert advice on a specific question: a test result, a failure, a design choice or a new idea.",
        points: ["Remote or on-site session", "Clear written recommendations"]
      },
      {
        key: "short",
        icon: "clock",
        title: "Short-term project support",
        duration: "A few weeks to 3 months",
        text: "Hands-on engineering for a defined task, from the first measurement to the finished result.",
        points: ["Test campaigns & commissioning", "Troubleshooting & failure analysis", "Design reviews & prototypes"]
      },
      {
        key: "long",
        icon: "calendar",
        title: "Long-term project support",
        duration: "3 months and longer",
        text: "An engineer embedded in your project, from concept through development, testing and validation.",
        points: ["Ongoing development & R&D support", "Test planning and technical reporting", "Part-time or full-time involvement"]
      }
    ]
  },

  about: [
    "I'm Essam Arifi, an electrical engineer focused on the technologies that make the energy transition work: power conversion, battery energy storage and the testing that proves grid and generation equipment is safe and reliable.",
    "Today I work as an Electrical Test & Maintenance Engineer at KEMA Labs in Arnhem. Before that I was an Electrical Test Engineer at ENERCON, a wind turbine manufacturer, and a researcher at Eindhoven University of Technology, where I developed a connected smart battery management system with DC-DC active cell balancing and cloud-based AI to extend battery lifetime and reliability.",
    "My training spans five universities in China, France, Italy and Germany, covering electrical engineering and automation, electric vehicle propulsion and control, and power electronics. I work in six languages."
  ],

  glance: [
    { label: "Current role", value: "Electrical Test & Maintenance Engineer, KEMA Labs" },
    { label: "Focus", value: "Development in power electronics, high-voltage transformers, high-power machines/generators, energy storage and green renewable energy" },
    { label: "Career", value: "Consulting Electrical Test Engineer" },
    { label: "Languages", value: "Arabic, English, Chinese, German, French, Italian" }
  ],

  links: {
    email: "essamarifi2@outlook.com",
    linkedin: "https://www.linkedin.com/in/essam-arifi-00291b1b1/",
    researchgate: "https://www.researchgate.net/profile/Essam-Arifi",
    github: "", // add your GitHub profile URL to show a link
    cv: ""      // e.g. "assets/Essam-Arifi-CV.pdf"
  },

  stats: [
    { value: "6+", label: "Years in engineering & research" },
    { value: "6", label: "Countries of study & work" },
    { value: "5", label: "Universities" },
    { value: "6", label: "Working languages" }
  ],

  // icon options: bolt, battery, wind, gauge, car, cloud, chip, sun
  expertise: [
    { icon: "bolt", title: "Power Electronics", text: "DC-DC converters, DC-AC / AC-DC inverters and power conversion for storage and generation." },
    { icon: "battery", title: "Battery Energy Storage", text: "Battery management systems, active cell balancing and battery state estimation (UKF)." },
    { icon: "wind", title: "Wind & Renewable Energy", text: "Electrical testing experience in the wind energy sector with ENERCON." },
    { icon: "gauge", title: "Electrical Testing & Maintenance", text: "Test execution, equipment maintenance, observation and technical reporting at KEMA Labs." },
    { icon: "car", title: "E-Mobility Systems", text: "Electric vehicle propulsion and control, from academic training at École Centrale de Nantes." },
    { icon: "cloud", title: "Smart & Connected Systems", text: "Cloud-connected hardware and AI-assisted monitoring for longer equipment lifetime." }
  ],

  experience: [
    {
      role: "Electrical Test & Maintenance Engineer",
      company: "KEMA Labs",
      period: "Oct 2025 — Present",
      location: "Arnhem, Netherlands",
      points: []
    },
    {
      role: "Electrical Test Engineer",
      company: "ENERCON",
      period: "Feb 2025 — Apr 2025",
      location: "Netherlands",
      points: []
    },
    {
      role: "Electrical Engineer Researcher",
      company: "Eindhoven University of Technology",
      period: "Nov 2023 — Jan 2025",
      location: "Eindhoven, Netherlands",
      points: [
        "Developed a connected smart battery management system (BMS) with DC-DC active cell balancing.",
        "Integrated cloud-based AI services and enhanced hardware capabilities to increase battery lifetime and reliability."
      ]
    },
    {
      role: "Research Assistant (Hiwi)",
      company: "Kiel University",
      period: "Jan 2023 — Apr 2023",
      location: "Kiel, Germany",
      points: [
        "Worked on DC-DC and DC-AC converters.",
        "Battery state estimation using nonlinear unscented filtering on an RRC battery model."
      ]
    },
    {
      role: "Electrical Engineer (Intern)",
      company: "ABB",
      period: "Dec 2020 — Jun 2021",
      location: "Malaysia",
      points: ["Seven-month engineering internship that formed the basis of my bachelor's thesis."]
    },
    {
      role: "Research & Development Engineer",
      company: "Pactera",
      period: "Jan 2018 — Sep 2020",
      location: "Beijing, China",
      points: ["Printer machine development."]
    }
  ],

  projects: [
    {
      title: "Connected Smart Battery Management System",
      org: "Eindhoven University of Technology",
      description: "BMS with DC-DC active cell balancing and cloud-based AI services, designed to extend battery lifetime and reliability in energy storage applications.",
      tags: ["BMS", "Active balancing", "Power electronics", "AI"],
      link: ""
    },
    {
      title: "Nonlinear Battery State Estimation",
      org: "Kiel University",
      description: "Unscented filtering applied to an RRC battery model, alongside DC-DC and DC-AC converter work.",
      tags: ["UKF", "Battery modelling", "Converters"],
      link: ""
    },
    {
      title: "Industrial Internship Thesis",
      org: "ABB Malaysia",
      description: "Bachelor's thesis documenting the engineering work and lessons from a seven-month internship at ABB.",
      tags: ["Thesis", "Industry"],
      link: ""
    }
  ],

  education: [
    { degree: "MEng, Electrical Engineering and Information Technology", school: "Kiel University", place: "Germany", period: "2022 — 2023" },
    { degree: "Master's studies, Mathematics and Computer Science", school: "Università degli Studi dell'Aquila", place: "Italy", period: "2022" },
    { degree: "MEng, Electric Vehicle Propulsion and Control Systems", school: "École Centrale de Nantes", place: "France", period: "2021 — 2022" },
    { degree: "BEng, Electrical Engineering and Automation", school: "North China Electric Power University", place: "China", period: "2017 — 2021" },
    { degree: "Diploma, Electronic Engineering and Information", school: "Zhejiang Normal University", place: "China", period: "2016 — 2017" }
  ],

  certifications: [],

  // level: 1–5
  languages: [
    { name: "Arabic", level: 5, note: "Native" },
    { name: "English", level: 4, note: "Full professional" },
    { name: "Chinese", level: 4, note: "Full professional" },
    { name: "German", level: 3, note: "Limited working" },
    { name: "French", level: 3, note: "Limited working" },
    { name: "Italian", level: 1, note: "Elementary" }
  ]
};
