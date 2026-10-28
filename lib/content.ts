export const profile = {
  name: "Nandan P Menon",
  role: "Marketing & Business Analytics",
  tagline:
    "BBA graduate in Marketing with a minor in Finance, now pursuing a PGDM. Building a career where brand strategy meets research and data.",
  email: "nandanmenon07@gmail.com",
  phone: "+91 7010256810",
  phoneHref: "tel:+917010256810",
  location: "Kerala, India",
  portrait: "/images/nandan-portrait.png",
}

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/education", label: "Education" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/career-goals", label: "Career Goals" },
  { href: "/reflections", label: "Reflections" },
  { href: "/development-plan", label: "Development Plan" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const

export type DocumentFile = {
  title: string
  issuer: string
  date: string
  href: string
  preview: string
  pages?: number
}

export const documents = {
  resume: {
    title: "Resume",
    issuer: "Nandan P Menon",
    date: "2026",
    href: "/documents/nandan-p-menon-resume.pdf",
    preview: "/images/docs/nandan-p-menon-resume.jpg",
    pages: 2,
  },
  sipReport: {
    title: "SIP Report — Chola MS General Insurance",
    issuer: "Symbiosis Centre for Management Studies, Hyderabad",
    date: "Semester V",
    href: "/documents/chola-ms-sip-report.pdf",
    preview: "/images/docs/chola-ms-sip-report.jpg",
    pages: 43,
  },
  muthootReport: {
    title: "Internship Report — OOH Implementation",
    issuer: "Muthoot Finance, Marketing Department",
    date: "2026",
    href: "/documents/muthoot-ooh-internship-report.pdf",
    preview: "/images/docs/muthoot-ooh-internship-report.jpg",
    pages: 35,
  },
  degree: {
    title: "Provisional Degree Certificate",
    issuer: "Symbiosis International (Deemed University)",
    date: "13 May 2026",
    href: "/documents/provisional-degree-certificate.pdf",
    preview: "/images/docs/provisional-degree-certificate.jpg",
  },
  passing: {
    title: "Certificate of Passing — BBA",
    issuer: "Symbiosis International (Deemed University)",
    date: "13 May 2026",
    href: "/documents/certificate-of-passing.pdf",
    preview: "/images/docs/certificate-of-passing.jpg",
  },
  muthootCertificate: {
    title: "Internship Certificate",
    issuer: "Muthoot Finance Ltd., Head Office, Ernakulam",
    date: "31 Aug 2026",
    href: "/documents/muthoot-internship-certificate.pdf",
    preview: "/images/docs/muthoot-internship-certificate.jpg",
  },
  vasudhaiva: {
    title: "Vasudhaiva Kutumbakam — Value-Added Course",
    issuer: "SCMS, Hyderabad",
    date: "AY 2024–25",
    href: "/documents/vasudhaiva-kutumbakam-certificate.pdf",
    preview: "/images/docs/vasudhaiva-kutumbakam-certificate.jpg",
  },
} satisfies Record<string, DocumentFile>

export const certificates: DocumentFile[] = [
  documents.degree,
  documents.passing,
  documents.muthootCertificate,
  documents.vasudhaiva,
]

export const education = [
  {
    period: "2026 – 2028",
    title: "Post Graduate Diploma in Management (PGDM)",
    institution: "Muthoot Business School",
    location: "Kerala",
    status: "In progress",
    points: [
      "Enrolled in the PGDM programme, batch 2026–28.",
      "Completed a marketing internship at The Muthoot Group's Head Office during the programme.",
    ],
  },
  {
    period: "2023 – 2026",
    title: "Bachelor of Business Administration",
    institution: "Symbiosis Centre for Management Studies, Hyderabad",
    location: "Symbiosis International (Deemed University)",
    status: "Completed — CGPA 7.02 / 10",
    points: [
      "Major in Marketing, minor in Finance. Admitted to the BBA (Hons. / Hons. with Research) batch 2023–27.",
      "Passed the BBA examination in the Even 2026 session; the degree is to be conferred at SIU's convocation in November/December 2026.",
      "Multidisciplinary coursework undertaken under SIU faculty, including the Vasudhaiva Kutumbakam value-added course (AY 2024–25).",
      "Semester V Summer Internship Project on marketing and distribution at Chola MS General Insurance.",
    ],
  },
  {
    period: "2014 – 2023",
    title: "ICSE & ISC",
    institution: "Riverside Public School",
    location: "Kotagiri, Nilgiris, Tamil Nadu",
    status: "ICSE 85% · ISC 75%",
    points: [
      "Represented the school in U-13, U-17 and U-19 cricket tournaments, and the Nilgiris District in U-19 cricket.",
    ],
  },
]

export const skillGroups = [
  {
    title: "Marketing & Brand Strategy",
    summary:
      "Applied through out-of-home campaign planning and insurance distribution research.",
    skills: [
      "Brand analysis",
      "OOH media planning",
      "Site evaluation & selection",
      "Distribution channel analysis",
      "Marketing promotions",
    ],
    evidence: "Muthoot Finance OOH internship; Chola MS SIP",
  },
  {
    title: "Research & Analysis",
    summary:
      "Designing questionnaires, gathering primary data and turning responses into findings and recommendations.",
    skills: [
      "Questionnaire design",
      "Primary & secondary research",
      "Comparative analysis",
      "Cost comparison",
      "Recommendation writing",
    ],
    evidence: "76 respondents surveyed across three groups at Chola MS",
  },
  {
    title: "Data & Digital Tools",
    summary:
      "Organising data by respondent group, charting it, and running campaign workflows digitally.",
    skills: ["MS Excel", "Tableau", "Power BI", "AppSheet workflows", "Content & digital design"],
    evidence: "Excel analysis in SIP; AppSheet tracking for 200+ OOH sites",
  },
  {
    title: "Coordination & Leadership",
    summary:
      "Working across stakeholders and teams — on the field, in tournaments and in campaign operations.",
    skills: [
      "Vendor coordination",
      "Stakeholder follow-up",
      "Team captaincy",
      "Event management",
      "Handover & training",
    ],
    evidence: "Captain, college cricket & volleyball; SIU Sports Council",
  },
  {
    title: "Communication",
    summary:
      "Clear written and verbal communication for reports, presentations and professional correspondence.",
    skills: ["Report writing", "Presentations", "Professional email", "Negotiation support"],
    evidence: "Two full-length reports; vendor negotiations under guidance",
  },
]

export type Project = {
  slug: string
  title: string
  short: string
  category: string
  context: string
  period: string
  role: string
  summary: string
  problem: string
  objectives: string[]
  methods: { label: string; detail: string }[]
  stats?: { value: string; label: string }[]
  findings?: { group: string; items: { area: string; finding: string }[] }[]
  outcomes: string[]
  learnings: string[]
  documents: DocumentFile[]
}

export const projects: Project[] = [
  {
    slug: "muthoot-ooh-campaign",
    title: "OOH Implementation, Coordination & Monitoring",
    short: "Muthoot Finance — Marketing Internship",
    category: "Internship",
    context: "Marketing Department (Branch Level Marketing), The Muthoot Group, Head Office, Ernakulam",
    period: "30 June 2026 – 31 August 2026",
    role: "Marketing Intern",
    summary:
      "Supported an out-of-home advertising campaign from site evaluation through vendor coordination, digital workflow monitoring and handover, across Tamil Nadu, Karnataka and Hyderabad.",
    problem:
      "A multi-region OOH campaign involves many sites, vendors and approval layers. The marketing team needed sites evaluated for visibility and cost, quotations compared, and proofs tracked through an approval chain running from vendors to regional, zonal and audit managers.",
    objectives: [
      "Understand how Branch Level Marketing activities are planned and coordinated.",
      "Gain practical exposure to OOH site evaluation, selection and campaign planning.",
      "Learn how visibility, traffic, cost, location and branch proximity shape site selection.",
      "Use the AppSheet workflow for campaign monitoring, proof submission and approval tracking.",
      "Develop professional communication with regional, zonal, audit, IT and vendor stakeholders.",
    ],
    methods: [
      {
        label: "Site evaluation",
        detail:
          "Reviewed recce sites with Regional and Zonal Marketing Managers, rating traffic and visibility on a 1–5 scale alongside cost, market potential and proximity to the nearest branch.",
      },
      {
        label: "Commercial coordination",
        detail:
          "Shared site details with vendors, collected and compared quotations, and supported price negotiations under the manager's direction. Final commercial decisions stayed with management.",
      },
      {
        label: "Workflow testing",
        detail:
          "Created test campaigns in AppSheet to check how approvals and rejections moved between stages, and reported workflow issues to the IT team for correction.",
      },
      {
        label: "Live monitoring",
        detail:
          "Tracked sites, uploaded and checked proofs, monitored approval status and followed up with internal teams and vendors.",
      },
    ],
    stats: [
      { value: "150+", label: "Recce sites reviewed (Tamil Nadu)" },
      { value: "105", label: "Sites shortlisted" },
      { value: "39", label: "Sites tracked in Karnataka" },
      { value: "85", label: "Sites tracked in Hyderabad" },
    ],
    outcomes: [
      "Contributed to shortlisting 105 sites from more than 150 reviewed across Tamil Nadu.",
      "Extended tracking and monitoring to 124 additional sites in Karnataka and Hyderabad.",
      "Helped surface AppSheet workflow issues during testing, before the system went live.",
      "Took part in purchase order drafting, handed over campaign data and trained a colleague on the workflow.",
    ],
    learnings: [
      "The cheapest site is not automatically the best — visibility and traffic can justify a higher cost.",
      "Documentation, data accuracy and timely follow-up keep a multi-stakeholder campaign moving.",
      "A good handover is part of the job: the work has to continue after you leave.",
    ],
    documents: [documents.muthootCertificate, documents.muthootReport],
  },
  {
    slug: "chola-ms-marketing-distribution",
    title: "Marketing & Distribution through Prime Agency of Chola MS",
    short: "Summer Internship Project (SIP) research",
    category: "Academic Research",
    context: "Cholamandalam MS General Insurance Company Ltd. · SCMS Hyderabad, Semester V",
    period: "BBA Semester V",
    role: "Researcher (guided by Dr. Syed Masroor Hassan, Assistant Professor)",
    summary:
      "A study of how Chola MS recruits, manages and supports its agent network, combining field observation, structured questionnaires and company documents to identify operational issues and recommend improvements.",
    problem:
      "Insurance agents are a key distribution channel for general insurers. The study set out to understand ground-level recruitment, sales and agent engagement at Chola MS, and where the process was creating friction.",
    objectives: [
      "Understand the structure, operations and regulatory framework of the Indian general insurance industry.",
      "Review the business model and financial performance of Chola MS General Insurance.",
      "Examine insurance distributors, with focus on agent hiring, training and management.",
      "Understand policy issuance, commission processing, claims and renewals at Chola MS.",
      "Identify key problems in the agent network and develop recommendations.",
    ],
    methods: [
      {
        label: "Direct observation",
        detail:
          "Shadowed field managers and staff to see their day-to-day activities and interactions with agents and customers.",
      },
      {
        label: "Telephone questionnaires",
        detail:
          "Collected qualitative and quantitative responses on hiring, sales, operational difficulties and agent satisfaction.",
      },
      {
        label: "Data recording in Excel",
        detail:
          "Organised responses into sheets by respondent group and built charts and graphs to analyse them.",
      },
      {
        label: "Secondary research",
        detail: "Reviewed internal reports, financial statements, training material and industry publications.",
      },
    ],
    stats: [
      { value: "76", label: "Total respondents" },
      { value: "50", label: "Insurance agents" },
      { value: "20", label: "Sales managers" },
      { value: "6", label: "Area managers" },
    ],
    outcomes: [
      "Identified recruitment-target pressure, claims-processing delays and back-end IT support as key issues.",
      "Proposed a 3:1 field discipline model for Sales Manager recruitment.",
      "Proposed a “Claim Tracker Lite” widget in the SAHAI app for real-time claim status.",
      "Recommended cyber-awareness training and SME outreach to support Cyber Care policy sales.",
    ],
    learnings: [
      "How the Indian general insurance sector and IRDAI regulation shape distribution.",
      "How to design questionnaires for different respondent groups and organise the data for analysis.",
      "How to turn field-level problems into specific, actionable recommendations.",
    ],
    documents: [documents.sipReport],
  },
  {
    slug: "insurance-agent-preferences",
    title: "Comparative Study in Insurance Distribution & Agent Preferences",
    short: "Comparative analysis across three respondent groups",
    category: "Academic Research",
    context: "Chola MS General Insurance — questionnaire analysis (SIP report, section 4.12)",
    period: "BBA Semester V",
    role: "Researcher — questionnaire design, administration and analysis",
    summary:
      "A comparison of recruitment targets, incentives and operational challenges across Area Managers, Sales Managers and Insurance Agents, including agent loyalty and insurer preference.",
    problem:
      "Each level of the sales force experiences the distribution channel differently. Comparing their responses side by side shows where targets, incentives and support fall out of alignment.",
    objectives: [
      "Compare recruitment targets, incentives and challenges across three levels of the sales force.",
      "Assess agent loyalty and which insurer agents treat as primary.",
      "Rate key processes — policy issuance, commission, renewals and claims — from the agent's perspective.",
    ],
    methods: [
      {
        label: "Structured questionnaires",
        detail:
          "Separate questionnaires for Area Managers, Sales Managers and Agents, with agents grouped by tenure (M0–M3, M4–M12, over M12).",
      },
      {
        label: "Comparative analysis",
        detail:
          "Compared responses across groups on targets, incentive expectations, review frequency, career goals and support needs.",
      },
      {
        label: "Process ratings",
        detail: "Agents rated policy issuance, commission, renewals and claims on a 1–5 scale.",
      },
    ],
    stats: [
      { value: "60%", label: "Agents using Chola MS as primary insurer" },
      { value: "4.5", label: "Avg. rating — policy issuance" },
      { value: "4.44", label: "Avg. rating — commission" },
      { value: "3.46", label: "Avg. rating — claims" },
    ],
    findings: [
      {
        group: "Area Managers",
        items: [
          { area: "Recruitment targets (June)", finding: "Range from 6 to 22 agents" },
          { area: "GWP targets", finding: "Vary between ₹26.32 Cr and ₹64.8 Cr" },
          { area: "Review frequency", finding: "Mostly daily" },
          { area: "Career goals", finding: "Majority aspire to become Regional Managers" },
        ],
      },
      {
        group: "Sales Managers",
        items: [
          { area: "Recruitment challenges", finding: "Document availability and payout structure" },
          { area: "Activation barriers", finding: "Discounts, payout and high minimum target premium" },
          { area: "Incentive expectations (June)", finding: "Most expect ₹30,000–₹40,000" },
          { area: "Support needs", finding: "Delayed claims service and back-end IT support" },
        ],
      },
      {
        group: "Insurance Agents",
        items: [
          { area: "Primary insurer", finding: "60% work with Chola MS as their primary insurer" },
          { area: "Motivation", finding: "Sales Manager relationship, commission handling and Zenith Club" },
          { area: "Highest rated", finding: "Policy issuance (4.5) and commission (4.44)" },
          { area: "Lowest rated", finding: "Renewals (3.8) and claims (3.46)" },
        ],
      },
    ],
    outcomes: [
      "Showed that claims and renewals — not sales processes — are the weakest points in the agent experience.",
      "Linked Sales Manager support needs directly to the low claims rating reported by agents.",
      "Provided the evidence base for the SIP report's recommendations.",
    ],
    learnings: [
      "Looking at the same channel from three levels reveals problems a single viewpoint would miss.",
      "Relationships and recognition programmes matter alongside commission in agent loyalty.",
    ],
    documents: [documents.sipReport],
  },
  {
    slug: "red-rope-service-learning",
    title: "Service-Learning Internship",
    short: "Red Rope NGO, Hyderabad",
    category: "Community Engagement",
    context: "Red Rope NGO, Hyderabad",
    period: "During BBA",
    role: "Service-Learning Intern",
    summary:
      "Completed 120 hours of service, conducting awareness drives and visiting juvenile homes to support underprivileged communities.",
    problem:
      "Service learning connects classroom learning with community needs, asking students to contribute time and effort to organisations working with vulnerable groups.",
    objectives: [
      "Contribute to awareness drives organised by the NGO.",
      "Support underprivileged communities through visits to juvenile homes.",
    ],
    methods: [
      { label: "Awareness drives", detail: "Took part in community awareness activities run by Red Rope." },
      { label: "Outreach visits", detail: "Visited juvenile homes as part of the NGO's support programme." },
    ],
    stats: [{ value: "120", label: "Hours of service" }],
    outcomes: ["Completed 120 hours of service and earned the Service-Learning Module certificate."],
    learnings: [
      "Communication and empathy matter as much in community work as in professional settings.",
    ],
    documents: [],
  },
]

export const careerGoals = {
  statement:
    "I want to build a career in marketing where creative brand thinking is backed by research and data — understanding customers and markets well enough to make decisions that hold up.",
  shortTerm: {
    horizon: "Next 1–2 years",
    items: [
      "Complete the PGDM with a strong grounding in marketing strategy and analytics.",
      "Build on the OOH internship with further hands-on campaign and brand work.",
      "Deepen proficiency in Power BI and Tableau through applied projects.",
    ],
  },
  longTerm: {
    horizon: "3–5 years and beyond",
    items: [
      "Grow into a brand or marketing management role that owns strategy end to end.",
      "Lead market research that informs product, distribution and communication decisions.",
      "Combine sector knowledge — financial services, insurance, automobiles — with marketing expertise.",
    ],
  },
  roles: [
    "Brand Strategy",
    "Market Research",
    "Marketing Analytics",
    "Business Analysis",
    "Media & Campaign Planning",
  ],
  industries: ["Financial Services", "Insurance", "Automobiles", "Consumer Brands"],
}

export const reflections = [
  {
    title: "What insurance research taught me about the field",
    body: "At Chola MS, talking to Area Managers, Sales Managers and agents showed me that a distribution channel is really a chain of people with different pressures. Targets look clean on paper; on the ground they meet document shortages, payout questions and slow claims. Comparing the three groups taught me to look for where incentives and support stop lining up.",
  },
  {
    title: "From classroom concepts to a live campaign",
    body: "The Muthoot internship turned site selection from a theory into a trade-off I had to make every day. I learnt that a more expensive hoarding can be the better choice if visibility and traffic justify it, and that a campaign only moves when someone follows up on every quotation, proof and approval.",
  },
  {
    title: "Leadership outside the classroom",
    body: "Captaining the college cricket and volleyball teams and serving on the SIU Sports Council taught me to manage people, plan events under time pressure and stay composed when things don't go to plan. The same habits carried into coordinating vendors and regional managers.",
  },
  {
    title: "Where I still need to grow",
    body: "Writing two long reports showed me that my analysis is strongest when it is tied to clear data. I want to sharpen my advanced analytics, become more confident presenting findings to senior stakeholders, and build broader exposure to brand strategy beyond a single campaign.",
  },
]

export const developmentPlan = [
  {
    area: "Advanced data analytics",
    current: "Working knowledge of Excel, Tableau and Power BI from coursework and project analysis.",
    target: "Build interactive marketing dashboards and handle larger datasets independently.",
    actions: ["Complete a Power BI certification", "Rebuild SIP findings as an interactive dashboard"],
    timeline: "Next 6 months",
  },
  {
    area: "Brand strategy",
    current: "Exposure to campaign execution through OOH planning and site evaluation.",
    target: "Understand positioning, brand architecture and campaign measurement end to end.",
    actions: ["Take PGDM electives in brand management", "Write brand analyses of companies in target sectors"],
    timeline: "During PGDM",
  },
  {
    area: "Presentation & stakeholder communication",
    current: "Experienced in reports, presentations and professional coordination with vendors and managers.",
    target: "Present research and recommendations confidently to senior decision-makers.",
    actions: ["Present at case competitions", "Seek feedback on every major presentation"],
    timeline: "Ongoing",
  },
  {
    area: "Digital marketing",
    current: "Content creation and digital design skills; DOOH exposure in the Muthoot campaign.",
    target: "Plan and measure integrated campaigns across offline and digital channels.",
    actions: ["Complete a digital marketing certification", "Run a small measured campaign project"],
    timeline: "Next 12 months",
  },
]

export const leadership = [
  "Captain of the college cricket and volleyball teams",
  "Member, Symbiosis International University Sports Council (2023–2027)",
  "Represented the college in futsal, volleyball and basketball",
  "Represented the Nilgiris District in U-19 cricket",
  "Assisted in organising multiple college-level sports tournaments",
]

export const interests = ["Coin collection", "Automobiles & industry trends", "Cricket, football & volleyball", "Music"]
