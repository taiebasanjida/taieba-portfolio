"use client";

import { Briefcase, CalendarDays, MapPin, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import { fadeInLeft, viewportOnce } from "@/lib/motion";

const responsibilities = [
  "Built responsive frontend interfaces and reusable components with React",
  "Turned design requirements into clean, user-friendly web pages",
  "Worked remotely with the team, following tasks and deadlines independently",
  "Fixed UI issues and improved layout, responsiveness and user experience",
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Work Experience"
          subtitle="Professional experience building real-world frontend applications"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInLeft}
          className="glass-card hover-lift rounded-3xl p-8 lg:p-10 border-emerald-500/20 shadow-2xl shadow-emerald-500/5 max-w-4xl mx-auto"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Briefcase className="w-7 h-7 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Frontend Intern — React</h3>
                <p className="text-emerald-500 font-semibold">ICT Bangladesh</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 font-medium">
                <CalendarDays className="w-4 h-4" /> October 2025 – December 2025
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border/50 font-medium">
                <MapPin className="w-4 h-4" /> Remote
              </span>
            </div>
          </div>

          <ul className="space-y-3 mb-8">
            {responsibilities.map((point) => (
              <li key={point} className="flex items-start gap-3 group">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0 transition-transform group-hover:scale-110" />
                <span className="text-muted-foreground group-hover:text-white transition-colors">{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {["React", "JavaScript", "Tailwind CSS", "Responsive Design", "Remote Collaboration"].map((tech) => (
              <span key={tech} className="px-3 py-1.5 rounded-lg bg-secondary/50 border border-border/50 text-sm hover:border-primary/50 transition-colors">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
