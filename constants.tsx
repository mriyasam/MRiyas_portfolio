
import { Education, Experience, ProjectCaseStudy, Competency } from './types';

export const EDUCATION_DATA: Education[] = [
  {
    degree: "Master of Global Management",
    institution: "Royal Roads University",
    period: "Jan 2023 – Aug 2024",
    location: "Victoria, BC, Canada",
    description: "Advanced studies in global strategic leadership, international business, organizational management, and cross-cultural operations."
  },
  {
    degree: "Project Management Professional (PMP®)",
    institution: "Project Management Institute (PMI)",
    period: "Certified 2018",
    location: "Global",
    description: "Globally recognized credential in managing full project lifecycles including scope, schedule, budget, risk, quality, and stakeholder governance.",
    isCert: true
  },
  {
    degree: "Bachelor of Technology in IT",
    institution: "Mahatma Gandhi University",
    period: "Dec 2000 – Apr 2004",
    location: "Kerala, India",
    description: "Rigorous 4-year engineering curriculum focused on computer science, software engineering, database management, and network architecture."
  },
  {
    degree: "Certified Software Test Professional (CSTP)",
    institution: "STC",
    period: "2004",
    location: "Kochi, India",
    description: "Specialized credentials in Software Testing Life Cycle (STLC), verification, defect management, and automated test methodologies.",
    isCert: true
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    role: "Customer Success Manager",
    organization: "Naico Tech Inc.",
    period: "Jan 2026 – Present",
    location: "Edmonton, Alberta, Canada",
    type: "Software, AI & Digital Transformation",
    outcomes: [
      "Lead client discovery, proposal coordination, MVP planning, and customer relationship management for software, AI, and digital transformation initiatives.",
      "Serve as primary liaison between enterprise customers, executive leadership, and technical engineering teams.",
      "Gather RFP inputs, client requirements, and delivery feedback; coordinate cross-functional teams to shape proposals and ensure smooth transition into delivery.",
      "Conduct automated tool evaluations, support team training, and champion practical workflow improvements for agile execution."
    ]
  },
  {
    role: "Business Relations Manager",
    organization: "Cabot Technology Solutions Canada Inc.",
    period: "Sep 2024 – Dec 2025",
    location: "Hamilton, Ontario, Canada",
    type: "Software, AI & MedTech",
    outcomes: [
      "Led strategic pre-sales, client discovery, solution scoping, effort estimation, and proposal development for software, AI, and digital initiatives.",
      "Served as primary client contact, managed CRM opportunity tracking, and facilitated alignment between customer stakeholders and technical architects.",
      "Coordinated cross-functional teams across development, QA, UX, and data disciplines using Agile and hybrid methodologies.",
      "Drove account growth and established delivery continuity after proposal sign-off, ensuring client expectations were met."
    ]
  },
  {
    role: "Project Manager",
    organization: "Twozan Surveys",
    period: "Jan 2019 – Dec 2022",
    location: "Yanbu, Saudi Arabia",
    type: "Government GIS Program (CAD $4M / 12M SAR)",
    outcomes: [
      "Directed CAD $4M / 12M SAR utility GIS enhancement project for Royal Commission at Yanbu supporting Saudi Arabia's National Transformation Program (Vision 2030).",
      "Led multidisciplinary team of up to 30 resources (GIS analysts, draftsmen, survey crews, offshore specialists), delivering on-time and within budget.",
      "Successfully reduced costs by 50% on Tasks 1 & 2 by sourcing and qualifying a dedicated partner in India without sacrificing quality.",
      "Fast-tracked Task 2 in parallel with Task 1 during COVID-19 disruptions; single-handedly managed field operations, permitting, and monthly 70-80 document invoice packages.",
      "Honored with Best Performer Award (2022) and performance bonus for outstanding project management and client satisfaction."
    ]
  },
  {
    role: "Project Manager",
    organization: "Geographic Technologies Trading Est.",
    period: "Jun 2015 – Dec 2018",
    location: "Madinah, Saudi Arabia",
    type: "Municipal Spatial Data Infrastructure (SDI)",
    outcomes: [
      "Managed Spatial Data Infrastructure development comprising 4 core solutions: Map Viewer, Web Portal, Geodatabase Editor, and Metadata Portal.",
      "Aligned conflicting priorities across government agencies (Municipality, Telecom, Water, Electricity) to achieve consensus on shared data governance.",
      "Coordinated distributed teams across India, Turkey, Malaysia, and Egypt, maintaining strict milestone compliance."
    ]
  },
  {
    role: "Project Manager / Assistant PM / Project Lead / QA Lead",
    organization: "Naico IT Services Pvt. Ltd.",
    period: "Dec 2006 – Jun 2015",
    location: "Kerala, India",
    type: "Custom Software & Healthcare Delivery",
    outcomes: [
      "Promoted sequentially from QA Lead to Project Lead, Assistant PM, and Project Manager over 9 years of sustained high performance.",
      "Acted as Scrum Master & PM delivering custom software, electronic patient records (EPR) for UAE clinic networks, document management, and eCommerce solutions.",
      "Traveled onsite to client offices in the UAE to run discovery, blueprint legacy integrations, and conduct User Acceptance Testing (UAT).",
      "Received client appreciation award (2007) for exceptional quality leadership and test management."
    ]
  },
  {
    role: "Software Test Engineer",
    organization: "UAE Exchange & Financial Services (IT Division)",
    period: "Mar 2006 – Dec 2006",
    location: "Kerala, India",
    type: "Financial Services & Banking Systems",
    outcomes: [
      "Executed comprehensive functional, smoke, and regression test suites for high-throughput remittance and foreign exchange systems.",
      "Recognized with 'Best Software Tester Award' (2006) for defect detection rigor and testing precision."
    ]
  }
];

