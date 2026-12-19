import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Kanban,
  BrainCircuit,
  ShieldCheck,
  Layers,
  ArrowRight,
  GitBranch,
  Database,
  Globe,
  Smartphone,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  Users,
  Terminal,
} from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';

type PillarId = 'pm' | 'ai' | 'sqa' | 'dev';

interface DiagramNode {
  id: string;
  title: string;
  detail: string;
  meta: string;
}

interface PillarConfig {
  id: PillarId;
  label: string;
  heading: string;
  summary: string;
  icon: typeof Kanban;
  accentLabel: string;
  nodes: DiagramNode[];
  disciplines: string[];
}

const PILLARS: PillarConfig[] = [
  {
    id: 'pm',
    label: 'Project Management',
    heading: 'Agile Delivery, Roadmaps & DTF Governance',
    summary:
      'Structured enterprise program delivery uniting Scrum/Kanban execution, Ocean Trench risk discovery, stakeholder alignment, and product strategy across international teams.',
    icon: Kanban,
    accentLabel: 'Delivery Architecture',
    disciplines: [
      'Agile Project Management',
      'Scrum & Kanban Workflows',
      'Project Roadmaps',
      'Enterprise Delivery',
      'Team Collaboration',
      'Risk Management',
      'Product Strategy',
      'Stakeholder Alignment',
    ],
    nodes: [
      {
        id: 'discovery',
        title: 'Ocean Trench Discovery',
        meta: 'Phase 01 · Scope & Risk',
        detail: 'Surface hidden technical debt, unclear requirements, compliance bottlenecks, and team dependency trees before sprint pressure starts.',
      },
      {
        id: 'roadmap',
        title: 'Roadmap & Strategy',
        meta: 'Phase 02 · Product Alignment',
        detail: 'Translate commercial executive objectives into sequenced quarterly milestones, release epics, and measurable outcome targets.',
      },
      {
        id: 'sprint',
        title: 'Scrum / Kanban Cadence',
        meta: 'Phase 03 · Execution',
        detail: 'Two-week sprint governance, WIP-limited Kanban boards, daily blocker triage, and continuous burnup forecasting across time zones.',
      },
      {
        id: 'governance',
        title: 'Bermuda Triangle Balance',
        meta: 'Phase 04 · Stakeholder Control',
        detail: 'Openly negotiate scope, time, and quality trade-offs so budgets stay intact and engineering teams ship without burnout.',
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI Architecture',
    heading: 'LLM Orchestration, Agents & Cloud Intelligence',
    summary:
      'Production-ready technical architectures connecting foundation models, agentic automation, neural evaluation pipelines, and scalable cloud microservices with governance guardrails.',
    icon: BrainCircuit,
    accentLabel: 'Intelligent Systems',
    disciplines: [
      'AI System Architecture',
      'Large Language Models',
      'AI Agents',
      'Neural Concepts',
      'Intelligent Automation',
      'Cloud Infrastructure',
      'Microservices',
      'Enterprise Integrations',
    ],
    nodes: [
      {
        id: 'ingestion',
        title: 'Context & Data Layer',
        meta: 'Input · Enterprise Knowledge',
        detail: 'Structured ingestion pipelines, vector indexing, and access-controlled retrieval feeding verified domain context into inference calls.',
      },
      {
        id: 'llm',
        title: 'LLM Orchestration Core',
        meta: 'Reasoning · Routing',
        detail: 'Multi-model routing across Claude, OpenAI, and domain-tuned models with prompt versioning, schema enforcement, and cost ceilings.',
      },
      {
        id: 'agents',
        title: 'Agentic Automation Mesh',
        meta: 'Action · Workflows',
        detail: 'Autonomous Jira triage, automated QA test synthesis, and n8n/webhook tool execution bounded by explicit human-in-the-loop approvals.',
      },
      {
        id: 'evals',
        title: 'Safety & Evaluation Gate',
        meta: 'Output · Governance',
        detail: 'Continuous hallucination audits, latency tracking, policy guardrails, and observability inspired by YUIE bounded intelligence research.',
      },
    ],
  },
  {
    id: 'sqa',
    label: 'Software Quality',
    heading: 'Quality Engineering, Automation & CI/CD Gates',
    summary:
      'Automation-first STLC architecture engineered to eliminate release regressions, accelerate verification cycles, and maintain strict quality telemetry across multi-device matrices.',
    icon: ShieldCheck,
    accentLabel: 'Quality Engineering',
    disciplines: [
      'Software Testing',
      'Automation Frameworks',
      'Quality Engineering',
      'CI/CD Pipelines',
      'Defect Management',
      'Software Architecture',
      'Engineering Collaboration',
      'Performance Testing',
    ],
    nodes: [
      {
        id: 'unit',
        title: 'Static & Unit Checks',
        meta: 'Gate 01 · Commit',
        detail: 'Automated TypeScript, lint, security linting, and deterministic unit verification running instantly on every developer pull request.',
      },
      {
        id: 'api',
        title: 'API & Contract Suites',
        meta: 'Gate 02 · Integration',
        detail: 'Postman, REST contract tests, and Python validation suites ensuring idempotency, schema integrity, and error-path coverage.',
      },
      {
        id: 'device',
        title: 'E2E & Device Matrix',
        meta: 'Gate 03 · Cross-Platform',
        detail: 'Selenium, Playwright, Cypress, and Appium mobile racks covering 45+ Android/iOS hardware profiles under unstable network profiles.',
      },
      {
        id: 'perf',
        title: 'Load & Defect Triage',
        meta: 'Gate 04 · Release Sign-Off',
        detail: 'Concurrency stress verification, reproducible defect taxonomies, and automated Slack/Jira alerts reducing post-release defects by 25–35%.',
      },
    ],
  },
  {
    id: 'dev',
    label: 'Web & App Engineering',
    heading: 'Full-Stack Web, Mobile & Backend Systems',
    summary:
      'Coordinated engineering delivery spanning responsive enterprise web apps, native and cross-platform Android/mobile products, resilient API gateways, and hardened Linux deployments.',
    icon: Layers,
    accentLabel: 'Full-Stack Ecosystems',
    disciplines: [
      'Responsive Web Dev',
      'Enterprise Web Apps',
      'Android Applications',
      'Mobile UI/UX',
      'Backend Architecture',
      'API Integrations',
      'Database Systems',
      'Full-Stack Delivery',
    ],
    nodes: [
      {
        id: 'web',
        title: 'Responsive Web Layer',
        meta: 'Client · React / Next.js',
        detail: 'Accessible, high-contrast interfaces engineered with strict component design systems, fast hydration, and desktop-to-mobile responsiveness.',
      },
      {
        id: 'mobile',
        title: 'Android & Mobile Apps',
        meta: 'Client · Kotlin / RN / Flutter',
        detail: 'Offline-first mobile architectures with resilient local caching, smooth 60 FPS interaction budgets, and broad OEM compatibility.',
      },
      {
        id: 'backend',
        title: 'API & Microservices',
        meta: 'Server · Node / Python / Java',
        detail: 'Decoupled REST and event-driven services orchestrated via Docker containers, Nginx reverse proxies, and authenticated gateway policies.',
      },
      {
        id: 'data',
        title: 'Databases & Linux Ops',
        meta: 'Infra · PostgreSQL / MongoDB',
        detail: 'Replicated relational and document stores hosted on hardened Ubuntu/Debian Linux clusters with automated backups and zero-downtime deploys.',
      },
    ],
  },
];

export default function ExpertiseVisuals() {
  const [activePillarId, setActivePillarId] = useState<PillarId>('pm');
  const [activeNodeId, setActiveNodeId] = useState<string>('discovery');

  const activePillar = PILLARS.find((p) => p.id === activePillarId) ?? PILLARS[0];
  const activeNode =
    activePillar.nodes.find((n) => n.id === activeNodeId) ?? activePillar.nodes[0];

  const handleSelectPillar = (pillar: PillarConfig) => {
    setActivePillarId(pillar.id);
    setActiveNodeId(pillar.nodes[0].id);
  };

  return (
    <section
      id="expertise"
      className="py-20 sm:py-28 border-b border-border/70 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-accent mb-2">
              Interactive Architecture & Delivery Blueprints
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground"
              style={{ textWrap: 'balance' }}
            >
              Four Core Disciplines, One Integrated System
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mt-3 leading-relaxed">
              Explore interactive technical diagrams covering Project Management, AI Architecture, Software Quality Engineering, and Full-Stack Web &amp; Mobile delivery.
            </p>
          </div>
          <div className="text-xs font-medium text-muted-foreground shrink-0">
            Select a discipline and inspect any architecture stage
          </div>
        </Reveal>

        {/* Segmented Discipline Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const isSelected = pillar.id === activePillarId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => handleSelectPillar(pillar)}
                className={`relative inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-xl whitespace-nowrap shrink-0 transition-colors ${
                  isSelected
                    ? 'text-accent-foreground font-semibold'
                    : 'bg-card text-muted-foreground hover:text-foreground border border-border'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="expertise-active-tab"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-accent z-0"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10 shrink-0" />
                <span className="relative z-10">{pillar.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Diagram Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left: Interactive Visual Blueprint Canvas (7 cols) */}
            <div className="lg:col-span-7 rounded-2xl bg-[#0B1220] text-white border border-slate-800 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.14] pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(148,163,184,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.35) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-4 pb-6 border-b border-slate-800/90">
                <div>
                  <div className="text-xs font-semibold text-blue-400">
                    {activePillar.accentLabel}
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                    {activePillar.heading}
                  </h3>
                </div>
                <span className="hidden sm:inline text-[11px] font-mono text-slate-400 shrink-0">
                  Interactive Blueprint
                </span>
              </div>

              {/* Domain-Specific Interactive Node Matrix */}
              <div className="relative z-10 py-8">
                <div className="grid sm:grid-cols-2 gap-4">
                  {activePillar.nodes.map((node, index) => {
                    const isNodeActive = node.id === activeNode.id;
                    const NodeIcon =
                      activePillar.id === 'pm'
                        ? [AlertTriangle, Layers, Kanban, Users][index]
                        : activePillar.id === 'ai'
                          ? [Database, BrainCircuit, Cpu, ShieldCheck][index]
                          : activePillar.id === 'sqa'
                            ? [Terminal, GitBranch, Smartphone, CheckCircle2][index]
                            : [Globe, Smartphone, Cpu, Database][index];

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveNodeId(node.id)}
                        className={`text-left p-4 rounded-xl border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                          isNodeActive
                            ? 'bg-blue-600/20 border-blue-500 shadow-[0_0_24px_-8px_rgba(37,99,235,0.6)]'
                            : 'bg-slate-900/75 border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span
                            className={`p-2 rounded-lg ${
                              isNodeActive
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            <NodeIcon className="w-4 h-4" />
                          </span>
                          <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                            0{index + 1}
                          </span>
                        </div>
                        <div className="font-display text-sm font-bold text-white leading-snug">
                          {node.title}
                        </div>
                        <div className="text-[11px] text-blue-300/90 mt-1">
                          {node.meta}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Connector Flow Line */}
              <div className="relative z-10 pt-5 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 font-mono">
                {activePillar.nodes.map((node, i) => (
                  <span key={node.id} className="inline-flex items-center gap-2">
                    <span
                      className={
                        node.id === activeNode.id
                          ? 'text-blue-400 font-semibold'
                          : 'text-slate-400'
                      }
                    >
                      {node.title}
                    </span>
                    {i < activePillar.nodes.length - 1 && (
                      <ArrowRight className="w-3 h-3 text-slate-600 shrink-0" />
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Selected Stage Inspector & Capabilities (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="intl-card p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="text-xs font-semibold text-accent">
                    Selected Stage · {activeNode.meta}
                  </div>
                  <h4 className="font-display text-2xl font-bold text-foreground">
                    {activeNode.title}
                  </h4>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {activeNode.detail}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-border/70">
                  <div className="text-xs font-semibold text-foreground mb-2">
                    Covered Sub-Disciplines
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {activePillar.disciplines.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="intl-card p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-foreground">
                    Overall Capability Scope
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {activePillar.summary}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
