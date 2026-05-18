"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Shield, Clock, HeartHandshake, TrendingUp, Award, Users } from "lucide-react";

const reasons = [
  {
    icon: <Shield size={24} />,
    title: "Trusted Since 2003",
    description: "Over two decades of experience guiding Pakistani students to world class institutions abroad",
  },
  {
    icon: <HeartHandshake size={24} />,
    title: "Student-First Approach",
    description: "Personalized guidance tailored to your academic goals, budget, and career aspirations",
  },
  {
    icon: <TrendingUp size={24} />,
    title: "98% Visa Success Rate",
    description: "Our expert team ensures thorough preparation for the highest possible visa approval rates",
  },
  {
    icon: <Award size={24} />,
    title: "Scholarship Experts",
    description: "We help students discover and secure scholarships worth millions annually",
  },
  {
    icon: <Users size={24} />,
    title: "Dedicated Counselors",
    description: "One on one guidance from experienced consultants who understand your unique journey",
  },
  {
    icon: <Clock size={24} />,
    title: "End to End Support",
    description: "From first consultation to post arrival settling we are with you at every step",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 bg-[#0a0e1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">
            Why MAK Consultants
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Why Students Choose Us
          </h2>
          <p className="mt-4 text-white max-w-2xl mx-auto text-lg font-light">
            Discover what makes MAK the most trusted name in international education consulting
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#c9a84c]/20 to-[#c9a84c]/5 flex items-center justify-center text-[#c9a84c] flex-shrink-0 group-hover:from-[#c9a84c]/30 group-hover:to-[#c9a84c]/10 transition-all duration-300">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-[#c9a84c] transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
