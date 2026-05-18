"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, GraduationCap, Globe, Shield, Headphones } from "lucide-react";

const slides = [
  {
    image: "/hero1.png",
    badge: "STUDY IN USA",
    heading: "Your Dreams\nOur Expertise\nYour Future in the",
    highlight: "USA",
    description: "We make your study abroad journey to America simple, successful, and stress free with top universities, F1 visa guidance, and scholarship support",
    cta1: { text: "Free Consultation", href: "https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20want%20a%20free%20consultation" },
    cta2: { text: "Explore USA Universities", href: "/countries#us" },
    features: [
      { icon: "guidance", label: "Expert Guidance", sub: "Application to Visa" },
      { icon: "university", label: "Top Universities", sub: "Leading Institutions" },
      { icon: "visa", label: "High Visa Success", sub: "Your Success First" },
    ],
  },
  {
    image: "/hero5.png",
    badge: "STUDY IN UK",
    heading: "Study in the\n",
    highlight: "United Kingdom",
    headingAfter: "\nBuild a Better Future",
    description: "Get expert guidance for admission, visa and a successful journey to your dream UK university with Russell Group and top ranked institutions",
    cta1: { text: "Free Consultation", href: "https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20want%20a%20free%20consultation" },
    cta2: { text: "Explore UK Universities", href: "/countries#gb" },
    features: [
      { icon: "guidance", label: "Personalized Guidance", sub: "Tailored to Your Goals" },
      { icon: "university", label: "Top Universities", sub: "in United Kingdom" },
      { icon: "visa", label: "Expert Visa Support", sub: "High Success Rate" },
      { icon: "support", label: "Post Arrival Support", sub: "We Are with You Always" },
    ],
  },
  {
    image: "/hero2.png",
    badge: "PAKISTAN TO USA",
    heading: "From Pakistan to USA\nWe Make It",
    highlight: "Possible",
    description: "Expert guidance for admissions, scholarships and student visa to top US universities where your American dream starts here",
    cta1: { text: "Free Consultation", href: "https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20want%20a%20free%20consultation" },
    cta2: { text: "Check Eligibility", href: "/eligibility" },
    features: [
      { icon: "guidance", label: "Expert Counselors", sub: "Experienced and Reliable" },
      { icon: "university", label: "Top US Universities", sub: "Wide Range of Options" },
      { icon: "visa", label: "Visa Success Support", sub: "High Success Rate" },
      { icon: "support", label: "Pre and Post Departure", sub: "We Support You Always" },
    ],
  },
  {
    image: "/hero3.png",
    badge: "STUDY WORLDWIDE",
    heading: "Study Worldwide\nLimitless",
    highlight: "Opportunities",
    description: "From Pakistan to the world we open doors to top universities across the globe including UK, USA, Canada, Australia, Europe and beyond",
    cta1: { text: "Free Consultation", href: "https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20want%20a%20free%20consultation" },
    cta2: { text: "Explore Destinations", href: "/countries" },
    features: [
      { icon: "guidance", label: "Global Network", sub: "Across 13+ Countries" },
      { icon: "support", label: "End to End Support", sub: "Application to Visa" },
      { icon: "visa", label: "High Success Rate", sub: "Trusted by Thousands" },
      { icon: "university", label: "Scholarship Guidance", sub: "Maximize Potential" },
    ],
  },
  {
    image: "/hero4.png",
    badge: "YOUR JOURNEY BEGINS",
    heading: "Your Gateway to\nInternational",
    highlight: "Education",
    description: "Expert visa consultancy, university placement, and complete travel support where we handle everything so you can focus on your future",
    cta1: { text: "Start Your Journey", href: "https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20want%20to%20start%20my%20journey" },
    cta2: { text: "Our Services", href: "/services" },
    features: [
      { icon: "guidance", label: "Personalized Guidance", sub: "Tailored to Your Goals" },
      { icon: "university", label: "250+ Partner Universities", sub: "Globally Recognized" },
      { icon: "visa", label: "98% Visa Success", sub: "Proven Track Record" },
    ],
  },
  {
    image: "/hero6.png",
    badge: "CAREER COUNSELLING",
    heading: "Expert Career\n",
    highlight: "Counselling",
    headingAfter: "\nFor Your Success",
    description: "Our experienced counselors help you identify the right career path, select the best universities, and plan your academic journey for maximum success",
    cta1: { text: "Free Consultation", href: "https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20need%20career%20counselling" },
    cta2: { text: "Our Services", href: "/services" },
    features: [
      { icon: "guidance", label: "Career Profiling", sub: "Find Your Path" },
      { icon: "university", label: "University Selection", sub: "Best Fit Match" },
      { icon: "support", label: "Ongoing Support", sub: "Every Step" },
    ],
  },
  {
    image: "/services3.png",
    badge: "VISA ASSISTANCE",
    heading: "Hassle Free\n",
    highlight: "Visa",
    headingAfter: "\nProcessing",
    description: "Our dedicated visa team ensures a smooth and successful visa application process with 98% success rate and end to end documentation support",
    cta1: { text: "Free Consultation", href: "https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20need%20visa%20assistance" },
    cta2: { text: "Our Services", href: "/services" },
    features: [
      { icon: "visa", label: "Visa Processing", sub: "98% Success Rate" },
      { icon: "support", label: "Documentation", sub: "Complete Support" },
      { icon: "guidance", label: "Interview Prep", sub: "Expert Coaching" },
    ],
  },
  {
    image: "/hero7.png",
    badge: "TRAVEL & VISA SUPPORT",
    heading: "Complete Travel\n",
    highlight: "Support",
    headingAfter: "\nFrom Start to Finish",
    description: "From visa applications to flight bookings, accommodation arrangements, and pre departure orientation we handle every detail of your travel",
    cta1: { text: "Free Consultation", href: "https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20need%20travel%20and%20visa%20support" },
    cta2: { text: "Learn More", href: "/services" },
    features: [
      { icon: "visa", label: "Visa Processing", sub: "98% Success Rate" },
      { icon: "support", label: "Travel Arrangements", sub: "Complete Support" },
      { icon: "guidance", label: "Pre Departure", sub: "Orientation" },
    ],
  },
];

