import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Blocks,
  Bot,
  Film,
  Globe,
  MessageSquareCode,
  Palette,
  Sparkles,
  Workflow,
  Wrench,
} from 'lucide-react';
import { SERVICES, TECH_CONSTELLATION_NODES } from '../data/portfolioData';
import { ScrollSection3D } from './ScrollSection3D';
import { SkillOrbCanvas } from './SkillOrbCanvas';
import { TiltCard3D } from './TiltCard3D';

const ICON_MAP = {
  Blocks,
  Globe,
  Bot,
  Workflow,
  MessageSquareCode,
  Palette,
  Wrench,
  Film,
};

const ACCENT_STYLES = {
  cyan: {
    pill: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
    glow: 'rgba(0, 240, 255, 0.18)',
    iconBg: 'bg-cyan-400/15 text-cyan-300 border-cyan-400/30',
  },
  violet: {
    pill: 'border-violet-400/30 bg-violet-400/10 text-violet-300',
    glow: 'rgba(139, 92, 246, 0.2)',
    iconBg: 'bg-violet-400/15 text-violet-300 border-violet-400/30',
  },
  emerald: {
    pill: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    glow: 'rgba(16, 185, 129, 0.18)',
    iconBg: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/30',
  },
  amber: {
    pill: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    glow: 'rgba(245, 158, 11, 0.18)',
    iconBg: 'bg-amber-400/15 text-amber-300 border-amber-400/30',
  },
  rose: {
    pill: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
    glow: 'rgba(244, 63, 94, 0.18)',
    iconBg: 'bg-rose-400/15 text-rose-300 border-rose-400/30',
  },
  sky: {
    pill: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
    glow: 'rgba(56, 189, 248, 0.18)',
    iconBg: 'bg-sky-400/15 text-sky-300 border-sky-400/30',
  },
};

const GROUPS = ['All', 'Web', 'AI', 'Web3', 'Design', 'Ops', 'Media'];

export function ServicesSection() {
  const [activeGroup, setActiveGroup] = useState('All');

  const visibleNodes =
    activeGroup === 'All'
      ? TECH_CONSTELLATION_NODES
      : TECH_CONSTELLATION_NODES.filter((n) => n.group === activeGroup);

  return (
    <ScrollSection3D id="services" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" /> WHAT I BUILD &amp; DELIVER
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Full-Spectrum Tech &amp; Creative Services
            </h2>
          </div>
          <p className="max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-base">
            From shipping responsive websites and intelligent AI agents to fixing tricky bugs
            and editing dynamic videos—everything needed to take an idea from zero to launch.
          </p>
        </motion.div>

        <div className="glass-panel mt-10 grid grid-cols-1 items-center gap-6 rounded-3xl p-6 lg:grid-cols-12 lg:p-8">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/10 bg-slate-950/60 p-2">
              <SkillOrbCanvas activeGroup={activeGroup} />
              <div className="pointer-events-none pb-2 text-center font-mono text-[11px] text-slate-400">
                Interactive 3D Core · Drag to Rotate · Select Domain to Shift Energy
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap gap-2">
              {GROUPS.map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setActiveGroup(grp)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    activeGroup === grp
                      ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 shadow-md shadow-cyan-500/20'
                      : 'border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {visibleNodes.map((node) => (
                <span
                  key={node.label}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  {node.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const styles = ACCENT_STYLES[service.accent];

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <TiltCard3D
                  glowColor={styles.glow}
                  className="glass-panel glass-panel-hover h-full p-6"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${styles.iconBg}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${styles.pill}`}
                        >
                          {service.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-lg font-semibold text-white sm:text-xl">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-slate-300">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </ScrollSection3D>
  );
}
