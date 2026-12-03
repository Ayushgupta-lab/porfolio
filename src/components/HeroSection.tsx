import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  Camera,
  Check,
  Copy,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { TiltCard3D } from './TiltCard3D';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const ROTATING_ROLES = [
  'Co-Founder @ Rudraalab',
  'Full-Stack Websites',
  'Autonomous AI Agents',
  'AI Automation Workflows',
  'Smart Chatbots',
  'Modern 3D UI Design',
  'Precision Bug Fixes',
  'Creative Video Editing',
];

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [previewPhoto, setPreviewPhoto] = useState<string>(PORTFOLIO_PROFILE.photoUrl);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  const copyValue = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setPreviewPhoto(objectUrl);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen flex-col justify-center pt-28 pb-14 sm:pt-32"
    >
      <motion.div
        style={{ y: heroY, scale: heroScale, opacity: heroOpacity }}
        className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8"
      >
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium tracking-wide text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.16)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PORTFOLIO_PROFILE.availabilityText}</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4rem]">
            Ayush <span className="text-gradient-cyber">Gupta</span>
          </h1>

          <p className="mt-3.5 font-display text-lg font-medium tracking-tight text-slate-200 sm:text-xl lg:text-2xl">
            Co-Founder @ Rudraalab · Full-Stack &amp; AI Systems Builder
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-base sm:text-lg">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-slate-400 sm:text-sm">
              <Terminal className="h-4 w-4 text-cyan-400" /> Crafting
            </span>
            <div className="relative min-w-[235px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES_INDEX_KEY(roleIndex)}
                  initial={{ opacity: 0, y: 10, rotateX: -20 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -10, rotateX: 20 }}
                  transition={{ duration: 0.32 }}
                  className="inline-block rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1 font-display text-sm font-bold text-cyan-200 shadow-[0_0_24px_rgba(0,240,255,0.15)] sm:text-base"
                >
                  {ROTATING_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-[15px] font-normal leading-[1.75] text-slate-300 sm:text-[17px]">
            {PORTFOLIO_PROFILE.bio}
          </p>

          {/* Verified University & Quick Contact Chips */}
          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-2 font-medium text-cyan-200">
              <Building2 className="h-4 w-4 text-cyan-300" />
              {PORTFOLIO_PROFILE.currentRole}
            </span>

            <span className="inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-3.5 py-2 font-medium text-violet-200">
              <GraduationCap className="h-4 w-4 text-violet-300" />
              {PORTFOLIO_PROFILE.universityBadge}
            </span>

            <button
              type="button"
              onClick={() => copyValue(PORTFOLIO_PROFILE.email, 'email')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 font-medium text-slate-200 transition hover:border-cyan-400/50 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-cyan-400" />
              <span>{PORTFOLIO_PROFILE.email}</span>
              {copiedField === 'email' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-slate-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => copyValue(PORTFOLIO_PROFILE.phoneRaw, 'phone')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 font-medium text-slate-200 transition hover:border-emerald-400/50 hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-emerald-400" />
              <span>{PORTFOLIO_PROFILE.phoneDisplay}</span>
              {copiedField === 'phone' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-slate-400" />
              )}
            </button>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-6 py-3.5 font-display text-sm font-bold tracking-tight text-slate-950 shadow-[0_12px_36px_-8px_rgba(0,240,255,0.55)] transition-all hover:scale-[1.03]"
            >
              <span>Explore 3D Projects</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-900/80 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-slate-800"
            >
              <FileText className="h-4 w-4 text-cyan-300" />
              <span>Resume / CV</span>
            </button>

            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-900/80 px-5 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-violet-400/50 hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-900/80 px-5 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-sky-400/50 hover:text-sky-200"
            >
              <Linkedin className="h-4 w-4 text-sky-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Right 3D Holographic Profile & Status Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotateY: -8 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.85, delay: 0.14 }}
          className="lg:col-span-5"
        >
          <TiltCard3D
            glowColor="rgba(0, 240, 255, 0.24)"
            className="glass-panel border-white/15 p-6 sm:p-8"
          >
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-5">
                <div className="absolute -inset-2 animate-pulse-slow rounded-3xl bg-gradient-to-tr from-cyan-400 via-violet-500 to-emerald-400 opacity-65 blur-lg" />
                <div className="relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-3xl border border-white/25 bg-slate-950/90 shadow-2xl sm:h-48 sm:w-48">
                  {previewPhoto ? (
                    <img
                      src={previewPhoto}
                      alt={PORTFOLIO_PROFILE.name}
                      className="h-full w-full object-cover object-[50%_20%]"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center px-3">
                      <span className="font-display text-5xl font-extrabold tracking-tight text-gradient-cyber">
                        {PORTFOLIO_PROFILE.initials}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200">
                        <Sparkles className="h-2.5 w-2.5" /> Photo Slot Ready
                      </span>
                    </div>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Change photo preview locally"
                  className="absolute -bottom-2.5 right-0 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-slate-900 px-3 py-1 text-[11px] font-semibold text-cyan-200 shadow-lg transition hover:bg-cyan-400 hover:text-slate-950"
                >
                  <Camera className="h-3 w-3" />
                  <span>{previewPhoto ? 'Change' : 'Test Photo'}</span>
                </button>
              </div>

              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                {PORTFOLIO_PROFILE.name}
              </h2>
              <p className="mt-1 font-mono text-xs tracking-wide text-cyan-300">
                Co-Founder @ Rudraalab · Web Dev · AI Agents
              </p>

              <div className="mt-6 grid w-full grid-cols-3 gap-2.5">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <div className="font-display text-xl font-bold text-white sm:text-2xl">5th</div>
                  <div className="mt-0.5 text-xs text-slate-400">CAUSE Bangalore</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <div className="font-display text-xl font-bold text-cyan-300 sm:text-2xl">5+</div>
                  <div className="mt-0.5 text-xs text-slate-400">Hackathons</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <div className="font-display text-xl font-bold text-emerald-300 sm:text-2xl">A+</div>
                  <div className="mt-0.5 text-xs text-slate-400">Class X Grade</div>
                </div>
              </div>

              <div className="mt-5 w-full rounded-2xl border border-dashed border-white/15 bg-slate-950/65 px-4 py-3 text-left text-xs leading-relaxed text-slate-400">
                <span className="font-semibold text-slate-200">Scroll to Fly in 3D:</span>{' '}
                Your scroll wheel drives the 3D camera across sections. Try the bottom-left{' '}
                <span className="text-cyan-300">3D, Font &amp; Warp</span> controls!
              </div>
            </div>
          </TiltCard3D>
        </motion.div>
      </motion.div>

      <motion.a
        href="#services"
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mx-auto mt-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-slate-300 backdrop-blur-md transition hover:border-cyan-400/40 hover:text-cyan-200"
      >
        <span>Scroll to Explore 3D Space</span>
        <ArrowDown className="h-3.5 w-3.5 text-cyan-300" />
      </motion.a>
    </section>
  );
}

function ROLES_INDEX_KEY(idx: number) {
  return `role-${idx}`;
}
