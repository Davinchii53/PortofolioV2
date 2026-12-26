import { motion } from 'framer-motion';
import ShaderAnimation from './ShaderAnimation';
import { ArrowDown, ArrowUpRight } from './Icons';
import { HERO_META, PROFILE } from '../content';
import { EASE_OUT, revealChild, revealParent } from '../motion';

const Hero = ({ ready = true }) => {
  return (
    <section id="top" className="hero">
      <ShaderAnimation />
      <div className="hero-fade" aria-hidden="true" />

      <div className="container hero-inner">
        <motion.div
          className="hero-copy"
          variants={revealParent}
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
        >
          <motion.p variants={revealChild} className="eyebrow">
            {PROFILE.role} · BINUS Bandung
          </motion.p>

          <motion.h1 variants={revealChild} className="hero-title">
            Kelvin <br />
            Anshary<span className="accent">.</span>
          </motion.h1>

          <motion.p variants={revealChild} className="hero-tagline">
            Computer Science (IoT) student shipping full-stack web apps, ESP32 telemetry systems, and benchmarked AI pipelines.
          </motion.p>

          <motion.div variants={revealChild} className="hero-actions">
            <a href="#work" className="btn btn-primary hover-target">
              View projects <ArrowDown size={15} />
            </a>
            <a href="#contact" className="btn btn-ghost hover-target">
              Get in touch
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost hover-target"
              aria-label="Kelvin Anshary GitHub profile (opens in a new tab)"
            >
              GitHub <ArrowUpRight size={15} />
            </a>
          </motion.div>
        </motion.div>

        <motion.dl
          className="hero-meta"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.75, delay: ready ? 0.35 : 0, ease: EASE_OUT }}
        >
          {HERO_META.map((item) => (
            <div key={item.label} className="hero-meta-item">
              <dt>{item.label}</dt>
              <dd>
                {item.status && <span className="status-dot" aria-hidden="true" />}
                {item.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
