import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';

// Restores the exact original KELVIN. loader from main (800ms min + document.fonts.ready)
// while keeping <main> mounted underneath for crawlers and skipping under reduced motion.
function App() {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!isLoading) return undefined;
    let cancelled = false;
    let timerId = 0;

    const minDelay = new Promise((resolve) => {
      timerId = window.setTimeout(resolve, 800);
    });
    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    Promise.all([fontsReady, minDelay]).then(() => {
      if (!cancelled) setIsLoading(false);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [isLoading]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <Cursor />

      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="preloader"
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div
              className="preloader-mark"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              KELVIN.
            </motion.div>

            <div className="preloader-track">
              <motion.div
                className="preloader-bar"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.5, ease: 'easeInOut', repeat: Infinity }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
