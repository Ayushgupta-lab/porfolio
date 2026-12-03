const MARQUEE_ITEMS = [
  'CO-FOUNDER @ RUDRAALAB',
  'FULL-STACK WEBSITES',
  'AI AGENTS',
  'AI AUTOMATION',
  'CUSTOM CHATBOTS',
  '3D INTERACTIVE UI',
  'RAPID BUG FIXES',
  'VIDEO EDITING',
];

export function TechMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative z-10 overflow-hidden border-y border-white/10 bg-slate-950/55 py-5 backdrop-blur-md">
      <div className="mask-fade-x flex w-full overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-10 whitespace-nowrap pr-10">
          {repeated.map((label, idx) => (
            <div key={`${label}-${idx}`} className="flex items-center gap-10">
              <span className="font-display text-xl font-bold tracking-tight text-slate-200/90 sm:text-2xl">
                {label}
              </span>
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 shadow-[0_0_10px_#00f0ff]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
