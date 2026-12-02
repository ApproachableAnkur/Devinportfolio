import { useEffect, useState } from 'react';
import { FaDownload, FaPaperPlane, FaGithub, FaLinkedin, FaJava, FaTheaterMasks, FaRobot } from 'react-icons/fa';
import { profile, socialLinks } from '../data/portfolio';
import './Hero.css';

function useRotatingText(words, interval = 2600) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return words[index];
}

export default function Hero() {
  const role = useRotatingText(profile.roles);

  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__badge">
            <span className="hero__badge-dot" /> Open to new opportunities
          </span>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
          </h1>

          <p className="hero__designation">{profile.designation}</p>

          <p className="hero__role" aria-live="polite">
            <span className="hero__role-prefix">&gt;</span>
            <span key={role} className="hero__role-text">
              {role}
            </span>
            <span className="hero__cursor" aria-hidden="true" />
          </p>

          <p className="hero__intro">{profile.intro}</p>

          <div className="hero__actions">
            <a href={profile.resumeUrl} download={profile.resumeFileName} className="btn btn--primary">
              <FaDownload /> Download Resume
            </a>
            <a href="#contact" className="btn btn--outline">
              <FaPaperPlane /> Contact Me
            </a>
          </div>

          <div className="hero__socials">
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="social-icon">
              <FaGithub />
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="social-icon">
              <FaLinkedin />
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__avatar-wrap">
            <span className="hero__ring" aria-hidden="true" />
            <img src={profile.avatar} alt={profile.avatarAlt} className="hero__avatar" width="400" height="400" />
            <span className="hero__chip hero__chip--1">
              <FaJava /> Java
            </span>
            <span className="hero__chip hero__chip--2">
              <FaTheaterMasks /> Playwright
            </span>
            <span className="hero__chip hero__chip--3">
              <FaRobot /> AI Agents
            </span>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
        <span />
      </a>
    </section>
  );
}
