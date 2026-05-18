"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(TESTIMONIALS.length / perPage);
  const visible = TESTIMONIALS.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="relative py-24 bg-[#0d1526]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">
            Success Stories
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            What Our Students Say
          </h2>
          <p className="mt-4 text-white/80 max-w-2xl mx-auto text-lg font-light">
            Thousands of students have trusted MAK Consultants to guide their international education journey
          </p>
        </AnimatedSection>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visible.map((testimonial, i) => (
              <div
                key={testimonial.name}
                className="relative p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-[#c9a84c]/10 transition-all duration-500"
              >
                <Quote size={32} className="text-[#c9a84c]/20 mb-4" />
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium text-sm">{testimonial.name}</p>
                    <p className="text-white/60 text-xs">Studied in {testimonial.country}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: testimonial.rating }).map((_, j) => (
                      <Star key={j} size={12} className="text-[#c9a84c] fill-[#c9a84c]" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-3 mt-10">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#c9a84c]/20 hover:border-[#c9a84c]/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all cursor-pointer ${
                page === i
                  ? "bg-[#c9a84c] text-[#0a0e1a]"
                  : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#c9a84c]/20 hover:border-[#c9a84c]/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Trust badges */}
        <AnimatedSection className="mt-16 text-center" delay={0.2}>
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-6 py-3">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c9a84c]/30 to-[#c9a84c]/10 border-2 border-[#0d1526] flex items-center justify-center"
                >
                  <span className="text-[10px] text-[#c9a84c] font-bold">{i}</span>
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={10} className="text-[#c9a84c] fill-[#c9a84c]" />
                ))}
              </div>
              <p className="text-white/70 text-xs">Rated 4.9/5 from 500+ reviews</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
