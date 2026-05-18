"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Info } from "lucide-react";

export default function USACalculatorPage() {
  const [education, setEducation] = useState("");
  const [gpa, setGpa] = useState("");
  const [testType, setTestType] = useState("");
  const [testScore, setTestScore] = useState("");
  const [satGre, setSatGre] = useState("");
  const [studyLevel, setStudyLevel] = useState("");
  const [field, setField] = useState("");
  const [funding, setFunding] = useState("");
  const [extracurricular, setExtracurricular] = useState("");
  const [result, setResult] = useState<null | { score: number; band: string; universities: string[]; tips: string[]; visaInfo: string[] }>(null);

  const selectClasses = "w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white/60 focus:outline-none focus:border-[#c9a84c]/40 transition-colors appearance-none";
  const inputClasses = "w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors";

  const calculate = () => {
    let score = 0;
    const tips: string[] = [];
    const universities: string[] = [];
    const visaInfo: string[] = [];

    // Education
    if (education === "bachelors") score += 20;
    else if (education === "masters") score += 25;
    else if (education === "intermediate") score += 12;
    else score += 6;

    // GPA / Grades
    const g = parseFloat(gpa);
    if (g >= 3.7 || g >= 85) { score += 20; universities.push("Ivy League Universities (Harvard, MIT, Stanford)", "Top 50 US Universities"); }
    else if (g >= 3.3 || g >= 75) { score += 16; universities.push("University of Illinois", "Penn State University", "University of Michigan"); }
    else if (g >= 3.0 || g >= 65) { score += 12; universities.push("Arizona State University", "University of Central Florida", "George Mason University"); }
    else if (g >= 2.5 || g >= 55) { score += 8; universities.push("University of Bridgeport", "Wichita State University"); tips.push("Consider pathway programs to improve your chances at competitive universities."); }
    else { score += 4; tips.push("A strong GPA is crucial for US admissions. Consider pathway or foundation programs."); }

    // English Test
    const ts = parseFloat(testScore);
    if (testType === "toefl") {
      if (ts >= 100) score += 20;
      else if (ts >= 80) score += 15;
      else if (ts >= 60) { score += 10; tips.push("Most US universities require TOEFL 80+. Consider improving your score."); }
      else score += 5;
    } else if (testType === "ielts") {
      if (ts >= 7.0) score += 20;
      else if (ts >= 6.5) score += 15;
      else if (ts >= 6.0) score += 10;
      else { score += 5; tips.push("Aim for IELTS 6.5+ for US universities."); }
    } else if (testType === "duolingo") {
      if (ts >= 120) score += 18;
      else if (ts >= 105) score += 14;
      else score += 8;
    } else {
      score += 3;
      tips.push("You'll need an English proficiency test (TOEFL/IELTS/Duolingo) for US admission.");
    }

    // SAT/GRE
    if (satGre) {
      const sg = parseInt(satGre);
      if (studyLevel === "bachelors" && sg >= 1200) score += 10;
      else if (studyLevel === "bachelors" && sg >= 1000) score += 7;
      else if (studyLevel === "masters" && sg >= 310) score += 10;
      else if (studyLevel === "masters" && sg >= 290) score += 7;
      else score += 4;
    }

    // Extracurriculars
    if (extracurricular === "strong") { score += 8; tips.push("Strong extracurriculars significantly boost US applications!"); }
    else if (extracurricular === "moderate") score += 5;
    else if (extracurricular === "minimal") { score += 2; tips.push("US universities value well-rounded applicants. Highlight any volunteer work, internships, or leadership roles."); }

    // Funding
    if (funding === "self") { score += 7; visaInfo.push("Self-funded students need to show proof of funds via I-20 form and bank statements."); }
    else if (funding === "scholarship") { score += 5; tips.push("Explore Fulbright, HEC, and university-specific assistantships."); }
    else if (funding === "loan") { score += 6; visaInfo.push("Education loans from Pakistani banks can be shown as proof of funding."); }

    score = Math.min(score, 100);

    let band = "Needs Improvement";
    if (score >= 80) band = "Excellent Match";
    else if (score >= 65) band = "Strong Candidate";
    else if (score >= 50) band = "Good Potential";
    else if (score >= 35) band = "Fair";

    visaInfo.push("F-1 Student Visa requires valid I-20, proof of funds, and strong ties to home country.");
    visaInfo.push("OPT (Optional Practical Training) allows 1-3 years of work after graduation.");

    if (tips.length === 0) tips.push("Excellent profile! You're a strong candidate for top US universities.");

    setResult({ score, band, universities, tips, visaInfo });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero1.png" alt="Study in USA" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/95 via-[#0a0e1a]/80 to-[#0a0e1a]/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 bg-[#c9a84c] rounded-md px-4 py-1.5 mb-4">
            <span className="text-[#0a0e1a] text-xs font-bold tracking-wider uppercase">USA Eligibility Calculator</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-3 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Can You Study in the <span className="text-[#c9a84c]">USA</span>?
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 text-white text-lg max-w-2xl mx-auto font-light">
            Check your eligibility for American universities and get personalized recommendations, visa information, and scholarship tips
          </motion.p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {!result ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
              <div className="flex items-center gap-3 mb-8">
                <span className="text-4xl">🇺🇸</span>
                <div>
                  <h2 className="text-white font-bold text-xl">USA University Eligibility Check</h2>
                  <p className="text-white/40 text-sm">Complete assessment for US admissions</p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Highest Qualification *</label>
                  <select value={education} onChange={(e) => setEducation(e.target.value)} className={selectClasses}>
                    <option value="">Select Qualification</option>
                    <option value="matric">Matric / O-Levels</option>
                    <option value="intermediate">FSc / Intermediate / A-Levels</option>
                    <option value="bachelors">Bachelor&apos;s Degree</option>
                    <option value="masters">Master&apos;s Degree</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">GPA (out of 4.0) or Percentage *</label>
                  <input type="text" value={gpa} onChange={(e) => setGpa(e.target.value)} className={inputClasses} placeholder="e.g. 3.5 or 75" />
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Study Level in USA *</label>
                  <select value={studyLevel} onChange={(e) => setStudyLevel(e.target.value)} className={selectClasses}>
                    <option value="">Select Level</option>
                    <option value="bachelors">Bachelor&apos;s (Undergraduate)</option>
                    <option value="masters">Master&apos;s (Graduate)</option>
                    <option value="phd">PhD / Research</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">English Proficiency Test *</label>
                  <select value={testType} onChange={(e) => setTestType(e.target.value)} className={selectClasses}>
                    <option value="">Select Test</option>
                    <option value="toefl">TOEFL iBT</option>
                    <option value="ielts">IELTS Academic</option>
                    <option value="duolingo">Duolingo English Test</option>
                    <option value="none">Not Taken Yet</option>
                  </select>
                </div>

                {testType && testType !== "none" && (
                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Test Score *</label>
                    <input type="text" value={testScore} onChange={(e) => setTestScore(e.target.value)} className={inputClasses} placeholder={testType === "toefl" ? "e.g. 90" : testType === "ielts" ? "e.g. 6.5" : "e.g. 115"} />
                  </div>
                )}

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">{studyLevel === "bachelors" ? "SAT Score (optional)" : "GRE Score (optional)"}</label>
                  <input type="text" value={satGre} onChange={(e) => setSatGre(e.target.value)} className={inputClasses} placeholder={studyLevel === "bachelors" ? "e.g. 1200" : "e.g. 310"} />
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Field of Study</label>
                  <select value={field} onChange={(e) => setField(e.target.value)} className={selectClasses}>
                    <option value="">Select Field</option>
                    <option value="stem">STEM (Science, Tech, Engineering, Math)</option>
                    <option value="business">Business & MBA</option>
                    <option value="cs">Computer Science</option>
                    <option value="health">Health Sciences</option>
                    <option value="arts">Arts & Humanities</option>
                    <option value="social">Social Sciences</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Extracurricular Activities</label>
                  <select value={extracurricular} onChange={(e) => setExtracurricular(e.target.value)} className={selectClasses}>
                    <option value="">Select Level</option>
                    <option value="strong">Strong (Leadership, Awards, Research)</option>
                    <option value="moderate">Moderate (Clubs, Volunteering)</option>
                    <option value="minimal">Minimal / None</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Funding Source *</label>
                  <select value={funding} onChange={(e) => setFunding(e.target.value)} className={selectClasses}>
                    <option value="">Select Source</option>
                    <option value="self">Self-Funded / Family</option>
                    <option value="scholarship">Scholarship / Assistantship</option>
                    <option value="loan">Education Loan</option>
                    <option value="sponsor">Sponsor</option>
                  </select>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-[#c9a84c]/5 border border-[#c9a84c]/10">
                  <Info size={16} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                  <p className="text-white/50 text-xs leading-relaxed">
                    US universities use a holistic admissions approach. Grades, test scores, essays, recommendations, and extracurriculars all matter. STEM students can get up to 3 years of OPT work authorization.
                  </p>
                </div>

                <button onClick={calculate} className="w-full bg-[#c9a84c] hover:bg-[#d4b85e] text-[#0a0e1a] py-4 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer">
                  Calculate My USA Eligibility
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
              <div className="p-8 rounded-3xl border border-[#c9a84c]/20 bg-[#c9a84c]/5 text-center">
                <span className="text-4xl mb-4 block">🇺🇸</span>
                <h2 className="text-white font-bold text-2xl mb-2">USA Eligibility Score</h2>
                <div className="relative w-32 h-32 mx-auto my-6">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                    <motion.circle cx="60" cy="60" r="52" fill="none" stroke="#c9a84c" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 52}`} initial={{ strokeDashoffset: 2 * Math.PI * 52 }} animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - result.score / 100) }} transition={{ duration: 1.5 }} />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[#c9a84c] font-bold text-2xl">{result.score}%</span>
                    <span className="text-white/40 text-[10px]">{result.band}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <h3 className="text-white font-semibold mb-4">Recommended US Universities</h3>
                <div className="space-y-2">
                  {result.universities.map((uni, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02]">
                      <CheckCircle size={14} className="text-[#c9a84c]" />
                      <span className="text-white/60 text-sm">{uni}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <h3 className="text-white font-semibold mb-4">Visa & Immigration Info</h3>
                <ul className="space-y-2">
                  {result.visaInfo.map((info, i) => (
                    <li key={i} className="flex items-start gap-3"><Info size={14} className="text-[#c9a84c] mt-0.5 flex-shrink-0" /><span className="text-white/60 text-sm">{info}</span></li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <h3 className="text-white font-semibold mb-4">Expert Tips</h3>
                <ul className="space-y-2">
                  {result.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3"><CheckCircle size={14} className="text-[#c9a84c] mt-0.5 flex-shrink-0" /><span className="text-white/60 text-sm">{tip}</span></li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a href="https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20checked%20my%20USA%20eligibility" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#c9a84c] text-[#0a0e1a] px-6 py-4 rounded-xl text-sm font-semibold">Book Consultation <ArrowRight size={16} /></a>
                <button onClick={() => setResult(null)} className="flex items-center justify-center gap-2 border border-white/10 text-white px-6 py-4 rounded-xl text-sm cursor-pointer hover:bg-white/5 transition-colors">Recalculate</button>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
