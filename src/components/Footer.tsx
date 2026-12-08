import { motion, useReducedMotion } from 'motion/react';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/services';
import { LUXURY_EASE } from './KineticText';
import { smoothScrollTo } from './Navbar';

export function Footer() {
  const prefersReduced = useReducedMotion();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    e.preventDefault();
    smoothScrollTo(targetId);
  };

  return (
    <footer id="contact">
      <motion.div
        className="f"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: prefersReduced ? 0 : 0.65, ease: LUXURY_EASE }}
      >
        <div className="brandbox" style={{ display: 'contents' }} />
        <img
          className="logo"
          src={BRAND_ASSETS.footerLogo}
          alt=""
          width={104}
          height={91}
          loading="lazy"
        />
        <span className="name">TRADE ALL SERVICES</span>
        <span className="tag">Trading and service, simplified...</span>
        <p className="desc">
          One agency for chefs, cleaners, drivers, handymen, errands and event
          planning. Book in a tap and we&apos;ll handle the rest.
        </p>

        <nav className="ql" aria-label="Quick links">
          <h4>QUICK LINKS</h4>
          <a href="#home" onClick={(e) => handleLinkClick(e, 'home')}>
            Home
          </a>
          <a href="#services" onClick={(e) => handleLinkClick(e, 'services')}>
            Services
          </a>
          <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>
            About Us
          </a>
          <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>
            Contact Us
          </a>
        </nav>

        <div className="ct-col">
          <h4 className="ct">CONTACT</h4>
          <a
            className="row"
            style={{ top: 'calc(152 * var(--u))' }}
            href={CONTACT_INFO.phoneHref}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
            </svg>
            {CONTACT_INFO.phoneDisplay}
          </a>
          <a
            className="row"
            style={{ top: 'calc(217 * var(--u))' }}
            href={CONTACT_INFO.emailHref}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.6 7v10.4h14.8V7zM5.5 7 12 11.2 18.5 7z" />
            </svg>
            {CONTACT_INFO.email}
          </a>
          <a
            className="row"
            style={{ top: 'calc(284 * var(--u))' }}
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.300 2.300 1.400.3.100.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.900.9c.3.1.5.2.5.3.1.2.1.700-.1 1.300z" />
            </svg>
            {CONTACT_INFO.phoneDisplay}
          </a>
        </div>

        <div className="social ig" style={{ left: 'calc(913 * var(--u))' }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM17.300 5.700a1.100 1.100 0 1 1 0 2.200 1.100 1.100 0 0 1 0-2.200z" />
          </svg>
          <span style={{ fontSize: 'max(13px, calc(15 * var(--u)))' }}>
            Instagram:
          </span>
          <span>{CONTACT_INFO.socialHandle}</span>
        </div>

        <div className="social fb" style={{ left: 'calc(1160 * var(--u))' }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M13.500 22v-8.200h2.800l.5-3.300h-3.300V8.400c0-.9.300-1.600 1.700-1.600h1.700V3.900c-.3 0-1.300-.1-2.400-.1-2.500 0-4.200 1.500-4.200 4.300v2.400H7.500v3.300h2.800V22z" />
          </svg>
          <span style={{ fontSize: 'max(13px, calc(15 * var(--u)))' }}>
            Facebook:
          </span>
          <span>{CONTACT_INFO.socialHandle}</span>
        </div>

        <p className="copy">&copy; 2026 Trade All Services. All Rights Reserved.</p>
      </motion.div>
    </footer>
  );
}
