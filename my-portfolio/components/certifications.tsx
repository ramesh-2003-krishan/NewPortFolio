"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink, ShieldCheck, CheckCircle2 } from "lucide-react";
import { certificationsData } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Professional Qualifications"
          title="Certifications & Diplomas"
          subtitle="Alison professional diplomas in modern human resource management and project management."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {certificationsData.map((cert) => (
            <motion.div key={cert.id} variants={fadeInUp} className="flex">
              <SpotlightCard className="group flex flex-col justify-between w-full border-zinc-800/80 bg-zinc-900/80 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40">
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <Award className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1 rounded-full">
                      {cert.provider}
                    </span>
                  </div>

                  {/* Title & Provider */}
                  <h3 className="text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {cert.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-400 mt-2 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Issued: {cert.issued}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      <span>ID: {cert.credentialId}</span>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                    {cert.description}
                  </p>
                </div>

                {/* View Credential Button (Placeholder or Link) */}
                <div className="pt-6 border-t border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Verified Credential</span>
                  </div>

                  <button
                    onClick={() => {
                      if (cert.credentialUrl) {
                        window.open(cert.credentialUrl, "_blank");
                      } else {
                        alert(`Credential ID: ${cert.credentialId} (Issued by Alison)`);
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-950/80 px-4 py-2 text-xs font-semibold text-zinc-200 transition-all hover:border-emerald-500 hover:text-white"
                  >
                    <span>View Credential</span>
                    <ExternalLink className="h-3.5 w-3.5 text-emerald-400" />
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
