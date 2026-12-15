import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

const CHAPTER_LABELS = {
  landing: 'Just for you...',
  letter: 'A little message...',
  adore: 'A little more...',
  secret: 'Almost there...',
  question: 'One big question...',
  celebration: 'Forever begins ❤️',
};

const STORY_STEPS = ['letter', 'adore', 'secret', 'question'];

export default function FloatingControls({
  stage,
  isNight,
  isMuted,
  musicStarted,
  onToggleMusic,
  onJumpToSection,
}) {
  const activeIdx = STORY_STEPS.indexOf(stage);
  const pillClass = isNight ? 'glass-pill-dark' : 'glass-pill';

  return (
    <header
      style={{
        position: 'fixed',
        top: 'max(0.85rem, env(safe-area-inset-top))',
        left: '0.9rem',
        right: '0.9rem',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.75rem',
        pointerEvents: 'none',
      }}
    >
      {/* Guided Progress Pill */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className={pillClass}
        style={{
          pointerEvents: 'auto',
          borderRadius: '9999px',
          padding: '0.45rem 0.9rem',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.65rem',
          fontSize: '0.82rem',
          fontWeight: 500,
          transition: 'background 0.5s ease, color 0.5s ease, border-color 0.5s ease',
        }}
      >
        <span>{CHAPTER_LABELS[stage] || 'Just for you...'}</span>

        {stage !== 'landing' && stage !== 'celebration' && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            {STORY_STEPS.map((stepId, idx) => {
              const isCurrent = idx === activeIdx;
              const isPast = idx < activeIdx;
              return (
                <button
                  key={stepId}
                  type="button"
                  onClick={() => onJumpToSection(stepId)}
                  aria-label={`Jump to ${CHAPTER_LABELS[stepId]}`}
                  style={{
                    width: isCurrent ? '16px' : '7px',
                    height: '7px',
                    borderRadius: '9999px',
                    background: isCurrent
                      ? isNight
                        ? '#f49ebb'
                        : '#b53a60'
                      : isPast
                        ? isNight
                          ? 'rgba(244, 158, 187, 0.55)'
                          : 'rgba(181, 58, 96, 0.42)'
                        : isNight
                          ? 'rgba(255, 255, 255, 0.24)'
                          : 'rgba(143, 45, 79, 0.18)',
                    transition: 'all 0.3s ease',
                  }}
                />
              );
            })}
          </div>
        )}
      </motion.div>

      {/* Music Mute/Unmute Toggle */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        whileTap={{ scale: 0.95 }}
        onClick={onToggleMusic}
        aria-label={isMuted || !musicStarted ? 'Play background music' : 'Mute background music'}
        className={pillClass}
        style={{
          pointerEvents: 'auto',
          borderRadius: '9999px',
          padding: '0.45rem 0.9rem',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          fontSize: '0.82rem',
          fontWeight: 500,
          transition: 'background 0.5s ease, color 0.5s ease',
        }}
      >
        {musicStarted && !isMuted ? (
          <>
            <Volume2 size={15} />
            <span>Music On</span>
          </>
        ) : (
          <>
            <VolumeX size={15} />
            <span>{musicStarted ? 'Muted' : 'Play Music'}</span>
          </>
        )}
      </motion.button>
    </header>
  );
}
