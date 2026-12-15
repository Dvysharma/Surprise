import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AmbientBackdrop from './components/AmbientBackdrop';
import CustomCursor from './components/CustomCursor';
import ClickHeartTrail from './components/ClickHeartTrail';
import FloatingControls from './components/FloatingControls';
import LandingHero from './components/LandingHero';
import LoveLetterSection from './components/LoveLetterSection';
import AdoreCardsSection from './components/AdoreCardsSection';
import SecretEnvelopeSection from './components/SecretEnvelopeSection';
import BigQuestionSection from './components/BigQuestionSection';
import CelebrationView from './components/CelebrationView';
import { musicEngine } from './utils/musicEngine';

const SECTION_DOM_IDS = {
  letter: 'section-letter',
  adore: 'section-adore',
  secret: 'section-secret',
  question: 'section-question',
};

function StoryFlow({ onActiveSectionChange, onScrollToSection, activeStorySection, onYes }) {
  useEffect(() => {
    const updateActiveByViewport = () => {
      const viewportCenter = window.innerHeight * 0.48;
      let bestKey = 'letter';
      let bestDistance = Infinity;

      Object.entries(SECTION_DOM_IDS).forEach(([key, domId]) => {
        const el = document.getElementById(domId);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestKey = key;
        }
      });

      onActiveSectionChange(bestKey);
    };

    updateActiveByViewport();
    window.addEventListener('scroll', updateActiveByViewport, { passive: true });
    window.addEventListener('resize', updateActiveByViewport, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveByViewport);
      window.removeEventListener('resize', updateActiveByViewport);
    };
  }, [onActiveSectionChange]);

  return (
    <motion.div
      key="story-flow"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <LoveLetterSection
        isActive={activeStorySection === 'letter'}
        onContinue={() => onScrollToSection('adore')}
      />

      <AdoreCardsSection
        onContinue={() => onScrollToSection('secret')}
      />

      <SecretEnvelopeSection
        onContinue={() => onScrollToSection('question')}
      />

      <BigQuestionSection onYes={onYes} />
    </motion.div>
  );
}

export default function App() {
  const [phase, setPhase] = useState('landing'); // 'landing' | 'story' | 'celebration'
  const [activeStorySection, setActiveStorySection] = useState('letter');
  const [musicStarted, setMusicStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const isNight =
    phase === 'celebration' ||
    (phase === 'story' && activeStorySection === 'question');

  const stage =
    phase === 'landing'
      ? 'landing'
      : phase === 'celebration'
        ? 'celebration'
        : activeStorySection;

  const handleOpenSurprise = async () => {
    const started = await musicEngine.start();
    if (started) {
      setMusicStarted(true);
      setIsMuted(false);
    }
    setPhase('story');
    setActiveStorySection('letter');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleToggleMusic = async () => {
    if (!musicStarted) {
      const started = await musicEngine.start();
      if (started) {
        setMusicStarted(true);
        setIsMuted(false);
      }
      return;
    }
    const nextMuted = await musicEngine.toggleMute();
    setIsMuted(nextMuted);
  };

  const scrollToSection = useCallback((sectionKey) => {
    const domId = SECTION_DOM_IDS[sectionKey];
    if (!domId) return;
    setActiveStorySection(sectionKey);
    const el = document.getElementById(domId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleYes = () => {
    musicEngine.playCelebrationChime();
    setPhase('celebration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayStory = () => {
    setPhase('story');
    setActiveStorySection('letter');
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100dvh' }}>
      <CustomCursor />
      <ClickHeartTrail />
      <AmbientBackdrop isNight={isNight} />

      <FloatingControls
        stage={stage}
        isNight={isNight}
        isMuted={isMuted}
        musicStarted={musicStarted}
        onToggleMusic={handleToggleMusic}
        onJumpToSection={scrollToSection}
      />

      <main style={{ position: 'relative', zIndex: 2 }}>
        <AnimatePresence mode="wait">
          {phase === 'landing' && (
            <LandingHero key="landing" onOpen={handleOpenSurprise} />
          )}

          {phase === 'story' && (
            <StoryFlow
              key="story"
              activeStorySection={activeStorySection}
              onActiveSectionChange={setActiveStorySection}
              onScrollToSection={scrollToSection}
              onYes={handleYes}
            />
          )}

          {phase === 'celebration' && (
            <CelebrationView
              key="celebration"
              onReplayStory={handleReplayStory}
            />
          )}
        </AnimatePresence>
      </main>

      <footer
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '1.5rem 1rem 2.2rem',
          fontSize: '0.88rem',
          color: isNight ? 'rgba(255, 224, 234, 0.76)' : 'var(--ink-muted)',
          transition: 'color 0.6s ease',
        }}
      >
        Made with love, your Divyanshu ❤️
      </footer>
    </div>
  );
}
