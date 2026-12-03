import { Download, ExternalLink, Linkedin, Mail, Phone, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  FEATURED_ACHIEVEMENT,
  HACKATHON_PARTICIPATIONS,
  PORTFOLIO_PROFILE,
  PROJECTS,
  TECH_EVENTS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/20 bg-slate-950 p-6 text-slate-100 shadow-2xl sm:p-10 print:max-h-none print:border-none print:bg-white print:text-slate-900 print:shadow-none"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 print:hidden">
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              Ayush Gupta — Upgraded ATS Resume
            </h3>
            <p className="text-xs text-slate-400">
              Synced with Rudraalab Co-Founder, 5th Rank CAUSE Bangalore, GitHub &amp; Web3 builds.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {PORTFOLIO_PROFILE.resumePdfUrl && (
              <a
                href={PORTFOLIO_PROFILE.resumePdfUrl}
                download="Ayush_Gupta_Resume_Fixed.pdf"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-400/15 px-3.5 py-2 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-400 hover:text-slate-950"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Fixed PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400 hover:text-slate-950"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-5">
          <div className="border-b border-white/15 pb-4 print:border-slate-300">
            <h1 className="font-display text-3xl font-extrabold text-white print:text-slate-900">
              {PORTFOLIO_PROFILE.name}
            </h1>
            <p className="mt-1 text-sm font-semibold text-cyan-300 print:text-sky-700">
              {PORTFOLIO_PROFILE.headline} · Indore, India
            </p>
            <div className="mt-2.5 flex flex-wrap gap-4 text-xs text-slate-300 print:text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" /> {PORTFOLIO_PROFILE.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" /> {PORTFOLIO_PROFILE.phoneDisplay}
              </span>
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline"
              >
                github.com/Ayushgupta-lab <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline"
              >
                <Linkedin className="h-3 w-3" /> linkedin.com/in/ayush-gupta-872b72331
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-cyan-300 print:text-sky-700">
              Summary
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm print:text-slate-700">
              {PORTFOLIO_PROFILE.bio}
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-cyan-300 print:text-sky-700">
              Education
            </h4>
            <div className="mt-2 space-y-2">
              {EDUCATION.map((e) => (
                <div
                  key={e.id}
                  className="flex flex-col justify-between gap-1 border-l-2 border-cyan-400/50 pl-3 sm:flex-row print:border-sky-600"
                >
                  <div>
                    <div className="text-xs font-bold text-white sm:text-sm print:text-slate-900">
                      {e.degree} — {e.institution}
                    </div>
                    <div className="text-[11px] text-slate-400 print:text-slate-600">
                      {e.location} · {e.period}
                    </div>
                  </div>
                  <div className="text-xs font-bold text-emerald-300 print:text-emerald-700">
                    {e.gradeOrStatus}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-cyan-300 print:text-sky-700">
              Key Projects &amp; Web3 Builds
            </h4>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PROJECTS.slice(0, 6).map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3 print:border-slate-300"
                >
                  <div className="text-xs font-bold text-white print:text-slate-900">
                    {p.title}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-300 print:text-slate-700">
                    {p.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <h4 className="font-display text-xs font-bold uppercase tracking-widest text-cyan-300 print:text-sky-700">
                Hackathons &amp; Participation
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-300 print:text-slate-700">
                <li>
                  <strong className="text-white print:text-slate-900">
                    {FEATURED_ACHIEVEMENT.title}
                  </strong>{' '}
                  ({FEATURED_ACHIEVEMENT.org})
                </li>
                {HACKATHON_PARTICIPATIONS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-xs font-bold uppercase tracking-widest text-cyan-300 print:text-sky-700">
                Certifications &amp; Events
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                <strong className="text-white print:text-slate-900">Certifications:</strong>{' '}
                {CERTIFICATIONS.map((c) => `${c.name} (${c.issuer})`).join(' · ')}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                <strong className="text-white print:text-slate-900">Events:</strong>{' '}
                {TECH_EVENTS.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
