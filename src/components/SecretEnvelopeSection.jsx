import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';

export default function SecretEnvelopeSection({ onContinue }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="section-secret"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5.5rem 1.25rem 4.5rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', marginBottom: '2.4rem' }}
      >
        <span
          style={{
            display: 'inline-block',
            fontSize: '0.78rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            fontWeight: 600,
            marginBottom: '0.5rem',
          }}
        >
          Chapter III
        </span>

        <h2
          className="font-serif"
          style={{
            fontSize: 'clamp(2.1rem, 5vw, 3.1rem)',
            fontWeight: 600,
            color: 'var(--ink-dark)',
            lineHeight: 1.15,
            marginBottom: '0.55rem',
          }}
        >
          Can I Tell You A Secret? 🤫
        </h2>

        <p style={{ fontSize: '0.96rem', color: 'var(--ink-muted)' }}>
          {isOpen
            ? 'Just between you and me.'
            : 'Tap the wax seal on the envelope to open it.'}
        </p>
      </motion.div>

      {/* Interactive Envelope + Letter */}
      <div
        style={{
          maxWidth: '520px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={() => setIsOpen(true)}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              whileHover={{ scale: 1.025, y: -4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Open secret envelope"
              style={{
                position: 'relative',
                width: 'min(100%, 420px)',
                aspectRatio: '16 / 10.5',
                borderRadius: '20px',
                background:
                  'linear-gradient(155deg, #fff6f2 0%, #fae4ea 60%, #f5d3dd 100%)',
                boxShadow:
                  '0 24px 55px rgba(122, 42, 72, 0.16), 0 0 0 1px rgba(212, 168, 106, 0.38)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Envelope flap SVG lines */}
              <svg
                viewBox="0 0 420 275"
                preserveAspectRatio="none"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  pointerEvents: 'none',
                }}
              >
                {/* Bottom & side folds */}
                <path
                  d="M0 275 L210 135 L420 275 Z"
                  fill="rgba(255, 250, 248, 0.55)"
                  stroke="rgba(212, 168, 106, 0.35)"
                  strokeWidth="1.2"
                />
                {/* Top triangular flap */}
                <path
                  d="M0 0 L210 158 L420 0 Z"
                  fill="rgba(255, 245, 247, 0.92)"
                  stroke="rgba(212, 168, 106, 0.45)"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Wax Seal */}
              <motion.div
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'relative',
                  zIndex: 2,
                  marginTop: '14%',
                  width: '68px',
                  height: '68px',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle at 35% 30%, #df6586 0%, #9c2b4f 68%, #6d1936 100%)',
                  boxShadow:
                    '0 10px 24px rgba(109, 25, 54, 0.38), inset 0 2px 5px rgba(255, 224, 232, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid rgba(245, 226, 196, 0.55)',
                }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff4f6">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>

              <span
                className="font-script"
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  zIndex: 2,
                  fontSize: '1.22rem',
                  color: 'var(--berry)',
                }}
              >
                Tap to open ✨
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="paper-surface"
              style={{
                width: '100%',
                borderRadius: '24px',
                padding: 'clamp(1.85rem, 5vw, 3rem)',
                position: 'relative',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '1.1rem',
                }}
              >
                <Sparkles size={16} color="var(--gold)" />
                <span
                  className="font-script"
                  style={{
                    fontSize: '1.65rem',
                    color: 'var(--berry)',
                    fontWeight: 600,
                  }}
                >
                  Here&apos;s my secret...
                </span>
              </div>

              <div
                className="font-serif"
                style={{
                  fontSize: 'clamp(1.2rem, 2.8vw, 1.42rem)',
                  lineHeight: 1.72,
                  color: 'var(--ink-dark)',
                }}
              >
                <p style={{ marginBottom: '1.1rem' }}>
                  Somewhere between our conversations, your smile, and all those
                  little moments, I realised all over again how lucky I am to call
                  you mine, Guddu.
                </p>
                <p>
                  And honestly, I still wouldn&apos;t trade a lifetime supply of your
                  smiles for anything in the world.
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.65rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.8rem',
                }}
              >
                <span
                  className="font-script"
                  style={{ fontSize: '1.35rem', color: 'var(--berry)' }}
                >
                  ♡ Now there&apos;s just one question left
                </span>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--ink-muted)',
                    textDecoration: 'underline',
                    textUnderlineOffset: '3px',
                  }}
                >
                  Fold back
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              style={{ marginTop: '2.2rem' }}
            >
              <button
                type="button"
                onClick={onContinue}
                className="btn-primary-romantic"
              >
                <span>One last thing... ✨</span>
                <ArrowDown size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
