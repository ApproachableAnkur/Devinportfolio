import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaArrowUp } from 'react-icons/fa';
import { navLinks, profile, socialLinks } from '../data/portfolio';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            <span className="navbar__logo-mark">AG</span> {profile.name}
          </a>
          <p>{profile.designation}</p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__socials">
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-icon">
            <FaGithub />
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-icon">
            <FaLinkedin />
          </a>
          <a href={`mailto:${socialLinks.email}`} aria-label="Email" className="social-icon">
            <FaEnvelope />
          </a>
          <a href={`tel:${socialLinks.phone.replace(/[^+\d]/g, '')}`} aria-label="Phone" className="social-icon">
            <FaPhoneAlt />
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          &copy; {year} {profile.name}. All rights reserved.
        </p>
        <a href="#home" className="footer__top" aria-label="Back to top">
          <FaArrowUp />
        </a>
      </div>
    </footer>
  );
}
