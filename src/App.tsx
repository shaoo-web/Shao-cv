import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Sparkles,
  Printer,
  ExternalLink,
  MessageSquare,
  Check,
  Copy,
  LayoutGrid,
  FileText,
  Send,
  GraduationCap,
  Sparkle
} from 'lucide-react';

import {
  personalInfo,
  workExperiences,
  coursesAndTrainings,
  educationList,
  skillsList,
  languagesList,
  awardsList,
  cosmeticsInsights
} from './data';
import { Message } from './types';

export default function App() {
  const [viewMode, setViewMode] = useState<'original' | 'interactive'>('original');
  const [activeSkillCategory, setActiveSkillCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeInsight, setActiveInsight] = useState(0);

  // Guestbook simulated storage (localStorage backed)
  const [messages, setMessages] = useState<Message[]>([]);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    const saved = localStorage.getItem('theara_cv_messages');
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved messages', e);
      }
    }
  }, []);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      name: contactForm.name,
      email: contactForm.email,
      subject: contactForm.subject || 'Networking Interest',
      content: contactForm.message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    localStorage.setItem('theara_cv_messages', JSON.stringify(updated));
    setFormSubmitted(true);
    setContactForm({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => {
      setFormSubmitted(false);
    }, 4000);
  };

  const handlePrint = () => {
    window.print();
  };

  const filteredSkills = skillsList.filter(
    (skill) => activeSkillCategory === 'All' || skill.category === activeSkillCategory
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-cv-light selection:text-cv-blue font-sans">
      
      {/* Floating Control Center (no-print) */}
      <header className="no-print sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cv-blue font-display font-bold text-white shadow-sm">
              <span className="text-sm tracking-wide">HT</span>
            </div>
            <div>
              <span className="font-display text-base font-bold tracking-tight text-slate-900">{personalInfo.name}</span>
              <span className="ml-2 rounded-full bg-cv-light px-2 py-0.5 text-[10px] font-bold text-cv-blue">
                Live Portfolio
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Switcher */}
            <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
              <button
                id="btn-view-original"
                onClick={() => setViewMode('original')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-display text-xs font-bold transition-all duration-200 ${
                  viewMode === 'original'
                    ? 'bg-white text-cv-blue shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
                title="Original PDF CV layout design"
              >
                <FileText className="h-3.5 w-3.5 text-cv-blue" />
                <span>Original Style</span>
              </button>
              <button
                id="btn-view-interactive"
                onClick={() => setViewMode('interactive')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-display text-xs font-bold transition-all duration-200 ${
                  viewMode === 'interactive'
                    ? 'bg-white text-cv-blue shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
                title="Interactive showcase layout design"
              >
                <LayoutGrid className="h-3.5 w-3.5 text-cv-blue" />
                <span>Interactive Cards</span>
              </button>
            </div>

            {/* Print or Download PDF */}
            <button
              id="btn-print-cv"
              onClick={handlePrint}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-950 active:scale-95"
              title="Print CV or Download as PDF"
            >
              <Printer className="h-4 w-4 text-cv-blue" />
              <span className="hidden md:inline">Print / PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Primary Layout Container */}
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        
        <AnimatePresence mode="wait">
          
          {/* VIEW 1: ORIGINAL ACCURATE CV LAYOUT */}
          {viewMode === 'original' ? (
            <motion.div
              key="original-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mx-auto max-w-4xl bg-white border border-slate-200 p-6 sm:p-12 shadow-md rounded-2xl relative"
            >
              
              {/* HEADER: Portrait on Left, Text on Right */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-slate-100 pb-8">
                
                {/* Photo matching screenshot border/frame */}
                <div className="relative shrink-0 w-32 h-40 overflow-hidden rounded-lg border-2 border-slate-100 bg-slate-50 shadow-sm">
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/adventurer/svg?seed=${personalInfo.name}`;
                    }}
                  />
                </div>

                {/* Right text layout block */}
                <div className="flex-1 text-center sm:text-left">
                  <h1 className="font-display text-4xl font-extrabold tracking-wide text-[#114c82] uppercase leading-none">
                    {personalInfo.name}
                  </h1>
                  
                  {/* Contact Block exactly as structured in screenshot */}
                  <div className="mt-4 space-y-1.5 text-[13.5px] text-slate-800 font-medium">
                    <p className="flex items-center justify-center sm:justify-start gap-2">
                      <span className="font-bold text-slate-900">Phnom Penh</span>
                      <span className="text-slate-400">|</span>
                      <span>+85517351474</span>
                    </p>
                    
                    <p className="flex items-center justify-center sm:justify-start gap-2">
                      <span className="font-bold text-slate-500">Email:</span>
                      <a href={`mailto:${personalInfo.email}`} className="text-slate-800 hover:text-[#114c82] hover:underline">
                        {personalInfo.email}
                      </a>
                    </p>

                    <p className="flex items-center justify-center sm:justify-start gap-2">
                      <span className="font-bold text-slate-500">LinkedIn:</span>
                      <a href={personalInfo.linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:text-[#114c82] hover:underline">
                        {personalInfo.linkedIn}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* SUMMARY SECTION */}
              <div className="mt-8">
                <div className="relative mb-2">
                  <h2 className="font-display text-[15px] font-extrabold tracking-wider text-[#114c82] uppercase">
                    SUMMARY
                  </h2>
                  <div className="mt-1.5 h-[1.5px] w-full bg-[#114c82]" />
                </div>
                <p className="text-[13px] leading-relaxed text-slate-700 text-justify font-normal pl-0.5">
                  {personalInfo.summary}
                </p>
              </div>

              {/* WORK EXPERIENCE SECTION */}
              <div className="mt-8">
                <div className="relative mb-3">
                  <h2 className="font-display text-[15px] font-extrabold tracking-wider text-[#114c82] uppercase">
                    WORK EXPERIENCE
                  </h2>
                  <div className="mt-1.5 h-[1.5px] w-full bg-[#114c82]" />
                </div>

                <div className="space-y-6">
                  {/* Job 1 */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <h3 className="text-[13.5px] font-extrabold text-slate-900">
                        NTL Technology | <span className="font-normal text-slate-700">Sales Intern</span>
                      </h3>
                      <span className="text-[11.5px] text-slate-600 font-semibold sm:text-right">
                        Oct 2023 to Dec 2023
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-[13px] text-slate-700">
                      <li className="flex items-start gap-2 pl-0.5">
                        <span className="text-slate-800 mt-0.5 shrink-0 select-none">•</span>
                        <span>Assisted customers to choose products based on needs.</span>
                      </li>
                      <li className="flex items-start gap-2 pl-0.5">
                        <span className="text-slate-800 mt-0.5 shrink-0 select-none">•</span>
                        <span>Demonstrated product features and completed sales.</span>
                      </li>
                      <li className="flex items-start gap-2 pl-0.5">
                        <span className="text-slate-800 mt-0.5 shrink-0 select-none">•</span>
                        <span>Gained customer service and product knowledge in a fast-paced environment.</span>
                      </li>
                    </ul>
                  </div>

                  {/* Job 2 */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <h3 className="text-[13.5px] font-extrabold text-slate-900">
                        Friendly Startup Business | <span className="font-normal text-slate-700">Project Team Member</span>
                      </h3>
                      <span className="text-[11.5px] text-slate-600 font-semibold sm:text-right">
                        May 2023 to Jan 2024
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-[13px] text-slate-700">
                      <li className="flex items-start gap-2 pl-0.5">
                        <span className="text-slate-800 mt-0.5 shrink-0 select-none">•</span>
                        <span>Co-planned and ran a small startup project.</span>
                      </li>
                      <li className="flex items-start gap-2 pl-0.5">
                        <span className="text-slate-800 mt-0.5 shrink-0 select-none">•</span>
                        <span>Created marketing content and collected customer feedback.</span>
                      </li>
                      <li className="flex items-start gap-2 pl-0.5">
                        <span className="text-slate-800 mt-0.5 shrink-0 select-none">•</span>
                        <span>Managed tasks and learned basic product positioning.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* COURSES AND TRAININGS SECTION */}
              <div className="mt-8">
                <div className="relative mb-3">
                  <h2 className="font-display text-[15px] font-extrabold tracking-wider text-[#114c82] uppercase">
                    COURSES AND TRAININGS
                  </h2>
                  <div className="mt-1.5 h-[1.5px] w-full bg-[#114c82]" />
                </div>

                <div className="space-y-5">
                  {/* Course Block 1 */}
                  <div>
                    <h3 className="text-[13.5px] font-extrabold text-slate-900">
                      Spring Education Centre <span className="font-normal text-slate-600">| Phnom Penh, Cambodia</span>
                    </h3>
                    
                    <div className="mt-2 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[13px] text-slate-700">
                        <span className="flex items-center gap-2 pl-0.5">
                          <span className="text-slate-800 shrink-0 select-none">●</span>
                          <span className="font-medium">Spring Internship Program | Batch 24&25</span>
                        </span>
                        <span className="text-[11.5px] text-slate-600 font-semibold sm:text-right">
                          Sep 2023 ─ Nov 2023
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[13px] text-slate-700">
                        <span className="flex items-center gap-2 pl-0.5">
                          <span className="text-slate-800 shrink-0 select-none">●</span>
                          <span className="font-medium">Spring Business Club & Competition | Batch 4</span>
                        </span>
                        <span className="text-[11.5px] text-slate-600 font-semibold sm:text-right">
                          Oct 2023 ─ Dec 2023
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Course Block 2 */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <h3 className="text-[13.5px] font-extrabold text-slate-900">
                        Dynamic Leadership Course | <span className="font-normal text-slate-700">Spotting Opportunities in Agriculture</span>
                      </h3>
                      <span className="text-[11.5px] text-slate-600 font-semibold sm:text-right">
                        Sep ─ 2025
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-[13px] text-slate-700">
                      <li className="flex items-start gap-2 pl-0.5">
                        <span className="text-slate-800 mt-0.5 shrink-0 select-none">●</span>
                        <span>Provider: NICC, Supported by Child Fund Korean & KOICA</span>
                      </li>
                      <li className="flex items-start gap-2 pl-0.5">
                        <span className="text-slate-800 mt-0.5 shrink-0 select-none">●</span>
                        <span>Focused on market analysis and identifying sustainable business opportunities within the agricultural value chain.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* EDUCATION SECTION */}
              <div className="mt-8">
                <div className="relative mb-3">
                  <h2 className="font-display text-[15px] font-extrabold tracking-wider text-[#114c82] uppercase">
                    EDUCATION
                  </h2>
                  <div className="mt-1.5 h-[1.5px] w-full bg-[#114c82]" />
                </div>

                <div className="space-y-4">
                  {/* Education 1 */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <h3 className="text-[13.5px] font-extrabold text-slate-900">
                        National University of Management
                      </h3>
                      <span className="text-[11.5px] text-slate-600 font-semibold sm:text-right">
                        2025 ─ Present
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-2 pl-0.5 text-[13px] text-slate-700">
                      <span className="text-slate-800 shrink-0 select-none">●</span>
                      <span>Currently a first-year student pursuing a bachelor.</span>
                    </p>
                  </div>

                  {/* Education 2 */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <h3 className="text-[13.5px] font-extrabold text-slate-900">
                        Chea Sim Samaky High School
                      </h3>
                      <span className="text-[11.5px] text-slate-600 font-semibold sm:text-right">
                        2019 ─ 2025
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-2 pl-0.5 text-[13px] text-slate-700">
                      <span className="text-slate-800 shrink-0 select-none">●</span>
                      <span>Achieve grade C diploma in National High School Graduation Examination.</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* ADDITIONAL INFORMATION SECTION */}
              <div className="mt-8">
                <div className="relative mb-3">
                  <h2 className="font-display text-[15px] font-extrabold tracking-wider text-[#114c82] uppercase">
                    ADDITIONAL INFORMATION
                  </h2>
                  <div className="mt-1.5 h-[1.5px] w-full bg-[#114c82]" />
                </div>

                <ul className="space-y-3.5 text-[13px] text-slate-700">
                  <li className="flex items-start gap-2 pl-0.5">
                    <span className="text-slate-800 mt-1 shrink-0 select-none">●</span>
                    <span className="leading-relaxed">
                      <strong className="text-slate-900 font-bold">Key Skills:</strong> Creating marketing content, supporting digital marketing tasks, working on campaigns, and presenting ideas, customer engagement, audience targeting, event hosting.
                    </span>
                  </li>
                  
                  <li className="flex items-start gap-2 pl-0.5">
                    <span className="text-slate-800 mt-1 shrink-0 select-none">●</span>
                    <span className="leading-relaxed">
                      <strong className="text-slate-900 font-bold">Language:</strong> Khmer, English, Chinese ─ Basic.
                    </span>
                  </li>

                  <li className="flex items-start gap-2 pl-0.5">
                    <span className="text-slate-800 mt-1 shrink-0 select-none">●</span>
                    <span className="leading-relaxed">
                      <strong className="text-slate-900 font-bold">Certificate:</strong> Completion of business certificates.
                    </span>
                  </li>

                  <li className="flex items-start gap-2 pl-0.5">
                    <span className="text-slate-800 mt-1 shrink-0 select-none">●</span>
                    <span className="leading-relaxed">
                      <strong className="text-slate-900 font-bold">Award/Activities:</strong> Top three award in content creation at Spring Business Club, recognition for effective communication in sales role, successful support in planning and running market activities during internship.
                    </span>
                  </li>
                </ul>
              </div>

            </motion.div>
          ) : (
            
            /* VIEW 2: INTERACTIVE DECK (WITH COSMETICS ACCENTS, FILTERS, & INBOX) */
            <motion.div
              key="interactive-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Left Column (Quick overview) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Profile Card */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 -mr-16 -mt-16 h-36 w-36 rounded-full bg-cv-light/45" />
                  
                  <div className="relative flex flex-col items-center text-center">
                    
                    {/* Portrait */}
                    <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-md mb-4">
                      <img
                        src={personalInfo.avatar}
                        alt={personalInfo.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/adventurer/svg?seed=${personalInfo.name}`;
                        }}
                      />
                    </div>

                    <h2 className="font-display text-xl font-bold text-slate-900">{personalInfo.name}</h2>
                    <p className="text-xs font-semibold text-cv-blue mt-0.5">{personalInfo.title}</p>
                    
                    <div className="mt-4 w-full border-t border-slate-100 pt-4 space-y-2.5 text-left text-xs">
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="h-4 w-4 text-cv-blue shrink-0" />
                        <span>{personalInfo.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Phone className="h-4 w-4 text-cv-blue shrink-0" />
                        <span>{personalInfo.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Mail className="h-4 w-4 text-cv-blue shrink-0" />
                        <span className="truncate">{personalInfo.email}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cosmetics Focus Board */}
                <div className="rounded-3xl bg-gradient-to-br from-[#114c82] to-[#0e3b65] p-6 text-white shadow-sm relative overflow-hidden">
                  <div className="absolute -right-4 -bottom-4 opacity-15">
                    <Sparkles className="h-32 w-32" />
                  </div>
                  
                  <span className="rounded-full bg-white/20 border border-white/10 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                    Industry Vision
                  </span>
                  
                  <h3 className="mt-3 font-display text-base font-bold text-white leading-snug">
                    {cosmeticsInsights.title}
                  </h3>
                  
                  <p className="mt-2 text-xs text-slate-100 leading-relaxed font-light">
                    {cosmeticsInsights.description}
                  </p>

                  <div className="mt-4 space-y-3">
                    {cosmeticsInsights.pillars.map((pillar, i) => (
                      <div
                        key={i}
                        onClick={() => setActiveInsight(i)}
                        className={`cursor-pointer rounded-xl p-3 transition-all ${
                          activeInsight === i ? 'bg-white text-slate-900 shadow' : 'bg-white/10 text-white hover:bg-white/15'
                        }`}
                      >
                        <h4 className="text-xs font-bold">{pillar.title}</h4>
                        {activeInsight === i && (
                          <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                            {pillar.desc}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column (Interactive Content Feed) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Skills Categories and Bars */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">Skills Portfolio</h3>
                      <p className="text-xs text-slate-500">Interactive proficiency levels by category</p>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {['All', 'Marketing', 'Sales', 'Communication'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setActiveSkillCategory(cat)}
                          className={`rounded-lg px-2 py-1 text-[10px] font-bold transition-all ${
                            activeSkillCategory === cat
                              ? 'bg-cv-blue text-white shadow-sm'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredSkills.map((skill, idx) => (
                      <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/50 p-3">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-bold text-slate-800">{skill.name}</span>
                          <span className="text-[10px] font-extrabold text-cv-blue">{skill.level}</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-cv-blue rounded-full"
                            style={{
                              width:
                                skill.level === 'Expert'
                                  ? '95%'
                                  : skill.level === 'Advanced'
                                  ? '80%'
                                  : skill.level === 'Intermediate'
                                  ? '65%'
                                  : '45%'
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated Networking Inbox */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">Send an Inquiry</h3>
                    <p className="text-xs text-slate-500">Simulate a partnership or hiring request to test the inbox</p>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-5">
                    
                    {/* Form */}
                    <form onSubmit={handleContactSubmit} className="md:col-span-7 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:border-cv-blue focus:bg-white focus:outline-none"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:border-cv-blue focus:bg-white focus:outline-none"
                        />
                      </div>
                      
                      <input
                        type="text"
                        placeholder="Subject"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:border-cv-blue focus:bg-white focus:outline-none"
                      />

                      <textarea
                        required
                        rows={3}
                        placeholder="Type your message..."
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:border-cv-blue focus:bg-white focus:outline-none"
                      />

                      <div className="flex items-center gap-3">
                        <button
                          type="submit"
                          className="flex items-center gap-1.5 rounded-xl bg-cv-blue px-4 py-2 text-xs font-bold text-white hover:bg-opacity-90 transition-all"
                        >
                          <Send className="h-3 w-3" />
                          <span>Submit</span>
                        </button>
                        {formSubmitted && (
                          <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                            <Check className="h-3.5 w-3.5" /> Sent! Check the session inbox
                          </span>
                        )}
                      </div>
                    </form>

                    {/* Inbox Panel */}
                    <div className="md:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col h-[220px]">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block border-b border-slate-200 pb-1.5 mb-2">
                        Session Messages ({messages.length})
                      </span>
                      
                      <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                        {messages.length === 0 ? (
                          <div className="h-full flex flex-col items-center justify-center text-center p-2">
                            <p className="text-[10px] text-slate-400">No simulated messages yet.</p>
                          </div>
                        ) : (
                          messages.map((msg) => (
                            <div key={msg.id} className="bg-white border border-slate-100 rounded-xl p-2.5 shadow-3xs">
                              <div className="flex justify-between items-center mb-0.5">
                                <span className="text-[10px] font-bold text-slate-800 truncate">{msg.name}</span>
                                <span className="text-[8px] text-slate-400">{msg.timestamp}</span>
                              </div>
                              <p className="text-[9px] text-slate-500 leading-tight line-clamp-2">{msg.content}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                  </div>
                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </div>

      {/* Footer (no-print) */}
      <footer className="no-print mt-16 border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p>© {new Date().getFullYear()} {personalInfo.name}. Designed in strict alignment with original document structure.</p>
          <p className="mt-1 font-mono text-[9px] text-slate-400">
            Phnom Penh, Cambodia | Professional CV &amp; Showcase
          </p>
        </div>
      </footer>
    </div>
  );
}
