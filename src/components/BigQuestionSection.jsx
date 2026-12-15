import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NO_MESSAGES = [
  'Are you sure? 🥺',
  'Give me one more chance? 🥹',
  'My heart is requesting reconsideration ❤️',
  'Wait… look how shiny YES is getting 👀✨',
  'Pretty please? With extra smiles? 💗',
  "Okay, I'm making YES impossible to miss now 🙈❤️",
];

// Gentle bounded playful offsets so NO stays safely inside mobile viewports
const PLAYFUL_OFFSETS = [
  { x: 14, y: -8 },
  { x: -16, y: 10 },
  { x: 18, y: 8 },
  { x: -18, y: -10 },
  { x: 12, y: 10 },
  { x: -12, y: -8 },
];

export default function BigQuestionSection({ onYes }) {
  const [noCount, setNoCount] = useState(0);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });

  const handleNoClick = () => {
    const nextCount = noCount + 1;
    setNoCount(nextCount);

    const preset = PLAYFUL_OFFSETS[(nextCount - 1) % PLAYFUL_OFFSETS.length];
    setNoOffset({ x: preset.x, y: preset.y });
  };

  // Layout-safe progressive YES growth (never overflows viewport or overlaps NO)
  const yesFontSize = Math.min(1.08 + noCount * 0.14, 1.72);
  const yesPadY = Math.min(0.95 + noCount * 0.16, 1.55);
  const yesPadX = Math.min(2.0 + noCount * 0.35, 3.4);
  const noScale = Math.max(1 - noCount * 0.09, 0.64);

  const currentMessage =
    noCount > 0
      ? NO_MESSAGES[Math.min(noCount - 1, NO_MESSAGES.length - 1)]
      : null;

  return (
    <section
      id="section-question"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5.5rem 1.25rem 4rem',
        position: 'relative',
        zIndex: 2,
        color: 'var(--ink-light)',
        textAlign: 'center',
        background:
          'radial-gradient(circle at 50% 45%, rgba(56, 22, 72, 0.72) 0%, rgba(26, 12, 36, 0.84) 70%, rgba(22, 12, 33, 0.92) 100%)',
      }}
    >
      <div
        style={{
          maxWidth: '680px',
          width: '100%',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Animated Glowing Heart Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'relative',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <motion.div
            animate={{ scale: [1, 1.22, 1], opacity: [0.45, 0.8, 0.45] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              width: '125px',
              height: '125px',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(242, 128, 165, 0.45) 0%, transparent 72%)',
              filter: 'blur(12px)',
            }}
          />
          <svg
            width="74"
            height="74"
            viewBox="0 0 24 24"
            style={{
              animation: 'pulseGlow 2.3s ease-in-out infinite',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <defs>
              <linearGradient id="nightHeart" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ff9ebb" />
                <stop offset="55%" stopColor="#e85d87" />
                <stop offset="100%" stopColor="#b82c58" />
              </linearGradient>
            </defs>
            <path
              fill="url(#nightHeart)"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        </motion.div>

        {/* Lead-in line */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="font-serif"
          style={{
            fontSize: 'clamp(1.25rem, 3.3vw, 1.65rem)',
            fontStyle: 'italic',
            color: 'rgba(255, 228, 238, 0.94)',
            marginBottom: '1rem',
          }}
        >
          Okay Guddu, even though I already get to call you mine...
        </motion.p>

        {/* The Big Question */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="font-serif"
          style={{
            fontSize: 'clamp(2.35rem, 6.8vw, 4.1rem)',
            fontWeight: 600,
            lineHeight: 1.12,
            color: '#fff8fa',
            textShadow: '0 6px 32px rgba(242, 128, 165, 0.35)',
            marginBottom: '1.35rem',
          }}
        >
          Will you be my girlfriend all over again? 🥺❤️
        </motion.h2>

        {/* Playful pleading message area */}
        <div
          style={{
            minHeight: '2.6rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AnimatePresence mode="wait">
            {currentMessage && (
              <motion.p
                key={noCount}
                initial={{ opacity: 0, y: 8, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="font-script"
                style={{
                  fontSize: 'clamp(1.3rem, 3.6vw, 1.6rem)',
                  color: '#ffdbe7',
                  background: 'rgba(255, 255, 255, 0.1)',
                  padding: '0.35rem 1.15rem',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255, 196, 217, 0.32)',
                }}
              >
                {currentMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* YES & NO buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.65 }}
          style={{
            display: 'flex',
            flexDirection: noCount >= 2 ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.15rem',
            flexWrap: 'wrap',
            minHeight: '120px',
            padding: '0.75rem 0.5rem',
            width: '100%',
          }}
        >
          {/* YES BUTTON - grows cleanly in layout without clipping or overlapping */}
          <motion.button
            type="button"
            layout
            onClick={onYes}
            animate={{
              boxShadow:
                noCount > 0
                  ? `0 0 ${24 + noCount * 10}px rgba(242, 128, 165, ${Math.min(0.5 + noCount * 0.08, 0.95)})`
                  : '0 14px 32px rgba(226, 94, 138, 0.38)',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            style={{
              minWidth: '148px',
              maxWidth: '90vw',
              padding: `${yesPadY}rem ${yesPadX}rem`,
              borderRadius: '9999px',
              fontWeight: 600,
              fontSize: `${yesFontSize}rem`,
              color: '#fffaf8',
              background:
                'linear-gradient(135deg, #f07699 0%, #c8406b 55%, #96254a 100%)',
              border: '1px solid rgba(255, 226, 235, 0.6)',
              position: 'relative',
              zIndex: 3,
              transition: 'padding 0.28s ease, font-size 0.28s ease',
            }}
          >
            YES! ❤️
          </motion.button>

          {/* NO BUTTON - equally attractive at first, playfully dodges & shrinks */}
          {noCount < 6 ? (
            <motion.button
              type="button"
              layout
              onClick={handleNoClick}
              animate={{
                x: noOffset.x,
                y: noOffset.y,
                scale: noScale,
                opacity: Math.max(1 - noCount * 0.08, 0.7),
              }}
              whileHover={{ scale: noScale * 1.03 }}
              whileTap={{ scale: noScale * 0.94 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              style={{
                minWidth: '148px',
                padding: '0.95rem 2rem',
                borderRadius: '9999px',
                fontWeight: 600,
                fontSize: '1.08rem',
                color: '#fff2f6',
                background: 'rgba(255, 255, 255, 0.16)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 212, 226, 0.45)',
                boxShadow: '0 10px 26px rgba(0, 0, 0, 0.24)',
                position: 'relative',
                zIndex: 2,
              }}
            >
              NO 🙈
            </motion.button>
          ) : (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              className="font-script"
              style={{
                fontSize: '1.25rem',
                color: '#f4c2cf',
              }}
            >
              (the &ldquo;no&rdquo; button went into hiding 🙈)
            </motion.span>
          )}
        </motion.div>
      </div>
    </section>
  );
}
