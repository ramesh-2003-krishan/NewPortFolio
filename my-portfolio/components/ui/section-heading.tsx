"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface SectionHeadingProps {
  badge: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={`mb-16 flex flex-col ${isCenter ? "items-center text-center" : "items-start text-left"}`}
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-400 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
        {badge}
      </div>

      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-base text-zinc-400 sm:text-lg">
          {subtitle}
        </p>
      )}

      <div
        className={`mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 ${
          isCenter ? "" : ""
        }`}
      />
    </motion.div>
  );
}
