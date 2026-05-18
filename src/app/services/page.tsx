"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { SERVICES } from "@/lib/constants";
import { Compass, GraduationCap, Stamp, Award, BookOpen, Mic, Plane, Home, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ReactNode> = {
  compass: <Compass size={28} />,
  "graduation-cap": <GraduationCap size={28} />,
  stamp: <Stamp size={28} />,
  award: <Award size={28} />,
  "book-open": <BookOpen size={28} />,
  mic: <Mic size={28} />,
  plane: <Plane size={28} />,
  home: <Home size={28} />,
  "shield-check": <ShieldCheck size={28} />,
};

const serviceDetails: Record<string, string> = {
  "Career Counseling": "Our experienced career counselors work closely with you to understand your academic background, interests, and long-term career objectives. We conduct comprehensive profiling sessions to identify the best-fit countries, universities, and programs that align with your professional aspirations. Whether you're targeting finance in London, engineering in Germany, or medicine in Australia, we'll chart the optimal path forward.",
  "Admission Guidance": "Navigating international university admissions can be complex. Our admission specialists handle everything — from shortlisting universities that match your profile to crafting compelling personal statements, preparing recommendation letters, and submitting applications within deadlines. We maintain direct relationships with admissions offices at 250+ partner universities, giving our students a significant advantage.",
  "Visa Assistance": "Our visa experts boast a 98% success rate. We provide complete documentation guidance, financial statement preparation, interview coaching, and application submission support. We stay updated on the latest immigration policies across all destination countries, ensuring your application meets every requirement for a successful outcome.",
  "Scholarship Support": "We maintain an extensive database of merit-based, need-based, and country-specific scholarships. Our team helps you identify relevant opportunities, prepare winning applications, and meet all deadlines. Many of our students have secured partial to full scholarships, significantly reducing their financial burden.",
  "IELTS & PTE Preparation": "Our structured test preparation programs feature experienced instructors, comprehensive study materials, regular mock tests, and personalized feedback. We offer flexible class timings and both group and one-on-one sessions to help you achieve your target band score efficiently.",
  "Interview Preparation": "University and visa interviews can make or break your application. Our mock interview sessions simulate real scenarios, helping you build confidence, articulate your goals clearly, and handle unexpected questions with composure. We prepare you for both in-person and video interviews.",
  "Pre-Departure Orientation": "Before you fly, we conduct detailed orientation sessions covering cultural expectations, academic norms, accommodation tips, banking and finance, healthcare, transportation, and everything you need to know for a smooth transition to life abroad.",
  "Post-Arrival Support": "Our support doesn't end at the airport. We assist with accommodation arrangements, bank account setup, local SIM registration, university orientation, and connecting you with the local Pakistani student community. You're never alone on your journey.",
  "Appeals & Review": "If you've faced a visa refusal or application rejection, our specialists analyze your case, identify weaknesses, and prepare a strong appeal or fresh application. Our review success rate demonstrates our expertise in turning setbacks into success stories.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero2.png" alt="Our Services" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/95 via-[#0a0e1a]/80 to-[#0a0e1a]/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">
            Our Services
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-3 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Comprehensive Study Abroad Solutions
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 text-white text-lg max-w-2xl mx-auto font-light">
            From initial counseling to post arrival support, we provide end to end guidance for your international education journey
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-14 bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              id={service.href.split("#")[1] || service.title.toLowerCase().replace(/\s+/g, "-")}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="w-14 h-14 rounded-2xl bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c] mb-5">
                  {iconMap[service.icon]}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {service.title}
                </h2>
                <p className="text-white/80 leading-relaxed mb-4">
                  {serviceDetails[service.title]}
                </p>
                <Link href="/contact" className="inline-flex items-center gap-2 text-[#c9a84c] text-sm font-medium hover:gap-3 transition-all duration-300">
                  Get Started <ArrowRight size={14} />
                </Link>
              </div>

              <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="relative rounded-2xl overflow-hidden border border-white/5">
                  <Image
                    src={i === 0 ? "/services1.png" : i === 1 ? "/services2.png" : i === 2 ? "/services3.png" : `/hero${(i % 7) + 1}.png`}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a]/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white/90 text-sm">{service.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#0d1526]">
        <AnimatedSection className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-white text-lg mb-8">
            Book a free consultation today and let our experts guide you toward your dream university
          </p>
          <a href="https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20want%20a%20free%20consultation" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#c9a84c] to-[#d4b85e] text-[#0a0e1a] px-8 py-4 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all duration-300">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Free Consultation on WhatsApp <ArrowRight size={16} />
          </a>
        </AnimatedSection>
      </section>
    </>
  );
}