const featureIcons: Record<string, React.ReactNode> = {
  guidance: <GraduationCap size={20} />,
  university: <Globe size={20} />,
  visa: <Shield size={20} />,
  support: <Headphones size={20} />,
};

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="relative h-screen min-h-[700px] max-h-[900px] w-full overflow-hidden">
      {/* Background Images - all preloaded, crossfade */}
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <Image
            src={s.image}
            alt={s.badge}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/90 via-[#0a0e1a]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-transparent to-[#0a0e1a]/30" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-[#c9a84c] rounded-md px-4 py-1.5 mb-6"
              >
                <span className="text-[#0a0e1a] text-xs font-bold tracking-wider uppercase">
                  {slide.badge}
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15] whitespace-pre-line"
              >
                {slide.heading}{" "}
                <span className="bg-gradient-to-r from-[#c9a84c] via-[#e0c97a] to-[#c9a84c] bg-clip-text text-transparent">
                  {slide.highlight}
                </span>
                {slide.headingAfter && (
                  <span className="text-white">{slide.headingAfter}</span>
                )}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-5 text-base md:text-lg text-white max-w-xl leading-relaxed"
              >
                {slide.description}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="mt-8 flex flex-col sm:flex-row gap-3"
              >
                <a
                  href={slide.cta1.href}
                  target={slide.cta1.href.startsWith("http") ? "_blank" : undefined}
                  rel={slide.cta1.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center justify-center gap-2 bg-[#c9a84c] hover:bg-[#d4b85e] text-[#0a0e1a] px-7 py-3.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a84c]/25"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  {slide.cta1.text}
                </a>
                <Link
                  href={slide.cta2.href}
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-7 py-3.5 rounded-full text-sm font-medium tracking-wide hover:bg-white/10 transition-all duration-300"
                >
                  {slide.cta2.text}
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Feature Bar at Bottom */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="absolute bottom-8 left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 hidden md:block"
          >
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                {slide.features.map((feature, i) => (
                  <motion.div
                    key={feature.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 + i * 0.1 }}
                    className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#c9a84c]/20 flex items-center justify-center text-[#c9a84c] flex-shrink-0">
                      {featureIcons[feature.icon]}
                    </div>
                    <div className="min-w-0">
                      <p className="text-white text-xs font-semibold truncate">{feature.label}</p>
                      <p className="text-white/70 text-[10px] truncate">{feature.sub}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-[#c9a84c]/20 hover:border-[#c9a84c]/30 transition-all duration-300 cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-[#c9a84c]/20 hover:border-[#c9a84c]/30 transition-all duration-300 cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 md:bottom-28 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
              i === current
                ? "w-8 bg-[#c9a84c]"
                : "w-1.5 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
