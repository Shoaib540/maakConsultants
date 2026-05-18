"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

const highlights = [
  "20+ years of proven excellence in study abroad guidance",
  "250+ partner universities across 13+ countries",
  "98% visa success rate with expert preparation",
  "Personalized approach tailored to your goals",
];

export default function About() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0a0e1a] to-[#0d1526]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <AnimatedSection>
            <span className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">
              About MAK Consultants
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white leading-tight">
              Transforming Education Dreams Into{" "}
              <span className="text-[#c9a84c]">Global Success Stories</span>
            </h2>
            <p className="mt-6 text-white/80 leading-relaxed">
              For over two decades, MAK Consultants has stood as Pakistan&apos;s premier study abroad consultancy, empowering ambitious students to achieve their international education goals. Established in 2003, we have earned recognition as one of the most trusted higher education consultants in the country.
            </p>
            <p className="mt-4 text-white/80 leading-relaxed">
              Our team of seasoned foreign education specialists provides comprehensive guidance from selecting the right institution and program to securing scholarships, preparing visa applications, and ensuring a smooth transition abroad. With a student first philosophy and transparent processes, we have helped over 50,000 students build brighter futures.
            </p>

            <ul className="mt-8 space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle size={18} className="text-[#c9a84c] flex-shrink-0" />
                  <span className="text-white text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8">
              <Link href="/about" className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-white/5 transition-all duration-300">
                Learn More About Us
                <ArrowRight size={14} />
              </Link>
            </div>
          </AnimatedSection>

          {/* Right - Visual */}
          <AnimatedSection delay={0.3}>
            <div className="relative">
              {/* Main card */}
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.02] p-8 backdrop-blur-sm">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#c9a84c]/5 rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#c9a84c]/5 rounded-full blur-2xl" />

                <div className="relative space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#c9a84c]/10 flex items-center justify-center">
                      <span className="text-3xl">🎓</span>
                    </div>
                    <div>
                      <p className="text-white font-bold text-2xl">Since 2003</p>
                      <p className="text-white/70 text-sm">Guiding Students Worldwide</p>
                    </div>
                  </div>

                  <div className="h-px bg-white/10" />

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[#c9a84c] font-bold text-xl">12+</p>
                      <p className="text-white/70 text-xs mt-1">Global Offices</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[#c9a84c] font-bold text-xl">98%</p>
                      <p className="text-white/70 text-xs mt-1">Visa Success</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[#c9a84c] font-bold text-xl">250+</p>
                      <p className="text-white/70 text-xs mt-1">Partner Unis</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[#c9a84c] font-bold text-xl">50K+</p>
                      <p className="text-white/70 text-xs mt-1">Success Stories</p>
                    </div>
                  </div>

                  <div className="h-px bg-white/10" />

                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {["🇬🇧", "🇺🇸", "🇨🇦", "🇦🇺", "🇩🇪"].map((flag, i) => (
                        <span key={i} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm border-2 border-[#0d1526]">
                          {flag}
                        </span>
                      ))}
                    </div>
                    <p className="text-white/70 text-xs">13+ Destination Countries</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
