"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CountdownTimer from "@/components/CountdownTimer";
import { ArrowRight, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const LAUNCH_DATE = new Date("2026-06-30T00:00:00+03:00");

type CountdownState = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const getCountdownState = (): CountdownState => {
  const now = Date.now();
  const diff = Math.max(0, LAUNCH_DATE.getTime() - now);

  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [hasMounted, setHasMounted] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setHasMounted(true);
    setCountdown(getCountdownState());

    const id = setInterval(() => {
      setCountdown(getCountdownState());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-teal/20 rounded-full blur-3xl"
          animate={{
            x: shouldReduceMotion ? 0 : [0, 50, 0],
            y: shouldReduceMotion ? 0 : [0, 30, 0],
            scale: shouldReduceMotion ? 1 : [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: shouldReduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-orange/20 rounded-full blur-3xl"
          animate={{
            x: shouldReduceMotion ? 0 : [0, -50, 0],
            y: shouldReduceMotion ? 0 : [0, -30, 0],
            scale: shouldReduceMotion ? 1 : [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: shouldReduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-teal/10 rounded-full blur-2xl"
          animate={{
            rotate: shouldReduceMotion ? 0 : [0, 360],
            scale: shouldReduceMotion ? 1 : [1, 1.3, 1],
          }}
          transition={{
            duration: 20,
            repeat: shouldReduceMotion ? 0 : Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Career Pathway Illustration */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <svg
          width="800"
          height="600"
          viewBox="0 0 800 600"
          className="w-full h-full max-w-4xl"
        >
          <defs>
            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#20C997" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#FF8A3D" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#20C997" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 100 500 Q 200 400, 300 350 T 500 300 T 700 250"
            stroke="url(#pathGradient)"
            strokeWidth="3"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
          {[100, 300, 500, 700].map((x, i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={500 - i * 50}
              r="12"
              fill="#20C997"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.5, duration: 0.5 }}
            />
          ))}
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Coming Soon Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal/20 border border-teal/30 rounded-full text-base sm:text-lg text-teal"
          >
            <Sparkles size={20} />
            <span>Coming Soon</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
          >
            Your Career Journey{" "}
            <span className="gradient-text">Starts Here.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed"
          >
            AksharCareers is launching soon — connecting students and young
            professionals to internships, entry-level jobs, and real career
            growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="space-y-4"
          >
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-text-secondary">
              Launching On June 30, 2026
            </p>
            {hasMounted ? (
              <CountdownTimer
                days={countdown.days}
                hours={countdown.hours}
                minutes={countdown.minutes}
                seconds={countdown.seconds}
              />
            ) : (
              <CountdownTimer days={0} hours={0} minutes={0} seconds={0} />
            )}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <motion.button
              onClick={() => scrollToSection("waitlist")}
              className="group relative px-8 py-4 bg-gradient-to-r from-teal to-teal-light rounded-2xl text-white font-semibold text-lg shadow-glow-teal overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Join Waitlist
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-teal-light to-teal"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>

            <motion.button
              onClick={() => scrollToSection("waitlist")}
              className="px-8 py-4 bg-white/5 border border-white/20 rounded-2xl text-text-primary font-semibold text-lg hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
