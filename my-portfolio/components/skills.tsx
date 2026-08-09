"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Briefcase,
  Laptop,
  CheckCircle2,
  Code2,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { fadeInUp, scaleUp, staggerContainer } from "@/lib/animations";

export function Skills() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Search":
        return Search;
      case "Briefcase":
        return Briefcase;
      case "Laptop":
        return Laptop;
      default:
        return Code2;
    }
  };

  return (
    <section id="skills" className="relative py-24 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Professional Capabilities"
          title="Skills & Competencies"
          subtitle="Research methodologies, professional coordination, and digital technology competencies."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {skillCategories.map((cat, idx) => {
            const IconComp = getCategoryIcon(cat.iconName);
            const isActive = activeCategoryIndex === idx;
            return (
              <button
                key={cat.title}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`group flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25 scale-[1.03]"
                    : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
                }`}
              >
                <IconComp
                  className={`h-4 w-4 transition-transform group-hover:scale-110 ${
                    isActive ? "text-white" : "text-emerald-400"
                  }`}
                />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Skill Grid */}
        <motion.div
          key={activeCategoryIndex}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
        >
          {/* Left Category Info Card */}
          <motion.div variants={fadeInUp} className="md:col-span-4">
            <SpotlightCard className="h-full border-zinc-800 bg-gradient-to-br from-emerald-950/30 via-zinc-900/90 to-teal-950/20 p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 mb-6">
                  {React.createElement(
                    getCategoryIcon(skillCategories[activeCategoryIndex].iconName),
                    { className: "h-7 w-7" }
                  )}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {skillCategories[activeCategoryIndex].title}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                  {skillCategories[activeCategoryIndex].description}
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400 font-medium">
                <span>Core Competencies</span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-300 font-bold">
                  {skillCategories[activeCategoryIndex].skills.length} Items
                </span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Skills Grid */}
          <motion.div
            variants={staggerContainer}
            className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {skillCategories[activeCategoryIndex].skills.map((skill) => (
              <motion.div key={skill.name} variants={scaleUp}>
                <div className="group relative overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4 transition-all duration-300 hover:border-emerald-500/50 hover:bg-zinc-800/90 hover:shadow-lg hover:shadow-emerald-500/10 hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                        {skill.name}
                      </h4>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">
                        Proficient
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
