import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { BRAND_ASSETS } from '../data/services';
import { KineticSplitHeadline, LUXURY_EASE } from './KineticText';
import { smoothScrollTo } from './Navbar';

export function Hero() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.07]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);

  return (
    <section ref={heroRef} className="hero" id="home">
      <motion.img
        src={BRAND_ASSETS.heroBg}
        alt=""
        aria-hidden="true"
        className="hero-bg"
        style={
          prefersReduced
            ? undefined
            : {
                y: bgY,
                scale: bgScale,
              }
        }
      />

      <motion.div
        className="hero-content"
        style={
          prefersReduced
            ? undefined
            : {
                y: contentY,
                opacity: contentOpacity,
              }
        }
      >
        <KineticSplitHeadline
          lines={[
            { text: 'From food to' },
            { text: 'everything else.', accent: true },
          ]}
        />

        <motion.p
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReduced ? 0 : 0.75,
            delay: prefersReduced ? 0 : 0.35,
            ease: LUXURY_EASE,
          }}
        >
          From chefs to cleaners, drivers, handymen, errands and event planning,
          everything you need, all in one place.
        </motion.p>

        <motion.a
          className="gold"
          href="#services"
          onClick={(e) => {
            e.preventDefault();
            smoothScrollTo('services');
          }}
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReduced ? 0 : 0.7,
            delay: prefersReduced ? 0 : 0.48,
            ease: LUXURY_EASE,
          }}
        >
          Get Started
        </motion.a>
      </motion.div>
    </section>
  );
}
