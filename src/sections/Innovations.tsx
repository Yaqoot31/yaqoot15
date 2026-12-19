import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  X,
  Compass,
  Shield,
  Building2,
  Navigation,
  MapPin,
  Radio,
  AlertCircle,
} from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';

interface InnovationItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  accentNote: string;
  highlights: string[];
  disclaimer: string;
  icon: typeof Compass;
}

const INNOVATIONS: InnovationItem[] = [
  {
    id: 'alfa-os',
    name: 'ALFA OS',
    category: 'Operating System Concept',
    tagline: 'Royal-Blue Modular Executive Computing Environment',
    description:
      'A next-generation operating system concept engineered around low-friction tiled workflows, Linux-rooted operational discipline, and the official crowned-wolf identity.',
    image: '/assets/innovations/alfa-os.jpg',
    accentNote: 'Wolf emblem & royal blue identity',
    highlights: ['Modular Window Engine', 'Linux Systems Foundation', 'Zero-Distraction Workspace'],
    disclaimer: 'Illustrative concept visualization — not a production OS screenshot.',
    icon: Compass,
  },
  {
    id: 'alfa-identity',
    name: 'ALFA IDENTITY',
    category: 'Zero-Trust Access Platform',
    tagline: 'Cryptographic Digital Identity & Authentication Architecture',
    description:
      'Architectural security concept focused on role-based verification, hardware-bound identity tokens, audit-grade access policies, and enterprise single sign-on governance.',
    image: '/assets/innovations/alfa-identity.jpg',
    accentNote: 'Titanium & optical blue security',
    highlights: ['Zero-Trust Verification', 'RBAC Policy Engine', 'Cryptographic Audit Trails'],
    disclaimer: 'Illustrative concept visualization — architectural design preview.',
    icon: Shield,
  },
  {
    id: 'rentify',
    name: 'Rentify',
    category: 'Marketplace & Rental SaaS',
    tagline: 'Unified Property & Asset Rental Platform',
    description:
      'Modern international rental marketplace experience combining clean property discovery, real-time calendar availability, transparent contract workflows, and mobile-first booking.',
    image: '/assets/innovations/rentify.jpg',
    accentNote: 'Daylight minimalist UI preview',
    highlights: ['Multi-Device Booking UI', 'Real-Time Availability Grid', 'Contract & Escrow Flow'],
    disclaimer: 'Illustrative concept visualization — sample product mockup.',
    icon: Building2,
  },
];

interface FictionalUnit {
  unitId: string;
  sector: string;
  status: 'Active Patrol' | 'En Route' | 'Standby';
  route: string;
  eta: string;
  note: string;
}

const FICTIONAL_FLEET_RECORDS: FictionalUnit[] = [
  {
    unitId: 'DEMO-UNIT-04',
    sector: 'Sector North · Corridor A',
    status: 'Active Patrol',
    route: 'Depot Alpha → Relay 07',
    eta: '14 min (Simulated)',
    note: 'Fictional sample vehicle record for dispatch tracking demonstration.',
  },
  {
    unitId: 'DEMO-UNIT-11',
    sector: 'Sector Central · Logistics Ring',
    status: 'En Route',
    route: 'Hub West → Station 03',
    eta: '28 min (Simulated)',
    note: 'Fictional transport asset record displaying sample telemetry state.',
  },
  {
    unitId: 'DEMO-UNIT-19',
    sector: 'Sector East · Harbor Node',
    status: 'Standby',
    route: 'Staging Bay 02 (Hold)',
    eta: 'Ready (Simulated)',
    note: 'Fictional standby unit record illustrating multi-asset readiness panels.',
  },
];

