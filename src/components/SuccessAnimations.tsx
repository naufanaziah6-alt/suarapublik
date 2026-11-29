import React, { useMemo } from 'react';
import { motion } from 'motion/react';

export const AnimatedCheckmark: React.FC<{ color?: string }> = ({ color = '#10B981' }) => {
  return (
    <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-24 w-24 items-center justify-center rounded-full"
        style={{ backgroundColor: `${color}18` }}
      >
        <motion.svg
          viewBox="0 0 64 64"
          className="h-16 w-16"
          fill="none"
          initial="hidden"
          animate="visible"
        >
          <motion.circle
            cx="32"
            cy="32"
            r="28"
            stroke={color}
            strokeWidth="3.5"
            strokeLinecap="round"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 1,
                transition: { duration: 0.55, ease: 'easeOut' },
              },
            }}
          />
          <motion.path
            d="M20 33.5L28.5 42L44.5 24"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 1,
                transition: { duration: 0.4, delay: 0.35, ease: 'easeOut' },
              },
            }}
          />
        </motion.svg>
      </motion.div>
    </div>
  );
};

const CONFETTI_COLORS = ['#FF6B6B', '#F59E0B', '#10B981', '#2563EB', '#38BDF8', '#FB7185'];

export const ConfettiBurst: React.FC = () => {
  const pieces = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 3.3) % 88)}%`,
        delay: `${(i % 7) * 0.08}s`,
        duration: `${1.5 + (i % 5) * 0.25}s`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        size: i % 3 === 0 ? 10 : 7,
        isCircle: i % 4 === 0,
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className="animate-confetti absolute top-2 block"
          style={
            {
              left: p.left,
              width: p.size,
              height: p.isCircle ? p.size : p.size * 1.4,
              backgroundColor: p.color,
              borderRadius: p.isCircle ? '9999px' : '2px',
              animationDelay: p.delay,
              '--duration': p.duration,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
