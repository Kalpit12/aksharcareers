"use client";

import { motion } from "framer-motion";
import { UserPlus, Search, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Profile",
    description:
      "Sign up and build your profile. Highlight your skills, interests, and career aspirations. No lengthy resume required—just show us who you are.",
  },
  {
    number: "02",
    icon: Search,
    title: "Discover Opportunities",
    description:
      "Browse curated internships and entry-level positions. Our smart matching connects you with roles that align with your goals and skills.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Apply & Grow",
    description:
      "Apply with confidence. Get support throughout the process and start building your career with opportunities that matter.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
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
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Three simple steps to kickstart your career journey
          </p>
        </motion.div>

        <div className="relative">
          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content Card */}
                  <div className="flex-1 w-full md:w-auto relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-teal/50 hover:shadow-glow-teal transition-all"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="p-3 bg-teal/20 rounded-2xl">
                          <Icon className="text-teal" size={24} />
                        </div>
                        <div>
                          <span className="text-4xl font-bold gradient-text">
                            {step.number}
                          </span>
                          <h3 className="text-2xl font-bold mt-2 text-text-primary">
                            {step.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-text-secondary leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden md:block relative z-10">
                    <div className="w-16 h-16 bg-navy-dark border-4 border-teal rounded-full flex items-center justify-center">
                      <div className="w-4 h-4 bg-teal rounded-full" />
                    </div>
                  </div>

                  {/* Spacer for mobile */}
                  <div className="md:hidden w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
