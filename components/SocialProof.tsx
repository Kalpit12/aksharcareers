"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Target, TrendingUp, Users } from "lucide-react";

const trustChips = [
  { label: "Internships", icon: Briefcase },
  { label: "Entry-level Roles", icon: Target },
  { label: "Career Guidance", icon: TrendingUp },
  { label: "Skill-based Matching", icon: Users },
  { label: "Student-Focused", icon: GraduationCap },
];

export default function SocialProof() {
  return (
    <section className="py-12 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-text-secondary text-sm mb-8"
        >
          Built for students, interns & early professionals
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {trustChips.map((chip, index) => {
            const Icon = chip.icon;
            return (
              <motion.div
                key={chip.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-2xl text-text-secondary text-sm hover:border-teal/50 hover:text-teal transition-all"
              >
                <Icon size={16} />
                <span>{chip.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
