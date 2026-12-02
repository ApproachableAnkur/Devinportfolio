import { FaGraduationCap, FaCertificate, FaLanguage, FaCalendarAlt } from 'react-icons/fa';
import { certifications, education, languages } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import './Credentials.css';

export default function Credentials() {
  return (
    <section id="credentials" className="section credentials">
      <div className="container">
        <SectionHeading eyebrow="Qualifications" title="Education & Certifications" />

        <div className="credentials__grid">
          {education.map((item) => (
            <Reveal key={item.degree} className="card credential-card">
              <span className="icon-badge">
                <FaGraduationCap />
              </span>
              <div>
                <span className="credential-card__type">Education</span>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
                <span className="credential-card__date">
                  <FaCalendarAlt aria-hidden="true" /> {item.duration}
                </span>
              </div>
            </Reveal>
          ))}

          {certifications.map((item, i) => (
            <Reveal key={item.name} className="card credential-card" delay={120 + i * 80}>
              <span className="icon-badge">
                <FaCertificate />
              </span>
              <div>
                <span className="credential-card__type">Certification</span>
                <h3>{item.name}</h3>
                <p>{item.issuer}</p>
                <span className="credential-card__date">
                  <FaCalendarAlt aria-hidden="true" /> {item.duration}
                </span>
              </div>
            </Reveal>
          ))}

          <Reveal className="card credential-card" delay={240}>
            <span className="icon-badge">
              <FaLanguage />
            </span>
            <div>
              <span className="credential-card__type">Languages</span>
              <ul className="credential-card__langs">
                {languages.map((lang) => (
                  <li key={lang}>{lang}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
