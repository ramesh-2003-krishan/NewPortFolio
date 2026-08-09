"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Tag,
  ShieldAlert,
  ShoppingBag,
  Cake,
  HeartHandshake,
  BookOpen,
  Award,
  CheckCircle2,
  Calendar,
  Building2,
  Globe2,
} from "lucide-react";
import { projectsData, Project } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Community Initiative", "Web Development"];

  const featuredProject = projectsData.find((p) => p.featured);
  const otherProjects = projectsData.filter((p) => !p.featured);

  const filteredProjects =
    filter === "All"
      ? otherProjects
      : otherProjects.filter((p) =>
          filter === "Community Initiative"
            ? p.category.includes("Community")
            : p.category.includes("Web")
        );

  const getProjectIcon = (id: string) => {
    switch (id) {
      case "project-sasthira":
        return HeartHandshake;
      case "d-fence":
        return ShieldAlert;
      case "lumiglow":
        return ShoppingBag;
      case "bakery-shop":
        return Cake;
      default:
        return BookOpen;
    }
  };

  return (
    <section id="projects" className="relative py-24 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Featured Initiatives & Projects"
          title="Projects & Community Work"
          subtitle="Highlighting Project Sasthira, community health initiatives, and Joomla web development."
        />

        {/* PRIMARY FEATURED PROJECT: Project Sasthira */}
        {featuredProject && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="mb-16"
          >
            <SpotlightCard className="group relative overflow-hidden border-emerald-500/40 bg-gradient-to-br from-emerald-950/40 via-zinc-900/90 to-teal-950/30 p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
              {/* Featured Badge Overlay */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2 rounded-full border border-emerald-500/50 bg-emerald-500/20 px-4 py-1.5 text-xs font-bold text-emerald-300">
                  <Award className="h-4 w-4" />
                  <span>PRIMARY FEATURED PROJECT</span>
                </div>

                {featuredProject.period && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300 bg-zinc-950/80 border border-zinc-800 px-4 py-1.5 rounded-full">
                    <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{featuredProject.period}</span>
                  </div>
                )}
              </div>

              {/* Title & Organization */}
              <div className="max-w-4xl">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white group-hover:text-emerald-300 transition-colors">
                  {featuredProject.title}
                </h3>
                <div className="flex items-center gap-2 text-sm sm:text-base font-semibold text-emerald-400 mt-2 mb-6">
                  <Building2 className="h-4 w-4" />
                  <span>{featuredProject.organization}</span>
                </div>

                <p className="text-base sm:text-lg text-zinc-200 leading-relaxed mb-4">
                  {featuredProject.description}
                </p>

                {featuredProject.additionalDescription && (
                  <p className="text-sm text-zinc-300 leading-relaxed mb-8">
                    {featuredProject.additionalDescription}
                  </p>
                )}

                {/* Relevant SDGs */}
                {featuredProject.sdgs && (
                  <div className="mb-8">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-3">
                      Target Sustainable Development Goals:
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {featuredProject.sdgs.map((sdg) => (
                        <div
                          key={sdg}
                          className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-300"
                        >
                          <Globe2 className="h-4 w-4 text-emerald-400" />
                          <span>{sdg}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Contributions */}
                {featuredProject.keyContributions && (
                  <div className="mb-8">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-3">
                      Key Contributions & Scope:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {featuredProject.keyContributions.map((contribution, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-zinc-950/60 p-3 text-xs text-zinc-300"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                          <span>{contribution}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills */}
                <div className="pt-6 border-t border-zinc-800/80 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 mr-2">
                    Core Skills:
                  </span>
                  {featuredProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        )}

        {/* Category Filters for Other Projects */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-t border-zinc-800 pt-12">
          <h4 className="text-xl font-bold text-white">Other Selected Projects</h4>
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  filter === cat
                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/25 scale-[1.02]"
                    : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          key={filter}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project: Project) => {
            const IconComp = getProjectIcon(project.id);
            return (
              <motion.div key={project.id} variants={fadeInUp} className="flex">
                <SpotlightCard className="group flex flex-col justify-between w-full border-zinc-800/80 bg-zinc-900/80 p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40">
                  <div>
                    {/* Header Badge */}
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                        <IconComp className="h-3.5 w-3.5" />
                        <span>{project.category}</span>
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-emerald-400/90 mt-1 mb-4">
                      {project.subtitle}
                    </p>

                    {/* Course/Institution Metadata if available */}
                    {(project.course || project.institution) && (
                      <div className="mb-4 rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-3 text-xs text-zinc-400 space-y-1">
                        {project.course && (
                          <p>
                            <strong className="text-zinc-300">Course:</strong> {project.course}
                          </p>
                        )}
                        {project.institution && (
                          <p>
                            <strong className="text-zinc-300">Institution:</strong> {project.institution}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Description */}
                    <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  {/* Skills / Tech Badges */}
                  <div>
                    <div className="pt-6 border-t border-zinc-800/80">
                      <div className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-zinc-500 mb-3">
                        <Tag className="h-3 w-3" />
                        <span>Technologies & Focus</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors group-hover:border-zinc-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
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
