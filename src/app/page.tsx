"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Particles from "@/components/Particles";
import FlightRoutes from "@/components/FlightRoutes";
import CloudLayer from "@/components/CloudLayer";
import Logo from "@/components/Logo";
import EmailCapture from "@/components/EmailCapture";

export default function ComingSoonPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, #162744 0%, #0d1526 40%, #0a0e1a 100%)",
      }}
    >
      {/* Ambient gradient animation */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: [
            "radial-gradient(ellipse at 30% 20%, rgba(201,168,76,0.04) 0%, transparent 60%)",
            "radial-gradient(ellipse at 70% 80%, rgba(201,168,76,0.04) 0%, transparent 60%)",
            "radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.03) 0%, transparent 60%)",
            "radial-gradient(ellipse at 30% 20%, rgba(201,168,76,0.04) 0%, transparent 60%)",
          ],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Cloud layers with parallax */}
      <CloudLayer smoothX={smoothX} smoothY={smoothY} />

      {/* Particle effects */}
      <Particles />

      {/* Flight route animations */}
      <FlightRoutes smoothX={smoothX} smoothY={smoothY} />

      {/* Main content */}
      <div className="relative z-20 flex flex-col items-center justify-center px-6 text-center">
        {/* Logo */}
        <Logo />

        {/* Coming Soon heading - letter by letter animation */}
        <motion.h1
          className="mt-6 md:mt-8 text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-light tracking-[0.15em] md:tracking-[0.25em] text-white uppercase flex flex-wrap justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.0 }}
        >
          {"Coming Soon".split("").map((char, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.6,
                delay: 1.0 + i * 0.07,
                ease: [0.25, 0.1, 0, 1],
              }}
              style={{ display: char === " " ? "inline" : "inline-block", width: char === " " ? "0.3em" : "auto" }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtle glow pulse on heading */}
        <motion.div
          className="absolute mt-6 md:mt-8 pointer-events-none"
          style={{ top: "50%", transform: "translateY(-20%)" }}
          animate={{
            textShadow: [
              "0 0 20px rgba(201,168,76,0)",
              "0 0 40px rgba(201,168,76,0.15)",
              "0 0 20px rgba(201,168,76,0)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Decorative line */}
        <motion.div
          className="mt-6 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 200, opacity: 1 }}
          transition={{ duration: 1.4, delay: 1.4, ease: "easeInOut" }}
        />

        {/* Subtext */}
        <motion.p
          className="mt-4 md:mt-6 text-sm md:text-base lg:text-lg text-white tracking-[0.1em] md:tracking-[0.15em] font-light max-w-xl leading-relaxed px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6, ease: [0.25, 0.1, 0, 1] }}
        >
          Your gateway to global education &amp; opportunities
        </motion.p>

        {/* Route badges */}
        <motion.div
          className="mt-6 md:mt-8 flex flex-col items-center gap-2 md:gap-3 w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.9, ease: [0.25, 0.1, 0, 1] }}
        >
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 md:gap-6 w-full items-center">
            <div className="flex items-center gap-2 border border-white/10 rounded-full px-5 py-2 bg-white/[0.03] backdrop-blur-sm">
              <span className="text-gold-500 text-sm">✈</span>
              <span className="text-white text-xs tracking-[0.2em] uppercase font-light">
                Pakistan → UK
              </span>
            </div>
            <div className="flex items-center gap-2 border border-white/10 rounded-full px-5 py-2 bg-white/[0.03] backdrop-blur-sm">
              <span className="text-gold-500 text-sm">✈</span>
              <span className="text-white text-xs tracking-[0.2em] uppercase font-light">
                Pakistan → USA
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 border border-white/10 rounded-full px-5 py-2 bg-white/[0.03] backdrop-blur-sm">
            <span className="text-gold-500 text-sm">✈</span>
            <span className="text-white text-xs tracking-[0.2em] uppercase font-light">
              Pakistan → Worldwide
            </span>
          </div>
        </motion.div>

        {/* Email capture */}
        <EmailCapture />

        {/* Footer text */}
        <motion.p
          className="mt-12 text-[10px] text-white/60 tracking-[0.3em] uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.8 }}
        >
          Launching 2026 &mdash; MAK Consultants
        </motion.p>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-950 to-transparent pointer-events-none z-10" />
    </div>
  );
}
