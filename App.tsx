import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  ChevronDown, 
  ChevronUp, 
  Download, 
  Linkedin, 
  Mail, 
  MapPin, 
  Phone,
  Award, 
  CheckCircle2, 
  ShieldCheck, 
  Users, 
  Layout, 
  Database, 
  Layers,
  Settings,
  Globe,
  Sparkles,
  Heart,
  ExternalLink,
  Calendar,
  DollarSign
} from 'lucide-react';
import { EDUCATION_DATA, EXPERIENCE_DATA, PROJECTS_DATA, COMPETENCIES, INDEPENDENT_PROJECTS, DIGITAL_STRENGTHS } from './constants';
import { ProjectCaseStudy } from './types';
import PmpLogo from './src/components/PmpLogo';
import AIChatAssistant from './src/components/AIChatAssistant';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-black/95 backdrop-blur-xl py-3 border-b border-white/10 shadow-2xl' : 'bg-black/80 backdrop-blur-md py-4 border-b border-white/5'}`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 lg:gap-4">
          {/* Brand with PMP Logo next to name at top and designated roles */}
          <a href="#" className="group flex min-w-0 items-center gap-2 sm:gap-3.5">
            <div className="shrink-0 text-2xl font-black tracking-tighter text-white">
              MR<span className="text-lime-400">.</span>
            </div>
            <div className="hidden h-8 w-px shrink-0 bg-white/20 sm:block" />
            <div className="flex min-w-0 flex-col justify-center">
              <div className="flex items-center gap-2">
                <span className="min-w-0 text-xs font-black uppercase leading-tight tracking-wide text-white transition-colors group-hover:text-lime-400 sm:text-sm sm:tracking-widest">
                  Mohamed Riyas Alavakkattu Mohammed
                </span>
                <div className="relative flex shrink-0 items-center">
                  <PmpLogo size={22} showGlow className="group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              {/* Profile Roles in Header */}
              <p className="text-[10px] text-gray-300 font-semibold tracking-normal hidden md:block">
                Project Manager <span className="text-lime-400 font-black">|</span> Customer Success Leader <span className="text-lime-400 font-black">|</span> Business Analyst <span className="text-lime-400 font-black">|</span> <span className="text-white font-bold">Digital Transformation & Software Delivery</span>
              </p>
            </div>
          </a>

          {/* Navigation Links */}
          <div className="hidden lg:flex space-x-8 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 shrink-0">
            <a href="#experience" className="hover:text-lime-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-lime-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-lime-400 transition-colors">Skills</a>
            <a href="#values" className="hover:text-lime-400 transition-colors">Impact</a>
            <a href="#contact" className="hover:text-lime-400 transition-colors">Contact</a>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-3 shrink-0">
            <a 
              href="#contact" 
              className="bg-white text-black px-3 py-2 sm:px-5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-lime-400 transition-all duration-300 shadow-md hover:shadow-lime-400/20"
            >
              Connect
            </a>
          </div>
        </div>

        {/* Mobile/Compact display so mobile visitors also immediately see the roles */}
        <div className="md:hidden pt-2 mt-2 border-t border-white/10 text-[9.5px] font-medium text-gray-300 flex flex-wrap gap-x-1.5 gap-y-0.5 justify-center text-center">
          <span>Project Manager</span>
          <span className="text-lime-400">|</span>
          <span>Customer Success Leader</span>
          <span className="text-lime-400">|</span>
          <span>Business Analyst</span>
          <span className="text-lime-400">|</span>
          <span className="text-lime-400 font-semibold">Digital Transformation & Software Delivery</span>
        </div>
      </div>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="min-h-screen pt-32 pb-20 flex items-center relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-[80%] h-full opacity-20 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_70%_30%,_#bef264_0%,_transparent_60%)] blur-[120px]" />
      </div>
      <div className="absolute top-1/3 left-0 w-[50%] h-[50%] opacity-15 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_30%_50%,_#a855f7_0%,_transparent_60%)] blur-[140px]" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-3/5">
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-in fade-in slide-in-from-left-4 duration-700">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-400"></span>
              </span>
              <p className="text-lime-400 font-bold text-xs sm:text-[13px] tracking-wide">
                Project Manager | Customer Success Leader | Business Analyst | Digital Transformation & Software Delivery
              </p>
            </div>
            
            {/* Main Name Heading with PMP Logo directly next to name */}
            <div className="flex items-center gap-6 sm:gap-8 mb-8 flex-wrap">
              <h1 className="text-[clamp(2.75rem,11.25vw,3.75rem)] sm:text-7xl md:text-[100px] lg:text-[105px] font-black leading-[0.88] tracking-tighter animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
                MOHAMED <br />
                <span className="text-transparent border-text stroke-white" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.35)' }}>
                  RIYAS
                </span>
              </h1>

              {/* PMP Logo next to name at the top */}
              <div className="relative group cursor-pointer pt-2 flex flex-col items-center animate-in fade-in slide-in-from-right-4 duration-700 delay-150">
                <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-purple-600/30 via-purple-900/40 to-lime-400/20 border border-purple-500/40 shadow-2xl shadow-purple-950/60 hover:border-lime-400/60 transition-all duration-300">
                  <PmpLogo size={96} showGlow className="group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="mt-2.5 flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/70 border border-purple-500/40 text-[9px] font-black uppercase tracking-widest text-purple-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime-400" />
                  PMP® Certified
                </div>
              </div>
            </div>
            
            {/* Sub-headline text */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed mb-8 animate-in fade-in slide-in-from-left-4 duration-700 delay-200 font-normal">
              PMP®-certified delivery leader with <span className="text-white font-semibold">15+ years of strategic execution</span> across Canada, the U.S., and the Middle East. Proven success directing public-sector programs up to <span className="text-lime-400 font-semibold">CAD $4M (12M SAR)</span>, managing cross-functional teams of 30+, and leading custom software, GIS, and AI digital transformations.
            </p>

            {/* Target Roles */}
            <div className="mb-10 animate-in fade-in slide-in-from-left-4 duration-700 delay-200">
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3">Target Roles in Canada</p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  'Project Manager',
                  'Customer Success Leader',
                  'Business Analyst',
                  'Digital Transformation & Software Delivery',
                  'PMO Manager',
                  'Project Coordinator'
                ].map(role => (
                  <span key={role} className="px-3.5 py-1.5 rounded-full bg-lime-400/10 border border-lime-400/25 text-[11px] font-bold text-lime-400">
                    {role}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Contact Pills */}
            <div className="flex flex-wrap gap-5 mb-12 animate-in fade-in slide-in-from-left-4 duration-700 delay-200">
              <div className="flex items-center gap-2.5 text-gray-300 text-xs font-semibold bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                <MapPin className="w-3.5 h-3.5 text-lime-400" />
                <span>Edmonton, AB, Canada</span>
              </div>
              <a 
                href="mailto:m@mriyas.com" 
                className="flex items-center gap-2.5 text-gray-300 hover:text-white text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full transition"
              >
                <Mail className="w-3.5 h-3.5 text-lime-400" />
                <span>m@mriyas.com</span>
              </a>
              <a 
                href="tel:7783503044" 
                className="flex items-center gap-2.5 text-gray-300 hover:text-white text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full transition"
              >
                <Phone className="w-3.5 h-3.5 text-lime-400" />
                <span>778-350-3044</span>
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
              <a 
                href="#projects" 
                className="bg-lime-400 text-black px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-white transition-all duration-300 flex items-center gap-2.5 shadow-xl shadow-lime-400/10 text-xs"
              >
                Explore Case Studies <ChevronDown className="w-4 h-4" />
              </a>
              <a 
                href="#contact" 
                className="backdrop-blur-sm bg-white/5 border border-white/10 px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 text-xs"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right Metrics Grid */}
          <div className="lg:w-2/5 grid grid-cols-1 gap-5 w-full animate-in fade-in slide-in-from-right-4 duration-700 delay-300">
            <div className="bg-gradient-to-br from-white/10 to-transparent border border-white/10 p-8 sm:p-10 rounded-[2.5rem] relative overflow-hidden group hover:border-lime-400/30 transition-all duration-500">
              <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity">
                <ShieldCheck className="w-12 h-12 text-lime-400" />
              </div>
              <span className="text-5xl sm:text-6xl font-black text-lime-400 mb-2 block tracking-tight">15+</span>
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-gray-300">Years of Strategic <br/>Delivery Leadership</span>
              <p className="text-xs text-gray-500 mt-4 leading-relaxed">Canada, U.S., Middle East & India across custom software, GIS, healthcare and enterprise programs.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 hover:border-white/20 transition-all">
                <span className="text-2xl sm:text-3xl font-black text-white mb-1.5 block">$4.0M</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-lime-400 block">CAD Value (12M SAR)</span>
                <span className="text-[10px] text-gray-500">National GIS Program</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 hover:border-white/20 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-2xl sm:text-3xl font-black text-white block">PMP®</span>
                    <PmpLogo size={24} />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-purple-300 block">PMI Certified</span>
                  <span className="text-[10px] text-gray-500">Active Since 2018</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 hover:border-white/20 transition-all">
                <span className="text-2xl sm:text-3xl font-black text-white mb-1.5 block">30+</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block">Team Members Led</span>
                <span className="text-[10px] text-gray-500">Cross-Functional Resources</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 hover:border-white/20 transition-all">
                <span className="text-2xl sm:text-3xl font-black text-lime-400 mb-1.5 block">50%</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block">Cost Reduction</span>
                <span className="text-[10px] text-gray-500">Twozan Surveys Tasks 1 & 2</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TimelineSection = () => {
  return (
    <section id="experience" className="py-32 bg-[#0c0c0c] relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-xl">
            <p className="text-lime-400 font-bold uppercase tracking-[0.3em] text-xs mb-4">Executive Experience</p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none text-white">THE CAREER <br/>TIMELINE</h2>
          </div>
          <div className="text-gray-400 text-sm max-w-xs md:text-right font-medium">
            Progression across Customer Success, Pre-Sales Business Relations, and multi-million dollar program management.
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-lime-400/50 via-white/10 to-transparent hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 relative">
            
            {/* Left Column: Education & Academic Credentials */}
            <div className="space-y-10 md:pr-12">
              <div className="flex items-center gap-4 mb-8 md:justify-end">
                <h3 className="text-xs font-black uppercase tracking-[0.35em] text-gray-400">Education & Credentials</h3>
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                  <GraduationCap className="w-5 h-5 text-lime-400" />
                </div>
              </div>

              {EDUCATION_DATA.map((edu, idx) => (
                <div key={idx} className="relative md:text-right group">
                  <div className="absolute top-8 -right-[68px] w-4 h-4 rounded-full bg-[#0c0c0c] border-4 border-lime-400 z-10 hidden md:block group-hover:scale-150 transition-transform duration-500" />
                  
                  <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-lime-400/50 transition-all duration-500 group-hover:-translate-y-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-400/10 text-lime-400 text-[10px] font-black uppercase tracking-widest mb-4">
                      {edu.period} {edu.isCert && <Award className="w-3 h-3 text-lime-400" />}
                    </div>
                    <div className="flex items-center gap-2 md:justify-end mb-1">
                      <h4 className="text-xl font-black text-white">{edu.degree}</h4>
                      {edu.degree.includes('PMP') && <PmpLogo size={22} />}
                    </div>
                    <p className="text-xs text-gray-300 font-bold mb-3">{edu.institution} • {edu.location}</p>
                    <p className="text-xs text-gray-400 leading-relaxed">{edu.description}</p>
                  </div>
                </div>
              ))}
              
              <div className="md:text-right pt-6 bg-white/[0.02] border border-white/5 p-6 rounded-3xl">
                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-lime-400 mb-4">Executive Training & Coursework</h4>
                <div className="flex flex-col gap-2.5 md:items-end text-xs text-gray-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />
                    <span><strong>AI Tools Workshop</strong> by Be10X (2026)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />
                    <span><strong>Principles of Accounting</strong>, Royal Roads University (2022)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />
                    <span><strong>Certified Software Test Professional (CSTP)</strong>, STC (2004)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />
                    <span><strong>Standard First Aid & CPR</strong>, Alert First Aid Inc. (Valid 2027)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Work Experience */}
            <div className="space-y-10 md:pl-12 md:pt-16">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Briefcase className="w-5 h-5 text-lime-400" />
                </div>
                <h3 className="text-xs font-black uppercase tracking-[0.35em] text-gray-400">Professional Experience</h3>
              </div>

              {EXPERIENCE_DATA.map((exp, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute top-8 -left-[68px] w-4 h-4 rounded-full bg-[#0c0c0c] border-4 border-white/30 z-10 hidden md:block group-hover:border-lime-400 transition-colors duration-500" />

                  <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-lime-400/50 transition-all duration-500 group-hover:-translate-y-1">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-black text-lime-400 uppercase tracking-widest bg-lime-400/10 px-3 py-1 rounded-full">
                        {exp.period}
                      </span>
                      <span className="text-[10px] text-gray-500 font-semibold">{exp.location}</span>
                    </div>

                    <h4 className="text-xl font-black text-white mb-1">{exp.role}</h4>
                    <p className="text-xs text-lime-400 font-black uppercase tracking-wider mb-2">{exp.organization}</p>
                    <p className="text-[11px] text-gray-500 uppercase tracking-widest font-semibold mb-5">{exp.type}</p>
                    
                    <div className="space-y-2.5">
                      {exp.outcomes.map((outcome, oIdx) => (
                        <div key={oIdx} className="flex gap-2.5 items-start text-xs text-gray-300 leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-lime-400 shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project }: { project: ProjectCaseStudy }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`bg-white/5 border ${isOpen ? 'border-lime-400/40 ring-1 ring-lime-400/20' : 'border-white/10'} rounded-[2.5rem] overflow-hidden transition-all duration-500`}>
      <div 
        className="p-8 sm:p-10 cursor-pointer flex justify-between items-center group select-none" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="space-y-3">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-white/5 text-[9px] font-black uppercase tracking-[0.2em] text-gray-400">
              Case Study
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-lime-400">
              {project.type}
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black group-hover:text-lime-400 transition-colors duration-300 tracking-tighter text-white">
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-5 text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">
            <span className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-lime-400" /> {project.duration}
            </span>
            <span className="flex items-center gap-2 text-white">
              <DollarSign className="w-3.5 h-3.5 text-lime-400" /> {project.value}
            </span>
          </div>
        </div>

        <div className={`w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 shrink-0 ml-4 ${isOpen ? 'bg-lime-400 text-black border-lime-400 rotate-180' : 'bg-transparent group-hover:bg-white/10 text-white'}`}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>

      {/* Expandable Case Study Details */}
      <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[2500px] border-t border-white/10 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
        <div className="p-8 sm:p-10 grid lg:grid-cols-3 gap-10 bg-white/[0.01]">
          {/* Scope & Focus */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-lime-400" />
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white">Project Scope & Triage</h4>
            </div>
            <ul className="space-y-3">
              {project.scope.map((item, i) => (
                <li key={i} className="text-xs text-gray-300 flex gap-2.5 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime-400 mt-1.5 shrink-0" /> 
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Execution & Governance */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-lime-400" />
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white">Execution & Controls</h4>
            </div>
            <ul className="space-y-3">
              {project.responsibilities.map((item, i) => (
                <li key={i} className="text-xs text-gray-300 flex gap-2.5 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-500 mt-1.5 shrink-0" /> 
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Measurable Outcomes */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-lime-400" />
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white">Measurable Impact</h4>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {project.impact.map((item, i) => (
                <div key={i} className="p-4 bg-lime-400/5 rounded-2xl border border-lime-400/15 text-xs text-gray-200 font-medium leading-relaxed flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-xl">
            <p className="text-lime-400 font-bold uppercase tracking-[0.3em] text-xs mb-4">Delivery Excellence</p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none uppercase text-white">
              FLAGSHIP <br/>PORTFOLIO
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-xs font-medium">
            In-depth case studies showcasing public-sector GIS programs, multi-portal municipal platforms, and modern AI/SaaS delivery.
          </p>
        </div>

        <div className="space-y-8">
          {PROJECTS_DATA.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-20 border-t border-white/10 pt-12">
          <div className="mb-8 max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">Independent Web and Digital Projects</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-300">
              I build and maintain web applications using AI-assisted development, with a focus on responsive design, content management, database integration, hosting, and QA.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {INDEPENDENT_PROJECTS.map(({ title, description }) => (
              <article key={title} className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-7">
                <h4 className="text-lg font-bold tracking-tight text-white">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CompetenciesSection = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'clipboard-list': return <Briefcase className="w-6 h-6" />;
      case 'users': return <Users className="w-6 h-6" />;
      case 'shield-alert': return <ShieldCheck className="w-6 h-6" />;
      case 'bar-chart': return <Layers className="w-6 h-6" />;
      case 'code': return <Database className="w-6 h-6" />;
      case 'map': return <Globe className="w-6 h-6" />;
      case 'repeat': return <Settings className="w-6 h-6" />;
      case 'building': return <Layout className="w-6 h-6" />;
      default: return <CheckCircle2 className="w-6 h-6" />;
    }
  };

  return (
    <section id="skills" className="py-32 bg-[#0c0c0c]">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center">
          <p className="text-lime-400 font-bold uppercase tracking-[0.3em] text-xs mb-4">Core Skillset</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-5 text-white">STRATEGIC SKILLS</h2>
          <p className="text-gray-400 text-base max-w-2xl mx-auto font-medium">
            A battle-tested blend of project governance, customer relationship leadership, and deep technical comprehension.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPETENCIES.map((comp, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 hover:border-lime-400/30 transition-all duration-300 group flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-white/5 text-lime-400 flex items-center justify-center mb-6 group-hover:bg-lime-400 group-hover:text-black transition-all duration-300 transform group-hover:rotate-6">
                {getIcon(comp.icon)}
              </div>
              <h3 className="font-black text-base tracking-tight leading-tight uppercase text-white">{comp.title}</h3>
            </div>
          ))}
        </div>

        {/* Tools and Methodologies Matrix */}
        <div className="mt-28">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 mb-10 text-center">Tools & Technical Methodologies</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white/5 p-8 rounded-3xl border border-white/5">
              <h4 className="text-xs font-black uppercase tracking-[0.25em] text-lime-400 mb-5 flex items-center gap-2.5">
                <Briefcase className="w-4 h-4" /> Project Management & Governance
              </h4>
              <div className="flex flex-wrap gap-2">
                {['MS Project', 'Jira', 'Smartsheet', 'Rally', 'PMP Standards', 'Earned Value (EVM)', 'Risk Registers', 'Change Control (CCB)'].map(s => (
                  <span key={s} className="px-3 py-1.5 bg-black/40 border border-white/10 rounded-xl text-xs font-semibold text-gray-300 hover:text-white hover:border-lime-400/40 transition-all">{s}</span>
                ))}
              </div>
            </div>
            
            <div className="bg-white/5 p-8 rounded-3xl border border-white/5">
              <h4 className="text-xs font-black uppercase tracking-[0.25em] text-lime-400 mb-5 flex items-center gap-2.5">
                <Database className="w-4 h-4" /> Technology & Data Analysis
              </h4>
              <div className="flex flex-wrap gap-2">
                {['MS Excel (Macros/Pivots)', 'Google Sheets', 'MS SQL Server', 'GIS Geodatabases', 'AI Workflow Tools', 'Cloud Systems', 'Bugzilla', 'SVN/Git'].map(s => (
                  <span key={s} className="px-3 py-1.5 bg-black/40 border border-white/10 rounded-xl text-xs font-semibold text-gray-300 hover:text-white hover:border-lime-400/40 transition-all">{s}</span>
                ))}
              </div>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/5">
              <h4 className="text-xs font-black uppercase tracking-[0.25em] text-lime-400 mb-5 flex items-center gap-2.5">
                <Layout className="w-4 h-4" /> Delivery & Lifecycle Protocols
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Agile Scrum', 'Waterfall', 'Hybrid Delivery', 'SDLC Management', 'STLC & QA Protocol', 'UAT Coordination', 'Sprint Velocity & Burndown'].map(s => (
                  <span key={s} className="px-3 py-1.5 bg-black/40 border border-white/10 rounded-xl text-xs font-semibold text-gray-300 hover:text-white hover:border-lime-400/40 transition-all">{s}</span>
                ))}
              </div>
            </div>
            {DIGITAL_STRENGTHS.map(({ title, description, tools }) => (
              <div key={title} className="bg-white/5 p-8 rounded-3xl border border-white/5">
                <h4 className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-lime-400">{title}</h4>
                <p className="mb-5 text-sm leading-relaxed text-gray-300">{description}</p>
                <div className="flex flex-wrap gap-2">
                  {tools.map(tool => (
                    <span key={tool} className="px-3 py-1.5 bg-black/40 border border-white/10 rounded-xl text-xs font-semibold text-gray-300">{tool}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ValuesSection = () => {
  const volunteer = [
    { 
      title: "Be My Eyes Volunteer", 
      org: "Assisting blind & low-vision individuals globally since July 2021", 
      icon: <Users className="w-5 h-5" /> 
    },
    { 
      title: "Standard First Aid & CPR", 
      org: "Alert First Aid Inc. (Certification valid through April 2027)", 
      icon: <Heart className="w-5 h-5" /> 
    },
    { 
      title: "National Cadet Corps (NCC)", 
      org: "Indian Navy Wing — Attended annual training & discipline camps", 
      icon: <ShieldCheck className="w-5 h-5" /> 
    },
    { 
      title: "Community Blood Donor", 
      org: "Frequent donor at IMA Cochin blood bank and Canadian donor clinics", 
      icon: <Heart className="w-5 h-5" /> 
    }
  ];

  return (
    <section id="values" className="py-32 bg-black overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20">
          <p className="text-lime-400 font-bold uppercase tracking-[0.3em] text-xs mb-4">Values & Community</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-white">BEYOND THE OFFICE</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {volunteer.map((v, i) => (
            <div key={i} className="bg-white/5 p-8 rounded-[2rem] border border-white/5 group hover:border-lime-400/30 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-lime-400/10 text-lime-400 flex items-center justify-center mb-6">
                  {v.icon}
                </div>
                <h3 className="text-lg font-black mb-2 uppercase tracking-tight text-white">{v.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{v.org}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Awards & Career Recognition */}
        <div className="mt-32 pt-16 border-t border-white/10">
          <div className="flex items-center gap-3 mb-10">
            <Award className="w-5 h-5 text-lime-400" />
            <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-400">Awards & Executive Recognitions</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                year: "2024", 
                title: "Smile Pin Recognition", 
                org: "Thrifty Foods", 
                desc: "Awarded for exceptional commitment to customer service and community satisfaction." 
              },
              { 
                year: "2022", 
                title: "Best Performer Award", 
                org: "Twozan Surveys (Saudi Arabia)", 
                desc: "Honored for outstanding Project Management on the CAD $4M Royal Commission GIS enhancement program." 
              },
              { 
                year: "2007", 
                title: "Quality Leadership Award", 
                org: "Naico IT Services Client", 
                desc: "Awarded by international client for excellent performance as QA Lead." 
              },
              { 
                year: "2006", 
                title: "Best Software Tester Award", 
                org: "UAE Exchange & Financial Services", 
                desc: "Recognized for test execution accuracy and defect discovery in financial remittance systems." 
              }
            ].map((award, i) => (
              <div key={i} className="space-y-3 p-6 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-lime-400/30 transition-all">
                <span className="text-[10px] font-black text-lime-400 uppercase tracking-widest bg-lime-400/10 px-2.5 py-1 rounded-full">
                  {award.year}
                </span>
                <h4 className="text-base font-black uppercase tracking-tight text-white pt-1">{award.title}</h4>
                <p className="text-[11px] text-gray-400 font-bold uppercase">{award.org}</p>
                <p className="text-xs text-gray-400 leading-relaxed italic">{award.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 flex flex-wrap gap-8 text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-lime-400" /> 
              <span>Languages: English (Fluent), Malayalam (Native), Hindi (Fluent), French (Beginner)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  const handlePrintCV = () => {
    window.print();
  };

  return (
    <section id="contact" className="py-32 bg-lime-400 text-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-16">
          <div className="lg:w-1/2">
            <div className="inline-block px-4 py-1.5 rounded-full border-2 border-black/15 font-black uppercase tracking-[0.3em] text-[10px] mb-8">
              Open to Opportunities in Canada
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-[85px] font-black leading-[0.88] mb-8 tracking-tighter uppercase">
              LET'S TALK <br /> DELIVERY.
            </h2>
            <p className="text-xl sm:text-2xl font-bold leading-snug mb-10 opacity-90 max-w-xl">
              Targeting <span className="underline decoration-4 underline-offset-8">Project Manager</span>, <span className="underline decoration-4 underline-offset-8">Customer Success Leader</span>, <span className="underline decoration-4 underline-offset-8">Business Analyst</span>, and <span className="underline decoration-4 underline-offset-8">Digital Transformation & Software Delivery</span> roles.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={handlePrintCV}
                className="bg-black text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2.5 shadow-2xl text-xs"
              >
                <Download className="w-4 h-4" /> Save / Print Resume
              </button>
              <a 
                href="https://linkedin.com/in/mriyasam" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-transparent border-2 border-black px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 flex items-center gap-2.5 text-xs"
              >
                <Linkedin className="w-4 h-4" /> linkedin.com/in/mriyasam
              </a>
            </div>
          </div>
          
          <div className="lg:w-2/5 w-full bg-black text-white p-10 sm:p-12 rounded-[3.5rem] space-y-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-10">
              <Globe className="w-40 h-40 text-lime-400" />
            </div>
            
            <div className="flex items-center justify-between relative z-10">
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">Direct Contact</h3>
              <PmpLogo size={40} showGlow />
            </div>

            <div className="space-y-8 relative z-10">
              <a 
                href="mailto:m@mriyas.com" 
                className="flex items-center gap-5 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-lime-400 group-hover:text-black transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black mb-0.5">Email</p>
                  <p className="text-lg font-bold group-hover:text-lime-400 transition-colors">m@mriyas.com</p>
                </div>
              </a>

              <a 
                href="tel:7783503044" 
                className="flex items-center gap-5 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-lime-400 group-hover:text-black transition-all duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black mb-0.5">Phone / Cell</p>
                  <p className="text-lg font-bold group-hover:text-lime-400 transition-colors">778-350-3044</p>
                </div>
              </a>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-lime-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black mb-0.5">Location</p>
                  <p className="text-lg font-bold">Edmonton, Alberta, Canada</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 bg-black border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-10">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-black tracking-tighter text-white">
              MR<span className="text-lime-400">.</span>
            </div>
            <div className="h-4 w-px bg-white/20" />
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Mohamed Riyas, PMP®
            </span>
            <PmpLogo size={24} />
          </div>

          <div className="flex flex-wrap justify-center space-x-8 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
            <a href="#experience" className="hover:text-lime-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-lime-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-lime-400 transition-colors">Skills</a>
            <a href="#values" className="hover:text-lime-400 transition-colors">Values</a>
            <a href="#contact" className="hover:text-lime-400 transition-colors">Contact</a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 font-semibold tracking-wider">
          <p>
            © 2027 Mohamed Riyas. All credentials verified. PMP® is a registered mark of Project Management Institute, Inc.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime-400" />
            <span className="text-gray-400">Available for Opportunities in Canada</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-lime-400 selection:text-black overflow-x-hidden bg-[#050505] text-[#e5e5e5]">
      <Header />
      <Hero />
      <TimelineSection />
      <ProjectsSection />
      <CompetenciesSection />
      <ValuesSection />
      <ContactSection />
      <Footer />
      {/* Interactive Gemini AI Career Assistant */}
      <AIChatAssistant />
    </div>
  );
}
