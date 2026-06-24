// ============================================================
// FILE INI ADALAH TEMPAT KAMU EDIT SEMUA KONTEN PORTOFOLIO
// Ganti teks di bawah sesuai dengan info kamu
// ============================================================

export const personalInfo = {
  name: "Brian Alfarizy",
  tagline: "Industrial Engineering Student at Universitas Gadjah Mada",
  description:
    "4th semester Industrial Engineering student at UGM with a strong enthusiasm for the energy sector and a keen interest in AI and automation, particularly in how these technologies can be implemented in real world settings to meaningfully leverage human productivity.",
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
    type: "organization",
    programs: [
      {
        name: "DTMI Sehat",
        description:
          "A health-focused program for the DTMI academic community, promoting physical and mental wellbeing among students and staff.",
        image: "/images/dtmi-sehat.jpg",
      },
      {
        name: "The Awareness Project",
        description:
          "An awareness campaign aimed at educating and sensitizing the industrial engineering community on important social and environmental issues.",
        image: "/images/the-awareness-project.jpg",
      },
      {
        name: "Inspire",
        description:
          "A motivational program designed to inspire and empower students through shared experiences, talks, and community-building activities.",
        image: "/images/inspire.jpg",
      },
      {
        name: "Fungrading",
        description:
          "A fun and engaging program that combines recreational activities with personal development to support student growth.",
        image: "/images/fungrading.jpg",
      },
      {
        name: "Industri Berbagi",
        description:
          "A social initiative connecting the industrial engineering community with broader society through sharing and contribution.",
        image: "/images/industri-berbagi.jpg",
      },
      {
        name: "The Social Project",
        description:
          "A community-driven project fostering social responsibility and collaboration among industrial engineering students.",
        image: "/images/the-social-project.jpg",
      },
      {
        name: "Tali Kasih",
        description:
          "A compassion-based program building solidarity and care within the HMTI community through acts of kindness and mutual support.",
        image: "/images/tali-kasih.jpg",
      },
      {
        name: "Desa Sehat",
        description:
          "A community outreach program bringing health awareness and services to local villages around UGM.",
        image: "/images/desa-sehat.jpg",
      },
      {
        name: "Workshop Pelatihan Desa",
        description:
          "A skills training workshop delivered to local village communities, empowering them with practical knowledge and tools.",
        image: "/images/workshop-pelatihan-desa.jpg",
      },
      {
        name: "Roda Literasi",
        description:
          "A literacy movement bringing educational resources and reading programs to underserved communities.",
        image: "/images/roda-literasi.jpg",
      },
    ],
  },
  {
    title: "Staff of Internal Division – Community Empowerment Department",
    organization: "Industrial Engineering UGM Student Association (HMTI)",
    period: "Mar 2025 – Dec 2025",
    description:
      "Contributed as an internal division staff member of the Community Empowerment Department, supporting departmental programs and student association activities.",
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
      "Developed multiple 3D design models of an ergonomic food tray in collaboration with a senior student, applying ergonomic principles and benchmarking methodologies to evaluate and determine the optimal design for general use.",
    tags: ["AutoCAD", "Fusion 360", "Ergonomics", "Product Design", "3D Modeling"],
    image: "/images/project-tray.jpg",
    link: "",
    status: "In Progress",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Designed and developed this personal portfolio website from scratch as part of a personal project during the semester break — one of several self-initiated goals aimed at building a stronger online presence and leveling up productivity through technology.",
    tags: ["Next.js", "Tailwind CSS", "Web Development", "UI Design"],
    image: "/images/project-portfolio.jpg",
    link: "",
    status: "Completed",
  },
];
