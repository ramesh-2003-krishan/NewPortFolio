"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Building2, MapPin, Calendar, CheckCircle2, Clock, Globe } from "lucide-react";
import { timelineData } from "@/data/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Professional Background"
          title="Professional Experience"
          subtitle="Business coordination, international relations, and stakeholder management in agribusiness."
        />

        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-8"
          >
            {timelineData.map((item) => (
              <motion.div key={item.id} variants={fadeInUp}>
                <SpotlightCard className="border-zinc-800 bg-zinc-900/80 p-8 sm:p-10 backdrop-blur-xl">
                  {/* Header Badges & Details */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                        <Briefcase className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                          <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                            {item.employmentType}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-zinc-300 font-medium mt-1">
                          <Building2 className="h-4 w-4 text-emerald-400" />
                          <span>{item.organization}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-400">
                      <div className="flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950/80 px-3.5 py-1.5">
                        <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{item.year}</span>
                      </div>
                      {item.duration && (
                        <div className="flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950/80 px-3.5 py-1.5">
                          <Clock className="h-3.5 w-3.5 text-emerald-400" />
                          <span>{item.duration}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Location & Work Mode Pills */}
                  <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 mb-6">
                    {item.location && (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{item.location}</span>
                      </div>
                    )}
                    {item.workMode && (
                      <div className="flex items-center gap-1.5">
                        <Globe className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{item.workMode}</span>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-base text-zinc-300 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Skills Developed */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-400">
                      Associated Skills:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.map((skill, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-1.5 text-xs text-zinc-300"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
