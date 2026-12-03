import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Palette, Type, Zap } from 'lucide-react';
import { SceneTheme } from './ScrollScene3D';

export type FontPreset = 'poppins' | 'inter' | 'grotesk';

interface ScrollProgressHUDProps {
  theme: SceneTheme;
  onChangeTheme: (theme: SceneTheme) => void;
  fontPreset: FontPreset;
  onChangeFont: (font: FontPreset) => void;
  warpBoost: boolean;
  onToggleWarp: () => void;
}

const CHAPTERS = [
  { id: 'home', code: '01', label: 'Core' },
  { id: 'services', code: '02', label: 'Capabilities' },
  { id: 'projects', code: '03', label: 'Projects' },
  { id: 'education', code: '04', label: 'Academics' },
  { id: 'media', code: '05', label: 'Studio' },
  { id: 'contact', code: '06', label: 'Contact' },
];

const THEME_DOTS: { id: SceneTheme; label: string; colorClass: string }[] = [
  { id: 'cyber', label: 'Cyber Cyan', colorClass: 'bg-cyan-400' },
  { id: 'plasma', label: 'Plasma Rose', colorClass: 'bg-rose-400' },
  { id: 'emerald', label: 'Matrix Mint', colorClass: 'bg-emerald-400' },
  { id: 'gold', label: 'Solar Amber', colorClass: 'bg-amber-400' },
];

const FONT_OPTIONS: { id: FontPreset; label: string }[] = [
  { id: 'poppins', label: 'Poppins' },
  { id: 'inter', label: 'Inter' },
  { id: 'grotesk', label: 'Grotesk' },
];

export function ScrollProgressHUD({
  theme,
  onChangeTheme,
  fontPreset,
  onChangeFont,
  warpBoost,
  onToggleWarp,
}: ScrollProgressHUDProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 24,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState('home');
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollPct(Math.round((y / max) * 100));

      let current = 'home';
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = ch.id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 shadow-[0_0_16px_rgba(0,240,255,0.75)]"
      />

      <aside
        aria-label="Scroll Chapter Navigation"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        <div className="mb-1 rounded-full border border-white/10 bg-slate-950/75 px-3 py-1 font-mono text-xs text-cyan-300 backdrop-blur-md">
          DEPTH {scrollPct}%
        </div>

        {CHAPTERS.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={`font-mono text-xs uppercase tracking-wider transition-all ${
                  isActive
                    ? 'translate-x-0 text-cyan-300 opacity-100'
                    : 'translate-x-2 text-slate-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {ch.code} {ch.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-3 w-3 bg-cyan-400 shadow-[0_0_12px_#00f0ff]'
                    : 'h-2 w-2 bg-slate-600 group-hover:bg-slate-300'
                }`}
              />
            </a>
          );
        })}
      </aside>

      <div className="fixed bottom-5 left-5 z-40 hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-slate-950/85 px-3.5 py-2 backdrop-blur-xl shadow-xl md:flex">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-300">
          <Palette className="h-3.5 w-3.5 text-cyan-300" />
          3D
        </span>
        <div className="flex items-center gap-1.5">
          {THEME_DOTS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onChangeTheme(t.id)}
              title={t.label}
              aria-label={`Switch 3D theme to ${t.label}`}
              className={`h-4 w-4 rounded-full transition-transform ${t.colorClass} ${
                theme === t.id
                  ? 'scale-125 ring-2 ring-white ring-offset-2 ring-offset-slate-950'
                  : 'opacity-55 hover:scale-110 hover:opacity-100'
              }`}
            />
          ))}
        </div>

        <div className="h-4 w-px bg-white/15" />

        <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-slate-300">
          <Type className="h-3.5 w-3.5 text-violet-300" />
        </span>
        <div className="flex items-center gap-1">
          {FONT_OPTIONS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => onChangeFont(f.id)}
              className={`rounded-lg px-2 py-1 text-[11px] font-medium transition ${
                fontPreset === f.id
                  ? 'bg-violet-500/30 text-white border border-violet-400/50'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="h-4 w-px bg-white/15" />

        <button
          type="button"
          onClick={onToggleWarp}
          className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
            warpBoost
              ? 'bg-cyan-400 text-slate-950 shadow-[0_0_14px_rgba(0,240,255,0.6)]'
              : 'bg-white/5 text-slate-300 hover:bg-white/10'
          }`}
        >
          <Zap className="h-3 w-3" />
          <span>{warpBoost ? 'WARP ON' : 'WARP'}</span>
        </button>
      </div>
    </>
  );
}
