// ============================================================
// FILE INI ADALAH TEMPAT KAMU EDIT SEMUA KONTEN PORTOFOLIO
// Ganti teks di bawah sesuai dengan info kamu
// ============================================================

export const personalInfo = {
  name: "Brian Alfarizy",
  tagline: "Industrial Engineering Student at Universitas Gadjah Mada",
  description:
    "Industrial Engineering student at Universitas Gadjah Mada with a growing focus on process optimization, product design, and the intersection of engineering with AI driven tools. Long term, I'm aiming to build a career in the energy sector while sharpening my skills in data driven decision making, AI applications, and business strategy. Open to connecting with anyone working at that intersection of engineering, technology, and energy.",
  email: "brian.alfarizy.2006@gmail.com",
  linkedin: "https://www.linkedin.com/in/brian-alfarizy-20429228a",
  github: "",
  instagram: "https://www.instagram.com/brianalfarizyy",
  photo: "/images/photo.jpg",
  location: "",
};

export const skills = [
  {
    category: "Engineering",
    items: [
      "Engineering Drawing & CAD",
      "Product Design & Development",
      "Ergonomics & Work Analysis",
      "Statistical Analysis",
      "Operations Research",
      "Production Planning & Inventory Control",
    ],
  },
  {
    category: "Tools & Software",
    items: [
      "AutoCAD",
      "Autodesk Fusion 360",
      "JASP",
      "Microsoft Excel",
      "Python",
      "Claude API",
      "Financial Modeling (Stocks & Crypto)",
      "AI Tools & Prompt Engineering",
    ],
  },
  {
    category: "Leadership",
    items: [
      "Team Leadership",
      "Teaching & Mentoring",
      "Public Speaking",
      "Event & Program Management",
    ],
  },
  {
    category: "Languages",
    items: [
      "Bahasa Indonesia (Native)",
      "English (Professional)",
    ],
  },
];

export const experiences = [
  {
    title: "Laboratory Assistant of Design Product and Development Laboratory",
    organization: "Universitas Gadjah Mada",
    period: "Mar 2026 – Present",
    description:
      "Assist in laboratory activities related to product design and development, supporting students in applying tools and methodologies used in product engineering processes.",
    bullets: [
      "Guided around 150 practicum students in the current cohort through hands-on product design sessions, providing technical feedback on their design iterations",
      "Evaluated and graded practicum reports, ensuring alignment with design methodology and engineering standards",
      "Developed and refined practicum modules to improve clarity and learning outcomes for students",
      "Applied CAD tools (AutoCAD, Autodesk Fusion 360) for product design and analysis demonstrations",
    ],
    skills: ["AutoCAD", "Autodesk Fusion 360", "Product Design", "Technical Mentoring", "Curriculum Development"],
    type: "work",
  },
  {
    title: "Teaching Assistant of Physics 2",
    organization: "DTMI – Faculty of Engineering, Universitas Gadjah Mada (International Undergraduate Program)",
    period: "Jan 2026 – Present",
    description:
      "Assist in delivering Physics 2 course for the International Undergraduate Program, guiding students through concepts and problem-solving sessions.",
    type: "work",
  },
  {
    title: "Teaching Assistant of Engineering Drawing",
    organization: "DTMI – Faculty of Engineering, Universitas Gadjah Mada (International Undergraduate Program)",
    period: "Aug 2025 – Dec 2025",
    description:
      "Supported the Engineering Drawing course for international students, facilitating hands-on sessions using AutoCAD and Autodesk Fusion 360.",
    type: "work",
    image: "/images/gamtek asdos.jpg",
  },
  {
    title: "Head of Community Empowerment Department",
    organization: "Industrial Engineering UGM Student Association (HMTI)",
    period: "Dec 2025 – Present",
    description:
      "Lead the Community Empowerment Department within HMTI UGM, overseeing programs aimed at strengthening engagement and development among industrial engineering students.",
    bullets: [
      "Lead and oversee 3 divisions (Village Partnership, Internal, and External) running 10 community and social impact programs, ensuring smooth execution and cross-divisional coordination",
      "Drive Desa Sehat, delivering health check-ups to over 40 elderly residents in partner villages, and Roda Literasi, an education program teaching around 50 elementary school students",
      "Oversee Industri Berbagi, coordinating charitable support for over 40 children at partner orphanages",
      "Coordinate cross-divisional scheduling and stakeholder communication to align program execution across the organization",
      "Report to HMTI UGM leadership on department performance and program outcomes across all divisions",
    ],
    skills: ["Leadership", "Team Management", "Stakeholder Management", "Program Management", "Public Speaking"],
    type: "organization",
    divisions: [
      {
        division: "Village Partnership",
        items: [
          {
            name: "Desa Sehat",
            description:
              "Provides health check-ups for residents of partner villages, supporting community health and wellbeing through direct medical screening.",
            image: "/images/desa-sehat.jpg",
          },
          {
            name: "Workshop Pelatihan Desa",
            description:
              "Delivers skills training workshops to residents of partner villages, aimed at improving their practical knowledge and capabilities.",
            image: "/images/workshop-pelatihan-desa.jpg",
          },
          {
            name: "Roda Literasi",
            description:
              "A teaching program for elementary school students in partner villages, complemented by a mobile library initiative to expand access to reading resources.",
            image: "/images/roda-literasi.jpg",
          },
        ],
      },
      {
        division: "Internal",
        items: [
          {
            name: "DTMI Sehat",
            description:
              "Facilitates medical check-ups and blood donation drives for DTMI UGM students, lecturers, and staff.",
            image: "/images/dtmi-sehat.jpg",
          },
          {
            name: "The Awareness Project",
            description:
              "A social media campaign under HMTI UGM raising awareness of pressing social issues within the community.",
            image: "/images/the-awareness-project.jpg",
          },
          {
            name: "Inspire",
            description:
              "A social initiative held during the Industrial Engineering department's freshman orientation, fostering social awareness and introducing incoming students to local culture.",
            image: "/images/inspire.jpg",
          },
          {
            name: "Fungrading",
            description:
              "An internal bonding program designed to strengthen closeness and cohesion among Community Empowerment Department members.",
            image: "/images/fungrading.jpg",
          },
        ],
      },
      {
        division: "External",
        items: [
          {
            name: "Industri Berbagi",
            description:
              "An Iftar (buka puasa bersama) event paired with charitable support for children at partner orphanages.",
            image: "/images/industri-berbagi.jpg",
          },
          {
            name: "The Social Project",
            description:
              "A volunteering initiative on social and environmental issues, engaging industrial engineering students directly in the field through activities such as tree planting and sea turtle hatchling releases.",
            image: "/images/the-social-project.jpg",
          },
          {
            name: "Tali Kasih",
            description:
              "A community support initiative extending help to those in need, from local MSMEs (UMKM) to individuals in need on the streets.",
            image: "/images/tali-kasih.jpg",
          },
        ],
      },
    ],
  },
  {
    title: "Staff of Internal Division – Community Empowerment Department",
    organization: "Industrial Engineering UGM Student Association (HMTI)",
    period: "Mar 2025 – Dec 2025",
    description:
      "Contributed as an internal division staff member of the Community Empowerment Department, supporting departmental programs and student association activities.",
    bullets: [
      "Served as Person-in-Charge (PIC) for DTMI Sehat, organizing medical check-up and blood donation events reaching over 100 participants among students, lecturers, and staff of the department",
      "Contributed to internal programs including social media awareness campaigns on social issues (The Awareness Project) and department bonding initiatives (Fungrading)",
    ],
    skills: ["Event Planning", "Social Media Management", "Project Coordination", "Team Collaboration"],
    type: "organization",
    image: "/images/staf internal.jpg",
  },
];

