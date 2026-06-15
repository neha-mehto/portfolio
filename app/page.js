"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectDetails from "./components/ProjectDetails";
import ParticleGlobe from "./components/ParticleGlobe";

// Sample Case Study Data
const PROJECTS = [
  {
    id: "Mocklab AI",
    title: "Mocklab AI - AI-powered interview simulation platform",
    category: "UI/UX & Interaction Design",
    description: "Reimagining personal finance tracking with an intuitive, gesture-based mobile experience that makes budgeting visual.",
    imageColor: "from-blue-500/10 to-indigo-500/10",
    meta: {

      role: "Lead UI Designer",
      timeline: "3 Months (2025)",
      deliverables: "Design System, High-Fi Prototypes",
      tools: "Figma, Framer Motion"
    },
    problem: {
      overview: "Most personal finance applications are cluttered with complex charts, confusing layouts, and tedious manual entry. User research showed that 67% of users abandon budgeting apps within the first two weeks because transaction logging feels like a chore and causes cognitive fatigue.",
      points: [
        "Overwhelming charts that cause financial anxiety rather than clarity.",
        "Tedious forms for entry that make transaction logging feel like work.",
        "Rigid dashboards that fail to adapt to varied screen sizes."
      ]
    },
    process: {
      overview: "We designed a gestural hub concept. Instead of navigating deep menus, users drag dynamic transaction bubble widgets into customizable goal buckets. We built physical prototypes using Framer to test gesture inertia and fine-tune feedback animations.",
      quote: "We wanted to turn transaction logging from a spreadsheet chore into a satisfying gestural interaction that users actually look forward to."
    },
    outcomes: {
      overview: "Aether's minimalist aesthetic and interactive design led to a dramatic increase in user habit building. Our beta cohort reported record engagement levels, showing that visual minimalism can directly improve user retention.",
      metrics: [
        { value: "+142%", label: "30-Day User Retention" },
        { value: "-60%", label: "Logging Time Reduction" }
      ]
    }
  },
  {
    id: "nova",
    title: "Nova - Smart Home Operating System",
    category: "Dashboard Design & Component Library",
    description: "A unified, responsive ecosystem designed to orchestrate and control smart home appliances seamlessly.",
    imageColor: "from-cyan-500/10 to-blue-600/10",
    meta: {
      role: "Product Designer",
      timeline: "4 Months (2025)",
      deliverables: "Figma Component Library, UX Specs",
      tools: "Figma, Adobe Illustrator"
    },
    problem: {
      overview: "Connected appliances are typically locked to fragmented ecosystem apps, creating a disjointed user journey. Homeowners struggle to configure multi-device routines or manage notifications without getting overwhelmed by alert spam.",
      points: [
        "Fragmented setups requiring users to switch between multiple vendor apps.",
        "Steep learning curves for configuring automations and schedules.",
        "Inefficient design system leading to high visual friction across home tablets."
      ]
    },
    process: {
      overview: "We built a clean, scalable card-based system representing appliances. Every widget uses an adaptive layout that functions on both a high-res wall tablet and a compact smartwatch. We also designed a simple visual drag-and-drop automation timeline.",
      quote: "Technology in the home should be calm. Connecting devices together should feel as natural as connecting puzzle pieces, not writing lines of code."
    },
    outcomes: {
      overview: "The unified design system dramatically shortened the setup and learning curve for automation. Customers reported high levels of satisfaction with their newly responsive home control centers.",
      metrics: [
        { value: "-75%", label: "Setup Time Reduction" },
        { value: "93%", label: "User Adoption Rate" }
      ]
    }
  },
  {
    id: "lumen",
    title: "Lumen - Minimalist Digital Curator Platform",
    category: "Web App Design",
    description: "A spatial portfolio template system crafted specifically for digital artists and high-end creative studios.",
    imageColor: "from-indigo-500/10 to-purple-500/10",
    meta: {
      role: "Lead UI/UX Designer",
      timeline: "2 Months (2026)",
      deliverables: "Interactive Web Prototypes, CSS Spec",
      tools: "Figma, Next.js, CSS"
    },
    problem: {
      overview: "Modern portfolio templates are often rigid, standard, and heavily cluttered. Creative directors and visual designers struggle to find digital spaces that allow their artwork to stand out without competing with complex interface elements.",
      points: [
        "Rigid layout grids that crop landscape and portrait work incorrectly.",
        "Heavy templates that slow down image load times and damage SEO.",
        "Intrusive navigation headers that distract from visual content."
      ]
    },
    process: {
      overview: "We embraced a museum-gallery concept. By utilizing full-bleed fluid grids and removing colored containers, the platform lets content dictate the layout. Every layout transition utilizes smooth CSS/JS transitions to maintain continuity.",
      quote: "The best interface is invisible. The layout should act like a clean museum gallery: white walls, generous spacing, and a structure that solely highlights the art."
    },
    outcomes: {
      overview: "Lumen's light weight structure resulted in fast load times and highly improved user experience. Creative curators using the template noticed an immediate increase in viewer interaction and inquiry submissions.",
      metrics: [
        { value: "+60%", label: "Client Inquiries" },
        { value: "100/100", label: "Lighthouse Performance" }
      ]
    }
  }
];

