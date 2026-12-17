export type ServicePoint = {
  title: string;
  description: string;
};

export type ServiceProcessStep = {
  title: string;
  description: string;
};

export type ServiceCard = {
  slug: string;
  title: string;
  tagline: string;
  blurb: string;
  img: string;
  heroImg?: string;
  headline: string;
  introduction: string;
  overview: string[];
  mainPoints: ServicePoint[];
  process: ServiceProcessStep[];
  idealFor: string[];
  reassurance: {
    title: string;
    body: string;
  };
};

export const servicesFancy: ServiceCard[] = [
  {
    slug: "armed-response",
    title: "Armed Response",
    tagline: "24/7 Tactical Dispatch & Emergency Intervention",
    img: "/assets/services/armed.webp",
    heroImg: "/assets/services/armed-service.jpg",
    blurb: "Rapid, GPS-dispatched armed reaction officers backed by our 24/7 control room across Klerksdorp and surrounds.",
    headline: "Fast, decisive intervention when every second matters.",
    introduction:
      "When an alarm triggers or an emergency unfolds, you need more than a promise—you need a trained, strategically positioned reaction unit already moving toward your property. Molale Security’s Armed Response division operates around the clock from our Klerksdorp command center to protect your family, staff, and high-value assets.",
    overview: [
      "Our armed reaction officers patrol defined sectors across Klerksdorp, Orkney, Stilfontein, Vaal Reefs, and neighboring communities so the closest vehicle is dispatched the moment an alert reaches our 24/7 control room. Every unit is GPS-tracked, radio-linked, and briefed on site-specific access and emergency procedures before an incident ever occurs.",
      "Upon arrival, officers conduct a disciplined perimeter assessment, secure entry points, and coordinate directly with you and SAPS where required. You are never left in the dark—our control room keeps you updated throughout the incident and follows up with a clear digital incident report for your records and insurance compliance.",
    ],
    mainPoints: [
      {
        title: "Strategically Positioned Patrol Fleet",
        description:
          "Reaction vehicles are stationed in active sector zones so dispatch times stay rapid and predictable day and night.",
      },
      {
        title: "24/7 Control Room Oversight",
        description:
          "Direct live link between your alarm signal, our control room operators, and field reaction officers with real-time GPS tracking.",
      },
      {
        title: "Disciplined Tactical Training",
        description:
          "PSIRA-registered armed officers trained in firearm competency, threat assessment, perimeter sweeps, and lawful de-escalation.",
      },
      {
        title: "SAPS Liaison & Clear Reporting",
        description:
          "Established emergency escalation protocols with local SAPS and medical services, supported by timestamped digital incident logs.",
      },
    ],
    process: [
      {
        title: "Signal or Distress Alert",
        description:
          "An alarm activation, panic button, or emergency call is logged immediately in our 24/7 Klerksdorp control room.",
      },
      {
        title: "Nearest Unit Dispatched",
        description:
          "GPS telemetry identifies and dispatches the closest reaction vehicle while operators verify keyholder details.",
      },
      {
        title: "Tactical Perimeter Check",
        description:
          "Officers arrive on site, inspect access points and boundaries, neutralise active threats lawfully, and secure the premises.",
      },
      {
        title: "Client Update & Incident Log",
        description:
          "You receive confirmation that your site is safe, followed by a documented incident report for complete accountability.",
      },
    ],
    idealFor: [
      "Private Homes & Families",
      "Residential Estates & Complexes",
      "Retail Stores & Forecourts",
      "Commercial Offices & Warehouses",
      "Industrial & Mining Sites",
      "Schools & Community Clinics",
    ],
    reassurance: {
      title: "Peace of mind backed by real accountability",
      body: "Every armed response officer is PSIRA-registered, vetted, and continuously assessed for firearm and tactical readiness. You receive transparent response logs and direct 24/7 access to our control room—never an unanswered line.",
    },
  },
  {
    slug: "physical-guarding",
    title: "Physical Guarding",
    tagline: "Visible Deterrence & Disciplined On-Site Asset Protection",
    img: "/assets/services/guard.webp",
    heroImg: "/assets/services/guarding-service.jpg",
    blurb: "PSIRA-registered, vetted static and patrolling security officers protecting residential, commercial, and industrial sites 24/7.",
    headline: "A calm, vigilant presence that keeps your people and assets safe.",
    introduction:
      "Entrusting someone with the safety of your premises, employees, residents, or stock is a major decision. Molale Security’s Physical Guarding division provides disciplined, well-presented, PSIRA-registered officers who serve as both a strong visible deterrent and a reassuring first point of contact on your site.",
    overview: [
      "Before a single officer is posted, our operations team walks your property with you to identify entry vulnerabilities, high-value asset zones, and visitor flow. From that assessment we build written Site Post Orders tailored specifically to your site—covering access control, vehicle and delivery searches, key management, patrol routes, and emergency escalation.",
      "We know that consistency matters as much as presence. Our guards are vetted for integrity, professionally uniformed, and supported by digital patrol tracking, regular unannounced supervisory site visits, and 24/7 backup from our control room and armed response units—so your site remains secure on every shift, including nights, weekends, and public holidays.",
    ],
    mainPoints: [
      {
        title: "Vetted, PSIRA-Registered Officers",
        description:
          "Every guard undergoes criminal record screening, credential verification, and site-specific induction before deployment.",
      },
      {
        title: "Strict Access & Perimeter Control",
        description:
          "Thorough visitor sign-in, contractor verification, vehicle checks, and delivery logging to protect stock and prevent unauthorised entry.",
      },
      {
        title: "Active Digital Patrol Verification",
        description:
          "Scheduled foot patrols and clock-point tracking verify that officers remain alert, mobile, and accountable throughout every shift.",
      },
      {
        title: "Supervisory Visits & 24/7 Backup",
        description:
          "Dedicated area managers conduct routine site inspections and service reviews, backed by immediate control room and armed reaction support.",
      },
    ],
    process: [
      {
        title: "On-Site Risk Assessment",
        description:
          "We inspect your premises, access gates, lighting, and operational hours to map out exact security vulnerabilities.",
      },
      {
        title: "Custom Site Post Orders",
        description:
          "We draft clear written duties, visitor rules, shift rosters, and emergency escalation paths for your approval.",
      },
      {
        title: "Vetted Officer Deployment",
        description:
          "Briefed, uniformed officers matched to your environment are deployed with full handover and supervisory oversight.",
      },
      {
        title: "Ongoing Audits & Reporting",
        description:
          "You receive regular occurrence-book summaries, incident reports, and scheduled SLA reviews to keep standards consistently high.",
      },
    ],
    idealFor: [
      "Residential Estates & Townhouse Complexes",
      "Commercial Office Parks",
      "Retail Centres & Warehouses",
      "Mining & Industrial Facilities",
      "Active Construction Sites",
      "Schools, Colleges & Clinics",
    ],
    reassurance: {
      title: "Your property protected as if it were our own",
      body: "We never deploy unbriefed or unvetted personnel. Every site operates under written SLAs, documented occurrence logs, and active supervisory checks—giving you reliable, professional protection around the clock.",
    },
  },
  {
    slug: "vip-protection",
    title: "VIP Protection",
    tagline: "Discreet Executive & Close Protection Services",
    img: "/assets/services/vip.jpg",
    heroImg: "/assets/services/vip-service.jpg",
    blurb: "Highly trained Close Protection Officers delivering calm, discreet personal safety and secure transit for executives and dignitaries.",
    headline: "Unobtrusive personal security engineered around your schedule.",
    introduction:
      "True executive protection should give you freedom of movement—not attract unwanted attention. Molale Security’s VIP Protection division provides vetted, tactically trained Close Protection Officers (CPOs) who safeguard executives, dignitaries, visiting delegations, and private families with discretion, poise, and meticulous forward planning.",
    overview: [
      "Effective close protection begins well before you step out the door. Our detail leaders conduct advance route reconnaissance, venue security sweeps, and contingency planning—identifying safe arrival points, alternate routes, and nearest medical facilities so potential risks are neutralised quietly in the background.",
      "Whether you require a dedicated protection officer for a high-profile business visit, secure airport and inter-provincial transit, or ongoing family protection, our team adapts seamlessly to your itinerary and protocol expectations while maintaining strict confidentiality at all times.",
    ],
    mainPoints: [
      {
        title: "Accredited Close Protection Officers",
        description:
          "Specially trained CPOs skilled in threat recognition, protective formations, defensive tactics, and calm crisis management.",
      },
      {
        title: "Advance Route & Venue Scouting",
        description:
          "Pre-arrival assessments of hotels, conference venues, and travel corridors to eliminate bottlenecks and exposure.",
      },
      {
        title: "Secure Executive Transit",
        description:
          "Defensive and evasive driving protocols ensuring safe, punctual movement across urban, regional, and high-risk routes.",
      },
      {
        title: "Absolute Discretion & Confidentiality",
        description:
          "Officers bound by strict privacy standards who integrate smoothly into corporate, diplomatic, and family environments.",
      },
    ],
    process: [
      {
        title: "Confidential Threat Briefing",
        description:
          "We assess your risk profile, travel dates, public visibility, and personal preferences in complete confidence.",
      },
      {
        title: "Route & Venue Reconnaissance",
        description:
          "Our team surveys primary and backup routes, entry/exit protocols, and venue layouts ahead of your arrival.",
      },
      {
        title: "Detail Assignment & Briefing",
        description:
          "Matched CPOs are briefed on itinerary timings, communication protocols, and emergency extraction plans.",
      },
      {
        title: "Discreet Execution & Debrief",
        description:
          "Seamless protection throughout every movement, supported by 24/7 command-center coordination until safe completion.",
      },
    ],
    idealFor: [
      "Corporate Executives & Board Members",
      "Visiting International Delegations",
      "Public Figures & Dignitaries",
      "High-Net-Worth Families",
      "High-Risk Asset & Cash Escorts",
      "Private Events & Conferences",
    ],
    reassurance: {
      title: "Confidentiality, poise, and total preparedness",
      body: "Our VIP details combine quiet professionalism with thorough contingency planning—so you can focus completely on your business, event, or family knowing every movement is protected.",
    },
  },
  {
    slug: "alarm-installation",
    title: "Alarm Installation",
    tagline: "Engineered Intruder Detection & 24/7 Response Integration",
    img: "/assets/services/alarm-installation.jpg",
    blurb: "Professional intruder alarm installation, upgrades, and maintenance seamlessly linked to our 24/7 control room.",
    headline: "Reliable early-warning protection tailored to your property.",
    introduction:
      "A well-designed intruder alarm system is your property’s first line of electronic defense—alerting you and our 24/7 control room the instant an unauthorised perimeter breach occurs. Molale Security designs, installs, upgrades, and maintains dependable alarm systems built for South African homes, businesses, and industrial sites.",
    overview: [
      "Every property has unique entry points, blind spots, and daily routines. Rather than fitting an off-the-shelf kit, our technical team evaluates your doors, windows, roof spaces, and outdoor perimeter to specify the right combination of control panels, keypads, indoor motion detectors, magnetic contacts, and outdoor beams.",
      "We engineer installations for real-world reliability—including clean, tamper-resistant cabling, battery backup readiness for power outages, pet-friendly zoning where needed, and direct signal communication to our Klerksdorp control room for immediate armed response dispatch. Before handover, we test every zone with you and walk you through effortless day-to-day arming and disarming.",
    ],
    mainPoints: [
      {
        title: "Custom Intrusion System Design",
        description:
          "Tailored indoor motion sensors, magnetic door/window contacts, panic buttons, and outdoor perimeter beams mapped to your layout.",
      },
      {
        title: "Direct 24/7 Control Room Linkage",
        description:
          "Seamless alarm transmitter integration so intrusion, panic, and tamper signals trigger immediate armed response dispatch.",
      },
      {
        title: "Power-Resilient Reliability",
        description:
          "Quality battery backup sizing, low-battery alerts, and routine technical checks designed to keep your system active during load-shedding.",
      },
      {
        title: "Upgrades, Repairs & Maintenance",
        description:
          "Fault finding, zone expansions, and modernisation of existing alarm panels so your investment stays dependable year after year.",
      },
    ],
    process: [
      {
        title: "Perimeter & Risk Assessment",
        description:
          "A technician visits your property to assess entry points, outdoor zones, lifestyle needs, and existing wiring.",
      },
      {
        title: "Tailored System Specification",
        description:
          "You receive a clear, itemised quotation recommending reliable hardware and zone layout with no hidden surprises.",
      },
      {
        title: "Neat, Compliant Installation",
        description:
          "Our technicians install panels, detectors, beams, and sirens cleanly, following strict industry installation standards.",
      },
      {
        title: "Zone Testing & User Handover",
        description:
          "Every sensor and control-room signal is live-tested, followed by full hands-on training for your family or staff.",
      },
    ],
    idealFor: [
      "Family Homes & Townhouses",
      "Residential Estates & Complexes",
      "Offices & Commercial Suites",
      "Retail Shops & Stockrooms",
      "Warehouses & Logistics Yards",
      "Farms, Plots & Industrial Premises",
    ],
    reassurance: {
      title: "Installed properly, tested thoroughly, supported long-term",
      body: "We stand behind our workmanship with clean installations, live signal verification to our 24/7 monitoring center, and responsive local technicians whenever you need maintenance or upgrades.",
    },
  },
  {
    slug: "screening",
    title: "Screening",
    tagline: "Pre-Employment Vetting, Background Checks & Access Integrity",
    img: "/assets/services/screening.webp",
    blurb: "Thorough criminal record checks, ID validation, and credential verification to help you hire and grant access with confidence.",
    headline: "Protect your organisation from internal risk before day one.",
    introduction:
      "Protecting your business isn’t only about locking the perimeter—it’s also about knowing you can trust the people inside it. Molale Security’s Screening division helps employers, estates, and industrial operators verify the identity, history, and qualifications of prospective staff, contractors, and vendors before granting access to sensitive sites or assets.",
    overview: [
      "Insider theft, fraudulent qualifications, and unverified contractors can expose your organisation to financial loss, safety liabilities, and reputational damage. Our screening workflows follow lawful, consent-based South African verification standards (aligned with POPIA) to give your HR and operations teams accurate, dependable clearance results.",
      "From single pre-employment background checks to high-volume contractor onboarding for mining, logistics, and construction projects, we deliver clear, easy-to-read verification reports with fast turnaround times so your hiring and site access keep moving safely.",
    ],
    mainPoints: [
      {
        title: "Criminal Record Verification",
        description:
          "Lawful, consent-based fingerprint and database criminal record checks to flag prior convictions before onboarding.",
      },
      {
        title: "ID & Qualification Validation",
        description:
          "Confirmation of South African ID numbers, driver’s licences, professional registrations, and academic credentials.",
      },
      {
        title: "Contractor & Site Access Vetting",
        description:
          "Structured clearance checks for third-party contractors, drivers, and temporary workers entering high-value sites.",
      },
      {
        title: "POPIA-Aligned Confidentiality",
        description:
          "All personal data and verification outcomes are handled securely with documented applicant consent and strict privacy controls.",
      },
    ],
    process: [
      {
        title: "Consent & Document Intake",
        description:
          "We collect signed applicant consent and required identity or qualification documents securely.",
      },
      {
        title: "Database Cross-Referencing",
        description:
          "Credentials, identity records, and criminal histories are verified against authoritative databases.",
      },
      {
        title: "Clearance Reporting",
        description:
          "You receive a concise, structured report highlighting verified details and any risk indicators.",
      },
      {
        title: "Ongoing Contractor Audits",
        description:
          "Optional periodic re-screening and contractor clearance tracking for long-term sites and mining operations.",
      },
    ],
    idealFor: [
      "Mining & Industrial Contractors",
      "Logistics & Fleet Operators",
      "Corporate HR & Recruitment Teams",
      "Retail & Warehousing Operations",
      "Residential Estate Staff & Vendors",
      "Schools & Healthcare Providers",
    ],
    reassurance: {
      title: "Trusted people, lawful process, confident decisions",
      body: "Every check is conducted lawfully with documented consent and strict confidentiality—giving you reliable facts to safeguard your workplace, clients, and reputation.",
    },
  },
  {
    slug: "private-investigations",
    title: "Private Investigations",
    tagline: "Confidential Fact-Finding & Admissible Evidence Gathering",
    img: "/assets/services/investigate.webp",
    heroImg: "/assets/services/investigations.jpg",
    blurb: "Discreet corporate and private investigations delivering clear, lawful, and legally ready findings with strict confidentiality.",
    headline: "Clear answers and verified evidence—handled with total discretion.",
    introduction:
      "When you suspect internal theft, fraud, misconduct, or a breach of trust, speculation only creates more stress and risk. Molale Security’s Private Investigations division works quietly and methodically to uncover the facts, gather lawfully obtained evidence, and give you the clarity needed to protect your business or personal interests.",
    overview: [
      "Every investigation is handled on a strict need-to-know basis by experienced investigators who understand South African legal and labour-relations standards. Whether you are dealing with stock shrinkage, workplace fraud, employee misconduct, asset tracing, or sensitive private matters, we build an objective investigative plan focused on verifiable proof.",
      "At the conclusion of an assignment, you receive a comprehensive, chronologically documented report prepared to withstand scrutiny in disciplinary hearings, civil proceedings, or consultation with your legal counsel—so you can take decisive action with confidence.",
    ],
    mainPoints: [
      {
        title: "Workplace & Fraud Investigations",
        description:
          "Investigating internal theft, stock shrinkage, collusion, falsified claims, and corporate policy breaches.",
      },
      {
        title: "Discreet Field Observation",
        description:
          "Lawful, low-profile field intelligence and timeline verification conducted without tipping off subjects.",
      },
      {
        title: "Asset & Background Fact-Finding",
        description:
          "Tracing missing assets, verifying suspicious claims, and conducting deep due-diligence inquiries.",
      },
      {
        title: "Hearing- & Legal-Ready Reports",
        description:
          "Structured, objective evidence files and statements compiled for HR disciplinary panels, insurers, or legal teams.",
      },
    ],
    process: [
      {
        title: "Confidential Case Consultation",
        description:
          "We discuss your concerns privately, review existing facts, and define lawful investigative objectives.",
      },
      {
        title: "Investigative Plan & Scope",
        description:
          "You approve a clear scope, timeline, and communication schedule before field work begins.",
      },
      {
        title: "Discreet Evidence Collection",
        description:
          "Investigators gather corroborated facts, interviews, and lawful documentation while maintaining strict confidentiality.",
      },
      {
        title: "Comprehensive Final Dossier",
        description:
          "You receive a clear, professionally structured final report ready for executive decision-making or legal review.",
      },
    ],
    idealFor: [
      "Business Owners & Corporate Leadership",
      "HR & Labour Relations Teams",
      "Mining, Retail & Logistics Loss Prevention",
      "Insurance & Risk Managers",
      "Legal Counsel & Attorneys",
      "Private Individuals Seeking Discreet Clarity",
    ],
    reassurance: {
      title: "Strict confidentiality, objective truth, lawful standards",
      body: "Every case is treated with complete discretion and conducted within South African law—ensuring your privacy is protected and the findings you receive are credible and actionable.",
    },
  },
];
