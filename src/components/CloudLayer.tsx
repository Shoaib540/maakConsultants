"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface CloudLayerProps {
  smoothX: MotionValue<number>;
  smoothY: MotionValue<number>;
}

export default function CloudLayer({ smoothX, smoothY }: CloudLayerProps) {
  const cloudParallaxX1 = useTransform(smoothX, [-1, 1], [20, -20]);
  const cloudParallaxY1 = useTransform(smoothY, [-1, 1], [10, -10]);
  const cloudParallaxX2 = useTransform(smoothX, [-1, 1], [15, -15]);
  const cloudParallaxY2 = useTransform(smoothY, [-1, 1], [8, -8]);

  return (
    <>
      {/* Cloud layer 1 - slow moving, large */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-[5]"
        style={{ x: cloudParallaxX1, y: cloudParallaxY1 }}
      >
        <motion.div
          className="absolute w-full h-full"
          animate={{ x: ["-10%", "10%", "-10%"] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <svg
            viewBox="0 0 1400 600"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <filter id="cloudBlur1">
                <feGaussianBlur stdDeviation="30" />
              </filter>
            </defs>
            <ellipse
              cx="300"
              cy="150"
              rx="200"
              ry="60"
              fill="white"
              opacity="0.015"
              filter="url(#cloudBlur1)"
            />
            <ellipse
              cx="800"
              cy="100"
              rx="250"
              ry="50"
              fill="white"
              opacity="0.012"
              filter="url(#cloudBlur1)"
            />
            <ellipse
              cx="1100"
              cy="200"
              rx="180"
              ry="45"
              fill="white"
              opacity="0.018"
              filter="url(#cloudBlur1)"
            />
            <ellipse
              cx="500"
              cy="400"
              rx="220"
              ry="55"
              fill="white"
              opacity="0.01"
              filter="url(#cloudBlur1)"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Cloud layer 2 - faster, smaller */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-[6]"
        style={{ x: cloudParallaxX2, y: cloudParallaxY2 }}
      >
        <motion.div
          className="absolute w-full h-full"
          animate={{ x: ["5%", "-15%", "5%"] }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        >
          <svg
            viewBox="0 0 1400 600"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <filter id="cloudBlur2">
                <feGaussianBlur stdDeviation="25" />
              </filter>
            </defs>
            <ellipse
              cx="200"
              cy="300"
              rx="150"
              ry="40"
              fill="white"
              opacity="0.02"
              filter="url(#cloudBlur2)"
            />
            <ellipse
              cx="700"
              cy="350"
              rx="180"
              ry="35"
              fill="white"
              opacity="0.015"
              filter="url(#cloudBlur2)"
            />
            <ellipse
              cx="1000"
              cy="450"
              rx="160"
              ry="50"
              fill="white"
              opacity="0.012"
              filter="url(#cloudBlur2)"
            />
          </svg>
        </motion.div>
      </motion.div>
    </>
  );
}