const PORTFOLIO_PROJECTS = [
  {
    id: "mocklab",
    title: "MockLab",
    subtitle: "AI-Based Interview Simulation & Feedback Platform",
    tech: ["Next.js", "React.js", "Node.js", "MongoDB", "AI APIs"],
    category: "Fullstack",
    description: "Developed a full-stack AI-powered interview preparation platform supporting voice-based mock interviews and automated performance analysis. Implemented AI-generated feedback systems for communication, technical responses, and behavioural analysis.",
    image: "/images/mocklab.png"
  },
  {
    id: "notes-backup",
    title: "Notes Backup System",
    subtitle: "Cloud note storage & retrieval engine",
    tech: ["Java", "Firebase Firestore", "Postman"],
    category: "Backend",
    description: "Developed a cloud-based backend system for secure note storage, retrieval and backup management using RESTful APIs. Designed scalable backend workflows for efficient data handling, API communication and persistent cloud-based storage operations.",
    image: "/images/notes_backup.png"
  },
  {
    id: "fuelfit",
    title: "FuelFit",
    subtitle: "Personalized Fitness Tracking & Recommendation System",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    category: "Fullstack",
    description: "Developed a full-stack fitness tracking platform with personalized goal management and user analytics for tracking health metrics and performance insights. Designed interactive dashboards for visualizing fitness progress and user activity trends.",
    image: "/images/fuelfit.png"
  }
];

