"use client";

import React from "react";
import { motion } from "framer-motion";

interface MarkFlowLogoProps {
  size?: "sm" | "md";
  showText?: boolean;
}

export function MarkFlowLogo({
  size = "md",
  showText = true,
}: MarkFlowLogoProps) {
  const boxSize = size === "sm" ? 32 : 38;

  return (
    <div className="flex items-center gap-2.5 select-none">
      <motion.div
        whileHover={{ rotate: -8, scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 380, damping: 20 }}
        className="relative flex items-center justify-center"
        style={{ width: boxSize, height: boxSize }}
      >
        <svg
          width={boxSize}
          height={boxSize}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-sm"
        >
          {/* Antenna */}
          <line
            x1="20"
            y1="4"
            x2="20"
            y2="9"
            stroke="#111111"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="20" cy="3.5" r="2.5" fill="#FF5500" />

          {/* Robot Ears */}
          <path d="M10 13L6.5 6.5L14.5 10.5Z" fill="#181818" />
          <path d="M30 13L33.5 6.5L25.5 10.5Z" fill="#181818" />

          {/* Side Earphones */}
          <rect x="3" y="16" width="3.5" height="9" rx="1.75" fill="#FF5500" />
          <rect
            x="33.5"
            y="16"
            width="3.5"
            height="9"
            rx="1.75"
            fill="#FF5500"
          />

          {/* Robot Head */}
          <rect x="6" y="9" width="28" height="23" rx="8" fill="#181818" />
          {/* Visor */}
          <rect x="9.5" y="13" width="21" height="14" rx="5" fill="#0A0A0A" />

          {/* Glowing Orange Eyes */}
          <circle cx="15.5" cy="19.5" r="2.7" fill="#FF5500" />
          <circle cx="14.7" cy="18.7" r="0.8" fill="#FFD2B8" />
          <circle cx="24.5" cy="19.5" r="2.7" fill="#FF5500" />
          <circle cx="23.7" cy="18.7" r="0.8" fill="#FFD2B8" />

          {/* Smile */}
          <path
            d="M17 23.5C18.2 24.8 21.8 24.8 23 23.5"
            stroke="#FF5500"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Little Thruster Base */}
          <rect x="14" y="33" width="12" height="3" rx="1.5" fill="#FF5500" />
        </svg>
      </motion.div>

      {showText && (
        <span
          className={`font-extrabold tracking-tight text-[var(--text-primary)] ${
            size === "sm" ? "text-sm" : "text-lg"
          }`}
        >
          Mark<span className="text-[#FF5500]">Flow</span>
        </span>
      )}
    </div>
  );
}
