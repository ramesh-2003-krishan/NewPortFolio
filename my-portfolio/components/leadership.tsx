"use client";

import React from "react";
import { motion } from "framer-motion";
import { HeartHandshake, Award, CheckCircle2, Sparkles, Building2, Calendar } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Leadership() {
  const primaryRole = {
    title: "Co-Chair — Project Sasthira",
    organization: "Leo Club of University of Kelaniya",
    period: "October 2025 – Present",
    focus: "Poverty Alleviation & Community Development",
    project: "Project Sasthira – Community Development Initiative",
    description:
      "As Co-Chair of Project Sasthira, contributed to a community-based development initiative focused on improving the living conditions of vulnerable communities and addressing poverty and food insecurity.",
    highlights: [
      "Leadership",
      "Community Development",
      "Poverty Alleviation",
      "Project Management",
      "Stakeholder Engagement",
      "Team Coordination",
      "Communication",
    ],
  };

  const developmentProgram = {
    title: "Leadership Development Program",
    organization: "NATIONAL CENTER FOR EXECUTIVE LEADERSHIP AND SCHOOL BOARD DEVELOPMENT INC.",
    category: "Executive Leadership Training",
    description:
      "Completed a specialized leadership development program focused on strategic execution, leadership competencies, and executive communication.",
  };

  return (
    <section id="leadership" className="relative py-24 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Civic Responsibility"
          title="Leadership & Community"
          subtitle="Demonstrating teamwork, civic leadership, and community empowerment through active initiatives."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Featured Leadership Card */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-8 flex"
          >
            <SpotlightCard className="group flex flex-col justify-between w-full border-emerald-500/40 bg-zinc-900/90 p-8 sm:p-10 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/60">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <HeartHandshake className="h-6 w-6" />
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-semibold text-emerald-300">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{primaryRole.period}</span>
                  </div>
                </div>

                <h3 className="text-3xl font-extrabold text-white group-hover:text-emerald-300 transition-colors">
                  {primaryRole.title}
                </h3>
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400 mt-1 mb-4">
                  <Building2 className="h-4 w-4" />
                  <span>{primaryRole.organization}</span>
                </div>

                <p className="text-base text-zinc-300 leading-relaxed mb-6">
                  {primaryRole.description}
                </p>

                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-3">
                    Leadership Competencies & Core Contributions:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {primaryRole.highlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-zinc-950/60 p-3 text-xs text-zinc-300"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                <span>Focus: {primaryRole.focus}</span>
                <Sparkles className="h-4 w-4 text-emerald-400" />
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Leadership Development Program Card */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-4 flex"
          >
            <SpotlightCard className="flex flex-col justify-between w-full border-zinc-800 bg-zinc-900/80 p-8 backdrop-blur-xl">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-6">
                  <Award className="h-6 w-6" />
                </div>

                <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-400">
                  {developmentProgram.category}
                </span>

                <h3 className="text-xl font-bold text-white mt-1 mb-3">
                  {developmentProgram.title}
                </h3>

                <p className="text-xs font-semibold text-zinc-400 mb-4">
                  {developmentProgram.organization}
                </p>

                <p className="text-xs text-zinc-300 leading-relaxed mb-6">
                  {developmentProgram.description}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-800 text-[10px] uppercase font-bold text-zinc-500">
                Executive Leadership
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
