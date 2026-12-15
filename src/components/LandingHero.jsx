import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function LandingHero({ onOpen }) {
  return (
    <motion.section
      key="landing-hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96, y: -24 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.25rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        style={{
          maxWidth: '640px',
          width: '100%',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        {/* Delicate glowing heart crest */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '78px',
            height: '78px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(251,229,234,0.85) 100%)',
            border: '1px solid rgba(212, 168, 106, 0.4)',
            boxShadow:
              '0 14px 40px rgba(217, 107, 136, 0.22), 0 0 0 10px rgba(255, 240, 244, 0.45)',
            marginBottom: '2rem',
          }}
        >
          <motion.svg
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="url(#heroHeartGrad)"
          >
            <defs>
              <linearGradient id="heroHeartGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e87998" />
                <stop offset="100%" stopColor="#8f2d4f" />
              </linearGradient>
            </defs>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </motion.svg>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="font-script"
          style={{
            fontSize: '1.5rem',
            color: 'var(--berry)',
            marginBottom: '0.6rem',
            letterSpacing: '0.02em',
          }}
        >
          A little something for you
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.4 }}
          className="font-serif"
          style={{
            fontSize: 'clamp(2.85rem, 8vw, 4.75rem)',
            fontWeight: 600,
            lineHeight: 1.08,
            color: 'var(--ink-dark)',
            marginBottom: '1.25rem',
            letterSpacing: '-0.015em',
          }}
        >
          Hey, Guddu! ❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.56 }}
          className="font-serif"
          style={{
            fontSize: 'clamp(1.25rem, 3.2vw, 1.65rem)',
            fontStyle: 'italic',
            color: 'var(--ink-muted)',
            maxWidth: '520px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.5,
          }}
        >
          I made something for someone who makes my world a little more beautiful.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.72 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.95rem',
          }}
        >
          <button
            type="button"
            className="btn-primary-romantic"
            onClick={onOpen}
            style={{
              padding: '1.05rem 2.35rem',
              fontSize: '1.06rem',
            }}
          >
            <span>Open Your Surprise ✨</span>
          </button>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.82rem',
              color: 'var(--ink-muted)',
              opacity: 0.85,
            }}
          >
            <Sparkles size={13} color="var(--gold)" />
            Sound on recommended — starts gently when you open
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
}
