import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { ABOUT_FACTS, ENGINEERING_HIGHLIGHTS, STACK } from '../content';

const About = () => (
  <section id="about" className="section">
    <div className="container">
      <SectionHeader index="02" label="About" />

      <div className="about-grid">
        <Reveal className="about-side">
          <h2 className="about-title">
            Building practical software <span className="about-title-muted">across web, IoT, and AI.</span>
          </h2>

          <dl className="facts">
            {ABOUT_FACTS.map((fact) => (
              <div key={fact.label} className="fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="about-body">
          <Reveal delay={0.08}>
            <p className="lead">
              I'm a Computer Science student at BINUS University Bandung (B28) majoring in IoT. I focus on turning concrete problems into reliable software—whether that means low-latency GPU pipelines, privacy-first sensor dashboards, or full-stack web applications.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <h3 className="label">Core Stack</h3>
            <div className="stack-groups">
              {STACK.map((group) => (
                <div key={group.group} className="stack-group">
                  <h4 className="stack-group-name">{group.group}</h4>
                  <ul className="chips">
                    {group.items.map((skill) => (
                      <li key={skill} className="chip">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <div className="pillars-grid">
        {ENGINEERING_HIGHLIGHTS.map((item, idx) => (
          <Reveal key={item.index} delay={idx * 0.06} className="pillar-card">
            <span className="pillar-index">{item.index}</span>
            <h3 className="pillar-title">{item.title}</h3>
            <p className="pillar-detail">{item.detail}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default About;
