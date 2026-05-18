"use client";

import { motion } from "framer-motion";
import { COUNTRIES } from "@/lib/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const flagCodeMap: Record<string, string> = {
  GB: "gb",
  US: "us",
  CA: "ca",
  AU: "au",
  DE: "de",
  TR: "tr",
  AE: "ae",
  IE: "ie",
  FR: "fr",
  HU: "hu",
  NL: "nl",
  MY: "my",
  ID: "id",
};

export default function Countries() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0a0e1a] to-[#0d1526]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">
            Study Destinations
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Choose Your Dream Country
          </h2>
          <p className="mt-4 text-white/50 max-w-2xl mx-auto text-lg font-light">
            Explore world-class education opportunities across 13+ countries with our extensive network of 250+ partner institutions.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {COUNTRIES.map((country, i) => (
            <motion.div
              key={country.code}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                href={`/countries#${country.code.toLowerCase()}`}
                className="group block p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:border-[#c9a84c]/20 transition-all duration-300 text-center"
              >
                <img
                  src={`https://flagcdn.com/w80/${flagCodeMap[country.code] || country.code.toLowerCase()}.png`}
                  alt={country.name}
                  className="w-12 h-8 object-cover rounded shadow-sm mx-auto mb-3 group-hover:scale-110 transition-transform duration-300"
                />
                <h3 className="text-white text-sm font-medium mb-1 group-hover:text-[#c9a84c] transition-colors">
                  {country.name}
                </h3>
                <p className="text-white/30 text-xs">
                  {country.universities} Universities
                </p>
              </Link>
            </motion.div>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12" delay={0.3}>
          <Link
            href="/countries"
            className="inline-flex items-center gap-2 text-[#c9a84c] text-sm font-medium hover:gap-3 transition-all duration-300"
          >
            View All Destinations
            <ArrowRight size={16} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