export const PROJECTS_DATA: ProjectCaseStudy[] = [
  {
    id: "gis-govt",
    title: "National Transformation GIS Utility Infrastructure (PID A-T-0089)",
    type: "Public Sector Infrastructure & Data Transformation",
    duration: "4 Years (2019 – 2022)",
    value: "CAD $4.0M (12M SAR)",
    scope: [
      "160,000+ input engineering records triaged and mapped to 3,500 target drawings",
      "13 comprehensive utility datasets (potable water, irrigation, electricity, sanitary, fiber optic, industrial wastewater)",
      "3-phase execution: Drawing Conversion (Task 1), Topo Map Discrepancy Analysis (Task 2), Hybrid Field Utility Tracing (Task 3)",
      "Full oversight of 30+ personnel onsite (surveyors, CAD operators, document controllers) + offshore specialists"
    ],
    responsibilities: [
      "End-to-end PMP lifecycle management: scope baselining, schedule control in MS Project, and risk mitigation",
      "Prepared comprehensive project management plan covering scope, cost, quality, communications, and procurement",
      "Financial controller managing monthly budgets, operational cashflows, and 70-80 document monthly invoicing packages",
      "Stakeholder alignment resolving competing priorities between Royal Commission GIS Section, Survey Section, and Engineering Department",
      "Devised hybrid non-destructive survey approach (GPR, radio detection, manhole visual survey) adapting to coastal soil constraints"
    ],
    impact: [
      "Completed Tasks 1 & 2 at 50% under budget through strategic global partner procurement",
      "Zero milestone failures during COVID-19 pandemic through schedule re-sequencing and parallel task execution",
      "Awarded Twozan Surveys 'Best Performer Award' (2022) with performance bonus for executive delivery excellence",
      "Delivered complete, verified underground geodatabase supporting ongoing city expansion under Vision 2030"
    ]
  },
  {
    id: "enterprise-sdi",
    title: "Municipal Spatial Data Infrastructure (SDI) Platform",
    type: "Government Digital Platform & Interoperability",
    duration: "3.5 Years (2015 – 2018)",
    value: "Enterprise Scale",
    scope: [
      "Four enterprise portal solutions: Map Viewer, Geodatabase Editor, Metadata Portal, and Web Administration Portal",
      "Inter-agency data integration covering Municipality, Telecom, Water, and Electricity Authorities",
      "Distributed development and testing across multidisciplinary international teams (Saudi Arabia, India, Turkey, Malaysia)"
    ],
    responsibilities: [
      "Facilitated stakeholder workshops to extract conflicting requirements and establish data sharing protocols",
      "Managed software delivery lifecycle (SDLC) using Agile Scrum methodologies with regular client sprint demos",
      "Conducted technical liaison between onsite municipal directors and offshore development teams",
      "Led User Acceptance Testing (UAT) and authored user guides, release notes, and executive status briefings"
    ],
    impact: [
      "Overcame inter-departmental data sharing reluctance through unified data governance frameworks",
      "Improved municipal planning cycle speed and infrastructure coordination by over 40%",
      "Established centralized spatial catalog accessible across municipal departments"
    ]
  },
  {
    id: "medtech-ai",
    title: "AI & Custom Software Client Success & Delivery",
    type: "Software, AI, MVP Planning & HealthTech",
    duration: "2024 – Present",
    value: "Multi-Client Portfolio",
    scope: [
      "Client discovery, proposal shaping, and MVP delivery roadmapping across Canada and the US",
      "Custom software, digital transformation, and MedTech applications",
      "Cross-functional coordination of software engineers, UX designers, QA testers, and data specialists"
    ],
    responsibilities: [
      "Lead technical discovery and solution architecture discussions with prospective enterprise customers",
      "Draft detailed Statements of Work (SOW), RFP responses, effort estimations, and delivery milestones",
      "Champion Agile/Scrum delivery practices, sprint planning, and risk management through deployment",
      "Evaluate automated tools and AI solutions to optimize organizational delivery workflows"
    ],
    impact: [
      "High client satisfaction rating and seamless handover from pre-sales to active engineering delivery",
      "Accelerated client onboarding and reduced proposal turnaround time by 30%",
      "Fostered long-term customer relationships driving recurring business expansion"
    ]
  }
];

