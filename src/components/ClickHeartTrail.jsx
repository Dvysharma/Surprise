import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ClickHeartTrail() {
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    const handlePointerDown = (e) => {
      const idBase = Date.now() + Math.random();
      const sparks = Array.from({ length: 5 }, (_, idx) => ({
        id: `${idBase}-${idx}`,
        x: e.clientX,
        y: e.clientY,
        dx: (idx - 2) * 14 + (Math.random() * 12 - 6),
        dy: -24 - Math.random() * 28,
        size: 10 + Math.random() * 6,
        rotate: Math.random() * 40 - 20,
      }));

      setBursts((prev) => [...prev.slice(-15), ...sparks]);

      window.setTimeout(() => {
        setBursts((prev) =>
          prev.filter((item) => !sparks.some((s) => s.id === item.id))
        );
      }, 950);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9998,
        overflow: 'hidden',
      }}
    >
      <AnimatePresence>
        {bursts.map((spark) => (
          <motion.div
            key={spark.id}
            initial={{
              x: spark.x,
              y: spark.y,
              opacity: 0.95,
              scale: 0.5,
              rotate: 0,
            }}
            animate={{
              x: spark.x + spark.dx,
              y: spark.y + spark.dy,
              opacity: 0,
              scale: 1.15,
              rotate: spark.rotate,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              translateX: '-50%',
              translateY: '-50%',
            }}
          >
            <svg width={spark.size} height={spark.size} viewBox="0 0 24 24" fill="#e87998">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
