import { FaBug, FaCode, FaRobot } from 'react-icons/fa';
import { about, profile } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import './About.css';

const pillars = [
  { icon: FaCode, title: 'Developer Mindset', text: 'Software development background for writing clean, maintainable automation code.' },
  { icon: FaBug, title: 'Quality First', text: 'UI and API automation that catches defects early and keeps releases reliable.' },
  { icon: FaRobot, title: 'AI-Powered Testing', text: 'Applying LangChain4j, AI agents and MCP servers to modernise QA workflows.' },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading eyebrow="About Me" title="Engineering Quality, Automating Confidence" />

        <div className="about__grid">
          <Reveal className="about__text">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}

            <div className="about__highlights">
              {about.highlights.map((item) => (
                <div key={item.label} className="about__highlight">
                  <span className="about__highlight-value">{item.value}</span>
                  <span className="about__highlight-label">{item.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="about__pillars">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} className="card about__pillar" delay={i * 120}>
                <span className="icon-badge">
                  <Icon />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal className="about__location" delay={400}>
              Based in <strong>{profile.location}</strong>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
