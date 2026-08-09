"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  GraduationCap,
  Sparkles,
  Globe2,
  Leaf,
  HeartHandshake,
} from "lucide-react";
import { Linkedin } from "@/components/ui/icons";
import { personalInfo } from "@/data/personal";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          {/* LEFT COLUMN: INTRO TEXT & CTAs */}
          <motion.div
            variants={fadeInUp}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Status Badge */}
            <motion.div
              variants={fadeInUp}
              className="group mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 backdrop-blur-md transition-all hover:border-emerald-500/50 hover:bg-emerald-500/15"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>University of Kelaniya &bull; Development Studies & ICT</span>
              <Sparkles className="h-3.5 w-3.5 text-emerald-400 transition-transform group-hover:rotate-12" />
            </motion.div>

            {/* Main Title */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl leading-tight"
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </motion.h1>

            {/* Role Subheading */}
            <motion.div
              variants={fadeInUp}
              className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-lg font-semibold text-emerald-400 sm:text-2xl"
            >
              <GraduationCap className="h-6 w-6 text-emerald-400 shrink-0" />
              <span>{personalInfo.role}</span>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="mt-2 text-xs sm:text-sm text-zinc-400 font-medium"
            >
              {personalInfo.degree} &bull; {personalInfo.university}
            </motion.p>

            {/* Supporting Bio Text */}
            <motion.p
              variants={fadeInUp}
              className="mt-6 max-w-2xl text-base text-zinc-300 sm:text-lg leading-relaxed"
            >
              {personalInfo.bio}
            </motion.p>

            {/* Feature Pills */}
            <motion.div
              variants={fadeInUp}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-medium text-zinc-400"
            >
              <div className="flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1.5 backdrop-blur-md">
                <Leaf className="h-3.5 w-3.5 text-emerald-400" />
                <span>Sustainable Development</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1.5 backdrop-blur-md">
                <HeartHandshake className="h-3.5 w-3.5 text-pink-400" />
                <span>Community Empowerment</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1.5 backdrop-blur-md">
                <Globe2 className="h-3.5 w-3.5 text-teal-400" />
                <span>ICT for Development</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="group flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 px-8 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.02] hover:shadow-emerald-500/40 active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="group flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/80 px-8 text-base font-semibold text-zinc-200 transition-all hover:border-zinc-500 hover:bg-zinc-800 hover:text-white active:scale-[0.98]"
              >
                <Mail className="h-4 w-4 text-emerald-400 transition-transform group-hover:-translate-y-0.5" />
                <span>Let's Connect</span>
              </a>
            </motion.div>

            {/* LinkedIn Social Link */}
            <motion.div
              variants={fadeInUp}
              className="mt-8 flex items-center justify-center lg:justify-start"
            >
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-5 py-2.5 text-xs font-semibold text-zinc-300 transition-all hover:border-emerald-500/50 hover:bg-emerald-600/10 hover:text-white hover:scale-105"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-4 w-4 text-emerald-400" />
                <span>Connect on LinkedIn</span>
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: SUBODHI'S UPLOADED PROFILE PHOTO */}
          <motion.div
            variants={fadeInUp}
            className="lg:col-span-5 flex justify-center items-center w-full"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative group w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px]"
            >
              {/* Subtle Teal/Emerald Glow Halo */}
              <div className="absolute -inset-1.5 rounded-[2rem] bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 opacity-40 blur-xl transition-all duration-500 group-hover:opacity-75 group-hover:blur-2xl" />

              {/* Card Outer Container */}
              <div className="relative rounded-[2rem] border-2 border-emerald-500/30 bg-zinc-950/90 p-3.5 shadow-2xl shadow-emerald-500/20 backdrop-blur-2xl transition-all duration-300 group-hover:border-emerald-500/60">
                <div className="relative overflow-hidden rounded-[1.5rem] aspect-[3/4] w-full border border-zinc-800 bg-zinc-900">
                  <Image
                    src="/images/subodhi-profile.jpeg"
                    alt="Subodhi Kanjula"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {/* Subtle Dark Ambient Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent opacity-80" />

                  {/* Subtle Bottom Floating Pill Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/10 bg-zinc-950/70 p-3 backdrop-blur-md flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-white text-xs">Subodhi Kanjula</p>
                      <p className="text-[10px] text-emerald-400 font-medium">B.A. (Hons) Dev Studies &bull; ICT</p>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
