import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { EDUCATION, PORTFOLIO_PROFILE, PROJECTS, SERVICES } from '../data/portfolioData';
import { SceneTheme } from './ScrollScene3D';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

interface PortfolioAIWidgetProps {
  onOpenResume: () => void;
  onChangeTheme: (theme: SceneTheme) => void;
}

const QUICK_PROMPTS = [
  'Rudraalab?',
  'Show Projects',
  'Hackathon Ranks',
  'Services & Skills',
  'Switch 3D Color',
];

export function PortfolioAIWidget({
  onOpenResume,
  onChangeTheme,
}: PortfolioAIWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Hey! I'm Ayush's interactive portfolio assistant. Ask about Rudraalab (Co-Founder), his 5th Rank at CAUSE 2026 Bangalore, his 10 GitHub/Web3 projects, or contact info!",
    },
  ]);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const replyTo = (query: string) => {
    const q = query.toLowerCase();
    let reply: Omit<Message, 'id' | 'sender'> = {
      text: `Ayush is Co-Founder @ Rudraalab and builds full-stack websites, AI agents, automation workflows, chatbots, 3D UI designs, Web3 smart contracts, bug fixes & video edits.`,
      actionLabel: 'Explore Projects',
      actionHref: '#projects',
    };

    if (q.includes('theme') || q.includes('color') || q.includes('3d')) {
      const themes: SceneTheme[] = ['cyber', 'plasma', 'emerald', 'gold'];
      const pick = themes[Math.floor(Math.random() * themes.length)];
      onChangeTheme(pick);
      reply = {
        text: `Switched the live 3D WebGL environment palette to "${pick.toUpperCase()}"! You can also toggle Warp Speed from the bottom-left HUD.`,
      };
    } else if (q.includes('rudra') || q.includes('company') || q.includes('founder')) {
      reply = {
        text: `Ayush is currently Co-Founder of Rudraalab (a partnership tech studio), building web platforms, AI agents, chatbots, and automation systems.`,
        actionLabel: 'Connect With Rudraalab',
        actionHref: '#contact',
      };
    } else if (
      q.includes('web3') ||
      q.includes('solidity') ||
      q.includes('blockchain') ||
      q.includes('hackathon') ||
      q.includes('rank') ||
      q.includes('cause') ||
      q.includes('sih') ||
      q.includes('sish') ||
      q.includes('python')
    ) {
      reply = {
        text: `Highlight: 5th Rank at CAUSE 2026 Global Open Innovation Challenge, Bangalore (HostelHub). Plus 5+ college & national hackathons participated (incl. Python Hackathon & SISH/SIH shortlist) and 4 Solidity Web3 projects.`,
        actionLabel: 'View Achievements & Web3',
        actionHref: '#education',
      };
    } else if (q.includes('project') || q.includes('github') || q.includes('repo')) {
      reply = {
        text: `Ayush has ${PROJECTS.length} Full-Stack, AI & Web3 builds including HostelHub, CineNova, MediCare/HealthSync, Suryo AI Agent, Sanchalak, WhatsApp/Telegram Bot, and 4 Solidity dApps.`,
        actionLabel: 'Jump to Projects',
        actionHref: '#projects',
      };
    } else if (
      q.includes('service') ||
      q.includes('skill') ||
      q.includes('work') ||
      q.includes('video') ||
      q.includes('chatbot') ||
      q.includes('agent') ||
      q.includes('bug')
    ) {
      const list = SERVICES.map((s) => s.title).join(' · ');
      reply = {
        text: `Core capabilities (${SERVICES.length}): ${list}.`,
        actionLabel: 'See Capabilities',
        actionHref: '#services',
      };
    } else if (
      q.includes('edu') ||
      q.includes('school') ||
      q.includes('college') ||
      q.includes('grade') ||
      q.includes('medicaps') ||
      q.includes('rewa')
    ) {
      reply = {
        text: `${EDUCATION[0].institution} (${EDUCATION[0].degree}, ${EDUCATION[0].gradeOrStatus}), Class XII (${EDUCATION[1].gradeOrStatus}) & Class X (${EDUCATION[2].gradeOrStatus}) at Emerald Heights, Hanumana, Rewa.`,
        actionLabel: 'View Education',
        actionHref: '#education',
      };
    } else if (
      q.includes('contact') ||
      q.includes('email') ||
      q.includes('phone') ||
      q.includes('call') ||
      q.includes('hire') ||
      q.includes('linkedin')
    ) {
      reply = {
        text: `Email: ${PORTFOLIO_PROFILE.email} | Phone: ${PORTFOLIO_PROFILE.phoneDisplay} | LinkedIn: ayush-gupta-872b72331.`,
        actionLabel: 'Go to Contact',
        actionHref: '#contact',
      };
    } else if (q.includes('resume') || q.includes('cv')) {
      reply = {
        text: `Opening Ayush's upgraded ATS Resume sheet (with direct PDF download) now.`,
        actionLabel: 'Open Resume Modal',
        onAction: onOpenResume,
      };
    }

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: query },
      { id: `b-${Date.now() + 1}`, sender: 'bot', ...reply },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');
    replyTo(trimmed);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="glass-panel mb-3 flex w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl border-cyan-400/30 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/80 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 text-slate-950">
                  <Bot className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">
                    Ayush AI Assistant
                  </div>
                  <div className="font-mono text-[10px] text-emerald-300">
                    Online · Interactive Showcase
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              ref={listRef}
              className="max-h-72 space-y-3 overflow-y-auto px-4 py-3 text-xs leading-relaxed"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                      m.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-400 to-sky-400 font-medium text-slate-950'
                        : 'border border-white/10 bg-white/[0.06] text-slate-200'
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.actionLabel && (m.actionHref || m.onAction) && (
                    <a
                      href={m.actionHref || '#'}
                      onClick={(e) => {
                        if (m.onAction) {
                          e.preventDefault();
                          m.onAction();
                        }
                      }}
                      className="mt-1.5 inline-flex items-center gap-1 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-cyan-200 hover:bg-cyan-400 hover:text-slate-950"
                    >
                      <Sparkles className="h-3 w-3" />
                      {m.actionLabel}
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => replyTo(q)}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-slate-950/60 p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Rudraalab, projects, resume..."
                className="flex-1 bg-transparent px-2 text-xs text-white placeholder-slate-500 outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-400 text-slate-950 transition hover:bg-cyan-300"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="group flex items-center gap-2.5 rounded-2xl border border-cyan-400/40 bg-slate-950/90 px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_35px_-5px_rgba(0,240,255,0.35)] backdrop-blur-xl transition-all hover:scale-105 hover:border-cyan-300"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 text-slate-950">
          <Bot className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">Ask Ayush AI</span>
        <span className="hidden rounded-md border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 md:inline">
          Ctrl+K
        </span>
      </button>
    </div>
  );
}
