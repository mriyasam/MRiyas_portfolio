import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  Bot, 
  User, 
  RotateCcw, 
  ChevronRight, 
  ExternalLink,
  Briefcase,
  Award,
  CheckCircle2,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import PmpLogo from './PmpLogo';

const PMP_CREDENTIAL_ID = '2242877';
const PMI_REGISTRY_URL = 'https://www.pmi.org/certifications/certification-resources/registry';
const PORTFOLIO_LANGUAGES = 'English (Fluent), Malayalam (Native), Hindi (Fluent), and French (Beginner)';

type ChatMessage = {
  role: 'user' | 'assistant';
  text: string;
  time?: string;
  link?: { href: string; label: string };
};

// Comprehensive Knowledge Base for fallback and prompt enhancement
const MOHAMED_KNOWLEDGE_SYSTEM_PROMPT = `
You are the Executive AI Career Assistant for Mohamed Riyas, PMP®.
Your tone is articulate, executive, precise, and highly professional.
You answer any inquiries regarding Mohamed's qualifications, 15-17+ years of delivery leadership, PMP certification, project case studies, and career history.

Key Facts about Mohamed Riyas:
• Current Role: Customer Success Manager at Naico Tech Inc., Edmonton, AB (Jan 2026 – Present). Focuses on client discovery, proposal coordination, MVP planning, automated tool evaluations, and executive relationship management for software, AI, and digital transformation initiatives.
• Previous Executive Role: Business Relations Manager at Cabot Technology Solutions Canada Inc., Hamilton, ON (Sep 2024 – Dec 2025). Led pre-sales discovery, solution scoping, effort estimation, and proposals for software, AI, and MedTech programs across North America. Managed Agile/hybrid cross-functional teams (Dev, QA, UX, Data).
• Flagship Government Program (PID A-T-0089): Project Manager at Twozan Surveys, Saudi Arabia (Jan 2019 – Dec 2022).
  - Delivered CAD $4M / 12M Saudi Riyals underground utility GIS enhancement project for the Royal Commission at Yanbu supporting Saudi Arabia's National Transformation Program (Vision 2030).
  - Triaged 160,000+ engineering input records to 3,500 target drawings across 150 contracts.
  - Managed 13 critical utility datasets (potable water, irrigation, electricity, sanitary, processed water, industrial wastewater, telecom, fiber optic).
  - Formulated 3 distinct tasks: Task 1 (Drawing conversion), Task 2 (Topographic discrepancy analysis), Task 3 (Hybrid non-destructive survey using GPR, radio detection, and visual manhole inspection).
  - Achieved 50% cost reduction on Tasks 1 & 2 by sourcing and qualifying a dedicated partner in India.
  - Fast-tracked Task 2 in parallel with Task 1 during COVID-19 lockdown to beat schedule constraints.
  - Acted as Financial Controller preparing monthly 70-80 document invoice packages, managed permitting, and maintained strict safety protocols.
  - Earned Twozan Surveys 'Best Performer Award' (2022) with performance bonus.
• Enterprise Spatial Data Infrastructure: Project Manager at Geographic Technologies Trading Est. (GTT), Madinah, Saudi Arabia (Jun 2015 – Dec 2018).
  - Led development of 4 municipal platforms: Map Viewer, Web Portal, Geodatabase Editor, and Metadata Portal.
  - Resolved inter-agency data sharing conflicts across Municipality, Telecom, Water, and Electricity authorities.
• Long-term Progressive Delivery at Naico IT Services Pvt. Ltd., Kerala, India (Dec 2006 – Jun 2015):
  - Progressed: QA Team Lead (2006-2008) -> Project Lead (2008-2010) -> Assistant PM (2010-2014) -> Project Manager (2014-2015).
  - Managed Electronic Patient Records (EPR) systems for UAE clinic networks, document management, and eCommerce. Traveled onsite to UAE for client discovery and UAT.
• Software Testing Foundation: Software Test Engineer at UAE Exchange & Financial Services (IT Division) (Mar 2006 – Dec 2006). Won 'Best Software Tester Award' (2006).
• Education:
  - Master of Global Management, Royal Roads University, Victoria, BC, Canada (Jan 2023 – Aug 2024).
  - Bachelor of Technology in IT, Mahatma Gandhi University, Kerala, India (Dec 2000 – Apr 2004).
  - Principles of Accounting, Royal Roads University (2022).
• Certifications:
  - Project Management Professional (PMP®), Project Management Institute (PMI) (Certified 2018). Credential ID: ${PMP_CREDENTIAL_ID}. Verify via the PMI Certification Registry (${PMI_REGISTRY_URL}) by searching for the credential holder's name and country or region.
  - Certified Software Test Professional (CSTP), STC Kochi (2004).
  - AI Tools Workshop by Be10X (2026).
  - First Aid Certified, Alert First Aid Inc. (Valid to Apr 2027).
• Languages: ${PORTFOLIO_LANGUAGES}.
• Volunteering & Values:
  - "Be My Eyes" volunteer for blind and low-vision individuals since July 2021.
  - Blood donation volunteer (IMA Cochin blood bank and Canadian donor clinics).
  - National Cadet Corps (NCC) of the Indian Navy.
• Target Roles: Project Manager, Customer Success Leader, Business Analyst, Digital Transformation & Software Delivery, PMO Manager, Project Coordinator in Canada (Edmonton base, open to hybrid/remote).
• Contact: m@mriyas.com | 778-350-3044 | linkedin.com/in/mriyasam | Edmonton, AB, Canada.

Guidelines:
1. Always be professional, concise, and structured.
2. Quote specific metrics: CAD $4M / 12M SAR, 30+ team members, 160k records, 50% budget savings, 15+ years experience.
3. If an inquiry is about interview scheduling, hiring, or specific contract rates, provide his direct email m@mriyas.com and LinkedIn.
4. Use the supplied portfolio facts for credential details. Never invent IDs, verification links, or certification status.
`;

