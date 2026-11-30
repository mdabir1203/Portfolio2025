import abayaImg from "@/assets/delivery-module-tile.webp";
import smartswapImg from "@/assets/smartswap-tile.webp";
import wavelinkImg from "@/assets/wavelink-tile.webp";
import redagptImg from "@/assets/redagpt-tile.webp";
import wolfsburgImg from "@/assets/wolfsburg-tile.webp";
import deepblueImg from "@/assets/deepblue-tile.webp";
import hnmImg from "@/assets/hnm-tile.webp";
import phaenoImg from "@/assets/phaeno-tile.webp";

export type WorkCategory = "Delivery" | "AI & product" | "Commerce" | "Systems";
export type BuyerPersona = "hospitality-retail" | "factory-ops" | "enterprise-tech";
export type WorkDemo = "wavelink" | "abayatrack" | "smartswap";

export interface WorkProject {
  id: string;
  title: string;
  subtitle: string;
  category: WorkCategory;
  period: string;
  result: string;
  resultDetail: string;
  image: string;
  href?: string;
  personas: BuyerPersona[];
  demo?: WorkDemo;
  problem: string;
  system: string;
  gccImpact: string;
  stack: string[];
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "abayatrack",
    title: "AbaYa-Track",
    subtitle: "Delivery Module · GCC manufacturing",
    category: "Delivery",
    period: "2026 · Dubai, UAE",
    result: "AED 111,246",
    resultDetail: "trapped backlog surfaced in 30 days",
    image: abayaImg,
    personas: ["factory-ops"],
    demo: "abayatrack",
    problem:
      "A busy production floor lacked a clear view of where work-in-progress stalled between cutting, stitching, embroidery, finishing, and dispatch.",
    system:
      "A value-weighted delivery dashboard paired with lightweight mobile time tracking, making work stages, bottlenecks, and delayed units visible to the team.",
    gccImpact:
      "At Famous Ladies Gowns in Dubai, the system surfaced AED 111,246 of trapped backlog in 30 days. Reported outcomes included 38% higher output, on-time delivery rising from 65% to 92%, and no additional hires.",
    stack: ["Production visibility", "Mobile tracking", "Cloudflare Workers"],
  },
  {
    id: "smartswap",
    title: "SmartSwap",
    subtitle: "AI personalization · MIT Hacknation",
    category: "AI & product",
    period: "2026 · MIT Hacknation",
    result: "<50ms",
    resultDetail: "client-side intent scoring",
    image: smartswapImg,
    href: "https://smartswap.lovable.app/",
    personas: ["hospitality-retail", "enterprise-tech"],
    demo: "smartswap",
    problem:
      "A single storefront experience treats every visitor alike, even when campaign and referral context signal different needs.",
    system:
      "A client-side intent layer scores URL and referral signals, then adapts storefront messaging and layout without requiring a backend integration.",
    gccImpact:
      "A prototype for commerce teams that need to test relevant experiences quickly. The hackathon project received MIT Hacknation 2026 Next Best Project recognition.",
    stack: ["React", "URL signal scoring", "Client-side personalization"],
  },
  {
    id: "wavelink",
    title: "Wavelink",
    subtitle: "Smart NFC networking · GTM",
    category: "Commerce",
    period: "2025 — present · UAE",
    result: "100%",
    resultDetail: "GDPR compliance from day one",
    image: wavelinkImg,
    href: "https://wave-link-cards.vercel.app/",
    personas: ["hospitality-retail"],
    demo: "wavelink",
    problem:
      "An early-stage smart business-card venture needed a compliant product and a practical route to partnerships and customer adoption.",
    system:
      "Advised on the NFC sharing experience, privacy and policy implementation, partnership funnel, and KPI-aligned roadmap.",
    gccImpact:
      "A tap-to-share contact flow offers a paper-light way for UAE hospitality and retail teams to exchange details at events and customer touchpoints.",
    stack: ["NFC", "GTM strategy", "Privacy by design"],
  },
  {
    id: "deep-blue",
    title: "Deep Blue Digital",
    subtitle: "Commerce automation · Co-founder",
    category: "Commerce",
    period: "2024 — 2025",
    result: "50+",
    resultDetail: "sellers supported",
    image: deepblueImg,
    href: "https://deep-blue-digital.engaze.ai/",
    personas: ["hospitality-retail", "enterprise-tech"],
    problem:
      "Seller operations spent time on manual payment workflows while campaign teams needed better ways to test and attribute creative.",
    system:
      "Integrated payment processing and built AI-assisted creative workflows with funnel analytics for campaign attribution.",
    gccImpact:
      "Work across 50+ sellers reported 40% faster payment processing and a 30% reduction in customer acquisition cost.",
    stack: ["Engaze.ai", "Midjourney", "Zapier", "Analytics"],
  },
  {
    id: "redagpt",
    title: "RedAGPT",
    subtitle: "Open source · Redis Side Quest",
    category: "Systems",
    period: "2024 · Open source",
    result: "Winner",
    resultDetail: "Redis Side Quest 2024",
    image: redagptImg,
    href: "https://github.com/shamantechnology/RedAGPT",
    personas: ["enterprise-tech"],
    problem:
      "Network security findings can be time-consuming to interpret and turn into a prioritized remediation plan.",
    system:
      "Contributed to an open-source AutoGPT and LangChain workflow for authorized network testing and structured security reporting.",
    gccImpact:
      "Demonstrates an approach for technical teams to turn test output into clearer remediation priorities. Use only on systems the team is authorized to assess.",
    stack: ["Python", "LangChain", "Linux"],
  },
  {
    id: "42-wolfsburg",
    title: "42 Wolfsburg",
    subtitle: "Systems programming · C / C++",
    category: "Systems",
    period: "2022 — 2024 · Germany",
    result: "2y 3m",
    resultDetail: "peer-led systems curriculum",
    image: wolfsburgImg,
    href: "https://42wolfsburg.de",
    personas: ["enterprise-tech"],
    problem:
      "Building reliable systems software requires comfort with low-level concepts, unfamiliar codebases, and iterative peer review.",
    system:
      "Completed project-based C and C++ training in a peer-learning environment, with practical work in systems programming.",
    gccImpact:
      "Provides a systems foundation for product and platform work where performance, resource constraints, and maintainability matter.",
    stack: ["C", "C++", "Linux", "Peer review"],
  },
  {
    id: "hnm-it",
    title: "HNM IT Solutions",
    subtitle: "Network engineering · Frankfurt",
    category: "Systems",
    period: "2023 — 2024 · Frankfurt",
    result: "99.9%",
    resultDetail: "uptime maintained",
    image: hnmImg,
    href: "https://hnmsolutions.eu",
    personas: ["enterprise-tech"],
    problem:
      "Distributed environments needed more consistent network diagnostics and incident response to protect service availability.",
    system:
      "Supported network upgrades, automated configuration diagnostics, and documented incident-response playbooks.",
    gccImpact:
      "Operational practices that help teams standardize response and support stable services across distributed sites.",
    stack: ["Network operations", "Diagnostics", "Incident response"],
  },
  {
    id: "phaeno",
    title: "phaeno gGmbH",
    subtitle: "Robotics mentor · Wolfsburg",
    category: "Systems",
    period: "2022 · Germany",
    result: "Robotics",
    resultDetail: "hands-on STEM mentoring",
    image: phaenoImg,
    href: "https://www.phaeno.de",
    personas: ["enterprise-tech"],
    problem:
      "Young learners benefit from practical ways to connect programming concepts with physical systems.",
    system:
      "Mentored robotics activities that introduced participants to building, testing, and iterating on interactive projects.",
    gccImpact:
      "Experience translating technical ideas into hands-on learning—useful when introducing new tools to cross-functional teams.",
    stack: ["Robotics", "Mentoring", "Prototyping"],
  },
];

export const BUYER_PERSONAS: {
  id: BuyerPersona;
  label: string;
  relevance: string;
}[] = [
  {
    id: "hospitality-retail",
    label: "Hospitality & Retail (UAE)",
    relevance:
      "See customer-facing commerce and tap-to-share work relevant to UAE retail and hospitality teams.",
  },
  {
    id: "factory-ops",
    label: "Factory & Logistics Ops",
    relevance:
      "See how shop-floor visibility helped surface delayed work and improve delivery performance.",
  },
  {
    id: "enterprise-tech",
    label: "Enterprise AI & Tech Teams",
    relevance:
      "Explore applied AI, systems, and operational work for teams evaluating practical technology delivery.",
  },
];

export const WORK_CATEGORIES = [
  "All projects",
  "Delivery",
  "AI & product",
  "Commerce",
  "Systems",
] as const;
