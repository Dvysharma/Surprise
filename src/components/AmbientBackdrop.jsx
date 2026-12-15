import { useMemo } from 'react';
import { motion } from 'framer-motion';

function seededRandom(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export default function AmbientBackdrop({ isNight = false }) {
  const particles = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: seededRandom(i + 1) * 96 + 2,
      top: seededRandom(i + 31) * 94 + 3,
      size: 6 + seededRandom(i + 61) * 12,
      duration: 6 + seededRandom(i + 91) * 8,
      delay: seededRandom(i + 121) * 5,
      type: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'star' : 'petal',
    }));
  }, []);

  const stars = useMemo(() => {
    return Array.from({ length: 42 }, (_, i) => ({
      id: i,
      left: seededRandom(i + 201) * 98 + 1,
      top: seededRandom(i + 301) * 98 + 1,
      size: 2 + seededRandom(i + 401) * 3,
      delay: seededRandom(i + 501) * 4,
      duration: 2.4 + seededRandom(i + 601) * 2.5,
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        transition: 'background 1.1s ease',
        background: isNight
          ? 'radial-gradient(circle at 20% 15%, rgba(164, 72, 122, 0.28), transparent 45%), radial-gradient(circle at 80% 25%, rgba(124, 92, 178, 0.26), transparent 48%), linear-gradient(170deg, #160c21 0%, #241133 48%, #361742 100%)'
          : 'radial-gradient(circle at 12% 18%, rgba(249, 214, 224, 0.72), transparent 45%), radial-gradient(circle at 88% 20%, rgba(233, 223, 247, 0.62), transparent 44%), radial-gradient(circle at 50% 88%, rgba(245, 226, 196, 0.52), transparent 50%), linear-gradient(175deg, #fff9f5 0%, #fdf2eb 55%, #fbe9ee 100%)',
      }}
    >
      {/* Soft bokeh glow orbs */}
      <motion.div
        animate={{
          x: [0, 26, -16, 0],
          y: [0, -20, 14, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '8%',
          left: '10%',
          width: 'clamp(220px, 34vw, 440px)',
          height: 'clamp(220px, 34vw, 440px)',
          borderRadius: '50%',
          background: isNight
            ? 'radial-gradient(circle, rgba(226, 108, 156, 0.22), transparent 70%)'
            : 'radial-gradient(circle, rgba(244, 178, 198, 0.35), transparent 70%)',
          filter: 'blur(36px)',
        }}
      />
      <motion.div
        animate={{
          x: [0, -24, 18, 0],
          y: [0, 18, -22, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '6%',
          width: 'clamp(240px, 36vw, 460px)',
          height: 'clamp(240px, 36vw, 460px)',
          borderRadius: '50%',
          background: isNight
            ? 'radial-gradient(circle, rgba(169, 134, 232, 0.2), transparent 70%)'
            : 'radial-gradient(circle, rgba(212, 168, 106, 0.25), transparent 70%)',
          filter: 'blur(42px)',
        }}
      />

      {/* Twinkling stars */}
      {stars.map((star) => (
        <span
          key={star.id}
          style={{
            position: 'absolute',
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            borderRadius: '50%',
            background: isNight ? '#ffe9f0' : '#d4a86a',
            opacity: isNight ? 0.75 : 0.28,
            boxShadow: isNight ? '0 0 8px rgba(255, 224, 236, 0.85)' : 'none',
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
            transition: 'background 0.8s ease, opacity 0.8s ease',
          }}
        />
      ))}

      {/* Floating tiny hearts, stars & soft petals */}
      {particles.map((item) => {
        const color = isNight
          ? item.type === 'petal'
            ? 'rgba(244, 194, 207, 0.28)'
            : 'rgba(255, 196, 217, 0.42)'
          : item.type === 'petal'
            ? 'rgba(235, 166, 188, 0.32)'
            : 'rgba(217, 107, 136, 0.28)';

        return (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              left: `${item.left}%`,
              top: `${item.top}%`,
              animation: `floatSlow ${item.duration}s ease-in-out ${item.delay}s infinite`,
            }}
          >
            {item.type === 'heart' && (
              <svg
                width={item.size}
                height={item.size}
                viewBox="0 0 24 24"
                fill={color}
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}
            {item.type === 'star' && (
              <svg
                width={item.size}
                height={item.size}
                viewBox="0 0 24 24"
                fill={isNight ? 'rgba(245, 226, 196, 0.45)' : 'rgba(212, 168, 106, 0.34)'}
              >
                <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
              </svg>
            )}
            {item.type === 'petal' && (
              <div
                style={{
                  width: `${item.size * 0.9}px`,
                  height: `${item.size * 1.25}px`,
                  borderRadius: '70% 30% 70% 30%',
                  background: color,
                  transform: 'rotate(24deg)',
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
