"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf, Kanban, Globe2, BarChart3, ArrowRight } from "lucide-react";
import { servicesData, ServiceItem } from "@/data/services";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Services() {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Leaf":
        return Leaf;
      case "Kanban":
        return Kanban;
      case "Globe2":
        return Globe2;
      case "BarChart3":
        return BarChart3;
      default:
        return Leaf;
    }
  };

  return (
    <section id="services" className="relative py-24 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Professional Focus"
          title="What I Do"
          subtitle="Four main pillars defining my approach to development studies, ICT, and community initiatives."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {servicesData.map((service: ServiceItem) => {
            const IconComponent = getServiceIcon(service.iconName);
            return (
              <motion.div key={service.id} variants={fadeInUp} className="flex">
                <SpotlightCard className="group flex flex-col justify-between w-full border-zinc-800/80 bg-zinc-900/80 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 transition-transform group-hover:scale-110">
                        <IconComponent className="h-7 w-7" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
                        Pillar
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-emerald-400 font-semibold">
                    <span>Explore Collaboration</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
