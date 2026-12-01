"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

export function HeroMascot() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [10, -10]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-10, 10]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="hover"
      className="relative flex h-[360px] w-full max-w-[440px] items-center justify-center select-none"
    >
      {/* Warm Radial Glow */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#FF5500]/15 blur-3xl" />

      {/* Orbiting Dashed Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute h-72 w-72 rounded-full border border-dashed border-[#FF5500]/25"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute h-56 w-56 rounded-full border border-[#111111]/10"
      />

      {/* Floating Status Pill: Top-Left */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: 10 }}
        animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.2 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
        whileHover={{ scale: 1.07 }}
        className="absolute left-2 top-14 z-20 flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-2 shadow-[0_10px_28px_rgba(17,17,17,0.08)]"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </span>
        <span className="text-xs font-bold text-[#111111]">live preview</span>
      </motion.div>

      {/* Floating Status Pill: Bottom-Right */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: -10 }}
        animate={{ opacity: 1, x: 0, y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.35 },
          y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
        }}
        whileHover={{ scale: 1.07 }}
        className="absolute bottom-12 right-2 z-20 flex items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-white shadow-[0_12px_30px_rgba(17,17,17,0.22)]"
      >
        <Check className="h-3.5 w-3.5 text-[#FF5500] stroke-[3]" />
        <span className="text-xs font-bold">.md auto-saved</span>
      </motion.div>

      {/* Interactive 3D-Tilt Bot Mascot */}
      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 800 }}
        className="animate-float-slow relative z-10 flex flex-col items-center"
      >
        <svg
          width="210"
          height="230"
          viewBox="0 0 210 230"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_22px_35px_rgba(17,17,17,0.22)]"
        >
          {/* Antenna */}
          <line
            x1="105"
            y1="18"
            x2="105"
            y2="44"
            stroke="#1C1C1C"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="105" cy="14" r="7" fill="#FF5500" />
          <circle cx="105" cy="14" r="13" fill="#FF5500" fillOpacity="0.22" />

          {/* Cat/Bot Ears */}
          <path d="M58 58L44 32L76 48Z" fill="#181818" />
          <path d="M152 58L166 32L134 48Z" fill="#181818" />

          {/* Side Earphones */}
          <rect x="34" y="68" width="12" height="32" rx="6" fill="#FF5500" />
          <rect x="164" y="68" width="12" height="32" rx="6" fill="#FF5500" />

          {/* Head */}
          <rect x="44" y="42" width="122" height="82" rx="28" fill="#181818" />
          {/* Visor */}
          <rect x="58" y="56" width="94" height="54" rx="18" fill="#0D0D0D" />

          {/* Glowing Orange Eyes */}
          <circle cx="84" cy="82" r="10" fill="#FF5500" />
          <circle cx="84" cy="82" r="15" fill="#FF5500" fillOpacity="0.2" />
          <circle cx="81" cy="79" r="3" fill="#FFD2B8" />

          <circle cx="126" cy="82" r="10" fill="#FF5500" />
          <circle cx="126" cy="82" r="15" fill="#FF5500" fillOpacity="0.2" />
          <circle cx="123" cy="79" r="3" fill="#FFD2B8" />

          {/* Smile / Mouth */}
          <path
            d="M95 96C98 100 112 100 115 96"
            stroke="#FF5500"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Neck */}
          <rect x="92" y="124" width="26" height="10" rx="4" fill="#2A2A2A" />

          {/* Left Arm holding Markdown Badge */}
          <path
            d="M54 148C32 152 26 172 34 186"
            stroke="#181818"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <rect x="16" y="176" width="32" height="32" rx="10" fill="#FF5500" />
          <text
            x="32"
            y="197"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="800"
            fontFamily="monospace"
          >
            #M
          </text>

          {/* Right Arm */}
          <path
            d="M156 148C178 152 184 170 174 184"
            stroke="#181818"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Body */}
          <rect x="56" y="132" width="98" height="72" rx="26" fill="#181818" />
          <rect
            x="70"
            y="146"
            width="70"
            height="44"
            rx="14"
            fill="#0D0D0D"
            stroke="#2B2B2B"
            strokeWidth="2"
          />

          {/* Chest Core */}
          <circle cx="105" cy="166" r="7" fill="#FF5500" />
          <circle cx="105" cy="166" r="12" fill="#FF5500" fillOpacity="0.22" />
          <rect x="86" y="179" width="38" height="4" rx="2" fill="#FF5500" />

          {/* Hover Thruster */}
          <ellipse cx="105" cy="212" rx="20" ry="6" fill="#FF5500" />
          <ellipse
            cx="105"
            cy="214"
            rx="30"
            ry="10"
            fill="#FF5500"
            fillOpacity="0.2"
          />
        </svg>

        {/* Ground Shadow */}
        <motion.div
          animate={{ scale: [1, 0.88, 1], opacity: [0.16, 0.09, 0.16] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="mt-3 h-3 w-32 rounded-full bg-[#111111] blur-sm"
        />
      </motion.div>

      {/* Tiny sparkle accent */}
      <motion.div
        animate={{ rotate: [0, 15, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute right-12 top-16 text-[#FF5500]"
      >
        <Sparkles className="h-5 w-5" />
      </motion.div>
    </div>
  );
}
