import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles, X } from 'lucide-react';

function launchFireworks() {
  const colors = ['#f48fb1', '#ffd6e0', '#f5e2c4', '#d4a86a', '#c7b2e6', '#e85d87'];

  confetti({
    particleCount: 90,
    spread: 80,
    origin: { y: 0.58 },
    colors,
    zIndex: 40,
  });

  const end = Date.now() + 3400;
  const interval = window.setInterval(() => {
    if (Date.now() > end) {
      clearInterval(interval);
      return;
    }

    confetti({
      particleCount: 28,
      angle: 60,
      spread: 58,
      origin: { x: 0.12, y: 0.65 },
      colors,
      zIndex: 40,
    });
    confetti({
      particleCount: 28,
      angle: 120,
      spread: 58,
      origin: { x: 0.88, y: 0.65 },
      colors,
      zIndex: 40,
    });
  }, 420);

  return () => clearInterval(interval);
}

const RISING_HEARTS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: (i * 6.3 + 4) % 94,
  delay: (i % 5) * 0.7,
  duration: 4.5 + (i % 4) * 1.1,
  size: 14 + (i % 3) * 7,
}));

export default function CelebrationView({ onReplayStory }) {
  const [showLoveNote, setShowLoveNote] = useState(false);

  useEffect(() => {
    const cleanup = launchFireworks();
    return cleanup;
  }, []);

  useEffect(() => {
    if (!showLoveNote) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowLoveNote(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showLoveNote]);

  const handleMoreFireworks = () => {
    launchFireworks();
  };

  return (
    <motion.section
      key="celebration-view"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9 }}
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5.5rem 1.25rem 5rem',
        position: 'relative',
        zIndex: 3,
        color: 'var(--ink-light)',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Rising floating hearts */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: 1,
        }}
      >
        {RISING_HEARTS.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: '105vh', opacity: 0 }}
            animate={{
              y: '-12vh',
              opacity: [0, 0.85, 0.7, 0],
              x: [0, h.id % 2 === 0 ? 16 : -16, 0],
            }}
            transition={{
              duration: h.duration,
              delay: h.delay,
              repeat: Infinity,
              ease: 'easeOut',
            }}
            style={{
              position: 'absolute',
              left: `${h.left}%`,
            }}
          >
            <svg
              width={h.size}
              height={h.size}
              viewBox="0 0 24 24"
              fill="rgba(255, 166, 196, 0.55)"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Main celebration card */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          maxWidth: '720px',
          width: '100%',
          position: 'relative',
          zIndex: 2,
          padding: 'clamp(2rem, 5vw, 3.6rem)',
          borderRadius: '30px',
          background:
            'linear-gradient(160deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 212, 226, 0.08) 100%)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: '1px solid rgba(255, 218, 230, 0.28)',
          boxShadow: '0 28px 80px rgba(10, 4, 18, 0.45)',
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            fontSize: 'clamp(0.88rem, 2.2vw, 1.02rem)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#f5d4aa',
            fontWeight: 600,
            marginBottom: '1rem',
          }}
        >
          WAIT... DID YOU JUST MAKE ME THE HAPPIEST PERSON? ❤️
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif"
          style={{
            fontSize: 'clamp(3rem, 9vw, 5.2rem)',
            fontWeight: 700,
            lineHeight: 1.05,
            color: '#fff9fb',
            textShadow: '0 8px 36px rgba(242, 128, 165, 0.5)',
            marginBottom: '1.65rem',
          }}
        >
          It&apos;s a YES! 🥹
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.65 }}
          className="font-serif"
          style={{
            fontSize: 'clamp(1.25rem, 3vw, 1.55rem)',
            lineHeight: 1.62,
            color: 'rgba(255, 240, 245, 0.94)',
            maxWidth: '580px',
            margin: '0 auto 1.3rem',
          }}
        >
          I promise to keep choosing you, appreciating you, making you smile, and
          creating countless beautiful memories together.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.85 }}
          style={{
            fontSize: '1.02rem',
            lineHeight: 1.68,
            color: 'rgba(255, 218, 232, 0.88)',
            maxWidth: '540px',
            margin: '0 auto 2.3rem',
          }}
        >
          Here&apos;s to us, Guddu — to every laugh we share, and to all the
          little moments still waiting to become our favourite memories. ❤️
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.9rem',
            flexWrap: 'wrap',
          }}
        >
          <motion.button
            type="button"
            onClick={() => setShowLoveNote(true)}
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="btn-primary-romantic"
            style={{
              padding: '1.05rem 2.2rem',
              fontSize: '1.06rem',
            }}
          >
            <span>One More Surprise 💌</span>
          </motion.button>

          <button
            type="button"
            onClick={handleMoreFireworks}
            className="glass-pill-dark"
            style={{
              padding: '0.9rem 1.4rem',
              borderRadius: '9999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.92rem',
              fontWeight: 500,
            }}
          >
            <Sparkles size={15} color="#f5d4aa" />
            <span>More fireworks</span>
          </button>
        </motion.div>

        <div style={{ marginTop: '1.6rem' }}>
          <button
            type="button"
            onClick={onReplayStory}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.84rem',
              color: 'rgba(255, 218, 232, 0.72)',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
            }}
          >
            <RotateCcw size={13} />
            Read everything from the beginning
          </button>
        </div>
      </motion.div>

      {/* Final Handwritten Love Note Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showLoveNote && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowLoveNote(false)}
                style={{
                  position: 'fixed',
                  inset: 0,
                  zIndex: 120,
                  background: 'rgba(18, 8, 28, 0.72)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '1.25rem',
                }}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="love-note-title"
                  initial={{ opacity: 0, scale: 0.9, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 18 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="paper-surface"
                  style={{
                    maxWidth: '540px',
                    width: '100%',
                    borderRadius: '24px',
                    padding: 'clamp(1.85rem, 5vw, 3rem)',
                    color: 'var(--ink-dark)',
                    textAlign: 'left',
                    position: 'relative',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setShowLoveNote(false)}
                    aria-label="Close love note"
                    style={{
                      position: 'absolute',
                      top: '16px',
                      right: '16px',
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      background: 'rgba(143, 45, 79, 0.08)',
                      color: 'var(--berry)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <X size={18} />
                  </button>

                  <p
                    id="love-note-title"
                    className="font-script"
                    style={{
                      fontSize: '1.85rem',
                      color: 'var(--berry)',
                      marginBottom: '0.85rem',
                    }}
                  >
                    For my Guddu,
                  </p>

                  <div
                    className="font-script"
                    style={{
                      fontSize: 'clamp(1.38rem, 3.6vw, 1.62rem)',
                      lineHeight: 1.55,
                      color: '#462130',
                    }}
                  >
                    <p style={{ marginBottom: '0.9rem' }}>
                      Even though you&apos;re already my girlfriend, I never want a
                      single day to go by without you knowing just how deeply loved
                      and appreciated you are.
                    </p>
                    <p style={{ marginBottom: '0.9rem' }}>
                      No matter how busy or ordinary a day feels, having you by my
                      side makes everything brighter.
                    </p>
                    <p style={{ marginBottom: '1.25rem' }}>
                      I can&apos;t wait for all our little adventures, inside jokes,
                      late talks, and favourite memories ahead.
                    </p>
                    <p style={{ color: 'var(--berry)', fontWeight: 700 }}>
                      Made with love, your Divyanshu ❤️
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </motion.section>
  );
}
