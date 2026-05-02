"use client";

import { motion } from "framer-motion";

export default function Logo() {
  return (
    <motion.div
      className="relative group cursor-pointer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5, delay: 0.3, ease: [0.25, 0.1, 0, 1] }}
    >
      {/* Floating effect wrapper */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex flex-col items-center"
      >
        {/* Glow effect behind logo */}
        <motion.div
          className="absolute -inset-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)",
          }}
        />

        {/* Monogram using HTML/CSS for reliable rendering */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Graduation cap + airplane row */}
          <motion.div
            className="flex items-end justify-center gap-6 mb-1"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {/* Graduation cap SVG */}
            <svg width="50" height="35" viewBox="0 0 50 35" fill="none">
              <polygon points="25,2 48,14 25,26 2,14" fill="#0d1526" stroke="#c9a84c" strokeWidth="1.5" />
              <rect x="20" y="14" width="10" height="4" fill="#0d1526" stroke="#c9a84c" strokeWidth="0.5" />
              <line x1="14" y1="14" x2="10" y2="28" stroke="#c9a84c" strokeWidth="1.5" />
              <circle cx="10" cy="29" r="2" fill="#c9a84c" />
              <line x1="10" y1="31" x2="10" y2="35" stroke="#c9a84c" strokeWidth="1" />
            </svg>

            {/* Airplane SVG */}
            <motion.svg
              width="30"
              height="25"
              viewBox="0 0 30 25"
              fill="none"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
            >
              <g transform="rotate(-30, 15, 12)">
                <path d="M15 4 L18 8 L28 7 L18 10 L22 18 L17 12 L12 18 L16 10 L6 7 L16 8 Z" fill="#0d1526" stroke="#c9a84c" strokeWidth="0.8" />
              </g>
            </motion.svg>
          </motion.div>

          {/* MAK Monogram letters */}
          <motion.div
            className="relative flex items-baseline leading-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <span
              className="text-white font-serif select-none"
              style={{
                fontSize: "clamp(70px, 15vw, 120px)",
                fontFamily: "Georgia, 'Times New Roman', serif",
                lineHeight: 0.85,
                letterSpacing: "clamp(-5px, -1vw, -8px)",
              }}
            >
              M
            </span>
            <span
              className="text-white font-serif select-none"
              style={{
                fontSize: "clamp(58px, 12vw, 100px)",
                fontFamily: "Georgia, 'Times New Roman', serif",
                lineHeight: 0.85,
                letterSpacing: "clamp(-2px, -0.5vw, -4px)",
                marginLeft: "clamp(-6px, -0.8vw, -12px)",
              }}
            >
              A
            </span>
            <span
              className="text-white font-serif select-none"
              style={{
                fontSize: "clamp(62px, 13vw, 105px)",
                fontFamily: "Georgia, 'Times New Roman', serif",
                lineHeight: 0.85,
                marginLeft: "clamp(-4px, -0.5vw, -8px)",
              }}
            >
              K
            </span>
          </motion.div>

          {/* Gold swoosh */}
          <motion.div
            className="relative w-full -mt-3 md:-mt-6"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 1.2, duration: 1, ease: "easeInOut" }}
            style={{ transformOrigin: "left center" }}
          >
            <svg width="100%" height="20" viewBox="0 0 220 20" preserveAspectRatio="none">
              <path
                d="M 10 18 Q 80 8, 140 4 Q 180 0, 215 -2"
                fill="none"
                stroke="#c9a84c"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          {/* MAK CONSULTANTS text */}
          <motion.p
            className="mt-4 text-white text-sm tracking-[0.35em] font-serif select-none"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 1.5 }}
          >
            MAK CONSULTANTS
          </motion.p>

          {/* Divider */}
          <motion.div
            className="mt-2 h-px bg-[#c9a84c]/40"
            initial={{ width: 0 }}
            animate={{ width: 180 }}
            transition={{ delay: 1.7, duration: 0.8 }}
          />

          {/* Subtitle */}
          <motion.p
            className="mt-2 text-white/50 text-[10px] tracking-[0.2em] font-serif select-none"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 1.9 }}
          >
            Muhammad Arsalan Khan
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}
