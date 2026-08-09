"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Laptop, Calendar, CheckCircle2, Building2 } from "lucide-react";
import { educationData } from "@/data/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Education() {
  return (
    <section id="education" className="relative py-24 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Academic Background"
          title="Education & Academic Qualifications"
          subtitle="BA Hons in Development Studies and Diploma of Information Communication Technology at the University of Kelaniya."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {educationData.map((edu, idx) => {
            const IconComponent = idx === 0 ? GraduationCap : Laptop;
            return (
              <motion.div key={edu.id} variants={fadeInUp} className="flex">
                <SpotlightCard className="group flex flex-col justify-between w-full border-zinc-800/80 bg-zinc-900/80 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40">
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{edu.period}</span>
                      </div>
                    </div>

                    {/* Degree & Institution */}
                    <h3 className="text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {edu.degree}
                    </h3>
                    <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300 mt-1 mb-6">
                      <Building2 className="h-4 w-4 text-emerald-400" />
                      <span>{edu.institution}</span>
                    </div>

                    {/* Associated Skills */}
                    <div>
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-3">
                        Associated Skills:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {edu.associatedSkills.map((skill, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-1.5 text-xs text-zinc-300"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                            <span>{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                    <span className="font-medium text-zinc-400">University of Kelaniya, Sri Lanka</span>
                    <span className="text-emerald-400 font-semibold">{edu.field}</span>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
