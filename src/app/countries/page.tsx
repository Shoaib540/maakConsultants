"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { COUNTRIES } from "@/lib/constants";
import Link from "next/link";
import { ArrowRight, GraduationCap, Globe, DollarSign, Clock } from "lucide-react";

const countryDetails: Record<string, { description: string; highlights: string[]; avgTuition: string; intake: string }> = {
  GB: {
    description: "The UK remains the top choice for Pakistani students seeking world-class education. Home to Oxford, Cambridge, and Russell Group universities, the UK offers shorter program durations, post-study work visas, and globally recognized qualifications.",
    highlights: ["1-year Master's programs", "Post-Study Work Visa (2 years)", "Part-time work allowed (20hrs/week)", "Scholarships like Chevening & Commonwealth"],
    avgTuition: "£12,000 - £38,000/year",
    intake: "September, January",
  },
  US: {
    description: "The United States offers unmatched academic diversity with over 4,000 institutions. From Ivy League research universities to innovative tech programs, the US provides flexible curriculum structures and extensive funding opportunities.",
    highlights: ["Flexible major/minor system", "OPT work authorization (1-3 years)", "Extensive scholarship options", "World's top research facilities"],
    avgTuition: "$20,000 - $55,000/year",
    intake: "Fall (Aug/Sep), Spring (Jan)",
  },
  CA: {
    description: "Canada combines affordable education with excellent post-graduation immigration pathways. Known for safety, multiculturalism, and high quality of life, Canadian degrees are respected worldwide.",
    highlights: ["Pathway to Permanent Residency", "3-year Post-Graduate Work Permit", "Affordable tuition fees", "Safe, multicultural environment"],
    avgTuition: "CAD $15,000 - $35,000/year",
    intake: "September, January, May",
  },
  AU: {
    description: "Australia's world-renowned universities, relaxed lifestyle, and strong post-study work rights make it a favorite destination. Seven Australian cities feature in the world's best student cities rankings.",
    highlights: ["Post-Study Work Visa (2-4 years)", "High-quality research programs", "Part-time work allowed (48hrs/fortnight)", "Excellent quality of life"],
    avgTuition: "AUD $20,000 - $45,000/year",
    intake: "February, July",
  },
  DE: {
    description: "Germany offers tuition-free education at public universities, making it one of the most cost-effective study destinations. Known for engineering, automotive, and technology programs.",
    highlights: ["No/Low tuition at public universities", "18-month job-seeker visa", "Strong STEM programs", "Central European location"],
    avgTuition: "€0 - €1,500/semester (public)",
    intake: "October, April",
  },
  TR: {
    description: "Türkiye offers affordable, high-quality education with a rich cultural experience. Turkish universities are rapidly climbing global rankings, with generous government scholarships available.",
    highlights: ["Türkiye Scholarships (fully funded)", "Affordable living costs", "Cultural bridge between East & West", "Growing global recognition"],
    avgTuition: "$1,000 - $8,000/year",
    intake: "September, February",
  },
  AE: {
    description: "The UAE has emerged as a global education hub with international branch campuses and innovative programs. Dubai and Abu Dhabi offer world-class facilities and strong industry connections.",
    highlights: ["International branch campuses", "Tax-free part-time work", "Global networking opportunities", "Modern infrastructure"],
    avgTuition: "AED 30,000 - $80,000/year",
    intake: "September, January",
  },
  IE: {
    description: "Ireland offers excellent education, English-speaking environment, and strong ties to the tech industry. Home to European headquarters of Google, Facebook, and Apple, it provides outstanding career prospects.",
    highlights: ["2-year Stay Back visa", "Tech industry hub (Silicon Docks)", "English-speaking country", "Friendly, welcoming culture"],
    avgTuition: "€10,000 - €25,000/year",
    intake: "September, January",
  },
  FR: {
    description: "France combines academic excellence with cultural richness. Known for business, fashion, and engineering programs, French universities offer competitive tuition and excellent student support.",
    highlights: ["Low tuition at public universities", "Post-study work options", "Rich cultural experience", "Strong business school network"],
    avgTuition: "€3,000 - €15,000/year",
    intake: "September, January",
  },
  HU: {
    description: "Hungary offers affordable European education with globally recognized degrees, particularly in medicine and engineering. Budapest is one of Europe's most vibrant student cities.",
    highlights: ["Affordable tuition & living", "EU-recognized degrees", "Strong medical programs", "Vibrant student life"],
    avgTuition: "€3,000 - €8,000/year",
    intake: "September, February",
  },
  NL: {
    description: "The Netherlands features a highly international education system with many English-taught programs. Dutch universities consistently rank among Europe's best, with strong industry partnerships.",
    highlights: ["Many English-taught programs", "Orientation year visa for graduates", "Innovation-driven economy", "High quality of life"],
    avgTuition: "€8,000 - €20,000/year",
    intake: "September, February",
  },
  MY: {
    description: "Malaysia offers affordable, high-quality education in a diverse, tropical setting. International branch campuses of UK and Australian universities provide globally recognized degrees at lower costs.",
    highlights: ["Affordable tuition & living costs", "International branch campuses", "Multicultural environment", "English-medium instruction"],
    avgTuition: "MYR 15,000 - $40,000/year",
    intake: "March, July, September",
  },
  ID: {
    description: "Indonesia is an emerging education destination offering unique cultural experiences and growing academic partnerships. Scholarships and affordable programs make it accessible for Pakistani students.",
    highlights: ["KNB Scholarship (fully funded)", "Affordable living costs", "Growing academic reputation", "Cultural diversity"],
    avgTuition: "$2,000 - $8,000/year",
    intake: "September, February",
  },
};

