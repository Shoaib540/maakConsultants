"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Link from "next/link";
import { ArrowRight, BookOpen, Users, Clock, Award, CheckCircle, Star } from "lucide-react";

export default function IELTSPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero7.png" alt="IELTS PTE Preparation" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/95 via-[#0a0e1a]/80 to-[#0a0e1a]/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">
            Test Preparation
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-3 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            IELTS & PTE Preparation
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 text-white text-lg max-w-2xl mx-auto font-light">
            Achieve your target band score with our structured preparation programs led by experienced instructors
          </motion.p>
        </div>
      </section>

      {/* Features */}
      <section className="py-14 bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              { icon: <BookOpen size={24} />, title: "Comprehensive Material", desc: "Up-to-date study resources covering all test sections" },
              { icon: <Users size={24} />, title: "Expert Instructors", desc: "Certified trainers with proven track records" },
              { icon: <Clock size={24} />, title: "Flexible Timings", desc: "Morning, evening, and weekend batches available" },
              { icon: <Award size={24} />, title: "Score Guarantee", desc: "Targeted preparation to achieve your desired band" },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] text-center hover:border-[#c9a84c]/20 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c] mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/80 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* IELTS Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/20 rounded-full px-4 py-2 mb-4">
                <span className="text-[#c9a84c] text-xs font-medium tracking-wider uppercase">IELTS Academic & General</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                IELTS Preparation Program
              </h2>
              <p className="text-white/80 leading-relaxed mb-6">
                Our comprehensive IELTS preparation covers all four modules including Listening, Reading, Writing, and Speaking. With regular mock tests, personalized feedback, and proven strategies, we help you achieve band 6.0 to 8.5+ scores consistently
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "4 to 8 week intensive courses",
                  "Daily practice tests with instant feedback",
                  "One on one speaking practice sessions",
                  "Writing task corrections by certified examiners",
                  "Free re enrollment if target not achieved",
                  "Online and in person options available",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-[#c9a84c] flex-shrink-0" />
                    <span className="text-white text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <a href="https://wa.me/923138111170?text=Hi%20MAK%20Consultants%2C%20I%20want%20to%20enroll%20in%20IELTS" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#c9a84c] to-[#d4b85e] text-[#0a0e1a] px-6 py-3 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all duration-300">
                Enroll Now <ArrowRight size={14} />
              </a>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-white/[0.03] to-white/[0.01]">
                <h3 className="text-white font-semibold text-xl mb-6">Course Packages</h3>
                <div className="space-y-4">
                  {[
                    { name: "Standard (4 Weeks)", price: "Rs. 15,000", features: "Group classes + Mock tests" },
                    { name: "Intensive (6 Weeks)", price: "Rs. 25,000", features: "Group + 1 on 1 sessions + Mocks" },
                    { name: "Premium (8 Weeks)", price: "Rs. 40,000", features: "Personalized + Unlimited mocks + Guarantee" },
                  ].map((pkg) => (
                    <div key={pkg.name} className="p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-[#c9a84c]/20 transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-medium text-sm">{pkg.name}</span>
                        <span className="text-[#c9a84c] font-bold text-sm">{pkg.price}</span>
                      </div>
                      <p className="text-white/70 text-xs">{pkg.features}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* PTE Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection delay={0.1} className="lg:order-2">
              <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/20 rounded-full px-4 py-2 mb-4">
                <span className="text-[#c9a84c] text-xs font-medium tracking-wider uppercase">PTE Academic</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                PTE Academic Preparation
              </h2>
              <p className="text-white/80 leading-relaxed mb-6">
                PTE Academic is increasingly accepted worldwide and offers computer based testing with faster results. Our PTE preparation covers all question types across Speaking and Writing, Reading, and Listening modules with AI scored practice
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Computer based practice environment",
                  "AI scoring simulation for accurate preparation",
                  "Focus on high scoring templates and strategies",
                  "Results typically available within 48 hours",
                  "Accepted by universities in UK, Australia, Canada and more",
                  "Smaller class sizes for personalized attention",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-[#c9a84c] flex-shrink-0" />
                    <span className="text-white text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <a href="https://wa.me/923138111170?text=Hi%20MAK%20Consultants%2C%20I%20want%20to%20enroll%20in%20PTE" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#c9a84c] to-[#d4b85e] text-[#0a0e1a] px-6 py-3 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all duration-300">
                Enroll Now <ArrowRight size={14} />
              </a>
            </AnimatedSection>

            <AnimatedSection className="lg:order-1">
              <div className="p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-white/[0.03] to-white/[0.01]">
                <h3 className="text-white font-semibold text-xl mb-6">Student Results</h3>
                <div className="space-y-4">
                  {[
                    { name: "Avg Score Improvement", value: "+15 points", stars: 5 },
                    { name: "Students Scoring 65+", value: "92%", stars: 5 },
                    { name: "First Attempt Success", value: "88%", stars: 4 },
                  ].map((stat) => (
                    <div key={stat.name} className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white text-sm">{stat.name}</span>
                        <span className="text-[#c9a84c] font-bold">{stat.value}</span>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: stat.stars }).map((_, j) => (
                          <Star key={j} size={12} className="text-[#c9a84c] fill-[#c9a84c]" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#0d1526]">
        <AnimatedSection className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Start Preparing Today
          </h2>
          <p className="text-white text-lg mb-8">
            Join our next batch and achieve your target score with a free diagnostic test available
          </p>
          <a href="https://wa.me/923138111170?text=Hi%20MAK%20Consultants%2C%20I%20want%20a%20free%20IELTS%20diagnostic%20test" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#c9a84c] to-[#d4b85e] text-[#0a0e1a] px-8 py-4 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all duration-300">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Book Free Diagnostic Test <ArrowRight size={16} />
          </a>
        </AnimatedSection>
      </section>
    </>
  );
}
