import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const update = () => {
      const fine = media.matches;
      setEnabled(fine);
      if (fine) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };
    update();
    media.addEventListener('change', update);
    return () => {
      media.removeEventListener('change', update);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        const interactive = target.closest('button, a, [role="button"]');
        setIsHoveringInteractive(Boolean(interactive));
      }
    };

    const onLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !isVisible) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    >
      {/* Outer soft halo ring */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHoveringInteractive ? '42px' : '28px',
          height: isHoveringInteractive ? '42px' : '28px',
          borderRadius: '50%',
          border: '1.5px solid rgba(217, 107, 136, 0.72)',
          background: isHoveringInteractive
            ? 'rgba(244, 194, 207, 0.2)'
            : 'rgba(255, 240, 244, 0.08)',
          transition: 'width 0.2s ease, height 0.2s ease, background 0.2s ease',
        }}
      />

      {/* Inner core dot */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          width: '7px',
          height: '7px',
          borderRadius: '50%',
          background: '#d96b88',
          boxShadow: '0 0 10px rgba(217, 107, 136, 0.65)',
        }}
      />
    </div>
  );
}
