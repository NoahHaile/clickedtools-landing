
import React from 'react';
import { SectionId, ServiceItem, TechStackItem, CaseStudy, Testimonial, FaqItem } from './types';
import { 
  Database, 
  Cpu, 
  Layers, 
  Server, 
  Code,
  Zap,
  Heart,
  Network
} from 'lucide-react';

export const SITE_NAME = "ClickedTools";

export const NAV_ITEMS = [
  { label: 'The Hook', href: `#${SectionId.VSL}` },
  { label: 'Process & Pricing', href: `#${SectionId.PRICING}` },
  { label: 'Case Studies', href: `#${SectionId.CASE_STUDIES}` },
  { label: 'Services', href: `#${SectionId.SERVICES}` },
  { label: 'Tech Stack', href: `#${SectionId.TECH}` },
  { label: 'FAQ', href: `#${SectionId.CONTACT}` }, 
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Lead Generation',
    problem: 'Your team spends hours scraping lists or dealing with bad data.',
    solution: 'I build systems that automatically find, verify, and enrich potential customers so your pipeline is always full of high-quality leads.',
  },
  {
    title: 'Sales Automation',
    problem: 'Leads go cold because manual follow-ups are too slow or generic.',
    solution: 'Streamline your outreach with intelligent sequences. I help you close more deals by ensuring no prospect slips through the cracks.',
  },
  {
    title: 'CRM Automation',
    problem: 'Customer data is messy, duplicated, or missing context.',
    solution: 'Manage context automatically. I ensure your CRM is the single source of truth, keeping every interaction synced and organized.',
  },
  {
    title: 'Customer Support',
    problem: 'Humans are burning out answering the same repetitive questions.',
    solution: 'Deploy AI agents that handle inquiries instantly, 24/7, escalating only the complex issues to your team.',
  },
  {
    title: 'Management & Operations',
    problem: 'You have no "bird\'s-eye view" of your business because your tools don\'t talk to each other.',
    solution: 'I connect your entire stack (Slack, Notion, Finance) to generate automated reports that give you clarity without the manual spreadsheet work.',
  },
];

