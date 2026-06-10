"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectDetails from "./components/ProjectDetails";

// Sample Case Study Data
const PROJECTS = [
  {
    id: "aether",
    title: "Aether - Gesture-Driven FinTech Platform",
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

export default function PortfolioPage() {
  const [activeProject, setActiveProject] = useState(null);

  // Animations
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <main className="min-h-screen bg-white text-charcoal flex flex-col selection:bg-accent selection:text-white">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-border-light">
        <div className="max-w-6xl mx-auto px-6 md:px-12 h-20 flex justify-between items-center">
          <a href="#" className="font-mono text-sm font-bold tracking-widest text-charcoal hover:text-accent transition-colors">
            NEHA // STUDIO
          </a>
          
          <nav className="flex gap-8">
            <a href="#work" className="text-xs font-mono uppercase tracking-wider text-muted hover:text-accent font-semibold transition-colors">
              Work
            </a>
            <a href="#about" className="text-xs font-mono uppercase tracking-wider text-muted hover:text-accent font-semibold transition-colors">
              About
            </a>
            <a href="#contact" className="text-xs font-mono uppercase tracking-wider text-muted hover:text-accent font-semibold transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 pt-24 pb-32 flex flex-col justify-center min-h-[75vh]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="space-y-8 max-w-4xl"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-muted font-bold">
              Available for Freelance & Contracts
            </span>
          </motion.div>

          <motion.h1 
            variants={fadeInUp} 
            className="text-5xl md:text-7xl font-bold tracking-tight text-charcoal leading-[1.05]"
          >
            Designing interfaces that feel <span className="underline decoration-accent decoration-4 underline-offset-8">natural</span> and look exceptional.
          </motion.h1>

          <motion.p 
            variants={fadeInUp} 
            className="text-lg md:text-xl text-muted font-light leading-relaxed max-w-2xl"
          >
            Hi, I’m Neha. A UI/UX and interaction designer building clean digital systems. I turn complex logic into minimalist, user-focused designs that drive engagement.
          </motion.p>

          <motion.div variants={fadeInUp} className="pt-4 flex gap-4">
            <a 
              href="#work"
              className="px-6 py-3.5 bg-accent hover:bg-accent-hover text-white text-sm font-bold tracking-wide rounded transition-all shadow-lg shadow-accent/15 flex items-center gap-2 group"
            >
              Explore Selected Work 
              <span className="inline-block transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5">↓</span>
            </a>
            <a 
              href="#contact"
              className="px-6 py-3.5 border border-border-light hover:border-charcoal hover:bg-gray-50 text-charcoal text-sm font-bold tracking-wide rounded transition-all"
            >
              Get In Touch
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Case Study Section */}
      <section id="work" className="py-24 bg-gray-50 border-y border-border-light">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="mb-16 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">01 / Selected Work</span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-charcoal">Case Studies</h2>
            </div>
            <p className="text-muted text-sm max-w-xs font-mono">
              Hover over a card and click "View Case Study" to see full research, problems, and outcomes.
            </p>
          </div>

          {/* Project Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {PROJECTS.map((project, index) => (
              <motion.article 
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col bg-white border border-border-light rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Visual Case Study Image Cover */}
                <div className={`aspect-video w-full bg-gradient-to-br ${project.imageColor} relative border-b border-border-light overflow-hidden flex items-center justify-center p-6`}>
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:10px_16px]" />
                  
                  {/* Subtle mockup layout in card cover */}
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="w-36 h-24 bg-white rounded-lg border border-border-light shadow-sm p-3 flex flex-col justify-between transition-transform duration-300"
                  >
                    <div className="space-y-1.5">
                      <div className="h-1.5 w-8 bg-accent/40 rounded" />
                      <div className="h-1 w-full bg-gray-100 rounded" />
                      <div className="h-1 w-3/4 bg-gray-100 rounded" />
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="w-4 h-4 rounded-full bg-gray-50 border border-border-light" />
                      <div className="w-8 h-3 bg-accent/5 rounded" />
                    </div>
                  </motion.div>

                  <span className="absolute bottom-3 left-4 font-mono text-[9px] text-muted tracking-wider bg-white/70 px-2 py-0.5 rounded border border-border-light/50 backdrop-blur-sm">
                    {project.id.toUpperCase()} // PROTOTYPE
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent font-semibold">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold tracking-tight text-charcoal group-hover:text-accent transition-colors">
                      {project.title.split(" - ")[0]}
                    </h3>
                    <p className="text-sm text-muted font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-border-light">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="w-full py-2.5 bg-gray-50 hover:bg-accent hover:text-white text-charcoal font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors border border-border-light hover:border-accent flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      View Case Study
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            
            {/* Design philosophy */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">02 / About Me</span>
              <h2 className="text-4xl font-bold tracking-tight text-charcoal">
                Combining logic, aesthetics, & human empathy.
              </h2>
              <p className="text-base text-muted font-light leading-relaxed">
                I am a specialized UI/UX Designer and Frontend developer who builds interface systems. My background spans graphic design and technical programming, allowing me to bridge the gap between creative visual artistry and technical implementation.
              </p>
              <p className="text-base text-muted font-light leading-relaxed">
                I believe great design isn't just about what looks pretty; it's about making systems that are self-explanatory, performant, and rewarding to interact with. I strive to strip away excess, leaving behind purely functional beauty.
              </p>
            </motion.div>

            {/* Competency & Process */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8 bg-gray-50 p-8 rounded-2xl border border-border-light"
            >
              <h3 className="font-mono text-sm uppercase tracking-wider text-charcoal font-bold">Core Disciplines</h3>
              
              <div className="space-y-6">
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-charcoal">User Interface & Interaction Design</span>
                    <span className="font-mono text-xs text-accent">Figma / Framer</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full w-[95%]" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-charcoal">Design System Architecture</span>
                    <span className="font-mono text-xs text-accent">Tokens / Libraries</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full w-[90%]" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-charcoal">Frontend Engineering</span>
                    <span className="font-mono text-xs text-accent">React / CSS / Tailwind</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full w-[85%]" />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border-light text-xs font-mono text-muted leading-relaxed">
                Design Process: Research → Wireframe → High-Fi Prototype → Code Implementation → Verification.
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Footer / Contact Section */}
      <footer id="contact" className="py-24 bg-charcoal text-white border-t border-gray-800 mt-auto">
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div className="space-y-4 max-w-md">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">03 / Let's Connect</span>
            <h2 className="text-3xl font-bold tracking-tight">Have a project in mind? Let's design it together.</h2>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              Available for full-time contracts, freelance consulting, or architecture layout designs.
            </p>
          </div>

          <div className="flex flex-col gap-4 w-full md:w-auto">
            <a 
              href="mailto:neha@studio.design" 
              className="px-8 py-4 bg-accent hover:bg-accent-hover text-white text-center font-bold rounded-lg transition-colors shadow-lg shadow-accent/10"
            >
              neha@studio.design
            </a>
            
            <div className="flex justify-between md:justify-end gap-6 text-xs font-mono uppercase tracking-wider text-gray-400">
              <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-accent transition-colors">Dribbble</a>
              <a href="#" className="hover:text-accent transition-colors">GitHub</a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-12 pt-16 mt-16 border-t border-gray-800/60 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-500">
          <span>&copy; {new Date().getFullYear()} NEHA.STUDIO. All rights reserved.</span>
          <span>Designed with absolute minimalist code.</span>
        </div>
      </footer>

      {/* Interactive Case Study Detail Panel Overlay */}
      {activeProject && (
        <ProjectDetails 
          project={activeProject} 
          onClose={() => setActiveProject(null)} 
        />
      )}
    </main>
  );
}
