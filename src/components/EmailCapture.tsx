"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <motion.div
      className="mt-6 md:mt-10 w-full max-w-md px-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 2.2, ease: [0.25, 0.1, 0, 1] }}
    >
      {!submitted ? (
        <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row gap-2 sm:gap-0">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email for updates"
            required
            className="w-full bg-white/[0.05] border border-white/10 rounded-full sm:rounded-l-full sm:rounded-r-none py-3 sm:py-3.5 px-5 sm:px-6 text-xs sm:text-sm text-white/80 placeholder:text-white/25 focus:outline-none focus:border-[#c9a84c]/40 transition-colors tracking-wider font-light backdrop-blur-sm"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-[#c9a84c] to-[#d4b85e] text-[#0a0e1a] rounded-full sm:rounded-r-full sm:rounded-l-none px-7 py-3 sm:py-0 text-xs font-medium tracking-[0.2em] uppercase whitespace-nowrap hover:from-[#d4b85e] hover:to-[#e0c97a] transition-all duration-300 cursor-pointer"
          >
            Notify Me
          </button>
        </form>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-3.5 border border-[#c9a84c]/20 rounded-full bg-[#c9a84c]/5 backdrop-blur-sm"
        >
          <span className="text-[#c9a84c] text-sm tracking-[0.15em] font-light">
            ✓ We&apos;ll notify you when we launch
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