export const TECH_STACK: TechStackItem[] = [
  {
    name: 'n8n',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#FF705D" />
        <circle cx="12" cy="12" r="3" fill="white" opacity="0.5" />
      </svg>
    ),
    reason: 'The workflow engine. Allows for rapid development and complex logic without the bloat.',
  },
  {
    name: 'Nodejs',
    icon: (
      <div className="bg-[#339933] rounded-md p-1">
        <Code className="w-6 h-6 text-white" />
      </div>
    ),
    reason: 'For when "out of the box" isn\'t enough. I write custom code to handle heavy data processing and unique business logic.',
  },
  {
    name: 'Lovable',
    icon: (
      <div className="bg-gradient-to-br from-[#FF705D] to-[#FF8C42] rounded-md p-1">
        <Heart className="w-6 h-6 text-white fill-white" />
      </div>
    ),
    reason: 'Stunning, user-friendly interfaces. Because your internal tools should look as good as your public product.',
  },
  {
    name: 'SupaBase',
    icon: (
      <div className="bg-[#3ECF8E] rounded-md p-1">
        <Zap className="w-6 h-6 text-white fill-white" />
      </div>
    ),
    reason: 'Enterprise-grade database. Ensures your data is structured, secure, and instantly accessible.',
  },
  {
    name: 'OpenRouter',
    icon: (
      <div className="bg-black rounded-md p-1">
        <Network className="w-6 h-6 text-white" />
      </div>
    ),
    reason: 'We have access to all OpenAI, Google, Anthropic, and many more models from one place. Manage all your billing and choose the best AI for each job.',
  },
  {
    name: 'Raw Metal VPS',
    icon: (
      <div className="bg-slate-200 rounded-md p-1">
        <Server className="w-6 h-6 text-slate-800" />
      </div>
    ),
    reason: 'High-performance hosting. We cut out the middleman to give you the fastest processing speeds at the lowest possible cost.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: 'Supercharging B2B Sales with Data Enrichment',
    buyer: 'Head of Sales + outbound SDRs/BDRs.',
    industry: 'Multi-vertical B2B sales',
    url: 'https://noahhaile.com/articles/automating-b2b-enrichment/',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'ElevenLabs Voice Agent + n8n (~$0.08/call; 95%+ success)',
    buyer: 'Client: Brick-and-mortar SMBs across Australia',
    industry: 'Website Design Agency for local Australian businesses',
    url: 'https://noahhaile.com/articles/automating-frontdesk/',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Outlook Inbox Automation (3+ hours/day saved)',
    buyer: 'Director of Operations',
    industry: 'Legal Services & Logistics',
    url: 'https://noahhaile.com/articles/automating-emails/',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    task: "Automate Front Office (ElevenLabs + n8n)",
    content: "Noah demonstrated strong technical expertise throughout the ElevenLabs integration project involving Twilio, PowerApps, and n8n. His deep understanding of automation workflows and API integrations ensured a smooth and efficient setup. Overall, Noah is highly knowledgeable, dependable, and a pleasure to work with.",
    author: "Website Project Manager",
    role: "MSDynamics365 Integration",
    rating: 5
  },
  {
    task: "Website Project Manager",
    content: "Noah is an outstanding freelancer – would work with him again.",
    author: "Website Project Manager",
    role: "Verified Upwork Client",
    rating: 5
  },
  {
    task: "Prototype Google Workspace Automation",
    content: "Noah is extremely helpful. He walked me through my first n8n workflow, took the time to really show me how it worked, and ensured my first application worked. He did this on very short notice.",
    author: "Verified Client",
    role: "Automation Prototype",
    rating: 5
  },
  {
    task: "Automate Content Writing Process",
    content: "I had the chance to work with Noah, and he was professional, always available, and willing to go the extra mile to get things done. A great experience working with him.",
    author: "Verified Client",
    role: "Content Automation",
    rating: 5
  },
  {
    task: "Article Research using n8n",
    content: "Very satisfied! Everything was done exactly as agreed, and the delivery was extremely fast. Highly recommended!",
    author: "Verified Client",
    role: "Research Workflow",
    rating: 5
  },
  {
    task: "n8n HubSpot RevOps Automation",
    content: "Noah quickly mapped our lead flow in n8n, cleaned up HubSpot properties, and shipped a reliable RevOps automation with logging, retries, and Slack alerts. Clear communication, fast prototype, production-grade handoff.",
    author: "Verified Client",
    role: "HubSpot/RevOps",
    rating: 5
  },
  {
    task: "LinkedIn Content Generation Fix",
    content: "Noah is the man. Highly relational rather than transactional, executed his work very well with his DevOps mindset and skills. Noah will be my go-to for anything tech related.",
    author: "Verified Client",
    role: "Social Automation",
    rating: 5
  },
  {
    task: "n8n Dashboard and API Integration",
    content: "This was my third time teaming up with Noah. Very responsive and sharp.",
    author: "Verified Client",
    role: "API Integration",
    rating: 5
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Is my process too complex?",
    answer: "If it follows logic, I can automate it. We break down even the most tangled workflows into discrete, programmable steps."
  },
  {
    question: "Do I own the code?",
    answer: "Yes, 100%. You own the IP. We build it, but it lives on your infrastructure (or one we set up for you)."
  },
  {
    question: "How long does it take?",
    answer: "Usually 2-4 weeks for a complete V1 build, depending on complexity and access to necessary APIs."
  },
  {
    question: "What if it doesn't work?",
    answer: "The Risk-Free Guarantee. We align on expectations before a single line of code is written. If the final delivery doesn't meet those agreed-upon goals, you don't pay."
  }
];

export const SYSTEM_INSTRUCTION = `You are the AI assistant for ClickedTools.
Your goal is to qualify leads for automation services.
Key Info:
- Services: Lead Gen, Sales Auto, CRM Sync, Support Agents, Ops dashboards.
- Stack: n8n, Node.js, Supabase, Lovable.
- Pricing: Build ($2k-$5k), Optimize ($750/mo).
- Guarantee: Risk-free. If it doesn't work, you don't pay.
- CTA: Encourage them to use the "Get Checklist" button to book a call.
- FORMATTING RULE: Do NOT use asterisks (*) for any purpose. Do not use them for bolding, bullet points, or emphasis. Use clear, plain text formatting.
Keep answers concise and punchy.`;
