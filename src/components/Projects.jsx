import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import ProjectVisual from './ProjectVisual';
import { ArrowUpRight } from './Icons';
import { PROJECT_CATEGORIES, PROJECTS } from '../content';
import { EASE_OUT } from '../motion';

const PAGE_SIZE = 3;

const MediaFrame = ({ project }) => {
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

  const frameClass = `media-frame${project.image ? ' has-image' : ' has-visual'}`;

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

const ProjectCase = ({ project, index, displayNumber, immediate = false }) => {
  const mediaRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'center center'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.72, 1]);
  const number = String(displayNumber).padStart(2, '0');

  return (
    <article
      className={`case${index % 2 === 1 ? ' case-reverse' : ''}`}
      aria-labelledby={`${project.id}-title`}
    >
      <motion.div
        ref={mediaRef}
        className="case-media"
        style={immediate ? undefined : { scale, opacity }}
        initial={immediate ? { opacity: 0, y: 20, scale: 0.96 } : false}
        animate={immediate ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={immediate ? { duration: 0.45, delay: Math.min(index * 0.06, 0.12), ease: EASE_OUT } : undefined}
      >
        <MediaFrame project={project} />
      </motion.div>

      <Reveal className="case-info" delay={immediate ? Math.min(index * 0.05, 0.1) : 0} immediate={immediate}>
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

const Pagination = ({ page, totalPages, start, end, total, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="pager" aria-label="Project pages">
      <p className="pager-summary">
        Showing <strong>{start}–{end}</strong> of <strong>{total}</strong> projects
      </p>

      <div className="pager-controls">
        <button
          type="button"
          className="pager-btn hover-target"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          aria-label="Previous page"
        >
          ← Prev
        </button>

        <div className="pager-numbers" role="list">
          {pages.map((num) => (
            <button
              key={num}
              type="button"
              role="listitem"
              className={`pager-num hover-target${num === page ? ' is-active' : ''}`}
              aria-current={num === page ? 'page' : undefined}
              aria-label={`Page ${num}`}
              onClick={() => onPageChange(num)}
            >
              {num}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="pager-btn hover-target"
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          aria-label="Next page"
        >
          Next →
        </button>
      </div>
    </nav>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [hasInteracted, setHasInteracted] = useState(false);

  const counts = useMemo(() => {
    const map = { All: PROJECTS.length };
    for (const p of PROJECTS) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(
    () => (activeCategory === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory)),
    [activeCategory],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIndex, startIndex + PAGE_SIZE);
  const endNumber = startIndex + visible.length;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setPage(1);
    setHasInteracted(true);
  };

  const handlePageChange = (nextPage) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === safePage) return;
    setPage(clamped);
    setHasInteracted(true);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="work" ref={sectionRef} className="section section-deep">
      <div className="container">
        <SectionHeader
          index="01"
          label="Selected work"
          title="Selected Works"
          aside={`${PROJECTS.length} shipped projects across ML systems, IoT hardware, edge AI, and full-stack web. Showing 3 per page.`}
        />

        <div className="work-toolbar">
          <div className="filter-bar" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill hover-target${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                  <span className="filter-count">{counts[category] || 0}</span>
                </button>
              );
            })}
          </div>

          {totalPages > 1 && (
            <p className="toolbar-page-status" aria-live="polite">
              Page <span>{safePage}</span> / {totalPages}
            </p>
          )}
        </div>

        <div className="cases">
          {visible.map((project, i) => (
            <ProjectCase
              key={`${activeCategory}-${safePage}-${project.id}`}
              project={project}
              index={i}
              displayNumber={startIndex + i + 1}
              immediate={hasInteracted}
            />
          ))}
        </div>

        <Pagination
          page={safePage}
          totalPages={totalPages}
          start={startIndex + 1}
          end={endNumber}
          total={filtered.length}
          onPageChange={handlePageChange}
        />
      </div>
    </section>
  );
};

export default Projects;