export const projects = [
  {
    title: "3D-Printed Microfluidic Device for Antimicrobial Susceptibility Testing",
    description:
      "An ongoing research collaboration with the Faculty of Veterinary Medicine (FKH) UGM, developing a low-cost 3D-printed microfluidic platform for Antimicrobial Susceptibility Testing (AST). The device aims to provide a faster, cheaper, and more accessible alternative to conventional laboratory methods for detecting antibiotic resistance.",
    tags: ["3D Printing", "Microfluidics", "Research", "Bioengineering", "AST"],
    image: "/images/project-ast.jpg",
    link: "",
    status: "In Progress",
  },
  {
    title: "Ergonomic Food Tray — 3D Design & Benchmarking",
    description:
      "Completed CAD design and technical documentation for a stainless steel food tray project. Conducted mass and weight troubleshooting using NX CAD, and developed inspection tables (NS02–NS07) to support quality control and manufacturing readiness. Delivered final design to project stakeholder.",
    tags: ["NX CAD", "Mechanical Design", "Quality Inspection", "Technical Documentation"],
    image: "/images/project-tray.jpg",
    link: "",
    status: "Completed",
  },
  {
    title: "KULTIVA: Human-Powered Push Cultivator for Wet Paddy Fields",
    subtitle: "PDEC IGNITE 2026",
    description:
      "Designed a human-powered push cultivator concept for wet paddy field cultivation. Introduced novel design features including adjustable inter-row width and modular implements to improve adaptability across different field conditions. Advanced to the next stage of the competition.",
    tags: ["Product Design", "Mechanical Design", "Agricultural Engineering", "Innovation"],
    image: "/images/project-kultiva.jpg",
    link: "",
    status: "In Progress",
  },
  {
    title: "Equity Research: PT Indah Kiat Pulp & Paper (INKP)",
    subtitle: "StockQuest 2026",
    description:
      "Conducted independent equity research applying fundamental analysis methodology to a real publicly-listed company. Built a full financial model using historical data from 2020–2024 annual reports, including revenue trend analysis, industry positioning, and a DCF (Discounted Cash Flow) valuation to estimate intrinsic value.",
    tags: ["Financial Modeling", "DCF Valuation", "Equity Research", "Microsoft Excel", "Industry Analysis"],
    image: "/images/project-inkp.jpg",
    link: "",
    status: "Completed",
  },
  {
    title: "Circular Economy Supply Chain: UCO-to-SAF",
    subtitle: "APECX 2026, Team KEBRISHA",
    description:
      "Developed a circular economy analysis examining the supply chain feasibility of converting used cooking oil (UCO) into Sustainable Aviation Fuel (SAF). Explored end-to-end supply chain design, from collection logistics to conversion processes, with focus on sustainability and industrial feasibility — directly relevant to energy transition and ESG themes in the energy sector.",
    tags: ["Supply Chain Analysis", "Sustainability", "Circular Economy", "Team Collaboration"],
    image: "/images/project-apecx.jpg",
    link: "",
    status: "Completed",
  },
  {
    title: "Personal Finance Telegram Bot",
    description:
      "Built a personal finance assistant that runs 24/7 on Telegram. Instead of manually opening a spreadsheet, I log expenses through a guided /catat conversation — the bot asks step-by-step, then writes directly to Google Sheets automatically. Deployed on Railway for always-on uptime. Currently expanding to include calendar briefings and trading signal analysis.",
    tags: ["Python", "Claude API", "Google Sheets", "Railway", "Telegram"],
    image: "/images/project-telegram-bot.jpg",
    link: "",
    status: "In Progress",
  },
];
