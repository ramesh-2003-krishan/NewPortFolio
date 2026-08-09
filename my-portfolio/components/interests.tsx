"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Leaf,
  Landmark,
  Users,
  HeartHandshake,
  Compass,
  Kanban,
  Globe2,
  Zap,
  BarChart3,
  Sparkles,
} from "lucide-react";
import { areasOfInterest, AreaOfInterest } from "@/data/interests";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Interests() {
  const getInterestIcon = (iconName: string) => {
    switch (iconName) {
      case "Leaf":
        return Leaf;
      case "Landmark":
        return Landmark;
      case "Users":
        return Users;
      case "HeartHandshake":
        return HeartHandshake;
      case "Compass":
        return Compass;
      case "Kanban":
        return Kanban;
      case "Globe2":
        return Globe2;
      case "Zap":
        return Zap;
      case "BarChart3":
        return BarChart3;
      default:
        return Sparkles;
    }
  };

  return (
    <section id="interests" className="relative py-24 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Core Focus Areas"
          title="Areas of Interest"
          subtitle="Key thematic pillars guiding academic research, project planning, and professional pursuits."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {areasOfInterest.map((interest: AreaOfInterest) => {
            const IconComp = getInterestIcon(interest.iconName);
            return (
              <motion.div key={interest.id} variants={fadeInUp} className="flex">
                <SpotlightCard className="group flex flex-col justify-between w-full border-zinc-800/80 bg-zinc-900/70 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:bg-zinc-900/90">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 transition-transform group-hover:scale-110">
                        <IconComp className="h-6 w-6" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
                        Domain
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {interest.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {interest.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500">
                    <span className="group-hover:text-emerald-400 transition-colors font-medium">
                      Explore Concept
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-zinc-600 group-hover:text-emerald-400 transition-colors" />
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
