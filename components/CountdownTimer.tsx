"use client";

import { motion } from "framer-motion";

interface CountdownTimerProps {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownItemProps {
  value: number;
  label: string;
  max: number;
}

function CountdownItem({ value, label, max }: CountdownItemProps) {
  // Calculate progress based on remaining value vs max
  // For days: progress = days / 30
  // For hours: progress = hours / 24
  // For minutes: progress = minutes / 60
  // For seconds: progress = seconds / 60
  const progress = value / max;
  const numDots = 30; // Number of dots in the circle
  const highlightedDots = Math.floor(progress * numDots);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28">
        {/* Outer circle with dots */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
        >
          {/* Dots around the circle - starting from top (12 o'clock) */}
          {Array.from({ length: numDots }).map((_, i) => {
            // Start from top (-90 degrees) and go clockwise
            const angle = (i * 360) / numDots - 90;
            const radian = (angle * Math.PI) / 180;
            const radius = 42; // Distance from center
            const x = 50 + radius * Math.cos(radian);
            const y = 50 + radius * Math.sin(radian);
            const isHighlighted = i < highlightedDots;

            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="1.5"
                fill={isHighlighted ? "#EAF2FF" : "#A9B7D0"}
                opacity={isHighlighted ? 1 : 0.4}
                className="transition-all duration-300"
              />
            );
          })}
        </svg>

        {/* Center number */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary">
            {String(value).padStart(2, "0")}
          </span>
        </div>
      </div>
      <span className="text-xs sm:text-sm text-text-secondary uppercase tracking-wider font-medium">
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer({
  days,
  hours,
  minutes,
  seconds,
}: CountdownTimerProps) {
  const dayMax = Math.max(days, 1);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-center gap-4 sm:gap-6 md:gap-8"
    >
      <CountdownItem value={days} label="Days" max={dayMax} />
      <CountdownItem value={hours} label="Hours" max={24} />
      <CountdownItem value={minutes} label="Minutes" max={60} />
      <CountdownItem value={seconds} label="Seconds" max={60} />
    </motion.div>
  );
}
