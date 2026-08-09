"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Leaf,
  Globe2,
  HeartHandshake,
  Kanban,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import { personalInfo } from "@/data/personal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function About() {
  const highlightCards = [
    {
      title: "Sustainable Development",
      description: "Focusing on inclusive socio-economic growth and environmental stewardship.",
      icon: Leaf,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/20",
    },
    {
      title: "ICT for Development",
      description: "Applying digital transformation and data-driven solutions to development challenges.",
      icon: Globe2,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/20",
    },
    {
      title: "Community Empowerment",
      description: "Supporting grassroots initiatives that improve local livelihoods and well-being.",
      icon: HeartHandshake,
      color: "text-pink-400",
      bgColor: "bg-pink-500/10",
      borderColor: "border-pink-500/20",
    },
    {
      title: "Project Management",
      description: "Planning, coordinating, and managing resources for impactful initiatives.",
      icon: Kanban,
      color: "text-indigo-400",
      bgColor: "bg-indigo-500/10",
      borderColor: "border-indigo-500/20",
    },
  ];

  return (
    <section id="about" className="relative py-24 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Professional Overview"
          title="About Subodhi Kanjula"
          subtitle="Combining Development Studies academic rigor with practical ICT literacy and agribusiness experience."
        />

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Main Narrative Biography Card */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-7 flex"
          >
            <SpotlightCard className="flex flex-col justify-between w-full border-zinc-800 bg-zinc-900/80 p-8 sm:p-10">
              <div>
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm uppercase tracking-wider mb-4">
                  <BookOpen className="h-4 w-4" />
                  <span>Biography & Vision</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-6 leading-snug">
                  Bridging Development Studies, ICT Literacy, and Community Action.
                </h3>
                <p className="text-zinc-300 text-base sm:text-lg leading-relaxed mb-6">
                  {personalInfo.aboutDetailed}
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-emerald-400" />
                  <span>{personalInfo.university}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-emerald-400" />
                  <span>Sadaharitha Plantations Limited Alum</span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* 4 Highlight Cards Column */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlightCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <motion.div key={idx} variants={fadeInUp} className="flex">
                  <SpotlightCard className="flex flex-col justify-between w-full p-5 bg-zinc-900/60 border border-zinc-800/80 hover:bg-zinc-900/90 transition-all">
                    <div>
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.bgColor} ${card.borderColor} border ${card.color} mb-3`}
                      >
                        <IconComp className="h-5 w-5" />
                      </div>
                      <h4 className="text-sm font-bold text-white mb-1">{card.title}</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