export const INDEPENDENT_PROJECTS = [
  {
    title: "Bonjour French",
    description: "Interactive French-learning platform with structured lessons, multimedia resources, assessments, and progress tracking."
  },
  {
    title: "ComplyTrack",
    description: "Web application for managing compliance information, automating workflows, and preparing reports."
  },
  {
    title: "Grocery Shopping App",
    description: "Web application for organizing grocery lists and comparing price information while planning a shop."
  },
  {
    title: "Professional Portfolio",
    description: "Personal website with an Executive AI Assistant that answers questions about experience, qualifications, skills, and project work."
  }
];

export const DIGITAL_STRENGTHS = [
  {
    title: "Web Development & Hosting",
    description: "Website administration, CMS publishing, responsive design, AI-assisted development, and hosting troubleshooting.",
    tools: ["WordPress", "HTML5", "CSS", "Basic JavaScript", "cPanel", "Domain Management", "DNS & SSL", "GitHub", "Vercel"]
  },
  {
    title: "Content, UX & Business Analysis",
    description: "Content planning, writing, editing, and publishing. Requirements gathering, functional specifications, wireframes, prototypes, user guides, and training materials.",
    tools: ["Figma", "MockFlow", "Visio", "Microsoft 365", "Google Workspace"]
  },
  {
    title: "Web QA, Data & Automation",
    description: "Usability reviews, functional and cross-browser testing, link checks, defect management, user acceptance testing, and workflow automation.",
    tools: ["Supabase", "SQL", "Excel VBA", "KPI Dashboards", "Scripting"]
  }
];

export const COMPETENCIES: Competency[] = [
  { title: "Strategic Project Controls", icon: "clipboard-list" },
  { title: "Stakeholder Engagement", icon: "users" },
  { title: "Risk & Change Management", icon: "shield-alert" },
  { title: "Global Team Leadership", icon: "repeat" },
  { title: "Custom Software SDLC & STLC", icon: "code" },
  { title: "GIS & Spatial Ecosystems", icon: "map" },
  { title: "Agile, Scrum & Waterfall", icon: "building" },
  { title: "Quality Assurance & Governance", icon: "bar-chart" }
];

