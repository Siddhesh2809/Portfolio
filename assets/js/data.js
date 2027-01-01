/**
 * ============================================================================
 * Portfolio Data Store — Siddhesh Tanaji Kakade
 * ============================================================================
 * Future-proof single source of truth for every section in index.html.
 * To add a new skill, project, experience, education entry, or certification,
 * simply add a new object to the corresponding array below — main.js will
 * automatically render it, update summary counters, and wire up modals.
 *
 * Image fallback:
 *   If any image path is missing or not uploaded yet, main.js automatically
 *   renders a clean initials/icon placeholder card via `onerror`.
 * ============================================================================
 */

const portfolioData = {
  // --------------------------------------------------------------------------
  // 1. PROFILE (Hero, Contact & Footer)
  // Update bio, links, resume path, or profile image here.
  // --------------------------------------------------------------------------
  profile: {
    name: "Siddhesh Tanaji Kakade",
    brandMark: "Siddhesh",
    initials: "SK",
    role: "Frontend Developer | B.E. IT Graduate (2025)",
    availability: "Open to Frontend & IT Opportunities",
    location: "Mumbai, Maharashtra, India",
    bio: "Detail-oriented B.E. Information Technology graduate (2025) from Mumbai University with hands-on experience in building responsive, interactive web applications using HTML, CSS, JavaScript, and Bootstrap. Completed practical training in Deep Learning, AI, and Data Analytics alongside virtual job simulations with Walmart Global Tech and Deloitte.",
    photo: "assets/img/profile.jpeg",
    resumeUrl: "assets/resume/siddhesh-resume.pdf",
    resumeFileName: "Siddhesh_Tanaji_Kakade_Resume.pdf",
    github: "https://github.com/Siddhesh2809",
    linkedin: "https://www.linkedin.com/in/siddhesh-kakade-057308427",
    email: "siddheshkakade2003@gmail.com",
    phone: "+91 9702951208",
    phoneHref: "+919702951208"
  },

  // --------------------------------------------------------------------------
  // 2. SKILLS (Grouped by Category)
  // To add a new group or skill: append an object or string below.
  // Icons use Bootstrap Icons classes: https://icons.getbootstrap.com/
  // --------------------------------------------------------------------------
  skills: [
    {
      category: "Frontend & UI",
      icon: "bi-window-stack",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript (ES6+)",
        "Bootstrap 5",
        "DOM Manipulation",
        "Local Storage",
        "Responsive Web Design"
      ]
    },
    {
      category: "Programming & CS Fundamentals",
      icon: "bi-code-square",
      items: [
        "Python",
        "Data Structures",
        "Software Architecture",
        "Relational Database Design",
        "SQL"
      ]
    },
    {
      category: "Data & AI",
      icon: "bi-cpu",
      items: [
        "Data Analytics",
        "Machine Learning Basics",
        "Deep Learning"
      ]
    },
    {
      category: "Tools & Workflow",
      icon: "bi-git",
      items: [
        "Git",
        "GitHub"
      ]
    },
    {
      category: "Soft Skills",
      icon: "bi-people",
      items: [
        "Problem Solving",
        "Analytical Thinking",
        "Adaptability",
        "Time Management",
        "Team Collaboration",
        "Attention to Detail"
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 3. PROJECTS
  // Categories used by filter pills: "Web Apps", "UI/Banners", "Coming Soon"
  // Leave `repo` or `live` as "" to show a graceful disabled "Coming Soon" button.
  // Replace `image` with a screenshot in `assets/img/projects/` anytime.
  // --------------------------------------------------------------------------
  projects: [
    {
      title: "The Workout Station – Gym Website",
      category: "Web Apps",
      status: "Live",
      tech: ["HTML", "CSS", "Vanilla JS"],
      repo: "https://github.com/Siddhesh2809/the-workout-station-website",
      live: "https://siddhesh2809.github.io/the-workout-station-website/",
      image: "assets/img/projects/workout-station.png",
      description:
        "Modern, responsive gym website showcasing facilities, fitness programs, membership plans, trainers, and trial booking features with dynamic JS interactions."
    },
    {
      title: "Siddhesh's BiteBox – Food Ordering Website",
      category: "Web Apps",
      status: "Live",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Siddhesh2809/Siddheshs-BiteBox",
      live: "https://siddhesh2809.github.io/Siddheshs-BiteBox/",
      image: "assets/img/projects/bitebox.png",
      description:
        "Responsive food ordering website featuring categories, menus, product details, shopping cart with Local Storage, and user registration/login UI."
    },
    {
      title: "Pokémon Card Collection",
      category: "Web Apps",
      status: "Live",
      tech: ["HTML", "CSS"],
      repo: "https://github.com/Siddhesh2809/Pokemon",
      live: "https://siddhesh2809.github.io/Pokemon/",
      image: "assets/img/projects/pokemon.png",
      description:
        "Multi-page Pokémon collection website displaying images, types, HP, abilities, attacks, and weaknesses with clean card layouts and hover effects."
    },
    {
      title: "Student Result Webpage",
      category: "UI/Banners",
      status: "Live",
      tech: ["HTML", "CSS"],
      repo: "https://github.com/Siddhesh2809/Student_Result_Webpage",
      live: "https://siddhesh2809.github.io/Student_Result_Webpage/",
      image: "assets/img/projects/result.png",
      description:
        "Clean, structured student result display webpage built with responsive layout styling."
    },
    {
      title: "Placement / Package Banner",
      category: "UI/Banners",
      status: "Live",
      tech: ["HTML", "CSS"],
      repo: "https://github.com/Siddhesh2809/Placement_Banner",
      live: "https://siddhesh2809.github.io/Placement_Banner/",
      image: "assets/img/projects/banner.png",
      description:
        "Responsive placement announcement banner layout designed for crisp visual hierarchy."
    },
    {
      title: "Personal Portfolio Website",
      category: "Web Apps",
      status: "Live",
      tech: ["HTML", "CSS", "Bootstrap 5", "JavaScript"],
      repo: "https://github.com/Siddhesh2809/Portfolio",
      live: "https://siddhesh2809.github.io/Portfolio/",
      image: "assets/img/projects/portfolio.png", // Replace when screenshot is ready
      description:
        "Data-driven personal portfolio built with Bootstrap 5 and Vanilla JS (placeholder repo link to be added later)."
    },
    {
      title: "SK Tour and Travel",
      category: "Coming Soon",
      status: "In Progress",
      tech: ["HTML", "CSS", "Bootstrap", "JS"],
      repo: "",
      live: "",
      image: "assets/img/projects/sk-travel.jpg", // Add screenshot in assets/img/projects/
      description:
        "Travel booking and tour showcase website (placeholder — links and screenshots will be added later)."
    }
  ],

  // --------------------------------------------------------------------------
  // 4. EXPERIENCE & JOB SIMULATIONS
  // To add a new internship or simulation: copy one object and update fields.
  // Leave `linkedin` or `cert` as "" to hide that button cleanly.
  // --------------------------------------------------------------------------
  experiences: [
    {
      role: "Deep Learning & AI Intern",
      organization: "Skill Nexis",
      type: "Internship",
      duration: "Oct 2026 – Nov 2026",
      image: "assets/img/experience/skill-nexis.jpg",
      linkedin: "",
      cert: "",
      description:
        "Worked on real-world AI/ML projects applying deep learning algorithms, automated data processing, model evaluation, and end-to-end data pipelines."
    },
    {
      role: "Advanced Software Engineering Job Simulation",
      organization: "Walmart Global Tech (via Forage)",
      type: "Job Simulation",
      duration: "Oct 2026",
      image: "assets/img/experience/walmart.png",
      linkedin: "https://lnkd.in/p/d3shQbHQ",
      cert: "https://www.theforage.com/completion-certificates/prBZoAihniNijyD6d/oX6f9BbCL9kJDJzfg_prBZoAihniNijyD6d_6ad8829a5272042ebe965b58_1792691383999_completion_certificate.pdf?raw=1",
      description:
        "Completed practical tasks focused on Advanced Data Structures, Software Architecture, Relational Database Design, and Data Munging."
    },
    {
      role: "Data Analytics Job Simulation",
      organization: "Deloitte (via Forage)",
      type: "Job Simulation",
      duration: "Oct 2026",
      image: "assets/img/experience/deloitte.png",
      linkedin: "https://lnkd.in/p/d87_pdXD",
      cert: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6ad8829a5272042ebe965b58_1792587711085_completion_certificate.pdf?raw=1",
      description:
        "Executed scenarios involving structured Data Analysis and Forensic Technology techniques to derive business insights."
    }
  ],

  // --------------------------------------------------------------------------
  // 5. EDUCATION
  // To add another degree or diploma, push a new object to this array.
  // --------------------------------------------------------------------------
  education: [
    {
      degree: "Bachelor of Engineering (B.E.) in Information Technology",
      institution: "Yadavrao Tasgaonkar College of Engineering and Management",
      university: "Mumbai University",
      duration: "2021 – 2025",
      certificateImage: "assets/img/certs/degree.jpeg",
      certificateLabel: "View Degree Certificate"
    }
  ],

  // --------------------------------------------------------------------------
  // 6. CERTIFICATIONS
  // To add a new certificate: upload image to `assets/img/certs/` and append.
  // Leave `date`, `linkedin`, or `cert` as "" to omit them automatically.
  // --------------------------------------------------------------------------
  certifications: [
    {
      title: "30 Days MasterClass in Data Analytics",
      issuer: "NoviTech R&D Private Limited",
      date: "Dec 2025 – Jan 2026",
      image: "assets/img/certs/novitech.jpg",
      linkedin: "https://lnkd.in/p/dvPVZTx7",
      cert: ""
    },
    {
      title: "Get Started with AI in Azure",
      issuer: "Microsoft",
      date: "Aug 2026",
      image: "assets/img/certs/azure-ai.jpg",
      linkedin: "https://lnkd.in/p/d3ea4GGG",
      cert: "https://learn.microsoft.com/api/achievements/share/en-us/SiddheshTanajiKakade-2364/Y452UK3R?sharingId=20A507C1E7B11EDC"
    },
    {
      title: "Get Started with Generative AI and Agents in Azure",
      issuer: "Microsoft",
      date: "Aug 2026",
      image: "assets/img/certs/azure-genai.jpg",
      linkedin: "https://lnkd.in/p/dkHN8z6P",
      cert: "https://learn.microsoft.com/api/achievements/share/en-us/SiddheshTanajiKakade-2364/U7PNGWG3?sharingId=20A507C1E7B11EDC"
    },
    {
      title: "Python",
      issuer: "Kaggle",
      date: "",
      image: "assets/img/certs/kaggle-python.png",
      linkedin: "https://lnkd.in/p/d6cxZNJ4",
      cert: "https://www.kaggle.com/learn/certification/siddheshtanajikakade/python"
    },
    {
      title: "Intro to Machine Learning",
      issuer: "Kaggle",
      date: "",
      image: "assets/img/certs/kaggle-ml.png",
      linkedin: "https://lnkd.in/p/d7i64D9c",
      cert: "https://www.kaggle.com/learn/certification/siddheshtanajikakade/intro-to-machine-learning"
    }
  ]
};
