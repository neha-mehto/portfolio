"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectDetails({ project, onClose }) {
  // Disable body scroll when modal is active
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-end bg-black/40 backdrop-blur-md"
        onClick={onClose}
      >
        {/* Modal Panel - Slides in from right on desktop, up on mobile */}
        <motion.div
          initial={{ x: "100%", y: 0 }}
          animate={{ x: 0, y: 0 }}
          exit={{ x: "100%", y: 0 }}
          transition={{ type: "spring", damping: 30, stiffness: 200 }}
          className="w-full md:w-[70%] lg:w-[60%] xl:w-[50%] h-full bg-white text-charcoal shadow-2xl overflow-y-auto relative flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Action Bar */}
          <div className="sticky top-0 bg-white/90 backdrop-blur-md z-10 px-8 py-6 border-b border-border-light flex justify-between items-center">
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              Case Study / {project.category}
            </span>
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-sm font-semibold hover:text-accent transition-colors group"
            >
              <span>Close</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform group-hover:rotate-90 duration-300"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Main Case Study Content */}
          <div className="flex-1 px-8 py-12 md:px-12 md:py-16 space-y-16">
            {/* Title & Description */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-charcoal leading-none">
                {project.title}
              </h1>
              <p className="text-xl text-muted font-light leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Project Metadata Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-border-light">
              <div>
                <h4 className="font-mono text-xs text-muted uppercase tracking-wider mb-1">Role</h4>
                <p className="text-sm font-semibold text-charcoal">{project.meta.role}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs text-muted uppercase tracking-wider mb-1">Timeline</h4>
                <p className="text-sm font-semibold text-charcoal">{project.meta.timeline}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs text-muted uppercase tracking-wider mb-1">Deliverables</h4>
                <p className="text-sm font-semibold text-charcoal">{project.meta.deliverables}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs text-muted uppercase tracking-wider mb-1">Tools Used</h4>
                <p className="text-sm font-semibold text-charcoal">{project.meta.tools}</p>
              </div>
            </div>

            {/* Design Image Placeholder (Custom CSS Graphic instead of crude box) */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 border border-border-light p-8 flex flex-col justify-between group">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
              
              {/* Graphic details inside placeholder */}
              <div className="flex justify-between items-start z-10 w-full">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <div className="w-3 h-3 rounded-full bg-green-400/80" />
                </div>
                <span className="font-mono text-[10px] text-muted tracking-wider bg-white px-2.5 py-1 rounded-full border border-border-light shadow-sm">
                  {project.id}.canvas
                </span>
              </div>

              {/* Center Wireframe-Like Graphic */}
              <div className="flex flex-col items-center justify-center py-6 z-10 flex-1">
                <motion.div 
                  initial={{ scale: 0.95 }}
                  whileInView={{ scale: 1 }}
                  className="w-48 h-32 bg-white rounded-xl border border-border-light shadow-md p-4 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="h-2 w-12 bg-accent rounded" />
                    <div className="h-1.5 w-full bg-gray-200 rounded" />
                    <div className="h-1.5 w-3/4 bg-gray-200 rounded" />
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="w-6 h-6 rounded-full bg-gray-100 border border-border-light" />
                    <div className="h-4 w-12 bg-accent/10 rounded" />
                  </div>
                </motion.div>
              </div>

              <div className="flex justify-between items-end z-10 w-full">
                <span className="text-xs font-semibold text-charcoal">{project.title} Interface</span>
                <span className="text-xs text-accent font-medium">100% Vector Layout</span>
              </div>
            </div>

            {/* PROBLEM SECTION */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal flex items-center gap-3">
                <span className="text-accent text-lg">01 //</span> The Problem
              </h2>
              <p className="text-base md:text-lg text-charcoal/80 leading-relaxed font-light">
                {project.problem.overview}
              </p>
              
              {/* Pain points */}
              <div className="grid md:grid-cols-2 gap-4 mt-6 pt-4">
                {project.problem.points.map((point, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-xl border border-border-light flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0 font-semibold text-xs mt-0.5">
                      !
                    </div>
                    <p className="text-sm text-charcoal/80 font-medium">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* DESIGN PROCESS / APPROACH */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal flex items-center gap-3">
                <span className="text-accent text-lg">02 //</span> The Process
              </h2>
              <p className="text-base md:text-lg text-charcoal/80 leading-relaxed font-light">
                {project.process.overview}
              </p>
              <div className="border-l-2 border-accent pl-6 py-1 italic text-muted text-base">
                "{project.process.quote}"
              </div>
            </div>

            {/* OUTCOMES SECTION */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal flex items-center gap-3">
                <span className="text-accent text-lg">03 //</span> Outcomes & Impact
              </h2>
              <p className="text-base md:text-lg text-charcoal/80 leading-relaxed font-light">
                {project.outcomes.overview}
              </p>
              
              {/* Metrics grid */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                {project.outcomes.metrics.map((metric, index) => (
                  <div key={index} className="p-6 bg-accent/[0.02] border border-accent/10 rounded-2xl flex flex-col justify-center">
                    <span className="text-3xl md:text-4xl font-bold text-accent tracking-tight">
                      {metric.value}
                    </span>
                    <span className="text-xs md:text-sm font-semibold text-charcoal/60 mt-1 uppercase tracking-wider">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Let's Talk CTA Inside Case Study */}
            <div className="p-8 bg-charcoal text-white rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h3 className="text-lg font-bold">Intrigued by this solution?</h3>
                <p className="text-sm text-gray-400">Let's discuss how we can design similar outcomes for your product.</p>
              </div>
              <a 
                href="#contact" 
                onClick={onClose}
                className="px-6 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-bold rounded-lg transition-colors whitespace-nowrap"
              >
                Discuss Project
              </a>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
