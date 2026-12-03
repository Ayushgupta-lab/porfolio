import { ReactNode, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface ScrollSection3DProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

/**
 * Spring-damped scroll-driven 3D perspective stage:
 * Smoothly pitches, scales, and lifts each section through 3D space as you scroll.
 */
export function ScrollSection3D({
  children,
  id,
  className = '',
}: ScrollSection3DProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.45,
  });

  const rotateX = useTransform(smoothProgress, [0, 0.28, 0.72, 1], [15, 0, 0, -9]);
  const scale = useTransform(smoothProgress, [0, 0.25, 0.78, 1], [0.9, 1, 1, 0.94]);
  const opacity = useTransform(smoothProgress, [0, 0.16, 0.88, 1], [0.22, 1, 1, 0.45]);
  const y = useTransform(smoothProgress, [0, 0.26, 0.78, 1], [72, 0, 0, -38]);

  return (
    <section ref={ref} id={id} className={`perspective-stage relative z-10 ${className}`}>
      <motion.div
        style={{
          rotateX,
          scale,
          opacity,
          y,
          transformPerspective: 1200,
        }}
      >
        {children}
      </motion.div>
    </section>
  );
}
