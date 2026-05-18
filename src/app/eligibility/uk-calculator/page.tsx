"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Info } from "lucide-react";

export default function UKCalculatorPage() {
  const [education, setEducation] = useState("");
  const [grades, setGrades] = useState("");
  const [ielts, setIelts] = useState("");
  const [studyLevel, setStudyLevel] = useState("");
  const [field, setField] = useState("");
  const [funding, setFunding] = useState("");
  const [result, setResult] = useState<null | { score: number; band: string; universities: string[]; tips: string[] }>(null);

  const selectClasses = "w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white/60 focus:outline-none focus:border-[#c9a84c]/40 transition-colors appearance-none";

  const calculate = () => {
    let score = 0;
    const tips: string[] = [];
    const universities: string[] = [];

    // Education
    if (education === "bachelors" || education === "masters") score += 25;
    else if (education === "alevel") score += 20;
    else if (education === "intermediate") score += 15;
    else score += 8;

    // Grades
    const g = parseInt(grades);
    if (g >= 80) { score += 25; universities.push("Russell Group Universities", "University of Oxford (select programs)", "Imperial College London"); }
    else if (g >= 70) { score += 20; universities.push("University of Manchester", "University of Birmingham", "University of Leeds"); }
    else if (g >= 60) { score += 15; universities.push("Coventry University", "University of Greenwich", "De Montfort University"); }
    else if (g >= 50) { score += 10; universities.push("University of Bedfordshire", "University of Sunderland", "London Metropolitan University"); tips.push("Consider foundation programs to strengthen your profile."); }
    else { score += 5; tips.push("A foundation year program is recommended before direct entry."); }

    // IELTS
    const ieltsScore = parseFloat(ielts);
    if (ieltsScore >= 7.0) score += 25;
    else if (ieltsScore >= 6.5) score += 20;
    else if (ieltsScore >= 6.0) score += 15;
    else if (ieltsScore >= 5.5) { score += 10; tips.push("IELTS 6.0+ is required for most UK universities. Consider pre-sessional English courses."); }
    else { score += 5; tips.push("You need minimum IELTS 5.5 for UK student visa. Our IELTS prep classes can help!"); }

    // Study level bonus
    if (studyLevel === "masters") score += 5;
    if (studyLevel === "phd") score += 8;

    // Funding
    if (funding === "self") score += 10;
    else if (funding === "scholarship") { score += 8; tips.push("Explore Chevening, Commonwealth, and university-specific scholarships."); }
    else score += 6;

    score = Math.min(score, 100);

    let band = "Needs Improvement";
    if (score >= 80) band = "Excellent Match";
    else if (score >= 65) band = "Strong Candidate";
    else if (score >= 50) band = "Good Potential";
    else if (score >= 35) band = "Fair";

    if (tips.length === 0) tips.push("Your profile is strong for UK universities! Book a consultation to get started.");
    if (universities.length === 0) universities.push("Contact us for personalized university recommendations.");

    setResult({ score, band, universities, tips });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero5.png" alt="Study in UK" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/95 via-[#0a0e1a]/80 to-[#0a0e1a]/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 bg-[#c9a84c] rounded-md px-4 py-1.5 mb-4">
            <span className="text-[#0a0e1a] text-xs font-bold tracking-wider uppercase">UK Eligibility Calculator</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-3 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Can You Study in the <span className="text-[#c9a84c]">UK</span>?
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 text-white text-lg max-w-2xl mx-auto font-light">
            Instantly check your eligibility for UK universities and get personalized university recommendations based on your profile
          </motion.p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {!result ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
              <div className="flex items-center gap-3 mb-8">
                <span className="text-4xl">🇬🇧</span>
                <div>
                  <h2 className="text-white font-bold text-xl">UK University Eligibility Check</h2>
                  <p className="text-white/40 text-sm">Answer these questions for instant results</p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Your Highest Qualification *</label>
                  <select value={education} onChange={(e) => setEducation(e.target.value)} className={selectClasses}>
                    <option value="">Select Qualification</option>
                    <option value="matric">Matric / O-Levels</option>
                    <option value="intermediate">FSc / Intermediate / A-Levels</option>
                    <option value="alevel">A-Levels (3 subjects)</option>
                    <option value="bachelors">Bachelor&apos;s Degree (4 years)</option>
                    <option value="masters">Master&apos;s Degree</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Overall Percentage / Marks *</label>
                  <input type="number" value={grades} onChange={(e) => setGrades(e.target.value)} className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors" placeholder="e.g. 75" />
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">IELTS Score (Overall Band) *</label>
                  <input type="text" value={ielts} onChange={(e) => setIelts(e.target.value)} className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors" placeholder="e.g. 6.5" />
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Study Level in UK *</label>
                  <select value={studyLevel} onChange={(e) => setStudyLevel(e.target.value)} className={selectClasses}>
                    <option value="">Select Level</option>
                    <option value="foundation">Foundation Year</option>
                    <option value="bachelors">Bachelor&apos;s (Undergraduate)</option>
                    <option value="masters">Master&apos;s (Postgraduate)</option>
                    <option value="phd">PhD / Research</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Field of Study</label>
                  <select value={field} onChange={(e) => setField(e.target.value)} className={selectClasses}>
                    <option value="">Select Field</option>
                    <option value="business">Business & Management</option>
                    <option value="engineering">Engineering & Technology</option>
                    <option value="cs">Computer Science & IT</option>
                    <option value="health">Health & Medicine</option>
                    <option value="law">Law</option>
                    <option value="arts">Arts & Humanities</option>
                    <option value="science">Natural Sciences</option>
                    <option value="social">Social Sciences</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Funding Source *</label>
                  <select value={funding} onChange={(e) => setFunding(e.target.value)} className={selectClasses}>
                    <option value="">Select Source</option>
                    <option value="self">Self-Funded / Family</option>
                    <option value="scholarship">Scholarship</option>
                    <option value="loan">Education Loan</option>
                    <option value="sponsor">Sponsor</option>
                  </select>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-[#c9a84c]/5 border border-[#c9a84c]/10">
                  <Info size={16} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                  <p className="text-white/50 text-xs leading-relaxed">
                    UK student visa (Tier 4) requires proof of funds covering tuition + £1,334/month (London) or £1,023/month (outside London) for living expenses.
                  </p>
                </div>

                <button onClick={calculate} className="w-full bg-[#c9a84c] hover:bg-[#d4b85e] text-[#0a0e1a] py-4 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer">
                  Calculate My Eligibility
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
              {/* Score */}
              <div className="p-8 rounded-3xl border border-[#c9a84c]/20 bg-[#c9a84c]/5 text-center">
                <span className="text-4xl mb-4 block">🇬🇧</span>
                <h2 className="text-white font-bold text-2xl mb-2">UK Eligibility Score</h2>
                <div className="relative w-32 h-32 mx-auto my-6">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                    <motion.circle cx="60" cy="60" r="52" fill="none" stroke="#c9a84c" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 52}`} initial={{ strokeDashoffset: 2 * Math.PI * 52 }} animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - result.score / 100) }} transition={{ duration: 1.5, ease: "easeOut" }} />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[#c9a84c] font-bold text-2xl">{result.score}%</span>
                    <span className="text-white/40 text-[10px]">{result.band}</span>
                  </div>
                </div>
              </div>

              {/* Recommended Unis */}
              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <h3 className="text-white font-semibold mb-4">Recommended UK Universities</h3>
                <div className="space-y-2">
                  {result.universities.map((uni, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02]">
                      <CheckCircle size={14} className="text-[#c9a84c]" />
                      <span className="text-white/60 text-sm">{uni}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <h3 className="text-white font-semibold mb-4">Expert Tips</h3>
                <ul className="space-y-2">
                  {result.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3"><Info size={14} className="text-[#c9a84c] mt-0.5 flex-shrink-0" /><span className="text-white/60 text-sm">{tip}</span></li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a href="https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20checked%20my%20UK%20eligibility" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#c9a84c] text-[#0a0e1a] px-6 py-4 rounded-xl text-sm font-semibold">Book Consultation <ArrowRight size={16} /></a>
                <button onClick={() => setResult(null)} className="flex items-center justify-center gap-2 border border-white/10 text-white px-6 py-4 rounded-xl text-sm cursor-pointer hover:bg-white/5 transition-colors">Recalculate</button>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
