"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, MapPin, GraduationCap, Sparkles } from "lucide-react";
import { Linkedin } from "@/components/ui/icons";
import { personalInfo } from "@/data/personal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { fadeInUp } from "@/lib/animations";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Get In Touch"
          title="Let's Connect"
          subtitle="I'm open to opportunities, collaborations, and meaningful projects in development studies, ICT, sustainability, community development, and digital transformation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info Column */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-5 space-y-6"
          >
            <SpotlightCard className="border-zinc-800 bg-zinc-900/80 p-8">
              <h3 className="text-2xl font-bold text-white mb-2">
                Connect & Collaborate
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                Whether you represent a development organization, NGO, research institution, or ICT initiative, feel free to connect!
              </p>

              {/* Direct Info List */}
              <div className="space-y-4">
                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600/20 text-teal-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase text-zinc-500">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>

                {/* University */}
                <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase text-zinc-500">
                      University
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {personalInfo.university}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Buttons (LinkedIn Only) */}
              <div className="mt-8 pt-6 border-t border-zinc-800">
                <p className="text-xs font-bold uppercase text-zinc-400 mb-3">
                  Find me on
                </p>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/80 py-3.5 px-4 text-sm font-semibold text-zinc-200 transition-colors hover:border-emerald-500/50 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-emerald-400" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="border-zinc-800 bg-zinc-900/80 p-8 sm:p-10">
              {submitted ? (
                <div className="py-12 flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mb-6">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Message Submitted!
                  </h3>
                  <p className="text-sm text-zinc-300 max-w-md leading-relaxed mb-6">
                    Thank you for reaching out, {formState.name}. I will review your message shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({ name: "", email: "", message: "" });
                    }}
                    className="rounded-full bg-zinc-800 px-6 py-2.5 text-xs font-semibold text-zinc-300 hover:bg-zinc-700 hover:text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-2">
                    <h3 className="text-xl font-bold text-white">Send a Message</h3>
                    <Sparkles className="h-5 w-5 text-emerald-400" />
                  </div>

                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="Your Full Name"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950/80 px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="your.email@example.com"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950/80 px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      placeholder="Write your message here..."
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950/80 px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.01] hover:shadow-emerald-500/40 active:scale-[0.99]"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