export default function CountriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero4.png" alt="Study Destinations" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/95 via-[#0a0e1a]/80 to-[#0a0e1a]/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">
            Study Destinations
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-3 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Explore 13+ Study Destinations
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 text-white text-lg max-w-2xl mx-auto font-light">
            Discover world class education opportunities tailored to your academic goals and career aspirations
          </motion.p>
        </div>
      </section>

      {/* Countries */}
      <section className="py-12 bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {COUNTRIES.map((country, i) => {
            const details = countryDetails[country.code];
            if (!details) return null;
            return (
              <motion.div
                key={country.code}
                id={country.code.toLowerCase()}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 rounded-3xl border border-white/5 bg-white/[0.01] hover:border-[#c9a84c]/10 transition-all duration-500"
              >
                {/* Country Header */}
                <div className="lg:col-span-1">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={`https://flagcdn.com/w80/${country.code.toLowerCase()}.png`}
                      alt={country.name}
                      className="w-12 h-8 object-cover rounded shadow-sm"
                    />
                    <div>
                      <h2 className="text-2xl font-bold text-white">{country.name}</h2>
                      <p className="text-white/70 text-sm">{country.universities} Partner Universities</p>
                    </div>
                  </div>

                  <div className="space-y-3 mt-6">
                    <div className="flex items-center gap-3">
                      <DollarSign size={16} className="text-[#c9a84c]" />
                      <span className="text-white text-sm">{details.avgTuition}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock size={16} className="text-[#c9a84c]" />
                      <span className="text-white text-sm">Intakes: {details.intake}</span>
                    </div>
                  </div>

                  <Link href="/contact" className="inline-flex items-center gap-2 mt-6 text-[#c9a84c] text-sm font-medium hover:gap-3 transition-all duration-300">
                    Apply Now <ArrowRight size={14} />
                  </Link>
                </div>

                {/* Description + Highlights */}
                <div className="lg:col-span-2">
                  <p className="text-white/80 leading-relaxed mb-6">{details.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {details.highlights.map((h, j) => (
                      <div key={j} className="flex items-center gap-2 text-white text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#0d1526]">
        <AnimatedSection className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Not Sure Which Country Is Right for You?
          </h2>
          <p className="text-white text-lg mb-8">
            Our expert counselors will assess your profile and recommend the best destinations based on your goals and budget
          </p>
          <a href="https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20need%20country%20assessment" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#c9a84c] to-[#d4b85e] text-[#0a0e1a] px-8 py-4 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all duration-300">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Free Country Assessment <ArrowRight size={16} />
          </a>
        </AnimatedSection>
      </section>
    </>
  );
}
