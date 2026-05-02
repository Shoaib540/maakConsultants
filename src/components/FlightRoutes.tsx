"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface FlightRoutesProps {
  smoothX: MotionValue<number>;
  smoothY: MotionValue<number>;
}

export default function FlightRoutes({ smoothX, smoothY }: FlightRoutesProps) {
  const parallaxX = useTransform(smoothX, [-1, 1], [10, -10]);
  const parallaxY = useTransform(smoothY, [-1, 1], [5, -5]);

  return (
    <motion.div
      className="absolute inset-0 pointer-events-none z-10 hidden md:block"
      style={{ x: parallaxX, y: parallaxY }}
    >
      <svg
        viewBox="0 0 1200 700"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Glow filter for trails */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glowStrong">
            <feGaussianBlur stdDeviation="6" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradient for UK route */}
          <linearGradient id="routeGradientUK" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c9a84c" stopOpacity="0" />
            <stop offset="30%" stopColor="#c9a84c" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#c9a84c" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
          </linearGradient>

          {/* Gradient for USA route */}
          <linearGradient id="routeGradientUSA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c9a84c" stopOpacity="0" />
            <stop offset="30%" stopColor="#c9a84c" stopOpacity="0.3" />
            <stop offset="70%" stopColor="#c9a84c" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
          </linearGradient>

          {/* Gradient for Worldwide route */}
          <linearGradient id="routeGradientWW" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c9a84c" stopOpacity="0" />
            <stop offset="30%" stopColor="#c9a84c" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#c9a84c" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* UK flight route - Pakistan to UK (right to upper-left arc) */}
        <motion.path
          d="M 900 500 Q 750 200, 350 180"
          fill="none"
          stroke="url(#routeGradientUK)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 3, delay: 2, ease: "easeInOut" },
            opacity: { duration: 1, delay: 2 },
          }}
        />

        {/* Worldwide flight route - Pakistan to Worldwide (right side, above SOON) */}
        <motion.path
          d="M 900 500 Q 600 480, 200 420"
          fill="none"
          stroke="url(#routeGradientWW)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 3, delay: 3, ease: "easeInOut" },
            opacity: { duration: 1, delay: 3 },
          }}
        />

        {/* USA flight route - Pakistan to USA (right to far-left arc) */}
        <motion.path
          d="M 900 500 Q 600 100, 200 250"
          fill="none"
          stroke="url(#routeGradientUSA)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 3.5, delay: 2.5, ease: "easeInOut" },
            opacity: { duration: 1, delay: 2.5 },
          }}
        />

        {/* Origin dot - Pakistan */}
        <motion.circle
          cx="900"
          cy="500"
          r="4"
          fill="#c9a84c"
          filter="url(#glowStrong)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0.6, 1], scale: 1 }}
          transition={{
            opacity: { duration: 2, delay: 1.8, repeat: Infinity, repeatDelay: 3 },
            scale: { duration: 0.5, delay: 1.8 },
          }}
        />
        <motion.circle
          cx="900"
          cy="500"
          r="8"
          fill="none"
          stroke="#c9a84c"
          strokeWidth="0.5"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0.4, 0], scale: [0.5, 1.5, 2] }}
          transition={{ duration: 3, delay: 2, repeat: Infinity }}
        />

        {/* UK destination dot */}
        <motion.circle
          cx="350"
          cy="180"
          r="4"
          fill="#c9a84c"
          filter="url(#glowStrong)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 4.5 }}
        />
        <motion.circle
          cx="350"
          cy="180"
          r="8"
          fill="none"
          stroke="#c9a84c"
          strokeWidth="0.5"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0.4, 0], scale: [0.5, 1.5, 2] }}
          transition={{ duration: 3, delay: 4.5, repeat: Infinity }}
        />

        {/* USA destination dot */}
        <motion.circle
          cx="200"
          cy="250"
          r="4"
          fill="#c9a84c"
          filter="url(#glowStrong)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 5.5 }}
        />
        <motion.circle
          cx="200"
          cy="250"
          r="8"
          fill="none"
          stroke="#c9a84c"
          strokeWidth="0.5"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0.4, 0], scale: [0.5, 1.5, 2] }}
          transition={{ duration: 3, delay: 5.5, repeat: Infinity }}
        />

        {/* Worldwide destination dot */}
        <motion.circle
          cx="200"
          cy="420"
          r="4"
          fill="#c9a84c"
          filter="url(#glowStrong)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 5.5 }}
        />
        <motion.circle
          cx="200"
          cy="420"
          r="8"
          fill="none"
          stroke="#c9a84c"
          strokeWidth="0.5"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0.4, 0], scale: [0.5, 1.5, 2] }}
          transition={{ duration: 3, delay: 5.5, repeat: Infinity }}
        />

        {/* Location labels */}
        <motion.text
          x="900"
          y="535"
          textAnchor="middle"
          fill="white"
          fontSize="16"
          fontFamily="Inter, sans-serif"
          letterSpacing="4"
          fontWeight="500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 2 }}
        >
          PAKISTAN
        </motion.text>
        <motion.text
          x="350"
          y="162"
          textAnchor="middle"
          fill="white"
          fontSize="16"
          fontFamily="Inter, sans-serif"
          letterSpacing="4"
          fontWeight="500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 4.5 }}
        >
          UK
        </motion.text>
        <motion.text
          x="200"
          y="232"
          textAnchor="middle"
          fill="white"
          fontSize="16"
          fontFamily="Inter, sans-serif"
          letterSpacing="4"
          fontWeight="500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 5.5 }}
        >
          USA
        </motion.text>
        <motion.text
          x="200"
          y="408"
          textAnchor="middle"
          fill="white"
          fontSize="16"
          fontFamily="Inter, sans-serif"
          letterSpacing="4"
          fontWeight="500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 6.5 }}
        >
          WORLDWIDE
        </motion.text>

        {/* Animated plane on UK route */}
        <motion.g
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{
            duration: 8,
            delay: 2.5,
            repeat: Infinity,
            repeatDelay: 4,
            ease: "easeInOut",
          }}
          style={{
            offsetPath: "path('M 900 500 Q 750 200, 350 180')",
            offsetRotate: "auto",
          }}
        >
          <g transform="scale(0.8)">
            <path
              d="M 0 0 L -8 -3 L -20 -1 L -8 0 L -20 4 L -16 0 L -8 2 Z"
              fill="#c9a84c"
              opacity="0.8"
            />
          </g>
        </motion.g>

        {/* Animated plane on Worldwide route */}
        <motion.g
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{
            duration: 7,
            delay: 3.5,
            repeat: Infinity,
            repeatDelay: 4.5,
            ease: "easeInOut",
          }}
          style={{
            offsetPath: "path('M 900 500 Q 600 480, 200 420')",
            offsetRotate: "auto",
          }}
        >
          <g transform="scale(0.8)">
            <path
              d="M 0 0 L -8 -3 L -20 -1 L -8 0 L -20 4 L -16 0 L -8 2 Z"
              fill="#c9a84c"
              opacity="0.8"
            />
          </g>
        </motion.g>

        {/* Animated plane on USA route */}
        <motion.g
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{
            duration: 9,
            delay: 3,
            repeat: Infinity,
            repeatDelay: 5,
            ease: "easeInOut",
          }}
          style={{
            offsetPath: "path('M 900 500 Q 600 100, 200 250')",
            offsetRotate: "auto",
          }}
        >
          <g transform="scale(0.8)">
            <path
              d="M 0 0 L -8 -3 L -20 -1 L -8 0 L -20 4 L -16 0 L -8 2 Z"
              fill="#c9a84c"
              opacity="0.8"
            />
          </g>
        </motion.g>
      </svg>
    </motion.div>
  );
}