const SUGGESTED_QUERIES = [
  "How can I verify Mohamed’s PMP certification?",
  "What languages does Mohamed speak?",
  "What is Mohamed’s educational background?",
  "Tell me about his CAD $4M GIS project",
  "What is Mohamed's PMP & methodology background?",
  "What roles is Mohamed targeting in Canada?",
  "How did he achieve 50% cost savings at Twozan?",
  "Explain his AI and software delivery experience"
];

function getPortfolioAnswer(query: string, lastUserQuestion?: string): Pick<ChatMessage, 'text' | 'link'> | undefined {
  const pmpPattern = /\b(?:pmp|pmi|project management professional)\b/i;
  const credentialPattern = /\b(?:certifications?|certificates?|credentials?)\b/i;
  const verificationPattern = /\b(?:id|number|verify|verified|verification|validate|confirm|check|proof|link|registry|badge|look\s*up)\b/i;
  const refersToPmp = pmpPattern.test(query);
  const followsPmpQuestion = !!lastUserQuestion && pmpPattern.test(lastUserQuestion);
  const asksForCredentialId = /\b(?:certification|certificate|credential)\s+(?:id|number)\b/i.test(query);
  const asksForFollowUpId = /^\s*(?:(?:and|what(?:['’]s| is)|can (?:i|you) (?:get|share))\s+)?(?:(?:the|his|its|that)\s+)?(?:id|number|verification link|link)\s*[?.!]*$/i.test(query);
  const asksForPmpCertificate = refersToPmp && /\bcertificate\b/i.test(query);
  const mentionsOtherCertification = /\b(?:capm|cstp|first aid|software test(?:ing)? professional|be10x)\b/i.test(query);

  if (asksForPmpCertificate || (
    verificationPattern.test(query) &&
    (refersToPmp || (!mentionsOtherCertification && (asksForCredentialId || (followsPmpQuestion && (credentialPattern.test(query) || asksForFollowUpId)))))
  )) {
    return {
      text: `Mohamed Riyas’s Project Management Professional (PMP®) credential ID is ${PMP_CREDENTIAL_ID}. To verify it, open the PMI Certification Registry, select Project Management Professional (PMP®), and search for Mohamed Riyas under the country or region where his credential is listed.`,
      link: { href: PMI_REGISTRY_URL, label: 'Open the PMI Certification Registry' },
    };
  }

  if (/\b(?:languages?|french|malayalam|hindi|english)\b/i.test(query) && !/\b(?:programming|coding|scripting) languages?\b/i.test(query)) {
    return { text: `Mohamed’s language proficiency is ${PORTFOLIO_LANGUAGES}.` };
  }

  if (/\b(?:education|educational|degrees?|universit(?:y|ies)|royal roads|where did (?:he|mohamed) study)\b/i.test(query)) {
    return { text: 'Mohamed holds a Master of Global Management from Royal Roads University in Victoria, British Columbia, and a Bachelor of Technology in Information Technology from Mahatma Gandhi University in Kerala, India.' };
  }
}

// Fallback intelligent answer lookup if offline or API key is not yet set
function getOfflineAnswer(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("gis") || q.includes("4m") || q.includes("twozan") || q.includes("12m") || q.includes("yanbu")) {
    return "Mohamed led a CAD $4M (12M SAR) underground utility GIS enhancement program for the Royal Commission at Yanbu under Saudi Arabia's Vision 2030 National Transformation Program. He oversaw 30+ cross-functional personnel, processed 160k+ engineering records across 150 contracts into 3,500 target drawings, and mapped 13 utility networks (water, power, sanitary, telecom, fiber). He delivered the project on time and within budget, cutting costs on Tasks 1 & 2 by 50% through strategic partner selection, and received the 2022 Best Performer Award.";
  }
  if (q.includes("pmp") || q.includes("methodolog") || q.includes("agile") || q.includes("scrum") || q.includes("certif")) {
    return "Mohamed has been PMP® certified through the Project Management Institute (PMI) since 2018. He brings deep experience across Agile, Scrum, Waterfall, and hybrid delivery frameworks. Over his 15+ year career, he has led sprint planning, burndown tracking, earned value management, risk registers, and formal Change Control Board (CCB) processes across multi-million dollar initiatives.";
  }
  if (q.includes("role") || q.includes("target") || q.includes("canada") || q.includes("hire") || q.includes("job")) {
    return "Mohamed is actively open to opportunities across Canada (local Edmonton, hybrid, or remote) with core focus on: Project Manager | Customer Success Leader | Business Analyst | Digital Transformation & Software Delivery, as well as PMO Lead and Project Coordinator roles. You can reach him directly at m@mriyas.com or (778) 350-3044.";
  }
  if (q.includes("saving") || q.includes("50%") || q.includes("budget") || q.includes("cost")) {
    return "On the Royal Commission at Yanbu GIS program, Tasks 1 & 2 were originally budgeted for 1.5 million SAR. When faced with an unexpected surge of 160,000+ input records, Mohamed drafted an expanded Statement of Work, vetted proposals from 10+ global vendors, and selected a qualified certified partner in India. This delivered Tasks 1 & 2 for approximately 850k SAR—generating a 50% budget saving with verified quality and zero milestone delays.";
  }
  if (q.includes("ai") || q.includes("medtech") || q.includes("software") || q.includes("cabot") || q.includes("naico")) {
    return "Mohamed currently serves as Customer Success Manager at Naico Tech Inc. in Edmonton (Jan 2026–Present), leading client discovery, MVP planning, and tool automation for AI and digital transformation. Previously at Cabot Technology Solutions Canada, he served as Business Relations Manager leading pre-sales, solution scoping, and delivery continuity for AI, SaaS, and MedTech solutions across North America. He also has 9 years of custom software delivery and EPR healthcare systems experience at Naico IT Services.";
  }
  return "Mohamed Riyas is a PMP®-certified Senior IT Project Manager with 15+ years of experience leading strategic programs up to CAD $4M across Canada, the US, and the Middle East. He holds a Master of Global Management from Royal Roads University (Victoria, Canada) and a B.Tech in IT. Feel free to ask about his GIS programs, PMP practices, software/AI experience, or contact him at m@mriyas.com.";
}

export const AIChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'assistant', 
      text: "Hello! I'm Mohamed's Executive Career AI Assistant. Ask me anything about his 15+ years of IT Project Management, PMP® certification, CAD $4M GIS infrastructure program, or current work in AI and software delivery.",
      time: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Gemini client lazily
  const getAiClient = () => {
    const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    try {
      return new GoogleGenAI({ apiKey });
    } catch {
      return null;
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (customText?: string) => {
    const textToSend = (customText || input).trim();
    if (!textToSend || isLoading) return;

    setInput('');
    const userTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { role: 'user', text: textToSend, time: userTime }]);
    const lastUserQuestion = [...messages].reverse().find(message => message.role === 'user')?.text;
    const portfolioAnswer = getPortfolioAnswer(textToSend, lastUserQuestion);
    if (portfolioAnswer) {
      setMessages(prev => [...prev, { role: 'assistant', ...portfolioAnswer, time: userTime }]);
      return;
    }

    setIsLoading(true);

    try {
      const ai = getAiClient();
      let assistantResponse = "";

      if (ai) {
        // Prepare contents for Gemini 3.8 Flash
        const conversationHistory = messages.slice(-8).map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.text }]
        }));

        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: [
            ...conversationHistory,
            { role: 'user', parts: [{ text: textToSend }] }
          ],
          config: {
            systemInstruction: MOHAMED_KNOWLEDGE_SYSTEM_PROMPT,
            temperature: 0.65,
          }
        });

        assistantResponse = response.text || "";
      }

      if (!assistantResponse) {
        assistantResponse = getOfflineAnswer(textToSend);
      }

      const botTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages(prev => [...prev, { role: 'assistant', text: assistantResponse, time: botTime }]);
    } catch (error) {
      console.warn("Gemini API stream fallback activated:", error);
      const fallback = getOfflineAnswer(textToSend);
      const botTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages(prev => [...prev, { role: 'assistant', text: fallback, time: botTime }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([
      { 
        role: 'assistant', 
        text: "Conversation cleared. How can I help you explore Mohamed Riyas's portfolio and qualifications?",
        time: 'Just now'
      }
    ]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-lime-400 text-black px-5 py-3.5 rounded-full shadow-2xl shadow-lime-400/30 hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 group border border-lime-400/50"
          aria-label="Open AI Career Assistant"
        >
          <div className="relative">
            <Sparkles className="w-5 h-5 text-black" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-600 animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-600" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-black text-xs uppercase tracking-widest leading-tight">Ask Gemini AI</span>
            <span className="text-[9px] font-bold text-black/70 tracking-wider">Career & PMP® Inquiries</span>
          </div>
        </button>
      ) : (
        <div 
          className={`bg-zinc-950 border border-white/15 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 ${
            isExpanded 
              ? 'w-[90vw] md:w-[620px] h-[85vh] max-h-[750px]' 
              : 'w-[92vw] sm:w-[420px] h-[580px]'
          }`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 px-5 py-4 border-b border-white/10 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-lime-400 text-black flex items-center justify-center font-black">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-black text-sm uppercase tracking-wider text-white">Mohamed's Career AI</h3>
                  <span className="px-2 py-0.5 rounded-full bg-lime-400/20 border border-lime-400/40 text-[9px] font-black text-lime-400 uppercase tracking-widest">
                    Gemini 3.8
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 font-medium">PMP® • CAD $4M Programs • AI & SDLC</p>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              <button 
                onClick={handleClear}
                title="Reset conversation"
                className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                title={isExpanded ? "Minimize" : "Expand"}
                className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition hidden sm:flex"
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                title="Close chat"
                className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Context Pill */}
          <div className="px-4 py-2 bg-white/[0.02] border-b border-white/5 flex items-center justify-between text-[10px] text-gray-400">
            <div className="flex items-center gap-1.5">
              <PmpLogo size={16} />
              <span>PMP® Certified (2018) • Master of Global Mgmt (Canada)</span>
            </div>
            <a 
              href="mailto:m@mriyas.com" 
              className="text-lime-400 hover:underline flex items-center gap-1 font-bold"
            >
              m@mriyas.com <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide text-sm bg-gradient-to-b from-transparent to-black/40">
            {messages.map((m, i) => (
              <div 
                key={i} 
                className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-lime-400/10 border border-lime-400/20 text-lime-400 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div className="flex flex-col gap-1 max-w-[85%]">
                  <div 
                    className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === 'user' 
                        ? 'bg-lime-400 text-black font-semibold rounded-tr-none shadow-md shadow-lime-400/10' 
                        : 'bg-zinc-900 border border-white/10 text-gray-200 rounded-tl-none shadow-sm'
                    }`}
                  >
                    {m.text}
                    {m.link && (
                      <a
                        href={m.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-lime-400 underline underline-offset-2 hover:text-lime-300"
                      >
                        {m.link.label}
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  {m.time && (
                    <span className={`text-[9px] text-gray-500 px-1 ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
                      {m.time}
                    </span>
                  )}
                </div>
                {m.role === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-white/10 text-white flex items-center justify-center shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="w-7 h-7 rounded-lg bg-lime-400/10 border border-lime-400/20 text-lime-400 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="bg-zinc-900 border border-white/10 p-3.5 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                  <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse delay-150" />
                  <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse delay-300" />
                  <span className="text-xs text-gray-400 font-medium ml-1">Consulting career knowledge...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-4 py-2 bg-zinc-900/60 border-t border-white/5 overflow-x-auto scrollbar-hide flex gap-2">
            {SUGGESTED_QUERIES.map((sq, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(sq)}
                disabled={isLoading}
                className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white/5 hover:bg-lime-400 hover:text-black border border-white/10 text-[11px] text-gray-300 transition duration-200 disabled:opacity-50 shrink-0 flex items-center gap-1.5"
              >
                <span>{sq}</span>
                <ChevronRight className="w-3 h-3 opacity-60" />
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-3 bg-zinc-900 border-t border-white/10 flex items-center gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about GIS, PMP®, 50% budget saving, or AI delivery..."
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-lime-400/60 transition"
              disabled={isLoading}
            />
            <button 
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className="bg-lime-400 text-black p-2.5 rounded-full hover:bg-white active:scale-95 transition disabled:opacity-40 disabled:hover:bg-lime-400 shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChatAssistant;
