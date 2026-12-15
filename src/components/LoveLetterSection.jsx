import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, RotateCcw } from 'lucide-react';

const LETTER_PARAGRAPHS = [
  "I don't know if I say this enough, but I hope you know how special you are.",
  'Sometimes, a person comes into your life and without even trying, makes ordinary days feel a little extraordinary.',
  'And somehow, you became that person for me.',
  'This little website is my way of putting into words something that sometimes feels difficult to say.',
];

export default function LoveLetterSection({ isActive, onContinue }) {
  const fullText = useMemo(() => LETTER_PARAGRAPHS.join('\n\n'), []);
  const [charCount, setCharCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(Boolean(isActive));

  const typingActive = hasStarted || isActive;
  const isComplete = charCount >= fullText.length;

  useEffect(() => {
    if (!typingActive || isComplete) return;

    const currentChar = fullText[charCount];
    const delay =
      currentChar === '\n'
        ? 340
        : currentChar === '.' || currentChar === ','
          ? 125
          : 26;

    const timer = window.setTimeout(() => {
      setCharCount((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [typingActive, charCount, fullText, isComplete]);

  const visibleText = fullText.slice(0, charCount);
  const visibleParagraphs = visibleText.split('\n\n');

  const handleRevealAll = () => {
    setHasStarted(true);
    setCharCount(fullText.length);
  };

  const handleReplay = () => {
    setCharCount(0);
    setHasStarted(true);
  };

  return (
    <section
      id="section-letter"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4.75rem 1.25rem 2.75rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        onViewportEnter={() => setHasStarted(true)}
        className="paper-surface"
        style={{
          maxWidth: '680px',
          width: '100%',
          borderRadius: '24px',
          padding: 'clamp(1.6rem, 4.2vw, 2.85rem)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle gold corner flourishes */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '14px',
            border: '1px solid rgba(212, 168, 106, 0.22)',
            borderRadius: '16px',
            pointerEvents: 'none',
          }}
        />

        {/* Header label */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.6rem',
            flexWrap: 'wrap',
            gap: '0.6rem',
            position: 'relative',
          }}
        >
          <span
            className="font-script"
            style={{
              fontSize: '1.65rem',
              color: 'var(--berry)',
              fontWeight: 600,
            }}
          >
            For my dearest Guddu,
          </span>

          <span
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              fontWeight: 600,
            }}
          >
            Chapter I
          </span>
        </div>

        {/* Typed letter body */}
        <div
          className="font-serif"
          style={{
            minHeight: '235px',
            fontSize: 'clamp(1.22rem, 2.9vw, 1.46rem)',
            lineHeight: 1.72,
            color: 'var(--ink-dark)',
            position: 'relative',
          }}
        >
          {visibleParagraphs.map((para, idx) => {
            const isLastVisible = idx === visibleParagraphs.length - 1;
            return (
              <p
                key={idx}
                style={{
                  marginBottom: idx < LETTER_PARAGRAPHS.length - 1 ? '1.15rem' : 0,
                }}
              >
                {para}
                {!isComplete && isLastVisible && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.85, repeat: Infinity }}
                    style={{
                      display: 'inline-block',
                      width: '2px',
                      height: '1.1em',
                      background: 'var(--rose)',
                      marginLeft: '3px',
                      verticalAlign: 'text-bottom',
                    }}
                  />
                )}
              </p>
            );
          })}
        </div>

        {/* Bottom signature & controls */}
        <div
          style={{
            marginTop: '2rem',
            paddingTop: '1.25rem',
            borderTop: '1px dashed rgba(212, 168, 106, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            position: 'relative',
          }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: isComplete ? 1 : 0.35 }}
            transition={{ duration: 0.6 }}
            className="font-script"
            style={{
              fontSize: '1.5rem',
              color: 'var(--berry)',
            }}
          >
            Always yours, Divyanshu ♡
          </motion.span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {!isComplete ? (
              <button
                type="button"
                onClick={handleRevealAll}
                className="btn-soft-secondary"
                style={{ padding: '0.5rem 1.05rem', fontSize: '0.84rem' }}
              >
                Finish typing ✨
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReplay}
                className="btn-soft-secondary"
                style={{ padding: '0.5rem 0.95rem', fontSize: '0.82rem' }}
                title="Replay typing"
              >
                <RotateCcw size={13} />
                Replay
              </button>
            )}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: isComplete ? 1 : 0.65, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginTop: '1.45rem' }}
      >
        <button
          type="button"
          onClick={onContinue}
          className="btn-soft-secondary"
          style={{ gap: '0.5rem' }}
        >
          <span>A little more</span>
          <ArrowDown size={16} />
        </button>
      </motion.div>
    </section>
  );
}
