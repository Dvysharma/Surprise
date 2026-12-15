import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Heart, Sparkles } from 'lucide-react';

const ADORE_ITEMS = [
  {
    id: 'smile',
    label: '01',
    title: 'Your smile',
    description: 'it has a way of making everything better.',
    accent: '#e87998',
    hint: 'Tap or hover to open',
  },
  {
    id: 'presence',
    label: '02',
    title: 'Your presence',
    description: 'even ordinary moments feel special.',
    accent: '#c9729e',
    hint: 'A quiet kind of magic',
  },
  {
    id: 'personality',
    label: '03',
    title: 'Your personality',
    description: "there's something about you that I genuinely adore.",
    accent: '#b46595',
    hint: 'Unmistakably you',
  },
  {
    id: 'little-things',
    label: '04',
    title: 'The little things',
    description: "things you probably don't even realise I notice.",
    accent: '#d4945a',
    hint: 'Yes, I notice them',
  },
  {
    id: 'simply-you',
    label: '05',
    title: 'Simply you',
    description: "because you don't need to be anything other than yourself.",
    accent: '#8f2d4f',
    hint: 'My favourite part',
  },
];

function AdoreCard({ item, index, isRevealed, onReveal }) {
  const [pulseCount, setPulseCount] = useState(0);

  const handleActivate = () => {
    onReveal(item.id);
    setPulseCount((c) => c + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      onHoverStart={() => onReveal(item.id)}
      onClick={handleActivate}
      role="button"
      tabIndex={0}
      aria-expanded={isRevealed}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleActivate();
        }
      }}
      style={{
        position: 'relative',
        borderRadius: '22px',
        padding: '1.65rem 1.5rem',
        minHeight: '188px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: isRevealed
          ? 'linear-gradient(155deg, rgba(255,255,255,0.95) 0%, rgba(253,241,244,0.92) 100%)'
          : 'linear-gradient(155deg, rgba(255,250,247,0.78) 0%, rgba(248,231,238,0.68) 100%)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: isRevealed
          ? `1px solid rgba(217, 107, 136, 0.36)`
          : '1px solid rgba(212, 168, 106, 0.28)',
        boxShadow: isRevealed
          ? '0 18px 42px rgba(143, 45, 79, 0.12)'
          : '0 10px 28px rgba(122, 42, 72, 0.06)',
        transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
        overflow: 'hidden',
      }}
    >
      {/* Floating heart burst on reveal/click */}
      <AnimatePresence>
        {pulseCount > 0 && (
          <motion.div
            key={pulseCount}
            initial={{ opacity: 0.9, y: 0, scale: 0.6 }}
            animate={{ opacity: 0, y: -44, scale: 1.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              top: '14px',
              right: '16px',
              pointerEvents: 'none',
            }}
          >
            <Heart size={18} fill={item.accent} color={item.accent} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.85rem',
        }}
      >
        <span
          style={{
            fontSize: '0.74rem',
            letterSpacing: '0.14em',
            fontWeight: 600,
            color: item.accent,
            opacity: 0.85,
          }}
        >
          {item.label}
        </span>

        <motion.div
          animate={{
            scale: isRevealed ? [1, 1.2, 1] : 1,
          }}
          transition={{ duration: 0.45 }}
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: isRevealed
              ? 'rgba(232, 121, 152, 0.14)'
              : 'rgba(212, 168, 106, 0.14)',
          }}
        >
          <Heart
            size={14}
            fill={isRevealed ? item.accent : 'none'}
            color={item.accent}
          />
        </motion.div>
      </div>

      {/* Card body */}
      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.div
            key="sealed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              gap: '0.4rem',
            }}
          >
            <span
              className="font-serif"
              style={{
                fontSize: '1.35rem',
                fontWeight: 600,
                color: 'var(--ink-dark)',
              }}
            >
              Reason {item.label}
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.84rem',
                color: 'var(--ink-muted)',
              }}
            >
              <Sparkles size={13} color="var(--gold)" />
              {item.hint}
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '0.45rem',
            }}
          >
            <h3
              className="font-serif"
              style={{
                fontSize: '1.48rem',
                fontWeight: 600,
                color: 'var(--berry-deep)',
                lineHeight: 1.2,
              }}
            >
              {item.title}
            </h3>
            <p
              style={{
                fontSize: '0.96rem',
                color: 'var(--ink-muted)',
                lineHeight: 1.55,
              }}
            >
              — {item.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function AdoreCardsSection({ onContinue }) {
  const [revealedIds, setRevealedIds] = useState([]);

  const handleReveal = (id) => {
    setRevealedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleRevealAll = () => {
    setRevealedIds(ADORE_ITEMS.map((item) => item.id));
  };

  const allRevealed = revealedIds.length === ADORE_ITEMS.length;

  return (
    <section
      id="section-adore"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5.5rem 1.25rem 4rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: '960px', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.78rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              fontWeight: 600,
              marginBottom: '0.55rem',
            }}
          >
            Chapter II
          </span>

          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2.1rem, 5vw, 3.1rem)',
              fontWeight: 600,
              color: 'var(--ink-dark)',
              lineHeight: 1.15,
              marginBottom: '0.7rem',
            }}
          >
            A Few Things I Adore About You 💗
          </h2>

          <p
            style={{
              fontSize: '0.96rem',
              color: 'var(--ink-muted)',
              maxWidth: '460px',
              margin: '0 auto 1.1rem',
            }}
          >
            Tap or hover over each card to uncover what makes you so special to me.
          </p>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <span
              className="glass-pill"
              style={{
                padding: '0.35rem 0.9rem',
                borderRadius: '9999px',
                fontSize: '0.82rem',
                color: 'var(--berry)',
                fontWeight: 500,
              }}
            >
              {revealedIds.length} of {ADORE_ITEMS.length} revealed
            </span>

            {!allRevealed && (
              <button
                type="button"
                onClick={handleRevealAll}
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--berry)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                  opacity: 0.8,
                }}
              >
                Reveal all at once
              </button>
            )}
          </div>
        </motion.div>

        {/* Responsive card grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '1.15rem',
          }}
        >
          {ADORE_ITEMS.map((item, idx) => (
            <AdoreCard
              key={item.id}
              item={item}
              index={idx}
              isRevealed={revealedIds.includes(item.id)}
              onReveal={handleReveal}
            />
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '2.6rem',
          }}
        >
          <button
            type="button"
            onClick={onContinue}
            className="btn-soft-secondary"
          >
            <span>Almost there</span>
            <ArrowDown size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
