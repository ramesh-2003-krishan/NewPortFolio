"use client";

import React from "react";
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
      className="relative flex min-h-screen items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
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
            className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </motion.h1>

          {/* Role Subheading */}
          <motion.div
            variants={fadeInUp}
            className="mt-4 flex flex-wrap items-center justify-center gap-2 text-lg font-semibold text-emerald-400 sm:text-2xl md:text-3xl"
          >
            <GraduationCap className="h-6 w-6 text-emerald-400" />
            <span>{personalInfo.role}</span>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="mt-3 text-sm text-zinc-400 sm:text-base font-medium"
          >
            {personalInfo.degree} &bull; {personalInfo.university}
          </motion.p>

          {/* Supporting Bio Text */}
          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-3xl text-base text-zinc-300 sm:text-lg md:text-xl leading-relaxed"
          >
            {personalInfo.bio}
          </motion.p>

          {/* Feature Pills */}
          <motion.div
            variants={fadeInUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-zinc-400"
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
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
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

          {/* LinkedIn Only Social Button */}
          <motion.div
            variants={fadeInUp}
            className="mt-12 flex items-center gap-4"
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
      </div>
    </section>
  );
}
