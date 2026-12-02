import { FaGithub, FaExternalLinkAlt, FaCheckCircle } from 'react-icons/fa';
import { projects } from '../data/portfolio';
import { getIcon } from './icons';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects"
          subtitle="A selection of automation frameworks and AI-powered tools I have built."
        />

        <div className="projects__grid">
          {projects.map((project, i) => {
            const Icon = getIcon(project.icon);
            return (
              <Reveal as="article" key={project.title} className="card project-card" delay={(i % 2) * 120}>
                <div className="project-card__top">
                  <span className="project-card__icon">
                    <Icon />
                  </span>
                  <div className="project-card__links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub repository`}>
                      <FaGithub />
                    </a>
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`}>
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <ul className="project-card__features">
                  {project.features.map((feature) => (
                    <li key={feature}>
                      <FaCheckCircle aria-hidden="true" /> {feature}
                    </li>
                  ))}
                </ul>

                <ul className="project-card__tech" aria-label="Technologies used">
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost project-card__cta">
                  <FaGithub /> View Repository
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
