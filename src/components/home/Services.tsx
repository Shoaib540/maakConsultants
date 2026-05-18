"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Compass, GraduationCap, Stamp, Award, BookOpen, Mic, Plane, Home, ShieldCheck } from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ReactNode> = {
  compass: <Compass size={24} />,
  "graduation-cap": <GraduationCap size={24} />,
  stamp: <Stamp size={24} />,
  award: <Award size={24} />,
  "book-open": <BookOpen size={24} />,
  mic: <Mic size={24} />,
  plane: <Plane size={24} />,
  home: <Home size={24} />,
  "shield-check": <ShieldCheck size={24} />,
};

export default function Services() {
  return (
    <section className="relative py-24 bg-[#0a0e1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">
            What We Offer
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Comprehensive Study Abroad Services
          </h2>
          <p className="mt-4 text-white/80 max-w-2xl mx-auto text-lg font-light">
            From career counseling to post-arrival support, we guide you at every step of your international education journey.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link href={service.href} className="block group">
                <div className="relative h-full p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] hover:border-[#c9a84c]/20 transition-all duration-500 overflow-hidden">
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#c9a84c]/5 to-transparent" />

                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c] mb-4 group-hover:bg-[#c9a84c]/20 transition-colors duration-300">
                      {iconMap[service.icon]}
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-[#c9a84c] transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-white/80 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
