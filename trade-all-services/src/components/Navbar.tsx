import { useEffect, useState } from 'react';
import { BRAND_ASSETS } from '../data/services';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'how', label: 'How It Works' },
] as const;

export function smoothScrollTo(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  const headerOffset = 72;
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReduced ? 'auto' : 'smooth',
  });
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'services', 'how', 'about', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -48% 0px', threshold: 0.01 },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    smoothScrollTo(targetId);
  };

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`} id="top">
      <a
        className="brand"
        href="#home"
        onClick={(e) => handleNavClick(e, 'home')}
        aria-label="Trade All Services — home"
      >
        <img src={BRAND_ASSETS.brandLogo} alt="" width={50} height={50} />
        TRADE ALL SERVICES
      </a>

      <button
        type="button"
        className="burger"
        id="burger"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="drawer"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`drawer${menuOpen ? ' open' : ''}`} id="drawer">
        <ul className="links">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={activeId === link.id ? 'active' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          className="contact-btn"
          href="#contact"
          onClick={(e) => handleNavClick(e, 'contact')}
        >
          Contact Us
        </a>
      </div>
    </header>
  );
}
