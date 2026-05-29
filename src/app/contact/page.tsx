"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          destination: formData.get("destination"),
          message: formData.get("message"),
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        alert("Failed to send message. Please try again or contact us via WhatsApp.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <Image src="/contactus.png" alt="Contact MAK Consultants" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a]/70 via-[#0d1526]/80 to-[#0a0e1a]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">
            Contact Us
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-3 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Let&apos;s Start Your Journey
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 text-white text-lg max-w-2xl mx-auto font-light text-justify">
            Book a free consultation with our expert advisors who are here to answer all your questions about studying abroad
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-14 bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <AnimatedSection>
              <h2 className="text-2xl font-bold text-white mb-2">Get Free Consultation</h2>
              <p className="text-white/70 text-sm mb-8">Fill in the form below and our team will reach out within 24 hours</p>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors"
                        placeholder="Muhammad"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors"
                        placeholder="Khan"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors"
                      placeholder="+92 300 1234567"
                    />
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">Preferred Destination</label>
                    <select name="destination" className="w-full bg-[#0d1526] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-[#c9a84c]/40 transition-colors">
                      <option value="">Select Country</option>
                      <option value="uk">United Kingdom</option>
                      <option value="us">United States</option>
                      <option value="ca">Canada</option>
                      <option value="au">Australia</option>
                      <option value="de">Germany</option>
                      <option value="tr">Türkiye</option>
                      <option value="other">Other / Not Sure</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">Your Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors resize-none"
                      placeholder="Tell us about your study abroad goals..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-[#c9a84c] to-[#d4b85e] text-[#0a0e1a] rounded-xl px-6 py-4 text-sm font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all duration-300 cursor-pointer disabled:opacity-60"
                  >
                    <Send size={16} />
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-12 rounded-2xl border border-[#c9a84c]/20 bg-[#c9a84c]/5 text-center"
                >
                  <CheckCircle size={48} className="text-[#c9a84c] mx-auto mb-4" />
                  <h3 className="text-white font-semibold text-xl mb-2">Message Sent!</h3>
                  <p className="text-white/50 text-sm">
                    Thank you for reaching out. Our team will contact you within 24 hours.
                  </p>
                </motion.div>
              )}
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection delay={0.2}>
              <div className="space-y-8">
                <div>
                  <h3 className="text-white font-semibold text-lg mb-6">Get In Touch</h3>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                      <div className="w-10 h-10 rounded-xl bg-[#c9a84c]/10 flex items-center justify-center flex-shrink-0">
                        <MapPin size={18} className="text-[#c9a84c]" />
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">Office</p>
                        <p className="text-white/80 text-sm mt-1">Near PRC Chowk, Opposite DPO Office, Mardan Trade Centre, Mardan</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                      <div className="w-10 h-10 rounded-xl bg-[#c9a84c]/10 flex items-center justify-center flex-shrink-0">
                        <Phone size={18} className="text-[#c9a84c]" />
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">Phone</p>
                        <a href="tel:+923138111170" className="text-white/80 text-sm mt-1 hover:text-[#c9a84c] transition-colors">
                          +92 313 8111170
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                      <div className="w-10 h-10 rounded-xl bg-[#c9a84c]/10 flex items-center justify-center flex-shrink-0">
                        <Mail size={18} className="text-[#c9a84c]" />
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">Email</p>
                        <a href="mailto:info@maakconsultants.com" className="text-white/80 text-sm mt-1 hover:text-[#c9a84c] transition-colors">
                          Info@maakconsultants.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                      <div className="w-10 h-10 rounded-xl bg-[#c9a84c]/10 flex items-center justify-center flex-shrink-0">
                        <Clock size={18} className="text-[#c9a84c]" />
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">Working Hours</p>
                        <p className="text-white/80 text-sm mt-1">Mon - Sat: 9:00 AM to 6:00 PM</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Links */}
                <div>
                  <h3 className="text-white font-semibold text-lg mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 gap-3">
                    <Link href="/eligibility" className="flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-[#c9a84c]/20 transition-all">
                      <div className="w-2 h-2 rounded-full bg-[#c9a84c]" />
                      <span className="text-white text-sm">Check Your Eligibility</span>
                    </Link>
                    <Link href="/eligibility/scholarship-calculator" className="flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-[#c9a84c]/20 transition-all">
                      <div className="w-2 h-2 rounded-full bg-[#c9a84c]" />
                      <span className="text-white text-sm">Find Scholarships</span>
                    </Link>
                    <a href="https://wa.me/923138111170?text=Hi%20MAK%20Consultants%2C%20I%20want%20a%20free%20consultation" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-[#c9a84c]/20 transition-all">
                      <div className="w-2 h-2 rounded-full bg-[#c9a84c]" />
                      <span className="text-white text-sm">WhatsApp Consultation</span>
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