export default function Innovations() {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    caption: string;
  } | null>(null);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(FICTIONAL_FLEET_RECORDS[0].unitId);

  const selectedUnit =
    FICTIONAL_FLEET_RECORDS.find((u) => u.unitId === selectedUnitId) ??
    FICTIONAL_FLEET_RECORDS[0];

  return (
    <section
      id="innovations"
      className="py-20 sm:py-28 border-b border-border/70 bg-muted/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-accent mb-2">
              Original Product Concepts &amp; Innovations
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground"
              style={{ textWrap: 'balance' }}
            >
              ALFA Ecosystem &amp; Enterprise Demonstrations
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mt-3 leading-relaxed">
              Distinct visual identities for original technology initiatives and an interactive fictional dispatch demonstration. All concept visuals are labeled as illustrative demonstrations.
            </p>
          </div>
          <div className="text-xs text-muted-foreground shrink-0">
            Click any visual preview to enlarge
          </div>
        </Reveal>

        {/* 3 Distinct Innovation Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {INNOVATIONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="intl-card group overflow-hidden flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: item.image,
                        title: item.name,
                        caption: item.disclaimer,
                      })
                    }
                    className="relative block w-full aspect-[16/9] overflow-hidden bg-slate-900 border-b border-border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    aria-label={`Inspect ${item.name} visual preview`}
                  >
                    <img
                      src={item.image}
                      alt={`${item.name} — ${item.tagline}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white/95">
                      <span className="font-medium">{item.category}</span>
                      <Maximize2 className="w-3.5 h-3.5 text-sky-300 opacity-85 group-hover:opacity-100" />
                    </div>
                  </button>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-accent font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.name}</span>
                      </span>
                      <span className="text-muted-foreground font-normal truncate">
                        {item.accentNote}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                      {item.tagline}
                    </h3>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>

                    <div className="text-xs text-foreground/80 pt-1">
                      {item.highlights.join(' · ')}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-3.5 border-t border-border/60 bg-muted/30 text-[11px] text-muted-foreground flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>{item.disclaimer}</span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Fictional Dispatch & Asset-Tracking Sample Demonstration */}
        <Reveal>
          <div className="rounded-3xl bg-[#090F1D] text-white border border-slate-800 shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-12 items-stretch">
              {/* Left: High-Res Visual Preview (7 cols) */}
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: '/assets/demos/dispatch-tracking-demo.jpg',
                    title: 'Dispatch & Asset-Tracking Demonstration',
                    caption:
                      'Sample Demonstration — strictly fictional fleet records and simulated map interface.',
                  })
                }
                className="lg:col-span-7 relative min-h-[260px] aspect-[16/9] lg:aspect-auto lg:h-full overflow-hidden bg-slate-950 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                aria-label="Enlarge dispatch and asset-tracking sample visual"
              >
                <img
                  src="/assets/demos/dispatch-tracking-demo.jpg"
                  alt="Fictional dark enterprise dispatch and asset-tracking dashboard demonstration"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090F1D]/90 via-transparent to-[#090F1D]/30 pointer-events-none" />
                <div className="absolute top-4 left-4 text-[11px] font-medium text-sky-300 bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-lg">
                  Sample Demonstration · Fictional Data Only
                </div>
                <div className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 text-xs font-medium text-white bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-lg">
                  <Maximize2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Inspect View</span>
                </div>
              </button>

              {/* Right: Interactive Fictional Fleet Record Inspector (5 cols) */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-slate-800">
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-blue-400 inline-flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5" />
                    <span>Illustrative Dispatch Architecture</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white leading-snug">
                    Tactical Fleet Dispatch &amp; Asset-Tracking Demo
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Conceptual enterprise command interface featuring dark slate ergonomics, royal blue route vectors, simulated corridor maps, and modular dispatch panels. All displayed records are fictional samples.
                  </p>
                </div>

                {/* Interactive Unit Selector */}
                <div className="space-y-3">
                  <div className="text-[11px] font-semibold text-slate-400">
                    Select Simulated Record
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {FICTIONAL_FLEET_RECORDS.map((unit) => {
                      const active = unit.unitId === selectedUnit.unitId;
                      return (
                        <button
                          key={unit.unitId}
                          type="button"
                          onClick={() => setSelectedUnitId(unit.unitId)}
                          className={`px-2.5 py-2 text-[11px] font-mono rounded-lg border transition-colors whitespace-nowrap truncate ${
                            active
                              ? 'bg-blue-600 text-white border-blue-500 font-semibold'
                              : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
                          }`}
                        >
                          {unit.unitId.replace('DEMO-', '')}
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-white">
                        {selectedUnit.unitId}
                      </span>
                      <span className="text-blue-300 font-medium">
                        {selectedUnit.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{selectedUnit.sector}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <Navigation className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{selectedUnit.route}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Estimated Arrival</span>
                      <span className="font-mono text-slate-200 tabular-nums">
                        {selectedUnit.eta}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {selectedUnit.note}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 text-white">
                <div>
                  <h4 className="font-display text-base font-bold">
                    {lightboxImage.title}
                  </h4>
                  <p className="text-xs text-slate-400">{lightboxImage.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  aria-label="Close visual preview"
                  className="p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="aspect-[16/9] bg-black">
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
