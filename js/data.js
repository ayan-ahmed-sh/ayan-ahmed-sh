/**
 * ============================================================
 *  PORTFOLIO CONTENT — Edit everything here
 *  All text, projects, skills, experience live in this file.
 * ============================================================
 */

const PORTFOLIO_DATA = {
  /* ── Personal Info ───────────────────────────────────────── */
  personal: {
    name: "M. Ayan Ahmed", // ← Replace with your full name
    title: "FinTech Student & Aspiring Financial Technologist",
    tagline:
      "Bridging finance and technology — building systems that make financial decisions smarter, faster, and more accessible.",
    email: "m.ayanahmed290@gmail.com", // ← Replace with your email
    location: "Karachi, Pakistan",
    resumeUrl: "#", // ← Link to your PDF CV
    avatar: "assets/avatar.jpg", // ← Replace with your photo path
  },

  /* ── Social Links ────────────────────────────────────────── */
  social: [
    {
      label: "GitHub",
      url: "https://github.com/ayan-ahmed-sh/",
      icon: "github",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ayan-ahmed-sh/",
      icon: "linkedin",
    },
  ],

  /* ── About Me ────────────────────────────────────────────── */
  about: {
    paragraphs: [
      "I'm a third-year Bachelor's student in Financial Technology, passionate about the intersection of software systems and modern finance. I enjoy building things that solve real problems; whether that's modelling financial data or designing clean database schemas.",
      "My coursework has taken me from object-oriented programming in C++ to relational database design, giving me a solid foundation in both the engineering and analytical sides of FinTech.",
      "I'm actively looking for internship opportunities where I can apply these skills in a real-world setting. Outside of studying, I enjoy reading about markets, behavioural economics, and the future of digital payments.",
    ],
    highlights: [
      { number: "3rd", label: "Year of Degree" },
      { number: "5", label: "Projects" },
      { number: "B.S.", label: "FinTech (In Progress)" },
      { number: "∞", label: "Curiosity" },
    ],
  },

  /* ── Skills ──────────────────────────────────────────────── */
  skills: [
    {
      category: "Programming",
      items: [
        "C++ (OOP)",
        "Python (basics)",
        "SQL",
        "Git & GitHub",
        "Problem Solving",
      ],
    },
    {
      category: "Databases",
      items: [
        "Relational Database Design",
        "PostgreSQL / MySQL",
        "Entity-Relationship Diagrams",
        "Normalization",
        "SQL Queries & Joins",
        "Schema Design",
      ],
    },
    {
      category: "Finance & FinTech",
      items: [
        "Financial Statements",
        "Time Value of Money",
        "Subscription Economics",
        "Digital Payments",
        "Risk & Return Basics",
        "Excel / Spreadsheet Modelling",
      ],
    },
    {
      category: "Tools & Soft Skills",
      items: [
        "Microsoft Office Suite",
        "Data Analysis",
        "Critical Thinking",
        "Technical Writing",
        "Presentation & Communication",
      ],
    },
  ],

  /* ── Projects ────────────────────────────────────────────── */
  projects: [
    {
      title: "Micro-Subscriptions Value Tracker",
      description:
        "A relational database system designed to help users track and evaluate the real value of their micro-subscriptions. Built with a normalised schema, complex SQL queries to surface underused services, monthly spend summaries, and cost-per-use analytics. Designed as part of Introduction to Database Systems.",
      tags: ["SQL", "Database Design", "ER Diagrams", "Normalization"],
      category: "database",
      liveUrl: "#",
      codeUrl: "#", // ← Add your GitHub repo link here
      featured: true,
    },
    {
      title: "CLI Based Hospital Management System",
      description:
        "A command-line application built in C++ that simulates a hospital management system. It allows users to manage patient records, doctor schedules, and appointment bookings. The project demonstrates the use of object-oriented programming principles, including classes, inheritance, and polymorphism. Developed as part of Introduction to Object-Oriented Programming.",
      tags: ["C++", "OOP", "Data Structures"],
      category: "programming",
      liveUrl: "#",
      codeUrl: "#", // ← Add your GitHub repo link here
      featured: false,
    },
    {
      title: "Steam Games\' Current Player Count",
      description:
        "A data analysis project that analyzes the factors affecting steam games' current player count. The project involves collecting data on various games, including their genres, release dates, and player counts, and then using statistical methods to identify trends and correlations. The analysis is performed using Excel, and the findings are presented in a comprehensive report.",
      tags: ["Data Analysis", "Statistics", "Excel"],
      category: "data_analysis",
      liveUrl: "#",
      codeUrl: "#",
      featured: true,
    },
    {
      title: "Bunnette Bank",
      description:
        "A personalized word bank website for collecting, organizing, and revisiting words in one convenient place.",
      tags: ["JavaScript", "Web Development", "Personal Productivity"],
      category: "programming",
      liveUrl: "https://bunnette-bank.vercel.app/",
      codeUrl: "#",
      featured: true,
    },
    {
      title: "DishDen",
      description:
        "A community-based recipe sharing platform where people can discover, share, and connect through food.",
      tags: ["JavaScript", "Web Development", "Community Platform"],
      category: "programming",
      liveUrl: "https://dishden.vercel.app/",
      codeUrl: "#",
      featured: true,
    },
  ],

  /* ── Project Filter Categories ───────────────────────────── */
  projectFilters: [
    { label: "All", value: "all" },
    { label: "Database", value: "database" },
    { label: "Programming", value: "programming" },
    { label: "Data Analysis", value: "data_analysis" },
  ],

  /* ── Experience & Education ──────────────────────────────── */
  timeline: [
    {
      type: "education",
      role: "B.S. Financial Technology (FinTech)",
      org: "FAST NUCES",
      period: "2024 - Present",
      description:
        "Third-year undergraduate studying the convergence of finance, technology, and data. Core modules include Object-Oriented Programming, Database Systems, Financial Mathematics, Microeconomics, and Digital Banking.",
    },
    {
      type: "certification",
      role: "IBM Data Analyst Professional Certificate",
      org: "IBM · Coursera",
      period: "2026",
      description:
        "Comprehensive program covering end-to-end data analysis workflows. Hands-on experience with Python (Pandas, NumPy), SQL, Excel, data wrangling, visualization, and interactive dashboard creation.",
    },
    {
      type: "education",
      role: "Introduction to Database Systems",
      org: "Coursework Highlight",
      period: "2026",
      description:
        "Designed and implemented a fully normalised relational database for the Micro-Subscriptions Value Tracker. Covered ER modelling, schema normalisation (1NF-5NF), SQL queries, aggregations, and database management fundamentals.",
    },
    {
      type: "education",
      role: "Introduction to Object-Oriented Programming",
      org: "Coursework Highlight",
      period: "2025",
      description:
        "Built C++ projects applying OOP principles: classes, inheritance, polymorphism, operator overloading, templates, and the Standard Template Library. Developed strong foundations in software design and problem decomposition.",
    },
  ],

  /* ── Contact Section ─────────────────────────────────────── */
  contact: {
    heading: "Let's Connect",
    subheading:
      "Open to internships, collaborations, and conversations about FinTech. Feel free to reach out!",
  },
};
