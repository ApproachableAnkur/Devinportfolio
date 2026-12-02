import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaProjectDiagram } from 'react-icons/fa';
import { experience } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeading
          eyebrow="Career Journey"
          title="Professional Experience"
          subtitle="Organisations where I have contributed to building and testing quality software."
        />

        <ol className="timeline">
          {experience.map((job, i) => (
            <li key={job.company} className={`timeline__item ${i % 2 === 0 ? 'timeline__item--left' : 'timeline__item--right'}`}>
              <span className="timeline__dot" aria-hidden="true">
                <FaBriefcase />
              </span>
              <Reveal className="card timeline__card" delay={80}>
                <h3 className="timeline__company">{job.company}</h3>
                <p className="timeline__role">{job.role}</p>
                <div className="timeline__meta">
                  <span>
                    <FaCalendarAlt aria-hidden="true" /> {job.duration}
                  </span>
                  {job.location && (
                    <span>
                      <FaMapMarkerAlt aria-hidden="true" /> {job.location}
                    </span>
                  )}
                </div>
                {job.project && (
                  <p className="timeline__project">
                    <FaProjectDiagram aria-hidden="true" /> {job.project}
                  </p>
                )}
                {job.responsibilities?.length > 0 && (
                  <ul className="timeline__list">
                    {job.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {job.tech?.length > 0 && (
                  <ul className="timeline__tech" aria-label="Technologies used">
                    {job.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
