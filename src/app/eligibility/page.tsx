"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { ArrowRight, ArrowLeft, CheckCircle, GraduationCap, Globe, Calculator, FileText, Info } from "lucide-react";
import Link from "next/link";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: string;
  city: string;
  education: string;
  percentage: string;
  englishTest: string;
  englishScore: string;
  destination: string;
  studyLevel: string;
  intake: string;
  funding: string;
  workExperience: string;
  message: string;
};

const initialFormData: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  age: "",
  city: "",
  education: "",
  percentage: "",
  englishTest: "",
  englishScore: "",
  destination: "",
  studyLevel: "",
  intake: "",
  funding: "",
  workExperience: "",
  message: "",
};

export default function EligibilityPage() {
  const [activeTab, setActiveTab] = useState<"form" | "uk" | "usa" | "scholarship">("form");
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [eligibilityResult, setEligibilityResult] = useState<null | { score: number; level: string; tips: string[] }>(null);

  const totalSteps = 4;

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const calculateEligibility = () => {
    let score = 0;
    const tips: string[] = [];

    // Education scoring
    if (formData.education === "bachelors") score += 25;
    else if (formData.education === "masters") score += 30;
    else if (formData.education === "intermediate") score += 15;
    else if (formData.education === "matric") score += 8;

    // Percentage scoring
    const pct = parseInt(formData.percentage);
    if (pct >= 80) score += 25;
    else if (pct >= 70) score += 20;
    else if (pct >= 60) score += 15;
    else if (pct >= 50) score += 10;
    else { score += 5; tips.push("Higher grades significantly improve your admission chances."); }

    // English test scoring
    if (formData.englishTest === "ielts") {
      const ielts = parseFloat(formData.englishScore);
      if (ielts >= 7.0) score += 25;
      else if (ielts >= 6.5) score += 20;
      else if (ielts >= 6.0) score += 15;
      else if (ielts >= 5.5) score += 10;
      else { score += 5; tips.push("Most universities require minimum IELTS 6.0. Consider our IELTS preparation classes."); }
    } else if (formData.englishTest === "pte") {
      const pte = parseInt(formData.englishScore);
      if (pte >= 65) score += 25;
      else if (pte >= 58) score += 20;
      else if (pte >= 50) score += 15;
      else { score += 10; tips.push("Aim for PTE 58+ for most international universities."); }
    } else if (formData.englishTest === "none") {
      score += 5;
      tips.push("You'll need an English proficiency test (IELTS/PTE) for most destinations. We offer preparation classes!");
    } else {
      score += 12;
    }

    // Funding scoring
    if (formData.funding === "self") score += 15;
    else if (formData.funding === "scholarship") score += 10;
    else if (formData.funding === "loan") score += 12;
    else if (formData.funding === "sponsor") score += 13;

    // Work experience bonus
    if (formData.workExperience === "3+") score += 5;
    else if (formData.workExperience === "1-3") score += 3;

    // Destination-specific tips
    if (formData.destination === "usa" && pct < 70) {
      tips.push("US universities are highly competitive. Strong extracurriculars and test scores can compensate.");
    }
    if (formData.destination === "uk" && formData.studyLevel === "masters" && pct >= 60) {
      tips.push("UK 1-year Master's programs are excellent for your profile!");
    }
    if (formData.destination === "germany") {
      tips.push("Germany offers tuition-free education at public universities — a great option for budget-conscious students.");
    }
    if (formData.destination === "turkey") {
      tips.push("Türkiye Burslari scholarship covers tuition, accommodation, and monthly stipend!");
    }

    score = Math.min(score, 100);

    let level = "Needs Improvement";
    if (score >= 80) level = "Excellent";
    else if (score >= 65) level = "Strong";
    else if (score >= 50) level = "Good";
    else if (score >= 35) level = "Fair";

    if (tips.length === 0) {
      tips.push("Your profile looks strong! Book a free consultation to explore the best options.");
    }

    setEligibilityResult({ score, level, tips });
    setSubmitted(true);

    // Send email notification
    fetch("/api/eligibility", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        education: formData.education,
        grades: formData.percentage,
        englishTest: formData.englishTest,
        englishScore: formData.englishScore,
        destination: formData.destination,
        studyLevel: formData.studyLevel,
        field: "",
        funding: formData.funding,
        startDate: formData.intake,
        eligibilityScore: score,
        eligibilityBand: level,
      }),
    }).catch(() => {});
  };

  const inputClasses = "w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors";
  const labelClasses = "block text-white text-xs mb-2 uppercase tracking-wider font-medium";
  const selectClasses = "w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white/60 focus:outline-none focus:border-[#c9a84c]/40 transition-colors appearance-none";

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero3.png" alt="Study Abroad Eligibility" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/95 via-[#0a0e1a]/80 to-[#0a0e1a]/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#c9a84c] text-sm font-medium tracking-wider uppercase">
            Free Assessment
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-3 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Check Your <span className="text-[#c9a84c]">Eligibility</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 text-white text-lg max-w-2xl mx-auto font-light">
            Find out if you qualify for admission at top international universities and complete the form below for an instant eligibility assessment
          </motion.p>
        </div>
      </section>

      {/* Tabs */}
      <section className="relative z-10 py-6 bg-[#0d1526]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: <FileText size={18} />, label: "Eligibility Form", desc: "Complete assessment", tab: "form" as const },
              { icon: <Calculator size={18} />, label: "UK Calculator", desc: "UK specific check", tab: "uk" as const },
              { icon: <Calculator size={18} />, label: "USA Calculator", desc: "USA specific check", tab: "usa" as const },
              { icon: <GraduationCap size={18} />, label: "Scholarship Finder", desc: "Find scholarships", tab: "scholarship" as const },
            ].map((item, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(item.tab)}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 cursor-pointer text-left ${
                  activeTab === item.tab
                    ? "border-[#c9a84c]/30 bg-[#c9a84c]/10"
                    : "border-white/5 bg-white/[0.02] hover:border-[#c9a84c]/20"
                }`}
              >
                <div className="w-9 h-9 rounded-lg bg-[#c9a84c]/20 flex items-center justify-center text-[#c9a84c] flex-shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-white text-sm font-medium truncate">{item.label}</p>
                  <p className="text-white/60 text-xs truncate">{item.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Area */}
      <section id="form" className="py-12 bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* UK Calculator Tab */}
          {activeTab === "uk" && <UKCalculatorInline />}

          {/* USA Calculator Tab */}
          {activeTab === "usa" && <USACalculatorInline />}

          {/* Scholarship Tab */}
          {activeTab === "scholarship" && (
            <div className="text-center py-8">
              <GraduationCap size={48} className="text-[#c9a84c] mx-auto mb-4" />
              <h2 className="text-white font-bold text-2xl mb-3">Scholarship Finder</h2>
              <p className="text-white/80 mb-6">Find scholarships matched to your academic profile</p>
              <Link href="/eligibility/scholarship-calculator" className="inline-flex items-center gap-2 bg-[#c9a84c] text-[#0a0e1a] px-6 py-3 rounded-full text-sm font-semibold">
                Open Scholarship Finder <ArrowRight size={16} />
              </Link>
            </div>
          )}

          {/* Eligibility Form Tab */}
          {activeTab === "form" && !submitted && (
            <AnimatedSection>
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/70 text-xs uppercase tracking-wider">Step {step} of {totalSteps}</span>
                  <span className="text-[#c9a84c] text-xs font-medium">{Math.round((step / totalSteps) * 100)}% Complete</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#c9a84c] to-[#d4b85e] rounded-full"
                    animate={{ width: `${(step / totalSteps) * 100}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <div className="flex justify-between mt-3">
                  {["Personal Info", "Education", "Study Plans", "Additional"].map((label, i) => (
                    <span key={label} className={`text-[10px] uppercase tracking-wider ${step > i ? "text-[#c9a84c]" : "text-white/20"}`}>
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Form Card */}
              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                      <h3 className="text-white font-semibold text-lg mb-3">Personal Information</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className={labelClasses}>First Name *</label>
                          <input type="text" value={formData.firstName} onChange={(e) => updateField("firstName", e.target.value)} className={inputClasses} placeholder="Muhammad" required />
                        </div>
                        <div>
                          <label className={labelClasses}>Last Name *</label>
                          <input type="text" value={formData.lastName} onChange={(e) => updateField("lastName", e.target.value)} className={inputClasses} placeholder="Khan" required />
                        </div>
                      </div>
                      <div>
                        <label className={labelClasses}>Email Address *</label>
                        <input type="email" value={formData.email} onChange={(e) => updateField("email", e.target.value)} className={inputClasses} placeholder="your@email.com" required />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className={labelClasses}>Phone Number *</label>
                          <input type="tel" value={formData.phone} onChange={(e) => updateField("phone", e.target.value)} className={inputClasses} placeholder="+92 300 1234567" required />
                        </div>
                        <div>
                          <label className={labelClasses}>Age</label>
                          <input type="number" value={formData.age} onChange={(e) => updateField("age", e.target.value)} className={inputClasses} placeholder="22" />
                        </div>
                      </div>
                      <div>
                        <label className={labelClasses}>City</label>
                        <input type="text" value={formData.city} onChange={(e) => updateField("city", e.target.value)} className={inputClasses} placeholder="Mardan" />
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                      <h3 className="text-white font-semibold text-lg mb-3">Education Background</h3>
                      <div>
                        <label className={labelClasses}>Highest Education Level *</label>
                        <select value={formData.education} onChange={(e) => updateField("education", e.target.value)} className={selectClasses}>
                          <option value="">Select Education Level</option>
                          <option value="matric">Matric / O-Levels</option>
                          <option value="intermediate">Intermediate / A-Levels</option>
                          <option value="bachelors">Bachelor&apos;s Degree</option>
                          <option value="masters">Master&apos;s Degree</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClasses}>Percentage / CGPA *</label>
                        <input type="text" value={formData.percentage} onChange={(e) => updateField("percentage", e.target.value)} className={inputClasses} placeholder="e.g. 75 or 3.5" />
                      </div>
                      <div>
                        <label className={labelClasses}>English Proficiency Test</label>
                        <select value={formData.englishTest} onChange={(e) => updateField("englishTest", e.target.value)} className={selectClasses}>
                          <option value="">Select Test</option>
                          <option value="ielts">IELTS</option>
                          <option value="pte">PTE Academic</option>
                          <option value="toefl">TOEFL</option>
                          <option value="duolingo">Duolingo English Test</option>
                          <option value="none">Not taken yet</option>
                        </select>
                      </div>
                      {formData.englishTest && formData.englishTest !== "none" && (
                        <div>
                          <label className={labelClasses}>Test Score</label>
                          <input type="text" value={formData.englishScore} onChange={(e) => updateField("englishScore", e.target.value)} className={inputClasses} placeholder={formData.englishTest === "ielts" ? "e.g. 6.5" : "e.g. 60"} />
                        </div>
                      )}
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                      <h3 className="text-white font-semibold text-lg mb-3">Study Plans</h3>
                      <div>
                        <label className={labelClasses}>Preferred Destination *</label>
                        <select value={formData.destination} onChange={(e) => updateField("destination", e.target.value)} className={selectClasses}>
                          <option value="">Select Country</option>
                          <option value="uk">United Kingdom</option>
                          <option value="usa">United States</option>
                          <option value="canada">Canada</option>
                          <option value="australia">Australia</option>
                          <option value="germany">Germany</option>
                          <option value="turkey">Türkiye</option>
                          <option value="uae">UAE</option>
                          <option value="ireland">Ireland</option>
                          <option value="france">France</option>
                          <option value="other">Other / Not Sure</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClasses}>Study Level *</label>
                        <select value={formData.studyLevel} onChange={(e) => updateField("studyLevel", e.target.value)} className={selectClasses}>
                          <option value="">Select Level</option>
                          <option value="foundation">Foundation / Pathway</option>
                          <option value="bachelors">Bachelor&apos;s Degree</option>
                          <option value="masters">Master&apos;s Degree</option>
                          <option value="phd">PhD / Doctorate</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClasses}>Preferred Intake</label>
                        <select value={formData.intake} onChange={(e) => updateField("intake", e.target.value)} className={selectClasses}>
                          <option value="">Select Intake</option>
                          <option value="jan2026">January 2026</option>
                          <option value="sep2026">September 2026</option>
                          <option value="jan2027">January 2027</option>
                          <option value="notsure">Not Sure</option>
                        </select>
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                      <h3 className="text-white font-semibold text-lg mb-3">Additional Details</h3>
                      <div>
                        <label className={labelClasses}>How Will You Fund Your Studies? *</label>
                        <select value={formData.funding} onChange={(e) => updateField("funding", e.target.value)} className={selectClasses}>
                          <option value="">Select Funding Source</option>
                          <option value="self">Self-Funded / Family</option>
                          <option value="scholarship">Scholarship</option>
                          <option value="loan">Education Loan</option>
                          <option value="sponsor">Sponsor</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClasses}>Work Experience</label>
                        <select value={formData.workExperience} onChange={(e) => updateField("workExperience", e.target.value)} className={selectClasses}>
                          <option value="">Select Experience</option>
                          <option value="none">No Experience</option>
                          <option value="less1">Less than 1 Year</option>
                          <option value="1-3">1 - 3 Years</option>
                          <option value="3+">3+ Years</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClasses}>Any Additional Information</label>
                        <textarea rows={4} value={formData.message} onChange={(e) => updateField("message", e.target.value)} className={`${inputClasses} resize-none`} placeholder="Tell us about your study abroad goals, any specific universities or programs you're interested in..." />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                  {step > 1 ? (
                    <button onClick={prevStep} className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors cursor-pointer">
                      <ArrowLeft size={16} /> Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < totalSteps ? (
                    <button onClick={nextStep} className="flex items-center gap-2 bg-[#c9a84c] hover:bg-[#d4b85e] text-[#0a0e1a] px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer">
                      Continue <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button onClick={calculateEligibility} className="flex items-center gap-2 bg-[#c9a84c] hover:bg-[#d4b85e] text-[#0a0e1a] px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer">
                      Check Eligibility <CheckCircle size={16} />
                    </button>
                  )}
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Results */}
          {activeTab === "form" && submitted && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
              {eligibilityResult && (
                <>
                  {/* Score Card */}
                  <div className="p-8 rounded-3xl border border-[#c9a84c]/20 bg-gradient-to-br from-[#c9a84c]/5 to-transparent text-center">
                    <h2 className="text-white font-bold text-2xl mb-6">Your Eligibility Assessment</h2>

                    {/* Score Circle */}
                    <div className="relative w-40 h-40 mx-auto mb-6">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                        <motion.circle
                          cx="60" cy="60" r="52" fill="none" stroke="#c9a84c" strokeWidth="8" strokeLinecap="round"
                          strokeDasharray={`${2 * Math.PI * 52}`}
                          initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                          animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - eligibilityResult.score / 100) }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-[#c9a84c] font-bold text-3xl">{eligibilityResult.score}%</span>
                        <span className="text-white/40 text-xs">{eligibilityResult.level}</span>
                      </div>
                    </div>

                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                      eligibilityResult.score >= 65 ? "bg-green-500/10 text-green-400 border border-green-500/20" :
                      eligibilityResult.score >= 50 ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20" :
                      "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                    }`}>
                      <CheckCircle size={14} />
                      {eligibilityResult.score >= 65 ? "Strong candidate — high chances of admission!" :
                       eligibilityResult.score >= 50 ? "Good potential — with the right guidance, success is achievable." :
                       "Improvement needed — our counselors can help build a stronger profile."}
                    </div>
                  </div>

                  {/* Tips */}
                  <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                    <h3 className="text-white font-semibold text-lg mb-4">Personalized Recommendations</h3>
                    <ul className="space-y-3">
                      {eligibilityResult.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-[#c9a84c]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-[#c9a84c] text-[10px] font-bold">{i + 1}</span>
                          </div>
                          <span className="text-white/60 text-sm">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTAs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <a href="https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20checked%20my%20eligibility" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#c9a84c] hover:bg-[#d4b85e] text-[#0a0e1a] px-6 py-4 rounded-xl text-sm font-semibold transition-all duration-300">
                      Book Free Consultation <ArrowRight size={16} />
                    </a>
                    <button onClick={() => { setSubmitted(false); setStep(1); setFormData(initialFormData); setEligibilityResult(null); }} className="flex items-center justify-center gap-2 border border-white/10 text-white px-6 py-4 rounded-xl text-sm font-medium hover:bg-white/5 transition-all duration-300 cursor-pointer">
                      Retake Assessment
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}

/* ===== UK Calculator Inline Component ===== */
function UKCalculatorInline() {
  const [education, setEducation] = useState("");
  const [grades, setGrades] = useState("");
  const [ielts, setIelts] = useState("");
  const [studyLevel, setStudyLevel] = useState("");
  const [field, setField] = useState("");
  const [funding, setFunding] = useState("");
  const [result, setResult] = useState<null | { score: number; band: string; universities: string[]; tips: string[] }>(null);

  const selectClasses = "w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white/60 focus:outline-none focus:border-[#c9a84c]/40 transition-colors appearance-none";
  const inputClasses = "w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors";

  const calculate = () => {
    let score = 0;
    const tips: string[] = [];
    const universities: string[] = [];

    if (education === "bachelors" || education === "masters") score += 25;
    else if (education === "alevel") score += 20;
    else if (education === "intermediate") score += 15;
    else score += 8;

    const g = parseInt(grades);
    if (g >= 80) { score += 25; universities.push("Russell Group Universities", "University of Oxford (select programs)", "Imperial College London"); }
    else if (g >= 70) { score += 20; universities.push("University of Manchester", "University of Birmingham", "University of Leeds"); }
    else if (g >= 60) { score += 15; universities.push("Coventry University", "University of Greenwich", "De Montfort University"); }
    else if (g >= 50) { score += 10; universities.push("University of Bedfordshire", "University of Sunderland"); tips.push("Consider foundation programs to strengthen your profile"); }
    else { score += 5; tips.push("A foundation year program is recommended before direct entry"); }

    const ieltsScore = parseFloat(ielts);
    if (ieltsScore >= 7.0) score += 25;
    else if (ieltsScore >= 6.5) score += 20;
    else if (ieltsScore >= 6.0) score += 15;
    else if (ieltsScore >= 5.5) { score += 10; tips.push("IELTS 6.0+ is required for most UK universities"); }
    else { score += 5; tips.push("You need minimum IELTS 5.5 for UK student visa"); }

    if (studyLevel === "masters") score += 5;
    if (studyLevel === "phd") score += 8;

    if (funding === "self") score += 10;
    else if (funding === "scholarship") { score += 8; tips.push("Explore Chevening, Commonwealth, and university specific scholarships"); }
    else score += 6;

    score = Math.min(score, 100);
    let band = "Needs Improvement";
    if (score >= 80) band = "Excellent Match";
    else if (score >= 65) band = "Strong Candidate";
    else if (score >= 50) band = "Good Potential";
    else if (score >= 35) band = "Fair";

    if (tips.length === 0) tips.push("Your profile is strong for UK universities! Book a consultation to get started");
    if (universities.length === 0) universities.push("Contact us for personalized university recommendations");
    setResult({ score, band, universities, tips });
  };

  if (result) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
        <div className="p-8 rounded-2xl border border-[#c9a84c]/20 bg-[#c9a84c]/5 text-center">
          <img src="https://flagcdn.com/w80/gb.png" alt="UK" className="w-12 h-8 object-cover rounded mx-auto mb-4" />
          <h2 className="text-white font-bold text-2xl mb-2">UK Eligibility Score</h2>
          <div className="relative w-32 h-32 mx-auto my-6">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
              <motion.circle cx="60" cy="60" r="52" fill="none" stroke="#c9a84c" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 52}`} initial={{ strokeDashoffset: 2 * Math.PI * 52 }} animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - result.score / 100) }} transition={{ duration: 1.5 }} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[#c9a84c] font-bold text-2xl">{result.score}%</span>
              <span className="text-white/60 text-[10px]">{result.band}</span>
            </div>
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
          <h3 className="text-white font-semibold mb-4">Recommended UK Universities</h3>
          <div className="space-y-2">
            {result.universities.map((uni, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02]">
                <CheckCircle size={14} className="text-[#c9a84c]" />
                <span className="text-white/80 text-sm">{uni}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
          <h3 className="text-white font-semibold mb-4">Expert Tips</h3>
          <ul className="space-y-2">
            {result.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3"><Info size={14} className="text-[#c9a84c] mt-0.5 flex-shrink-0" /><span className="text-white/80 text-sm">{tip}</span></li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a href="https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20checked%20my%20UK%20eligibility" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#c9a84c] text-[#0a0e1a] px-6 py-4 rounded-xl text-sm font-semibold">Book Consultation <ArrowRight size={16} /></a>
          <button onClick={() => setResult(null)} className="flex items-center justify-center gap-2 border border-white/10 text-white px-6 py-4 rounded-xl text-sm cursor-pointer hover:bg-white/5 transition-colors">Recalculate</button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
      <div className="flex items-center gap-3 mb-6">
        <img src="https://flagcdn.com/w80/gb.png" alt="UK" className="w-10 h-7 object-cover rounded" />
        <div>
          <h2 className="text-white font-bold text-xl">UK University Eligibility Check</h2>
          <p className="text-white/60 text-sm">Answer these questions for instant results</p>
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">Your Highest Qualification *</label>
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
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">Overall Percentage / Marks *</label>
          <input type="number" value={grades} onChange={(e) => setGrades(e.target.value)} className={inputClasses} placeholder="e.g. 75" />
        </div>
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">IELTS Score (Overall Band) *</label>
          <input type="text" value={ielts} onChange={(e) => setIelts(e.target.value)} className={inputClasses} placeholder="e.g. 6.5" />
        </div>
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">Study Level in UK *</label>
          <select value={studyLevel} onChange={(e) => setStudyLevel(e.target.value)} className={selectClasses}>
            <option value="">Select Level</option>
            <option value="foundation">Foundation Year</option>
            <option value="bachelors">Bachelor&apos;s (Undergraduate)</option>
            <option value="masters">Master&apos;s (Postgraduate)</option>
            <option value="phd">PhD / Research</option>
          </select>
        </div>
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">Field of Study</label>
          <select value={field} onChange={(e) => setField(e.target.value)} className={selectClasses}>
            <option value="">Select Field</option>
            <option value="business">Business and Management</option>
            <option value="engineering">Engineering and Technology</option>
            <option value="cs">Computer Science and IT</option>
            <option value="health">Health and Medicine</option>
            <option value="law">Law</option>
            <option value="arts">Arts and Humanities</option>
          </select>
        </div>
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">Funding Source *</label>
          <select value={funding} onChange={(e) => setFunding(e.target.value)} className={selectClasses}>
            <option value="">Select Source</option>
            <option value="self">Self Funded / Family</option>
            <option value="scholarship">Scholarship</option>
            <option value="loan">Education Loan</option>
            <option value="sponsor">Sponsor</option>
          </select>
        </div>
        <button onClick={calculate} className="w-full bg-[#c9a84c] hover:bg-[#d4b85e] text-[#0a0e1a] py-4 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer">
          Calculate My UK Eligibility
        </button>
      </div>
    </motion.div>
  );
}

/* ===== USA Calculator Inline Component ===== */
function USACalculatorInline() {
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

    if (education === "bachelors") score += 20;
    else if (education === "masters") score += 25;
    else if (education === "intermediate") score += 12;
    else score += 6;

    const g = parseFloat(gpa);
    if (g >= 3.7 || g >= 85) { score += 20; universities.push("Ivy League Universities (Harvard, MIT, Stanford)", "Top 50 US Universities"); }
    else if (g >= 3.3 || g >= 75) { score += 16; universities.push("University of Illinois", "Penn State University", "University of Michigan"); }
    else if (g >= 3.0 || g >= 65) { score += 12; universities.push("Arizona State University", "University of Central Florida", "George Mason University"); }
    else if (g >= 2.5 || g >= 55) { score += 8; universities.push("University of Bridgeport", "Wichita State University"); tips.push("Consider pathway programs to improve your chances"); }
    else { score += 4; tips.push("A strong GPA is crucial for US admissions"); }

    const ts = parseFloat(testScore);
    if (testType === "toefl") {
      if (ts >= 100) score += 20;
      else if (ts >= 80) score += 15;
      else if (ts >= 60) { score += 10; tips.push("Most US universities require TOEFL 80+"); }
      else score += 5;
    } else if (testType === "ielts") {
      if (ts >= 7.0) score += 20;
      else if (ts >= 6.5) score += 15;
      else if (ts >= 6.0) score += 10;
      else { score += 5; tips.push("Aim for IELTS 6.5+ for US universities"); }
    } else if (testType === "duolingo") {
      if (ts >= 120) score += 18;
      else if (ts >= 105) score += 14;
      else score += 8;
    } else {
      score += 3;
      tips.push("You will need an English proficiency test (TOEFL/IELTS/Duolingo) for US admission");
    }

    if (satGre) {
      const sg = parseInt(satGre);
      if (studyLevel === "bachelors" && sg >= 1200) score += 10;
      else if (studyLevel === "bachelors" && sg >= 1000) score += 7;
      else if (studyLevel === "masters" && sg >= 310) score += 10;
      else if (studyLevel === "masters" && sg >= 290) score += 7;
      else score += 4;
    }

    if (extracurricular === "strong") { score += 8; }
    else if (extracurricular === "moderate") score += 5;
    else if (extracurricular === "minimal") { score += 2; tips.push("US universities value well rounded applicants with volunteer work, internships, or leadership roles"); }

    if (funding === "self") { score += 7; visaInfo.push("Self funded students need to show proof of funds via I-20 form and bank statements"); }
    else if (funding === "scholarship") { score += 5; tips.push("Explore Fulbright, HEC, and university specific assistantships"); }
    else if (funding === "loan") { score += 6; visaInfo.push("Education loans from Pakistani banks can be shown as proof of funding"); }

    score = Math.min(score, 100);
    let band = "Needs Improvement";
    if (score >= 80) band = "Excellent Match";
    else if (score >= 65) band = "Strong Candidate";
    else if (score >= 50) band = "Good Potential";
    else if (score >= 35) band = "Fair";

    visaInfo.push("F-1 Student Visa requires valid I-20, proof of funds, and strong ties to home country");
    visaInfo.push("OPT allows 1 to 3 years of work after graduation");
    if (tips.length === 0) tips.push("Excellent profile! You are a strong candidate for top US universities");
    setResult({ score, band, universities, tips, visaInfo });
  };

  if (result) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
        <div className="p-8 rounded-2xl border border-[#c9a84c]/20 bg-[#c9a84c]/5 text-center">
          <img src="https://flagcdn.com/w80/us.png" alt="USA" className="w-12 h-8 object-cover rounded mx-auto mb-4" />
          <h2 className="text-white font-bold text-2xl mb-2">USA Eligibility Score</h2>
          <div className="relative w-32 h-32 mx-auto my-6">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
              <motion.circle cx="60" cy="60" r="52" fill="none" stroke="#c9a84c" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 52}`} initial={{ strokeDashoffset: 2 * Math.PI * 52 }} animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - result.score / 100) }} transition={{ duration: 1.5 }} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[#c9a84c] font-bold text-2xl">{result.score}%</span>
              <span className="text-white/60 text-[10px]">{result.band}</span>
            </div>
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
          <h3 className="text-white font-semibold mb-4">Recommended US Universities</h3>
          <div className="space-y-2">
            {result.universities.map((uni, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02]">
                <CheckCircle size={14} className="text-[#c9a84c]" />
                <span className="text-white/80 text-sm">{uni}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
          <h3 className="text-white font-semibold mb-4">Visa and Immigration Info</h3>
          <ul className="space-y-2">
            {result.visaInfo.map((info, i) => (
              <li key={i} className="flex items-start gap-3"><Info size={14} className="text-[#c9a84c] mt-0.5 flex-shrink-0" /><span className="text-white/80 text-sm">{info}</span></li>
            ))}
          </ul>
        </div>
        <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
          <h3 className="text-white font-semibold mb-4">Expert Tips</h3>
          <ul className="space-y-2">
            {result.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3"><CheckCircle size={14} className="text-[#c9a84c] mt-0.5 flex-shrink-0" /><span className="text-white/80 text-sm">{tip}</span></li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a href="https://wa.me/923001234567?text=Hi%20MAK%20Consultants%2C%20I%20checked%20my%20USA%20eligibility" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#c9a84c] text-[#0a0e1a] px-6 py-4 rounded-xl text-sm font-semibold">Book Consultation <ArrowRight size={16} /></a>
          <button onClick={() => setResult(null)} className="flex items-center justify-center gap-2 border border-white/10 text-white px-6 py-4 rounded-xl text-sm cursor-pointer hover:bg-white/5 transition-colors">Recalculate</button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
      <div className="flex items-center gap-3 mb-6">
        <img src="https://flagcdn.com/w80/us.png" alt="USA" className="w-10 h-7 object-cover rounded" />
        <div>
          <h2 className="text-white font-bold text-xl">USA University Eligibility Check</h2>
          <p className="text-white/60 text-sm">Complete assessment for US admissions</p>
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">Highest Qualification *</label>
          <select value={education} onChange={(e) => setEducation(e.target.value)} className={selectClasses}>
            <option value="">Select Qualification</option>
            <option value="matric">Matric / O-Levels</option>
            <option value="intermediate">FSc / Intermediate / A-Levels</option>
            <option value="bachelors">Bachelor&apos;s Degree</option>
            <option value="masters">Master&apos;s Degree</option>
          </select>
        </div>
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">GPA (out of 4.0) or Percentage *</label>
          <input type="text" value={gpa} onChange={(e) => setGpa(e.target.value)} className={inputClasses} placeholder="e.g. 3.5 or 75" />
        </div>
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">Study Level in USA *</label>
          <select value={studyLevel} onChange={(e) => setStudyLevel(e.target.value)} className={selectClasses}>
            <option value="">Select Level</option>
            <option value="bachelors">Bachelor&apos;s (Undergraduate)</option>
            <option value="masters">Master&apos;s (Graduate)</option>
            <option value="phd">PhD / Research</option>
          </select>
        </div>
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">English Proficiency Test *</label>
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
            <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">Test Score *</label>
            <input type="text" value={testScore} onChange={(e) => setTestScore(e.target.value)} className={inputClasses} placeholder={testType === "toefl" ? "e.g. 90" : testType === "ielts" ? "e.g. 6.5" : "e.g. 115"} />
          </div>
        )}
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">{studyLevel === "bachelors" ? "SAT Score (optional)" : "GRE Score (optional)"}</label>
          <input type="text" value={satGre} onChange={(e) => setSatGre(e.target.value)} className={inputClasses} placeholder={studyLevel === "bachelors" ? "e.g. 1200" : "e.g. 310"} />
        </div>
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">Extracurricular Activities</label>
          <select value={extracurricular} onChange={(e) => setExtracurricular(e.target.value)} className={selectClasses}>
            <option value="">Select Level</option>
            <option value="strong">Strong (Leadership, Awards, Research)</option>
            <option value="moderate">Moderate (Clubs, Volunteering)</option>
            <option value="minimal">Minimal / None</option>
          </select>
        </div>
        <div>
          <label className="block text-white text-xs mb-2 uppercase tracking-wider font-medium">Funding Source *</label>
          <select value={funding} onChange={(e) => setFunding(e.target.value)} className={selectClasses}>
            <option value="">Select Source</option>
            <option value="self">Self Funded / Family</option>
            <option value="scholarship">Scholarship / Assistantship</option>
            <option value="loan">Education Loan</option>
            <option value="sponsor">Sponsor</option>
          </select>
        </div>
        <button onClick={calculate} className="w-full bg-[#c9a84c] hover:bg-[#d4b85e] text-[#0a0e1a] py-4 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer">
          Calculate My USA Eligibility
        </button>
      </div>
    </motion.div>
  );
}
