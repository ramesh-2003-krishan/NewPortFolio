"use client";

import React from "react";

export function BackgroundGrid() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Radial Gradient Ambient Glows (Emerald, Teal, Cyan) */}
      <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-emerald-600/15 via-teal-600/10 to-transparent blur-[120px] rounded-full" />
      <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] bg-emerald-500/10 blur-[100px] rounded-full" />
      <div className="absolute top-[70%] -right-[10%] w-[600px] h-[600px] bg-teal-600/10 blur-[120px] rounded-full" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_100%)]" />

      {/* Subtle Dot Overlay */}
      <div className="absolute inset-0 bg-dot-pattern opacity-20" />
    </div>
  );
}
