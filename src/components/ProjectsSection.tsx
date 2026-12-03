import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Code2,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ScrollSection3D } from './ScrollSection3D';
import { TiltCard3D } from './TiltCard3D';

const CATEGORIES: ProjectItem['category'][] = [
  'All',
  'Full-Stack Web',
  'AI Agents & Automation',
  'Web3 & Blockchain',
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectItem['category']>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <ScrollSection3D id="projects" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 font-mono text-xs text-violet-300">
              <Layers className="h-3.5 w-3.5" /> FEATURED REPOSITORIES
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Selected Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 shadow-md shadow-cyan-500/20'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
            >
              <TiltCard3D
                glowColor={`${project.accent}2e`}
                className="glass-panel glass-panel-hover h-full p-6 sm:p-7"
              >
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium"
                        style={{
                          borderColor: `${project.accent}55`,
                          backgroundColor: `${project.accent}18`,
                          color: project.accent,
                        }}
                      >
                        <Code2 className="h-3 w-3" />
                        {project.category}
                      </span>

                      {project.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                          <Award className="h-3 w-3" /> {project.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-cyan-300">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: project.accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-5 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-cyan-400/50 hover:bg-white/10 sm:text-sm"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub Repo</span>
                      </a>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400 hover:text-slate-950 sm:text-sm"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-white/15 px-3.5 py-2 text-xs text-slate-400">
                          Live Link Coming Soon
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-slate-300 transition hover:text-cyan-300 sm:text-sm"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-white/20 p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span
              className="inline-flex rounded-full border px-3 py-1 font-mono text-xs"
              style={{
                borderColor: `${activeProject.accent}55`,
                backgroundColor: `${activeProject.accent}18`,
                color: activeProject.accent,
              }}
            >
              {activeProject.category}
            </span>

            <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
              {activeProject.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-cyan-300">
              {activeProject.subtitle}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {activeProject.summary}
            </p>

            <h4 className="mt-6 font-display text-sm font-semibold uppercase tracking-wider text-slate-400">
              Key Capabilities
            </h4>
            <ul className="mt-3 space-y-2">
              {activeProject.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: activeProject.accent }}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 font-display text-sm font-semibold uppercase tracking-wider text-slate-400">
              Technology Stack
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeProject.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                <Github className="h-4 w-4" />
                <span>Open on GitHub</span>
              </a>

              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400 hover:text-slate-950"
                >
                  <span>Visit Live Deployment</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </ScrollSection3D>
  );
}