const SKILL_CATEGORIES = [
  {
    title: "Front-End Mage",
    description: "Item Slot: Client side spellbooks, interactive visual maps, and styling runes.",
    skills: [
      {
        name: "React.js",
        level: "Lvl 92 Mana Orb",
        icon: (
          <svg className="w-6 h-6 text-[#61DAFB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="4" fill="currentColor" opacity="0.4" />
          </svg>
        )
      },
      {
        name: "Next.js",
        level: "Lvl 95 Swift Boots",
        icon: (
          <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 16h6l2 4h8v-3l-3-3h-4v-4l-4-4H4v10z" />
            <path d="M3 8h6M2 12h4" />
          </svg>
        )
      },
      {
        name: "Tailwind CSS",
        level: "Lvl 90 Wind Scroll",
        icon: (
          <svg className="w-6 h-6 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 12h15M13 8l4 4-4 4M5 8h6M8 16h4" />
          </svg>
        )
      },
      {
        name: "HTML5 & CSS3",
        level: "Lvl 99 Aegis Shield",
        icon: (
          <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M12 8v8M9 12h6" />
          </svg>
        )
      },
      {
        name: "Figma",
        level: "Lvl 88 Magic Brush",
        icon: (
          <svg className="w-6 h-6 text-[#F24E1E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19.5 4.5L4.5 19.5" />
            <circle cx="19.5" cy="4.5" r="1.5" />
            <path d="M11 6l2 2M7 10l2 2M15 11l4 4M10 16l4 4" />
          </svg>
        )
      }
    ]
  },
  {
    title: "Back-End Wizard",
    description: "Item Slot: Deep server dungeon architecture, scalable databases, and REST mana.",
    skills: [
      {
        name: "Node.js",
        level: "Lvl 90 Health Potion",
        icon: (
          <svg className="w-6 h-6 text-[#68A063]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10 2h4M12 2v4M7 9h10l-2 11H9L7 9z" />
            <path d="M8 13h8" />
          </svg>
        )
      },
      {
        name: "Express.js",
        level: "Lvl 92 Spark Spell",
        icon: (
          <svg className="w-6 h-6 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        )
      },
      {
        name: "Java",
        level: "Lvl 85 Iron Blade",
        icon: (
          <svg className="w-6 h-6 text-[#f13c3c]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l2 2M19 13l2 2M13 13l4 4" />
          </svg>
        )
      },
      {
        name: "MongoDB",
        level: "Lvl 88 Loot Chest",
        icon: (
          <svg className="w-6 h-6 text-[#4DB33D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="6" width="18" height="14" rx="2" />
            <path d="M3 11h18M12 6v5M10 11a2 2 0 0 0 4 0" />
          </svg>
        )
      },
      {
        name: "Firebase",
        level: "Lvl 90 Flame Scroll",
        icon: (
          <svg className="w-6 h-6 text-[#FFCA28]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2c0 0-5 3.5-5 8.5S10 18 12 22c2-4 5-8.5 5-13.5S12 2 12 2z" />
            <path d="M12 9a3 3 0 0 0 0 6" />
          </svg>
        )
      }
    ]
  },
  {
    title: "Tech Alchemist",
    description: "Item Slot: Automated pipeline gear, testing parcels, and cloud balloons.",
    skills: [
      {
        name: "AI & LLM APIs",
        level: "Lvl 95 Crystal Ball",
        icon: (
          <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="10" r="8" />
            <path d="M6 18h12M8 22h8" />
          </svg>
        )
      },
      {
        name: "Postman",
        level: "Lvl 90 API Letter",
        icon: (
          <svg className="w-6 h-6 text-[#FF6C37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M3 6l9 6 9-6" />
          </svg>
        )
      },
      {
        name: "Git & GitHub",
        level: "Lvl 94 Dungeon Map",
        icon: (
          <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 3H6v18h12V3z" />
            <path d="M9 8h6M9 12h6M9 16h6" />
          </svg>
        )
      },
      {
        name: "Cloud Hosting",
        level: "Lvl 88 Castle Cloud",
        icon: (
          <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 10h-1.26A8 8 0 1 0 9 15h9a5 5 0 0 0 0-10z" />
          </svg>
        )
      }
    ]
  }
];

export default function PortfolioPage() {
  const [activeProject, setActiveProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(1);

  const getCardPosition = (index) => {
    const diff = (index - activeIndex + 3) % 3;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    return "left";
  };

  const slotVariants = {
    center: {
      x: "0%",
      scale: 1,
      opacity: 1,
      zIndex: 10,
      pointerEvents: "auto"
    },
    left: {
      x: "-105%",
      scale: 0.88,
      opacity: 0.4,
      zIndex: 5,
      pointerEvents: "auto"
    },
    right: {
      x: "105%",
      scale: 0.88,
      opacity: 0.4,
      zIndex: 5,
      pointerEvents: "auto"
    }
  };


  // Animations
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const filteredProjects = PORTFOLIO_PROJECTS.filter(
    (project) => selectedCategory === "All" || project.category === selectedCategory
  );

  return (
    <main className="min-h-screen bg-transparent text-[#E8FFF8] flex flex-col selection:bg-accent selection:text-black">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#070B11]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-12 h-20 flex justify-between items-center">
          <a href="#" className="font-mono text-sm font-bold tracking-widest text-[#E8FFF8] hover:text-accent transition-colors">
            Neha // Portfolio
          </a>

          <nav className="hidden md:flex gap-10">
            <a href="#about" className="text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-accent font-semibold transition-colors">
              About
            </a>
            <a href="#work" className="text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-accent font-semibold transition-colors">
              Portfolio
            </a>
            <a href="#skills" className="text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-accent font-semibold transition-colors">
              Skills
            </a>
            <a href="#contact" className="text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-accent font-semibold transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="section-orb-dark relative overflow-hidden w-full px-8 md:px-16 lg:px-24 pt-24 pb-32 flex flex-col justify-center min-h-[75vh]">
        {/* Animated background orbs */}
        <div className="orb-a" />
        <div className="orb-b" />
        <div className="orb-c" />
        <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-12">
          {/* LEFT: Text content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6 max-w-2xl flex-1"
          >

            {/* Main heading */}
            <motion.h1
              variants={fadeInUp}
              className="text-6xl md:text-8xl font-black tracking-tight text-[#E8FFF8] leading-[1.0]"
            >
              NEHA<br />MEHTO
            </motion.h1>

            {/* Sub-content shifted up */}
            <div className="-mt-2 flex flex-col gap-4">
              {/* Role label */}
              <motion.div variants={fadeInUp}>
                <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-accent border border-accent/30 px-4 py-1.5 rounded-full">
                  Fullstack Developer
                </span>
              </motion.div>

              {/* Tagline */}
              <motion.p
                variants={fadeInUp}
                className="text-xl md:text-2xl text-[#E8FFF8]/70 font-light leading-relaxed max-w-2xl"
              >
                Designing interfaces that feel{" "}
                <span className="text-accent font-medium">natural</span> and look exceptional.
              </motion.p>

              {/* Description */}
              <motion.p
                variants={fadeInUp}
                className="text-base text-gray-400 font-light leading-relaxed max-w-xl"
              >
                A Fullstack developer building clean digital solutions and interfaces. I turn complex logic into minimalist, user-focused systems that drive engagement.
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                variants={fadeInUp}
                className="pt-2 flex flex-wrap items-center gap-5"
              >
                {/* Primary CTA */}
                <motion.a
                  href="#work"
                  whileHover={{ scale: 1.07, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="relative inline-flex items-center gap-3 px-8 py-4 bg-accent text-black text-sm font-bold tracking-wide rounded-xl group"
                >
                  <span className="relative z-10">Explore Selected Work</span>
                  <motion.span
                    className="relative z-10 text-base"
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  >
                    →
                  </motion.span>
                </motion.a>

                {/* Secondary CTA */}
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.07, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="relative inline-flex items-center gap-3 px-8 py-4 border border-white/20 text-gray-300 text-sm font-bold tracking-wide rounded-xl group"
                >
                  <span className="relative z-10 group-hover:text-accent transition-colors duration-300">Get In Touch</span>
                  <motion.span
                    className="relative z-10 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  >
                    ↗
                  </motion.span>
                </motion.a>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: Particle Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            className="hidden md:flex flex-shrink-0 items-center justify-center relative"
          >
            {/* Glow halo behind globe */}
            <div className="absolute w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
            <ParticleGlobe size={400} />
          </motion.div>
        </div>
      </section>

      {/* About Me Section */}
      <section
        id="about"
        className="section-orb-dark relative overflow-hidden w-full px-8 md:px-16 lg:px-24 py-28 bg-transparent"
      >
        {/* Animated background orbs */}
        <div className="orb-a" />
        <div className="orb-b" />
        <div className="orb-c" />

        <div className="relative z-10 max-w-5xl grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT: Photo Card  */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex justify-center md:justify-start"
          >
            <div className="relative w-72 md:w-80">
              {/* Glow behind card */}
              <div className="absolute -inset-4 rounded-3xl bg-accent/10 blur-2xl" />

              {/* Main photo card */}
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0B1118] shadow-2xl">
                {/* Photo card image */}
                <div className="aspect-[3/4] w-full relative overflow-hidden bg-gradient-to-br from-[#0f1f2e] to-[#070B11]">
                  <img
                    src="/images/profile.jpeg"
                    alt="Neha Mehto"
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                  {/* Scanning Overlay */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {/* The scan beam */}
                    <div 
                      className="absolute inset-x-0 h-16 pointer-events-none"
                      style={{
                        background: "linear-gradient(to bottom, transparent 0%, rgba(142, 245, 211, 0.1) 40%, rgba(142, 245, 211, 0.7) 50%, rgba(142, 245, 211, 0.1) 60%, transparent 100%)",
                        boxShadow: "0 0 10px rgba(142, 245, 211, 0.3)",
                        animation: "imageScan 4s ease-in-out infinite alternate",
                      }}
                    />
                    {/* Tech scan grid pattern */}
                    <div 
                      className="absolute inset-0 opacity-[0.08]"
                      style={{
                        backgroundImage: "linear-gradient(rgba(142, 245, 211, 0.3) 1px, transparent 1px)",
                        backgroundSize: "100% 4px",
                      }}
                    />
                  </div>
                </div>

                {/* Name badge at bottom */}
                <div className="px-6 py-5 bg-[#0B1118]/90 backdrop-blur-sm border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-[#E8FFF8] font-bold tracking-tight">Neha Mehto</p>
                    <p className="text-gray-500 text-xs font-mono mt-0.5">Fullstack Developer</p>
                  </div>
                  {/* Live status dot */}
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-[10px] font-mono text-accent uppercase tracking-wider">Open</span>
                  </div>
                </div>
              </div>

              {/* Floating accent tag */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 bg-[#0B1118] border border-accent/30 rounded-xl px-3 py-2 shadow-lg shadow-accent/10"
              >
                <span className="font-mono text-xs text-accent">✦ Available for work</span>
              </motion.div>
            </div>
          </motion.div>


          {/* RIGHT: Bio & Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="flex flex-col gap-7"
          >
            {/* Section label */}
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">02 / About Me</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#E8FFF8] leading-tight">
              Crafting digital<br />
              <span className="text-accent">experiences</span> that matter.
            </h2>

            {/* Bio paragraphs */}
            <div className="flex flex-col gap-4">
              <p className="text-gray-400 font-light leading-relaxed">
                Hi, I'm <span className="text-[#E8FFF8] font-semibold">Neha Mehto</span> — a Fullstack Developer passionate about building clean, scalable web applications and AI-powered digital experiences.
              </p>
              <p className="text-gray-400 font-light leading-relaxed">
                I bridge the gap between thoughtful design and robust engineering. From pixel-perfect interfaces to performant backend systems, I turn ideas into products that feel natural and work beautifully.
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                { value: "4+", label: "Projects" },
                { value: "100%", label: "Dedication" },
              ].map((stat) => (
                <div key={stat.label} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                  <p className="text-2xl font-black text-accent">{stat.value}</p>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="self-start inline-flex items-center gap-3 px-7 py-3.5 border border-white/20 hover:border-accent text-gray-300 hover:text-accent text-sm font-bold tracking-wide rounded-xl transition-colors"
            >
              Let's work together
              <span>→</span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="work"
        className="relative overflow-hidden w-full px-8 md:px-16 lg:px-24 py-28 bg-[#090E17]/40"
      >
        {/* Decorative background orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">03 / Selected Projects</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#E8FFF8] mt-3">
                My Selected <span className="text-accent">Work</span>
              </h2>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 p-1.5 rounded-xl self-start md:self-auto">
              {["All", "Fullstack", "Backend"].map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-accent text-black font-bold shadow-lg shadow-accent/20"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid Container */}
          {filteredProjects.length === 3 ? (
            <div className="relative w-full h-[400px] flex items-center justify-center overflow-visible">
              {filteredProjects.map((project, index) => {
                const position = getCardPosition(index);
                const isCenter = position === "center";
                return (
                  <motion.div
                    key={project.id}
                    layout
                    variants={slotVariants}
                    animate={position}
                    initial={position}
                    transition={{ type: "spring", stiffness: 200, damping: 25 }}
                    onMouseEnter={() => setActiveIndex(index)}
                    className="absolute w-full max-w-[320px] h-[380px]"
                  >
                    <motion.div
                      initial="initial"
                      whileHover={isCenter ? "hover" : "initial"}
                      className="group relative rounded-3xl overflow-hidden border border-white/10 bg-[#0B1118] h-full w-full cursor-pointer shadow-2xl"
                    >
                      {/* Project Image (Slides DOWN and OUT of the card display) */}
                      <motion.div
                        variants={{
                          initial: { y: 0, opacity: 1 },
                          hover: { y: 380, opacity: 0 }
                        }}
                        transition={{ type: "spring", damping: 25, stiffness: 150 }}
                        className="absolute top-0 inset-x-0 h-[300px] overflow-hidden bg-gradient-to-br from-[#0f1f2e] to-[#070B11]"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-center"
                        />
                      </motion.div>

                      {/* Initial Title (at bottom of card before hover) */}
                      <motion.div
                        variants={{
                          initial: { y: 0, opacity: 1 },
                          hover: { y: 380, opacity: 0 }
                        }}
                        transition={{ type: "spring", damping: 25, stiffness: 150 }}
                        className="absolute bottom-0 inset-x-0 h-[80px] px-6 flex items-center bg-[#0B1118] border-t border-white/5 z-10"
                      >
                        <h3 className="text-lg font-bold text-[#E8FFF8] tracking-tight group-hover:text-accent transition-colors duration-300">
                          {project.title}
                        </h3>
                      </motion.div>

                      {/* Hover Details Overlay (Slides UP from below to cover card) */}
                      <motion.div
                        variants={{
                          initial: { y: 380, opacity: 0 },
                          hover: { y: 0, opacity: 1 }
                        }}
                        transition={{ type: "spring", damping: 25, stiffness: 150 }}
                        className="absolute inset-0 p-6 flex flex-col justify-between bg-[#0B1118]/95 backdrop-blur-md z-20"
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-1 rounded-md">
                              {project.category}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-accent tracking-tight">
                            {project.title}
                          </h3>
                          <p className="text-xs text-gray-300 leading-relaxed font-light">
                            {project.description}
                          </p>
                        </div>

                        {/* Tech stack */}
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                          {project.tech.map((tag) => (
                            <span key={tag} className="text-[9px] font-mono text-accent bg-accent/5 border border-accent/20 px-2 py-0.5 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-8">
              {filteredProjects.map((project) => (
                <div key={project.id} className="w-full max-w-[320px] h-[380px] relative">
                  <motion.div
                    initial="initial"
                    whileHover="hover"
                    className="group relative rounded-3xl overflow-hidden border border-white/10 bg-[#0B1118] h-full w-full cursor-pointer shadow-2xl"
                  >
                    {/* Project Image */}
                    <motion.div
                      variants={{
                        initial: { y: 0, opacity: 1 },
                        hover: { y: 380, opacity: 0 }
                      }}
                      transition={{ type: "spring", damping: 25, stiffness: 150 }}
                      className="absolute top-0 inset-x-0 h-[300px] overflow-hidden bg-gradient-to-br from-[#0f1f2e] to-[#070B11]"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-center"
                      />
                    </motion.div>

                    {/* Initial Title */}
                    <motion.div
                      variants={{
                        initial: { y: 0, opacity: 1 },
                        hover: { y: 380, opacity: 0 }
                      }}
                      transition={{ type: "spring", damping: 25, stiffness: 150 }}
                      className="absolute bottom-0 inset-x-0 h-[80px] px-6 flex items-center bg-[#0B1118] border-t border-white/5 z-10"
                    >
                      <h3 className="text-lg font-bold text-[#E8FFF8] tracking-tight group-hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>
                    </motion.div>

                    {/* Hover Details Overlay */}
                    <motion.div
                      variants={{
                        initial: { y: 380, opacity: 0 },
                        hover: { y: 0, opacity: 1 }
                      }}
                      transition={{ type: "spring", damping: 25, stiffness: 150 }}
                      className="absolute inset-0 p-6 flex flex-col justify-between bg-[#0B1118]/95 backdrop-blur-md z-20"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-1 rounded-md">
                            {project.category}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-accent tracking-tight">
                          {project.title}
                        </h3>
                        <p className="text-xs text-gray-300 leading-relaxed font-light">
                          {project.description}
                        </p>
                      </div>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                        {project.tech.map((tag) => (
                          <span key={tag} className="text-[9px] font-mono text-accent bg-accent/5 border border-accent/20 px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Skills Section — Game Theme */}
      <section
        id="skills"
        className="relative overflow-hidden w-full px-8 md:px-16 lg:px-24 py-28 bg-transparent border-t border-white/5"
      >
        {/* Background orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">04 / Skill Inventory</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#E8FFF8] mt-3">
              Equipped <span className="text-accent">Skills</span>
            </h2>
            <p className="text-xs text-gray-400 font-light mt-3 font-mono">
              ✦ Hover over item cards to inspect power level
            </p>
          </div>

          {/* Category panels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SKILL_CATEGORIES.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, ease: "easeOut", delay: idx * 0.12 }}
                className="relative rounded-3xl border border-white/10 bg-[#0B1118] overflow-hidden"
              >
                {/* Scanline overlay for game feel */}
                <div
                  className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
                  style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,1) 2px, rgba(255,255,255,1) 3px)" }}
                />

                {/* Glow accent top border */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

                <div className="relative z-10 p-7">
                  {/* Panel header */}
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-accent/70">
                      Class Item Panel
                    </span>
                    <span className="text-[9px] font-mono text-gray-600 bg-white/5 px-2 py-0.5 rounded">
                      {String(idx + 1).padStart(2, "0")} / 03
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#E8FFF8] tracking-tight mb-1">
                    {category.title}
                  </h3>
                  <p className="text-[10px] text-gray-500 font-mono leading-relaxed mb-6">
                    {category.description}
                  </p>

                  {/* Skill item cards */}
                  <div className="grid grid-cols-2 gap-3">
                    {category.skills.map((skill, sIdx) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: idx * 0.1 + sIdx * 0.07, ease: "backOut" }}
                        whileHover={{
                          scale: 1.07,
                          borderColor: "rgba(142,245,211,0.5)",
                          boxShadow: "0 0 18px rgba(142,245,211,0.15)"
                        }}
                        className="relative flex flex-col items-center gap-2 p-3.5 rounded-2xl border border-white/8 bg-white/[0.03] cursor-default group transition-all duration-300"
                      >
                        {/* Floating animated icon */}
                        <motion.div
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 2.5 + sIdx * 0.3,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: sIdx * 0.4
                          }}
                          className="p-2.5 rounded-xl bg-white/5 border border-white/8 text-gray-300 group-hover:text-accent group-hover:border-accent/30 group-hover:bg-accent/5 transition-all duration-300"
                        >
                          {skill.icon}
                        </motion.div>

                        {/* Skill name */}
                        <span className="text-[10px] font-mono font-bold text-gray-300 group-hover:text-accent text-center leading-tight transition-colors duration-300">
                          {skill.name}
                        </span>

                        {/* Item level badge — shown on hover */}
                        <motion.span
                          initial={{ opacity: 0, y: 4 }}
                          whileHover={{ opacity: 1, y: 0 }}
                          className="text-[8px] font-mono text-accent/70 text-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                        >
                          {skill.level}
                        </motion.span>

                        {/* XP bar */}
                        <div className="w-full h-[3px] rounded-full bg-white/5 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${70 + (sIdx * 7) % 30}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: 0.3 + sIdx * 0.1, ease: "easeOut" }}
                            className="h-full rounded-full bg-gradient-to-r from-accent/60 to-accent"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative overflow-hidden w-full px-8 md:px-16 lg:px-24 py-28 bg-[#090E17]/40 border-t border-white/5"
      >
        {/* Background orb */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-xl mx-auto text-center">
          {/* Section Header */}
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">05 / Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#E8FFF8] mt-3">
              Let's <span className="text-accent">Connect</span>
            </h2>
            <p className="text-xs text-gray-400 font-light leading-relaxed mt-4">
              Have a question or want to work together? Drop me a message below.
            </p>
          </div>

          {/* Contact Form */}
          <form className="space-y-5 text-left mb-12">
            <div>
              <label htmlFor="name" className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E8FFF8] text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-300"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E8FFF8] text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-300"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                Message
              </label>
              <textarea
                id="message"
                required
                rows="5"
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E8FFF8] text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-300 resize-none"
                placeholder="Hi Neha, I'd love to chat about a new project..."
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-xl bg-accent text-black text-sm font-bold tracking-wide hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
            >
              Send Message
            </motion.button>
          </form>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="w-full bg-transparent border-t border-white/10 py-12 px-8 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left Side: Email highlight */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <p className="text-gray-400 text-sm font-mono tracking-wider">Let's build something together</p>
            <a 
              href="mailto:nehha004@gmail.com" 
              className="text-2xl md:text-3xl font-black text-accent mt-2 hover:underline tracking-tight break-all block"
            >
              nehha004@gmail.com
            </a>
          </div>

          {/* Right Side: Social icons */}
          <div className="flex gap-4">
            {/* LinkedIn */}
            <motion.a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-3 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-accent hover:border-accent transition-colors duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </motion.a>

            {/* GitHub */}
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-3 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-accent hover:border-accent transition-colors duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </motion.a>
          </div>
        </div>
      </footer>

        </main>
        );
}
