export const SECTIONS = [
  { id: "hero", pages: 1.08 },
  { id: "process", pages: 1.42 },
  { id: "projects", pages: 2.2 },
  { id: "skills", pages: 1.28 },
  { id: "pricing", pages: 1.18 },
  { id: "contact", pages: 1.38 },
];

export function getSectionRanges() {
  const total = SECTIONS.reduce((sum, section) => sum + section.pages, 0);
  let acc = 0;
  const ranges = {};

  for (const section of SECTIONS) {
    const start = acc / total;
    acc += section.pages;
    ranges[section.id] = {
      start,
      end: acc / total,
      pages: section.pages,
    };
  }

  ranges.totalPages = total;
  return ranges;
}

export const RANGES = getSectionRanges();

export const copy = {
  nav: {
    process: { de: "Prozess", en: "Process" },
    projects: { de: "Projekte", en: "Projects" },
    skills: { de: "Technologie", en: "Technology" },
    agile: { de: "Agile Developer", en: "Agile Developer" },
    pricing: { de: "Preise", en: "Pricing" },
    contact: { de: "Kontakt", en: "Contact" },
    consult: { de: "Erstgespräch", en: "Consult" },
  },
  hero: {
    kicker: { de: "Moritz · Software Engineer", en: "Moritz · Software Engineer" },
    title: "Build. Automate. Scale.",
    headline: {
      de: ["Software", "vom Interface", "bis ins System."],
      en: ["Software", "from interface", "to infrastructure."],
    },
    meta: {
      de: ["Portfolio ©2026", "Frontend · Backend · Systeme"],
      en: ["Portfolio ©2026", "Frontend · Backend · Systems"],
    },
    role: { de: "Verfügbar für Projekte", en: "Available for projects" },
    spec: {
      role: "Software Engineer",
      stack: ["TypeScript", "Python", "Java", "C#"],
      experience: { de: "5+ Jahre", en: "5+ years" },
      shipped: { de: "10+ Produkte", en: "10+ products" },
      status: { de: "verfügbar", en: "available" },
      statusNote: { de: "für neue Projekte", en: "for new projects" },
    },
    subtitle: {
      de: "Ich bin Moritz, Software Engineer. Ich entwickle Webanwendungen über den gesamten Stack: präzise Frontends, belastbare Backends und Systeme, die im Betrieb zuverlässig skalieren.",
      en: "I'm Moritz, a software engineer. I build web applications across the full stack: precise frontends, robust backends and systems that scale reliably in production.",
    },
    cta: { de: "Projekt besprechen", en: "Discuss a project" },
    secondary: { de: "Projekte ansehen", en: "View projects" },
    stats: [
      { value: "5+", de: "Jahre Berufserfahrung", en: "Years of experience" },
      { value: "10+", de: "Produkte in Produktion", en: "Products in production" },
      { value: "4", de: "Sprachen im Einsatz", en: "Languages in production" },
    ],
    usps: [
      { de: "Architektur mit Weitblick", en: "Forward-looking architecture" },
      { de: "Frontend bis Infrastruktur", en: "Frontend to infrastructure" },
      { de: "TypeScript, Python, Java, C#", en: "TypeScript, Python, Java, C#" },
      { de: "Verantwortung über den Launch hinaus", en: "Ownership beyond launch" },
    ],
    scroll: { de: "Scrollen", en: "Scroll" },
  },
  process: {
    kicker: { de: "Vorgehen", en: "Approach" },
    title: { de: "Vom Konzept bis zum Betrieb.", en: "From concept to production." },
    states: {
      done: { de: "abgeschlossen", en: "passed" },
      run: { de: "läuft", en: "running" },
      wait: { de: "geplant", en: "queued" },
    },
    steps: [
      {
        number: "01",
        title: { de: "Analyse & Architektur", en: "Analysis & Architecture" },
        highlight: { de: "Anforderungen vor Implementierung", en: "Requirements before implementation" },
        desc: {
          de: "Ich analysiere Anforderungen, Datenflüsse und bestehende Systeme und leite daraus eine tragfähige Architektur ab — mit klaren Schnittstellen und realistischen Prioritäten.",
          en: "I analyse requirements, data flows and existing systems and derive a sound architecture from them — with clear interfaces and realistic priorities.",
        },
      },
      {
        number: "02",
        title: { de: "Entwicklung", en: "Development" },
        highlight: { de: "Iterativ und transparent", en: "Iterative and transparent" },
        desc: {
          de: "Umsetzung in kurzen Iterationen mit automatisierten Tests, Code-Reviews und regelmäßigen Releases. Der aktuelle Stand ist für Sie jederzeit nachvollziehbar.",
          en: "Delivery in short iterations with automated tests, code reviews and regular releases. You can follow the current state at any time.",
        },
      },
      {
        number: "03",
        title: { de: "Betrieb & Weiterentwicklung", en: "Operations & Evolution" },
        highlight: { de: "Verantwortung über den Launch hinaus", en: "Ownership beyond launch" },
        desc: {
          de: "Deployment, Monitoring und Performance-Optimierung gehören zum Projekt. Nach dem Go-live entwickle ich das System gezielt weiter.",
          en: "Deployment, monitoring and performance tuning are part of the project. After go-live I keep evolving the system deliberately.",
        },
      },
    ],
    benefits: {
      de: ["Transparenter Fortschritt", "Code in Ihrem Repository", "Betreuung nach Go-live"],
      en: ["Transparent progress", "Code in your repository", "Support after go-live"],
    },
  },
  projects: {
    kicker: { de: "Ausgewählte Projekte", en: "Selected work" },
    title: { de: "Projekte", en: "Projects" },
    items: [
      {
        name: "eingutertipp.de",
        icon: "refer",
        category: { de: "Lead & Empfehlungsmarketing", en: "Lead & Referral Marketing" },
        description: {
          de: "Empfehlungsmarketing-Plattform, die Unternehmen und ihre Kunden über Empfehlungen vernetzt.",
          en: "Referral marketing platform that connects businesses and their customers through recommendations.",
        },
        features: {
          de: ["Automatisches Lead-Routing", "Performance-Tracking", "Zahlungen über Stripe"],
          en: ["Automated lead routing", "Performance tracking", "Payments via Stripe"],
        },
        tech: ["Next.js", "Node.js", "MongoDB", "Stripe"],
        color: "#38bdf8",
      },
      {
        name: "Reebaq",
        icon: "feedback",
        category: { de: "AI Feedback Management", en: "AI Feedback Management" },
        description: {
          de: "KI-gestütztes Feedback-Management mit Sentiment-Analyse und Smart-Gutschein-System. Feedback wird zu Retention.",
          en: "AI-powered feedback management with sentiment analysis and a smart voucher system. Feedback becomes retention.",
        },
        features: {
          de: ["Sentiment-Analyse mit KI", "Smart-Gutschein-System", "Automatisierte Workflows"],
          en: ["AI sentiment analysis", "Smart voucher system", "Automated workflows"],
        },
        tech: ["React", "OpenAI", "MongoDB", "n8n"],
        color: "#c084fc",
      },
      {
        name: "Homelymatch",
        icon: "house",
        category: { de: "Digitaler Vermietungsprozess", en: "Digital rental process" },
        description: {
          de: "Digitaler Vermietungsprozess in der Schweiz und Deutschland.",
          en: "Digital rental process in Switzerland and Germany.",
        },
        features: {
          de: ["Bewerbung & Matching", "Übergabe digital", "CH & DE"],
          en: ["Applications & matching", "Digital handover", "CH & DE"],
        },
        tech: ["Next.js", "Supabase", "Redis"],
        color: "#f59e0b",
      },
      {
        name: "Inxole",
        icon: "shoe",
        category: { de: "3D-Einlagen", en: "3D insoles" },
        description: {
          de: "3D-Einlagen erstellen und bearbeiten.",
          en: "Create and edit 3D insoles.",
        },
        features: {
          de: ["3D-Modellierung", "Zuschnitt & Export", "Werkstatt-Workflow"],
          en: ["3D modelling", "Cut & export", "Workshop workflow"],
        },
        tech: ["Next.js", "Three.js", "MongoDB"],
        color: "#fb7185",
      },
      {
        name: "Kairos",
        icon: "clock",
        category: { de: "Zeitmanagement für Personal", en: "Staff time management" },
        description: {
          de: "Zeitmanagementsystem für Personal.",
          en: "Time management system for staff.",
        },
        features: {
          de: ["Allokationen & Monate", "HR-Stammdaten", "Exporte"],
          en: ["Allocations & months", "HR master data", "Exports"],
        },
        tech: ["Next.js", "FastAPI", "PostgreSQL"],
        color: "#818cf8",
      },
      {
        name: "Dreamfundr",
        icon: "coin",
        category: { de: "Dezentrale Funding-Plattform", en: "Decentralized Funding" },
        description: {
          de: "Ethereum-basierte Crowdfunding-Plattform mit Smart Contracts und transparenter Mittelverwendung.",
          en: "Ethereum-based crowdfunding platform with smart contracts and transparent fund usage.",
        },
        features: {
          de: ["Smart Contracts in Solidity", "Transparente Mittelverwendung", "Wallet-Anbindung"],
          en: ["Solidity smart contracts", "Transparent fund usage", "Wallet integration"],
        },
        tech: ["React", "Ethereum", "Solidity", "Web3.js"],
        color: "#fbbf24",
      },
    ],
  },
  skills: {
    kicker: { de: "Technologie", en: "Technology" },
    title: { de: "Technischer Fokus", en: "Technical focus" },
    body: {
      de: "Ich arbeite über den gesamten Stack und wähle Technologien nach Anforderung, nicht nach Gewohnheit. Im Frontend mit React, Next.js und TypeScript, im Backend mit Node.js, Python, Java und C#. Für Systeme, die wachsen müssen, setze ich auf Microservices, Event-Streaming mit Kafka und containerisierte Infrastruktur.",
      en: "I work across the full stack and choose technology by requirement, not by habit. React, Next.js and TypeScript on the frontend; Node.js, Python, Java and C# on the backend. For systems that need to grow, I rely on microservices, event streaming with Kafka and containerised infrastructure.",
    },
    layers: [
      {
        key: "frontend",
        name: "Frontend",
        level: { de: "Kernkompetenz", en: "Core" },
        hint: { de: "Schnelle, zugängliche Interfaces", en: "Fast, accessible interfaces" },
        items: ["React", "Next.js", "TypeScript", "Tailwind", "Three.js"],
        color: "#38bdf8",
      },
      {
        key: "backend",
        name: "Backend",
        level: { de: "Kernkompetenz", en: "Core" },
        hint: { de: "APIs und Geschäftslogik", en: "APIs and business logic" },
        items: ["Node.js", "Python", "Java", "C# / .NET", "SQL"],
        color: "#34d399",
      },
      {
        key: "systems",
        name: { de: "Systeme & Daten", en: "Systems & data" },
        level: { de: "Schwerpunkt", en: "Focus" },
        hint: { de: "Verteilte Architekturen", en: "Distributed architectures" },
        items: ["Microservices", "Kafka", "PostgreSQL", "Redis", "REST & gRPC"],
        color: "#c084fc",
      },
      {
        key: "infra",
        name: { de: "Infrastruktur", en: "Infrastructure" },
        level: { de: "Produktiv", en: "Production" },
        hint: { de: "Deployment und Betrieb", en: "Deployment and operations" },
        items: ["Docker", "Kubernetes", "AWS", "CI/CD", "Monitoring"],
        color: "#fbbf24",
      },
    ],
    integrations: ["GraphQL", "MongoDB", "RabbitMQ", "Terraform", "Nginx", "Linux", "OpenAI", "Stripe"],
    exploring: { de: "Aktuell im Fokus: Event Sourcing und LLM-Integrationen", en: "Current focus: event sourcing and LLM integrations" },
    sides: [
      {
        name: "Pokemon Soullink Dashboard",
        desc: {
          de: "Echtzeit-Dashboard für Soullink-Challenges mit Team-, Verlaufs- und Statistikansichten. Rund 2.300 aktive Nutzer.",
          en: "Real-time dashboard for Soullink challenges with team, history and stats views. Around 2,300 active users.",
        },
        status: "Live",
      },
      {
        name: "Chrome Design Helper",
        desc: {
          de: "Browser-Extension für Farbpaletten, Typografie und Layout-Analyse direkt auf jeder Website.",
          en: "Browser extension for colour palettes, typography and layout analysis on any website.",
        },
        status: "Beta",
      },
    ],
    reviews: [
      {
        text: {
          de: "Transparente Kommunikation, belastbare Roadmap und technisch exzellente Umsetzung. Unser SaaS läuft seit 18 Monaten stabil.",
          en: "Transparent communication, reliable roadmap and technically excellent implementation. Our SaaS has been stable for 18 months.",
        },
        author: "Sarah M.",
        company: "Tech Startup",
      },
      {
        text: {
          de: "Die Automatisierungen haben unsere Backoffice-Prozesse um 70% beschleunigt. ROI nach 3 Monaten.",
          en: "The automations accelerated our back office processes by 70%. ROI after 3 months.",
        },
        author: "Michael K.",
        company: "E-Commerce",
      },
    ],
  },
  agile: {
    kicker: { de: "Mitglied bei", en: "Member of" },
    title: "Agile Developer",
    lead: {
      de: "Neben eigenen Projekten bin ich Mitglied bei Agile Developer und arbeite dort eng mit dem Gründer zusammen. Wir entwickeln Software für Gründer, Startups und Betriebe — mit einem festen Entwickler, wöchentlich kündbar und mit Code, der dem Kunden ab der ersten Stunde gehört.",
      en: "Alongside my own projects, I'm a member of Agile Developer and work closely with its founder. We build software for founders, startups and businesses — with one dedicated developer, cancellable weekly, and code the client owns from the first hour.",
    },
    body: {
      de: "Dazu bauen und betreiben wir eigene Produkte: von KI-Chat und Meeting-Assistent über eSign und Monitoring bis zu Git-Hosting und Deployment. Alles auf Deutsch, mit Servern in Deutschland.",
      en: "We also build and run products of our own: from AI chat and meeting assistant to eSign, monitoring, Git hosting and deployment. All in German, hosted in Germany.",
    },
    facts: [
      { value: "100%", de: "Code gehört dem Kunden", en: "Code owned by the client" },
      { value: "1", de: "Fester Entwickler je Projekt", en: "Dedicated developer per project" },
      { value: "DE", de: "Server in Deutschland", en: "Servers in Germany" },
    ],
    products: [
      { name: "Agile Chat", de: "KI-Chat mit Konnektoren", en: "AI chat with connectors" },
      { name: "Agile Companion", de: "KI-Begleiter für Meetings", en: "AI meeting companion" },
      { name: "Agile Workflows", de: "Automatisierung ohne Code", en: "No-code automation" },
      { name: "Agile Deploy", de: "Deployments aus Git", en: "Deploys from Git" },
      { name: "Agile Monitoring", de: "Fehler- und Uptime-Überwachung", en: "Error & uptime monitoring" },
      { name: "Agile Git", de: "Git-Hosting in Deutschland", en: "Git hosting in Germany" },
      { name: "Agile Voice", de: "KI-Telefonassistent", en: "AI voice agents" },
      { name: "Agile eSign", de: "Elektronische Signaturen", en: "Electronic signatures" },
    ],
    links: {
      site: { de: "agiledeveloper.de", en: "agiledeveloper.de" },
      products: { de: "Alle Produkte", en: "All products" },
    },
  },
  pricing: {
    kicker: { de: "Konditionen", en: "Engagement" },
    title: { de: "Investition", en: "Investment" },
    featured: { de: "empfohlen", en: "recommended" },
    tiers: [
      {
        name: "Starter",
        key: "starter",
        desc: { de: "MVP & Prototyp", en: "MVP & prototype" },
        price: { de: "ab €2.500", en: "from €2,500" },
        features: {
          de: ["Architektur & Datenmodell", "Authentifizierung & Rollen", "Kernfunktionen", "Ca. 4 Wochen Umsetzung"],
          en: ["Architecture & data model", "Authentication & roles", "Core features", "About 4 weeks delivery"],
        },
      },
      {
        name: "Scale",
        key: "scale",
        desc: { de: "Produktive Anwendung", en: "Production application" },
        price: { de: "ab €7.500", en: "from €7,500" },
        featured: true,
        features: {
          de: ["Vollständige Webanwendung", "Integration bestehender Systeme", "Monitoring & Logging", "Performance-Optimierung"],
          en: ["Complete web application", "Integration of existing systems", "Monitoring & logging", "Performance optimisation"],
        },
      },
      {
        name: "Custom",
        key: "custom",
        desc: { de: "Komplexe Systeme", en: "Complex systems" },
        price: { de: "auf Anfrage", en: "on request" },
        features: {
          de: ["Individuelle Systemarchitektur", "Microservices & Event-Streaming", "Security & Compliance", "Fester Ansprechpartner"],
          en: ["Tailored system architecture", "Microservices & event streaming", "Security & compliance", "Dedicated contact"],
        },
      },
    ],
  },
  contact: {
    kicker: { de: "Kontakt", en: "Contact" },
    title: { de: "Projekt besprechen", en: "Let's talk" },
    lead: {
      de: "Sie planen ein neues Produkt oder möchten ein bestehendes System weiterentwickeln? Schreiben Sie mir — Sie erhalten innerhalb von 24 Stunden eine fundierte Rückmeldung.",
      en: "Planning a new product or evolving an existing system? Get in touch — you'll receive a considered reply within 24 hours.",
    },
    cards: [
      { title: { de: "Rückmeldung in 24h", en: "Reply within 24h" }, desc: { de: "Persönlich, nicht automatisiert", en: "Personal, not automated" } },
      { title: { de: "Kostenloses Erstgespräch", en: "Free initial call" }, desc: { de: "30 Minuten, unverbindlich", en: "30 minutes, no obligation" } },
      { title: { de: "Zeitnaher Start", en: "Quick start" }, desc: { de: "Kick-off innerhalb einer Woche", en: "Kick-off within a week" } },
    ],
    form: {
      name: { de: "Name", en: "Name" },
      email: "E-Mail",
      project: { de: "Projekt", en: "Project" },
      budget: "Budget",
      placeholderName: { de: "Max Mustermann", en: "Jane Doe" },
      placeholderProject: {
        de: "Worum geht es, und welche Ziele und Rahmenbedingungen gibt es?",
        en: "What is it about, and what are the goals and constraints?",
      },
      select: { de: "Budget wählen", en: "Select budget" },
      submit: { de: "Anfrage senden", en: "Send request" },
      sending: { de: "Wird gesendet...", en: "Sending..." },
      guarantee: { de: "Rückmeldung innerhalb von 24 Stunden", en: "Reply within 24 hours" },
    },
  },
  footer: {
    tag: { de: "Moritz · Software Engineer", en: "Moritz · Software Engineer" },
    rights: { de: "Alle Rechte vorbehalten.", en: "All rights reserved." },
  },
};

export function t(node, lang) {
  if (!node) return "";
  if (typeof node === "string") return node;
  return node[lang] ?? node.de ?? "";
}
