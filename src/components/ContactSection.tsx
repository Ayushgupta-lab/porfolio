import { FormEvent, useState } from 'react';
import {
  Building2,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { ScrollSection3D } from './ScrollSection3D';
import { TiltCard3D } from './TiltCard3D';

export function ContactSection() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [projectTopic, setProjectTopic] = useState('Web Development / AI Agent');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopy = async (text: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore if blocked
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${projectTopic} — ${senderName || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Ayush (Co-Founder @ Rudraalab),\n\nName: ${
        senderName || 'Not specified'
      }\nReply Email: ${senderEmail || 'Not specified'}\nTopic: ${projectTopic}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 3500);
  };

  return (
    <ScrollSection3D id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" /> LET&apos;S COLLABORATE
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Get in Touch
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
              Need a full-stack website, AI agent, automation workflow, custom chatbot, UI
              redesign, bug fix, or video edit? Reach out directly via email or phone.
            </p>

            <div className="mt-8 space-y-4">
              <div className="glass-panel flex items-center gap-3.5 rounded-2xl p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/15 text-cyan-300">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Current Venture</div>
                  <div className="text-sm font-semibold text-white">
                    {PORTFOLIO_PROFILE.currentRole}
                  </div>
                </div>
              </div>

              <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/15 text-cyan-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400">Email</div>
                    <div className="truncate text-sm font-semibold text-white">
                      {PORTFOLIO_PROFILE.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PORTFOLIO_PROFILE.email, 'email')}
                  aria-label="Copy Email"
                  className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                >
                  {copied === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4">
                <a
                  href={`tel:${PORTFOLIO_PROFILE.phoneRaw}`}
                  className="flex items-center gap-3.5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/15 text-emerald-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Phone / Call</div>
                    <div className="text-sm font-semibold text-white">
                      {PORTFOLIO_PROFILE.phoneDisplay}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PORTFOLIO_PROFILE.phoneRaw, 'phone')}
                  aria-label="Copy Phone"
                  className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-emerald-400/40 hover:text-white"
                >
                  {copied === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-400/15 text-violet-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">University &amp; Hometown</div>
                    <div className="text-sm font-semibold text-white">
                      {PORTFOLIO_PROFILE.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={PORTFOLIO_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-sky-400/40 hover:text-sky-300"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-violet-400/40 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <TiltCard3D
              glowColor="rgba(139, 92, 246, 0.16)"
              className="glass-panel p-6 sm:p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-white">
                    Quick Project Message
                  </h3>
                  <span className="font-mono text-xs text-slate-400">
                    Opens your email app
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Rohan Sharma"
                      className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Service / Topic
                  </label>
                  <select
                    value={projectTopic}
                    onChange={(e) => setProjectTopic(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                  >
                    <option value="Web Development / AI Agent">
                      Web Development / Full-Stack Website
                    </option>
                    <option value="AI Agents & Automation">
                      AI Agents &amp; Automation Workflows
                    </option>
                    <option value="Custom Chatbot">Custom Chatbot Integration</option>
                    <option value="UI Design / 3D Frontend">UI Design / 3D Frontend</option>
                    <option value="Bug Fix / Technical Support">
                      Bug Fix / Technical Troubleshooting
                    </option>
                    <option value="Video Editing">Video Editing &amp; Reels</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Project Brief
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your website, AI agent, bug fix, or video editing project..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Compose Email</span>
                  </button>

                  {sentNotice && (
                    <span className="text-xs font-medium text-emerald-300">
                      Email draft triggered for {PORTFOLIO_PROFILE.email}!
                    </span>
                  )}
                </div>
              </form>
            </TiltCard3D>
          </div>
        </div>
      </div>
    </ScrollSection3D>
  );
}
