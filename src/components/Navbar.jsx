import { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { navLinks, profile } from '../data/portfolio';
import useActiveSection from '../hooks/useActiveSection';
import './Navbar.css';

const sectionIds = navLinks.map((link) => link.id);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onResize = () => window.innerWidth > 900 && setIsOpen(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <nav className="navbar__inner container" aria-label="Main navigation">
        <a href="#home" className="navbar__logo" onClick={closeMenu} aria-label={`${profile.name} - Home`}>
          <span className="navbar__logo-mark">AG</span>
          <span className="navbar__logo-text">{profile.name}</span>
        </a>

        <ul id="primary-menu" className={`navbar__links ${isOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`navbar__link ${activeId === link.id ? 'navbar__link--active' : ''}`}
                aria-current={activeId === link.id ? 'page' : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="navbar__cta-item">
            <a href="#contact" className="btn btn--primary btn--sm" onClick={closeMenu}>
              Hire Me
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="primary-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>
      <div className={`navbar__backdrop ${isOpen ? 'navbar__backdrop--visible' : ''}`} onClick={closeMenu} aria-hidden="true" />
    </header>
  );
}
