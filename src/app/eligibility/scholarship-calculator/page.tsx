"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Info, Award, DollarSign } from "lucide-react";

type Scholarship = {
  name: string;
  country: string;
  coverage: string;
  deadline: string;
  match: "high" | "medium" | "low";
};

export default function ScholarshipCalculatorPage() {
  const [education, setEducation] = useState("");
  const [gpa, setGpa] = useState("");
  const [destination, setDestination] = useState("");
  const [studyLevel, setStudyLevel] = useState("");
  const [field, setField] = useState("");
  const [financialNeed, setFinancialNeed] = useState("");
  const [extracurricular, setExtracurricular] = useState("");
  const [research, setResearch] = useState("");
  const [result, setResult] = useState<null | { scholarships: Scholarship[]; tips: string[]; estimatedSavings: string }>(null);

  const selectClasses = "w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white/60 focus:outline-none focus:border-[#c9a84c]/40 transition-colors appearance-none";
  const inputClasses = "w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors";

  const calculate = () => {
    const scholarships: Scholarship[] = [];
    const tips: string[] = [];
    const g = parseFloat(gpa);

    // UK Scholarships
    if (destination === "uk" || destination === "any") {
      if (g >= 3.5 || g >= 80) {
        scholarships.push({ name: "Chevening Scholarship", country: "UK", coverage: "Full tuition + living + flights", deadline: "November annually", match: "high" });
        scholarships.push({ name: "Commonwealth Scholarship", country: "UK", coverage: "Full tuition + stipend", deadline: "December annually", match: g >= 3.7 ? "high" : "medium" });
      }
      scholarships.push({ name: "GREAT Scholarships", country: "UK", coverage: "£10,000 tuition reduction", deadline: "Varies by university", match: g >= 3.0 ? "medium" : "low" });
      if (studyLevel === "masters") {
        scholarships.push({ name: "University-specific Merit Awards", country: "UK", coverage: "£2,000 - £5,000 discount", deadline: "Rolling", match: "medium" });
      }
    }

    // USA Scholarships
    if (destination === "usa" || destination === "any") {
      if (g >= 3.5 || g >= 80) {
        scholarships.push({ name: "Fulbright Scholarship", country: "USA", coverage: "Full tuition + living + travel", deadline: "February annually", match: "high" });
      }
      if (studyLevel === "masters" || studyLevel === "phd") {
        scholarships.push({ name: "Graduate Assistantships (TA/RA)", country: "USA", coverage: "Tuition waiver + monthly stipend", deadline: "With application", match: research === "yes" ? "high" : "medium" });
      }
      scholarships.push({ name: "University Merit Scholarships", country: "USA", coverage: "$5,000 - $20,000/year", deadline: "With application", match: g >= 3.3 ? "high" : "medium" });
    }

    // Canada Scholarships
    if (destination === "canada" || destination === "any") {
      scholarships.push({ name: "Vanier Canada Graduate Scholarship", country: "Canada", coverage: "$50,000/year for 3 years", deadline: "November annually", match: studyLevel === "phd" ? "high" : "low" });
      scholarships.push({ name: "University Entrance Scholarships", country: "Canada", coverage: "CAD $2,000 - $10,000", deadline: "Rolling", match: g >= 3.3 ? "medium" : "low" });
    }

    // Australia Scholarships
    if (destination === "australia" || destination === "any") {
      scholarships.push({ name: "Australia Awards Scholarship", country: "Australia", coverage: "Full tuition + living + travel", deadline: "April annually", match: g >= 3.0 ? "medium" : "low" });
      scholarships.push({ name: "Destination Australia Scholarship", country: "Australia", coverage: "AUD $15,000/year", deadline: "Varies", match: "medium" });
    }

    // Turkey Scholarships
    if (destination === "turkey" || destination === "any") {
      scholarships.push({ name: "Türkiye Burslari (Turkish Govt)", country: "Türkiye", coverage: "Full tuition + accommodation + stipend + flights", deadline: "January - February", match: g >= 2.8 ? "high" : "medium" });
    }

    // Germany
    if (destination === "germany" || destination === "any") {
      scholarships.push({ name: "DAAD Scholarships", country: "Germany", coverage: "€934/month + tuition", deadline: "October annually", match: g >= 3.0 ? "high" : "medium" });
      tips.push("German public universities charge no tuition! Only a semester fee of €150-€350.");
    }

    // Pakistan-specific
    if (g >= 3.0 || g >= 70) {
      scholarships.push({ name: "HEC Overseas Scholarships", country: "Multiple", coverage: "Full tuition + stipend", deadline: "Varies by program", match: studyLevel === "phd" ? "high" : "medium" });
    }

    // Tips based on profile
    if (extracurricular === "strong") tips.push("Your strong extracurricular profile is a major advantage for competitive scholarships like Chevening and Fulbright.");
    if (research === "yes") tips.push("Research experience significantly boosts your chances for graduate assistantships and funded PhD positions.");
    if (financialNeed === "high") tips.push("Apply to need-based scholarships and mention financial circumstances in your applications.");
    if (tips.length === 0) tips.push("Apply early and to multiple scholarships. Many students miss opportunities by only targeting one program.");

    // Estimated savings
    let savings = "$10,000 - $25,000";
    if (scholarships.some((s) => s.match === "high" && s.coverage.includes("Full"))) savings = "$30,000 - $80,000+";
    else if (scholarships.filter((s) => s.match === "high").length >= 2) savings = "$20,000 - $50,000";

    setResult({ scholarships, tips, estimatedSavings: savings });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero4.png" alt="Scholarship Finder" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/95 via-[#0a0e1a]/80 to-[#0a0e1a]/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 bg-[#c9a84c] rounded-md px-4 py-1.5 mb-4">
            <span className="text-[#0a0e1a] text-xs font-bold tracking-wider uppercase">Scholarship Finder</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-3 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Find <span className="text-[#c9a84c]">Scholarships</span> You Qualify For
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 text-white text-lg max-w-2xl mx-auto font-light">
            Discover scholarships matched to your profile with our database covering government, university, and private scholarships across 13+ countries
          </motion.p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {!result ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/10 flex items-center justify-center">
                  <Award size={24} className="text-[#c9a84c]" />
                </div>
                <div>
                  <h2 className="text-white font-bold text-xl">Universal Scholarship Finder</h2>
                  <p className="text-white/40 text-sm">Match scholarships to your academic profile</p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Highest Education *</label>
                  <select value={education} onChange={(e) => setEducation(e.target.value)} className={selectClasses}>
                    <option value="">Select</option>
                    <option value="intermediate">Intermediate / A-Levels</option>
                    <option value="bachelors">Bachelor&apos;s Degree</option>
                    <option value="masters">Master&apos;s Degree</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">GPA (out of 4.0) or Percentage *</label>
                  <input type="text" value={gpa} onChange={(e) => setGpa(e.target.value)} className={inputClasses} placeholder="e.g. 3.5 or 80" />
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Preferred Destination *</label>
                  <select value={destination} onChange={(e) => setDestination(e.target.value)} className={selectClasses}>
                    <option value="">Select Country</option>
                    <option value="uk">United Kingdom</option>
                    <option value="usa">United States</option>
                    <option value="canada">Canada</option>
                    <option value="australia">Australia</option>
                    <option value="germany">Germany</option>
                    <option value="turkey">Türkiye</option>
                    <option value="any">All Countries</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Study Level *</label>
                  <select value={studyLevel} onChange={(e) => setStudyLevel(e.target.value)} className={selectClasses}>
                    <option value="">Select</option>
                    <option value="bachelors">Bachelor&apos;s</option>
                    <option value="masters">Master&apos;s</option>
                    <option value="phd">PhD</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Field of Study</label>
                  <select value={field} onChange={(e) => setField(e.target.value)} className={selectClasses}>
                    <option value="">Select</option>
                    <option value="stem">STEM</option>
                    <option value="business">Business</option>
                    <option value="arts">Arts & Humanities</option>
                    <option value="health">Health Sciences</option>
                    <option value="social">Social Sciences</option>
                    <option value="law">Law</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Financial Need</label>
                  <select value={financialNeed} onChange={(e) => setFinancialNeed(e.target.value)} className={selectClasses}>
                    <option value="">Select</option>
                    <option value="high">High — Need full funding</option>
                    <option value="medium">Medium — Need partial support</option>
                    <option value="low">Low — Can self-fund most costs</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Extracurricular Activities</label>
                  <select value={extracurricular} onChange={(e) => setExtracurricular(e.target.value)} className={selectClasses}>
                    <option value="">Select</option>
                    <option value="strong">Strong (Leadership, Awards, Community Work)</option>
                    <option value="moderate">Moderate</option>
                    <option value="minimal">Minimal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider font-medium">Research / Publication Experience</label>
                  <select value={research} onChange={(e) => setResearch(e.target.value)} className={selectClasses}>
                    <option value="">Select</option>
                    <option value="yes">Yes — Published research or thesis</option>
                    <option value="some">Some — Ongoing or unpublished</option>
                    <option value="no">No research experience</option>
                  </select>
                </div>

                <button onClick={calculate} className="w-full bg-[#c9a84c] hover:bg-[#d4b85e] text-[#0a0e1a] py-4 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer">
                  Find My Scholarships
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
              {/* Summary */}
              <div className="p-8 rounded-3xl border border-[#c9a84c]/20 bg-[#c9a84c]/5 text-center">
                <Award size={40} className="text-[#c9a84c] mx-auto mb-4" />
                <h2 className="text-white font-bold text-2xl mb-2">Scholarships Found: {result.scholarships.length}</h2>
                <p className="text-white/50 mb-4">Estimated potential savings</p>
                <div className="inline-flex items-center gap-2 bg-[#c9a84c]/20 border border-[#c9a84c]/30 rounded-full px-6 py-3">
                  <DollarSign size={18} className="text-[#c9a84c]" />
                  <span className="text-[#c9a84c] font-bold text-xl">{result.estimatedSavings}</span>
                </div>
              </div>

              {/* Scholarships List */}
              <div className="space-y-3">
                {result.scholarships.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#c9a84c]/20 transition-all"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-white font-semibold text-sm">{s.name}</h3>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                            s.match === "high" ? "bg-green-500/10 text-green-400 border border-green-500/20" :
                            s.match === "medium" ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20" :
                            "bg-white/5 text-white/40 border border-white/10"
                          }`}>
                            {s.match === "high" ? "High Match" : s.match === "medium" ? "Medium Match" : "Low Match"}
                          </span>
                        </div>
                        <p className="text-white/40 text-xs mb-2">{s.country}</p>
                        <div className="flex flex-wrap gap-3 text-xs">
                          <span className="text-[#c9a84c]">{s.coverage}</span>
                          <span className="text-white/30">Deadline: {s.deadline}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Tips */}
              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <h3 className="text-white font-semibold mb-4">Application Tips</h3>
                <ul className="space-y-2">
                  {result.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Info size={14} className="text-[#c9a84c] mt-0.5 flex-shrink-0" />
                      <span className="text-white/60 text-sm">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a href="https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20need%20scholarship%20help" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#c9a84c] text-[#0a0e1a] px-6 py-4 rounded-xl text-sm font-semibold">
                  Get Scholarship Help <ArrowRight size={16} />
                </a>
                <button onClick={() => setResult(null)} className="flex items-center justify-center gap-2 border border-white/10 text-white px-6 py-4 rounded-xl text-sm cursor-pointer hover:bg-white/5 transition-colors">
                  Search Again
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
