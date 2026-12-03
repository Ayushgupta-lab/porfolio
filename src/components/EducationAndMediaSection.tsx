import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Building2,
  ExternalLink,
  Film,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  MapPin,
  Play,
  Sparkles,
  Trophy,
  Youtube,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  FEATURED_ACHIEVEMENT,
  HACKATHON_PARTICIPATIONS,
  PORTFOLIO_PROFILE,
  TECH_EVENTS,
} from '../data/portfolioData';
import { ScrollSection3D } from './ScrollSection3D';
import { TiltCard3D } from './TiltCard3D';

export function EducationAndMediaSection() {
  return (
    <>
      <ScrollSection3D id="education" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-300">
              <GraduationCap className="h-3.5 w-3.5" /> RUDRAALAB, ACADEMICS &amp; HACKATHONS
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Education &amp; Achievements
            </h2>
          </div>

          <TiltCard3D
            glowColor="rgba(0, 240, 255, 0.16)"
            className="glass-panel mt-10 border-cyan-400/25 p-6 sm:p-7"
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
                  <Building2 className="h-3.5 w-3.5" /> CURRENT VENTURE · PARTNERSHIP
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">
                  Co-Founder @ Rudraalab
                </h3>
                <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-slate-300">
                  Currently working in partnership as Co-Founder at{' '}
                  <strong className="text-cyan-300">Rudraalab</strong>—building full-stack
                  websites, 3D WebGL experiences, autonomous AI agents, chatbots, automation
                  workflows, and video edits.
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-5 py-3 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400 hover:text-slate-950 sm:text-sm"
              >
                Work With Rudraalab
              </a>
            </div>
          </TiltCard3D>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {EDUCATION.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <TiltCard3D
                  glowColor="rgba(16, 185, 129, 0.16)"
                  className="glass-panel glass-panel-hover h-full p-6"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                          {edu.gradeOrStatus}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {edu.period}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-semibold text-white sm:text-xl">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-cyan-300">
                        {edu.degree}
                      </p>

                      <div className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-400">
                        <MapPin className="h-4 w-4 text-slate-500" />
                        <span>{edu.location}</span>
                      </div>

                      <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                        {edu.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm leading-relaxed text-slate-300"
                          >
                            <Award className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <TiltCard3D
                glowColor="rgba(245, 158, 11, 0.18)"
                className="glass-panel h-full p-6 sm:p-7"
              >
                <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
                  <Trophy className="h-4 w-4" /> HACKATHON HIGHLIGHT &amp; PARTICIPATION
                </div>

                {/* Standalone Highlight: 5th Rank Bangalore */}
                <div className="mt-4 rounded-2xl border border-amber-400/35 bg-amber-400/[0.07] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-block rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-0.5 font-mono text-xs font-bold text-amber-300">
                      {FEATURED_ACHIEVEMENT.badge}
                    </span>
                    <span className="font-mono text-xs text-cyan-300">
                      {FEATURED_ACHIEVEMENT.org}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                    {FEATURED_ACHIEVEMENT.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {FEATURED_ACHIEVEMENT.detail}
                  </p>
                </div>

                {/* Modest Participation Notes */}
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Additional Participation
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-slate-300">
                    {HACKATHON_PARTICIPATIONS.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard3D>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <TiltCard3D
                glowColor="rgba(0, 240, 255, 0.16)"
                className="glass-panel p-6"
              >
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <BadgeCheck className="h-4 w-4" /> CERTIFICATIONS
                </div>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CERTIFICATIONS.map((c) => (
                    <div
                      key={c.name}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                    >
                      <div className="text-xs font-bold text-white">{c.name}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-cyan-300">
                        {c.issuer}
                      </div>
                    </div>
                  ))}
                </div>
              </TiltCard3D>

              <TiltCard3D
                glowColor="rgba(139, 92, 246, 0.18)"
                className="glass-panel p-6"
              >
                <div className="flex items-center gap-2 font-mono text-xs text-violet-300">
                  <Sparkles className="h-4 w-4" /> WEB3 &amp; TECH EVENTS
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {TECH_EVENTS.map((ev) => (
                    <span
                      key={ev}
                      className="rounded-xl border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-200"
                    >
                      {ev}
                    </span>
                  ))}
                </div>
              </TiltCard3D>
            </div>
          </div>
        </div>
      </ScrollSection3D>

      <ScrollSection3D id="media" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-xs text-amber-300">
              <Film className="h-3.5 w-3.5" /> CREATIVE MEDIA &amp; LINKS HUB
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Video Editing &amp; Digital Presence
            </h2>
            <p className="mt-3 text-[15px] text-slate-300 sm:text-base">
              Connected profiles plus dedicated slots for your YouTube showreel and custom
              website URL.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <TiltCard3D
                glowColor="rgba(244, 63, 94, 0.2)"
                className="glass-panel glass-panel-hover h-full p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="max-w-md">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-1 font-mono text-xs text-rose-300">
                      <Youtube className="h-3.5 w-3.5" /> Video Editing Studio
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      YouTube &amp; Video Editing Reel
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      Crafted cuts, pacing, tech product trailers, reels, and YouTube storytelling.
                      Set <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan-300">youtubeUrl</code> in{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                        portfolioData.ts
                      </code>{' '}
                      when ready.
                    </p>

                    <div className="mt-5">
                      {PORTFOLIO_PROFILE.youtubeUrl ? (
                        <a
                          href={PORTFOLIO_PROFILE.youtubeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-rose-500/30 transition hover:bg-rose-400"
                        >
                          <Play className="h-4 w-4 fill-current" />
                          <span>Watch on YouTube</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-rose-400/40 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-200">
                          <Play className="h-3.5 w-3.5" />
                          <span>YouTube Link Coming Soon (Ready to Update)</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="relative flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-rose-950/30 to-violet-950/40 sm:w-52">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.28),transparent_70%)]" />
                    <div className="relative flex flex-col items-center gap-2 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/40 bg-rose-500/20 text-rose-300 shadow-lg shadow-rose-500/20">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </div>
                      <span className="font-mono text-[11px] text-slate-300">
                        SHOWREEL SLOT
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <TiltCard3D
                glowColor="rgba(56, 189, 248, 0.2)"
                className="glass-panel glass-panel-hover p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
                      <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-white">
                      ayush-gupta-872b72331
                    </h3>
                  </div>
                  <a
                    href={PORTFOLIO_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-sky-400/35 bg-sky-400/15 px-3.5 py-2 text-xs font-semibold text-sky-200 transition hover:bg-sky-400 hover:text-slate-950"
                  >
                    <span>Connect</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </TiltCard3D>

              <TiltCard3D
                glowColor="rgba(139, 92, 246, 0.2)"
                className="glass-panel glass-panel-hover p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-300">
                      <Github className="h-3.5 w-3.5" /> GitHub
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-white">
                      github.com/Ayushgupta-lab
                    </h3>
                  </div>
                  <a
                    href={PORTFOLIO_PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-violet-400/50 hover:bg-violet-500/20"
                  >
                    <span>Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </TiltCard3D>

              <TiltCard3D
                glowColor="rgba(0, 240, 255, 0.16)"
                className="glass-panel glass-panel-hover p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300">
                      <Globe className="h-3.5 w-3.5" /> Personal Website
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-white">
                      Custom Domain Slot
                    </h3>
                  </div>
                  {PORTFOLIO_PROFILE.personalWebsiteUrl ? (
                    <a
                      href={PORTFOLIO_PROFILE.personalWebsiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-cyan-400/35 bg-cyan-400/15 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-400 hover:text-slate-950"
                    >
                      <span>Visit</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="shrink-0 rounded-full border border-dashed border-cyan-400/40 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] text-cyan-200">
                      Pending URL
                    </span>
                  )}
                </div>
              </TiltCard3D>
            </div>
          </div>
        </div>
      </ScrollSection3D>
    </>
  );
}
