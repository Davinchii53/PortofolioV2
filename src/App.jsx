import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';

// Matches the signature KELVIN. intro loader from the original portfolio while keeping
// <main> mounted underneath for crawlers and skipping immediately under reduced motion.
const LOADER_MS = 1300;

function App() {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!isLoading) return undefined;
    const timer = setTimeout(() => setIsLoading(false), LOADER_MS);
    return () => clearTimeout(timer);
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
            exit={{ opacity: 0, y: -32 }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div
              className="preloader-mark"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              KELVIN<span className="accent">.</span>
            </motion.div>

            <div className="preloader-track">
              <motion.div
                className="preloader-bar"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.15, ease: 'easeInOut', repeat: Infinity }}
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
