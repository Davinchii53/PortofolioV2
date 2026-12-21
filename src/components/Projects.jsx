import { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import ProjectVisual from './ProjectVisual';
import { ArrowUpRight } from './Icons';
import { PROJECT_CATEGORIES, PROJECTS } from '../content';

const MediaFrame = ({ project, compact = false }) => {
  const media = project.image ? (
    <img
      src={project.image}
      alt={project.imageAlt}
      width={project.imageWidth}
      height={project.imageHeight}
      loading="lazy"
      decoding="async"
    />
  ) : (
    <ProjectVisual kind={project.visual} />
  );

  const frameClass = `media-frame${compact ? ' is-compact' : ''}${project.image ? ' has-image' : ' has-visual'}`;

  if (project.live && project.image) {
    return (
      <figure className={frameClass}>
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          className="media-link hover-target"
          aria-label={`Open live demo of ${project.title} (opens in a new tab)`}
          tabIndex={-1}
        >
          <div className="media-viewport">{media}</div>
        </a>
        <figcaption className="media-caption">
          <span className="media-url">{project.url}</span>
          <span className="media-status">Live</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className={frameClass}>
      <div className="media-viewport">{media}</div>
    </figure>
  );
};

const FeaturedCase = ({ project, index }) => {
  const mediaRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'center center'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 1 : 0.96, 1]);
  const number = String(index + 1).padStart(2, '0');

  return (
    <article
      className={`case${index % 2 === 1 ? ' case-reverse' : ''}`}
      aria-labelledby={`${project.id}-title`}
    >
      <motion.div ref={mediaRef} className="case-media" style={{ scale }}>
        <MediaFrame project={project} />
      </motion.div>

      <Reveal className="case-info">
        <p className="case-meta">
          <span className="case-index">{number}</span>
          <span className="case-sep" aria-hidden="true" />
          {project.kind}
        </p>

        <h3 id={`${project.id}-title`} className="case-title">
          {project.title}
        </h3>
        <p className="case-desc">{project.summary}</p>

        {project.metrics && (
          <dl className="metric-row">
            {project.metrics.map((m) => (
              <div key={m.label} className="metric-item">
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="case-highlights">
          {project.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <ul className="tags" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="case-actions">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary hover-target"
              aria-label={`Live demo of ${project.title} (opens in a new tab)`}
            >
              Live demo <ArrowUpRight size={15} />
            </a>
          )}
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className={`btn ${project.live ? 'btn-ghost' : 'btn-primary'} hover-target`}
            aria-label={`Source code of ${project.title} on GitHub (opens in a new tab)`}
          >
            Source code <ArrowUpRight size={15} />
          </a>
        </div>
      </Reveal>
    </article>
  );
};

const ArchiveCard = ({ project, index, immediate = false }) => (
  <Reveal delay={Math.min(index * 0.04, 0.16)} immediate={immediate} className="archive-card-wrap">
    <article className="archive-card" aria-labelledby={`${project.id}-title`}>
      <MediaFrame project={project} compact />

      <div className="archive-body">
        <p className="case-meta">
          <span className="case-index">{String(index + 1).padStart(2, '0')}</span>
          <span className="case-sep" aria-hidden="true" />
          {project.kind}
        </p>

        <h3 id={`${project.id}-title`} className="archive-title">
          {project.title}
        </h3>
        <p className="archive-desc">{project.summary}</p>

        <ul className="case-highlights archive-highlights">
          {project.highlights.slice(0, 2).map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <ul className="tags archive-tags" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="case-actions archive-actions">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary hover-target"
              aria-label={`Live demo of ${project.title} (opens in a new tab)`}
            >
              Live demo <ArrowUpRight size={15} />
            </a>
          )}
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className={`btn ${project.live ? 'btn-ghost' : 'btn-primary'} hover-target`}
            aria-label={`Source code of ${project.title} on GitHub (opens in a new tab)`}
          >
            Source code <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </article>
  </Reveal>
);

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const counts = useMemo(() => {
    const map = { All: PROJECTS.length };
    for (const p of PROJECTS) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, []);

  const showSplit = activeCategory === 'All';
  const featured = PROJECTS.filter((p) => p.featured);
  const archive = PROJECTS.filter((p) => !p.featured);
  const filtered = PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="section section-deep">
      <div className="container">
        <SectionHeader
          index="01"
          label="Selected work"
          title="Selected Works"
          aside={`${PROJECTS.length} shipped projects spanning ML systems, IoT hardware, edge AI, and full-stack web applications.`}
        />

        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`filter-pill hover-target${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
              >
                {category}
                <span className="filter-count">{counts[category] || 0}</span>
              </button>
            );
          })}
        </div>

        {showSplit ? (
          <>
            <div className="cases">
              {featured.map((project, i) => (
                <FeaturedCase key={project.id} project={project} index={i} />
              ))}
            </div>

            <div className="archive-section">
              <div className="archive-head">
                <p className="label">More Selected Engineering Work</p>
                <p className="archive-sub">
                  Hardware schematics, published research, local-first tooling, and live web builds.
                </p>
              </div>
              <div className="archive-grid">
                {archive.map((project, i) => (
                  <ArchiveCard key={project.id} project={project} index={i + featured.length} />
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="archive-grid">
            {filtered.map((project, i) => (
              <ArchiveCard key={`${activeCategory}-${project.id}`} project={project} index={i} immediate />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
