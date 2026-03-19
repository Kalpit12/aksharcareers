"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Target,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: Briefcase,
    title: "Internships & Entry-Level Jobs",
    description:
      "Discover curated opportunities from top companies across Africa. Find roles that match your skills and career goals.",
  },
  {
    icon: GraduationCap,
    title: "Student-Focused Opportunities",
    description:
      "Platform designed specifically for students and recent graduates. No experience required—just passion and potential.",
  },
  {
    icon: Target,
    title: "Skill-Driven Hiring",
    description:
      "Get matched based on your skills, not just your resume. Showcase projects, portfolios, and what makes you unique.",
  },
  {
    icon: TrendingUp,
    title: "Trusted for Growth",
    description:
      "Join a community of ambitious professionals. Access mentorship, career resources, and pathways to success.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 sm:py-32 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to{" "}
            <span className="gradient-text">Launch Your Career</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            A platform built for the next generation of African professionals
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-teal/50 hover:shadow-glow-teal transition-all"
              >
                {/* Gradient border effect on hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-teal/0 via-teal/20 to-orange/0 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-xl" />
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-teal/20 rounded-2xl group-hover:bg-teal/30 transition-colors">
                    <Icon className="text-teal" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-text-primary">
                      {feature.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
