import { useEffect, useState } from 'react';

/**
 * Smooth custom spotlight & dual-ring interactive cursor for desktop pointers.
 */
export function InteractiveCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [ringPos, setRingPos] = useState({ x: -200, y: -200 });
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    let targetX = -200;
    let targetY = -200;
    let rx = -200;
    let ry = -200;
    let frameId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPos({ x: targetX, y: targetY });

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"]')
      );
      setHoverInteractive(isInteractive);
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    const loop = () => {
      rx += (targetX - rx) * 0.16;
      ry += (targetY - ry) * 0.16;
      setRingPos({ x: rx, y: ry });
      frameId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(0, 240, 255, 0.08), transparent 65%)`,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/60 transition-[width,height,border-color,background-color] duration-200"
        style={{
          transform: `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${
            clicking ? 0.82 : hoverInteractive ? 1.45 : 1
          })`,
          width: hoverInteractive ? 42 : 30,
          height: hoverInteractive ? 42 : 30,
          backgroundColor: hoverInteractive ? 'rgba(0, 240, 255, 0.08)' : 'transparent',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[71] h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_#00f0ff]"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
      />
    </>
  );
}
