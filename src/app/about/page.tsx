"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { CheckCircle, Target, Eye, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero6.png" alt="About MAK Consultants" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/95 via-[#0a0e1a]/80 to-[#0a0e1a]/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase"
          >
            About Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            Pakistan&apos;s Most Trusted Study Abroad Partner
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-white text-lg max-w-2xl mx-auto font-light"
          >
            Two decades of excellence in guiding students toward international academic success
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-14 bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <span className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">Our Story</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white">
                Building Bridges to <span className="text-[#c9a84c]">Global Education</span> Since 2003
              </h2>
              <p className="mt-6 text-white/80 leading-relaxed">
                MAK Consultants was founded with a singular vision to democratize access to world class international education for Pakistani students. What started as a small advisory office has grown into one of Pakistan&apos;s most recognized study abroad consultancies.
              </p>
              <p className="mt-4 text-white/80 leading-relaxed">
                Over the past two decades, we have helped over 50,000 students secure admissions at prestigious universities across the UK, USA, Canada, Australia, Europe, and beyond. Our success stems from a deep commitment to understanding each student&apos;s unique aspirations and providing tailored guidance that maximizes their potential.
              </p>
              <p className="mt-4 text-white/80 leading-relaxed">
                Today, with 250+ partner institutions and a 98% visa success rate, MAK stands as a testament to what dedicated, student focused consultancy can achieve. We do not just process applications, we build futures.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                  <p className="text-[#c9a84c] font-bold text-3xl">2003</p>
                  <p className="text-white/40 text-sm mt-2">Year Established</p>
                </div>
                <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                  <p className="text-[#c9a84c] font-bold text-3xl">50K+</p>
                  <p className="text-white/40 text-sm mt-2">Students Placed</p>
                </div>
                <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                  <p className="text-[#c9a84c] font-bold text-3xl">250+</p>
                  <p className="text-white/40 text-sm mt-2">Partner Universities</p>
                </div>
                <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                  <p className="text-[#c9a84c] font-bold text-3xl">98%</p>
                  <p className="text-white/40 text-sm mt-2">Visa Success Rate</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-14 bg-[#0d1526]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">What Drives Us</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Target size={28} />,
                title: "Our Mission",
                text: "To empower Pakistani students with world-class guidance, enabling them to access international education opportunities that transform their careers and lives.",
              },
              {
                icon: <Eye size={28} />,
                title: "Our Vision",
                text: "To be the undisputed leader in study abroad consultancy across South Asia — recognized for integrity, innovation, and an unwavering commitment to student success.",
              },
              {
                icon: <Heart size={28} />,
                title: "Our Values",
                text: "Transparency, personalization, and excellence form the cornerstone of everything we do. Every student is unique, and so is our approach to their success.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] text-center hover:border-[#c9a84c]/20 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c] mx-auto mb-5">
                  {item.icon}
                </div>
                <h3 className="text-white font-semibold text-xl mb-3">{item.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose MAK */}
      <section className="py-14 bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">Our Commitment</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white">The MAK Difference</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              "Direct partnerships with 250+ accredited universities globally",
              "Dedicated counselors with country-specific expertise",
              "Free eligibility assessment and career profiling",
              "End-to-end visa application support and interview coaching",
              "Exclusive scholarship database and financial guidance",
              "Pre-departure and post-arrival support services",
              "Transparent fee structure with no hidden costs",
              "Proven track record with 98% visa success rate",
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 p-4 rounded-xl hover:bg-white/[0.02] transition-colors"
              >
                <CheckCircle size={18} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                <span className="text-white text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
