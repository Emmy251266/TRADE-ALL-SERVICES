import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { BRAND_ASSETS } from '../data/services';
import { KineticTrackingHeading, ScrollScrubAboutCopy } from './KineticText';

const ABOUT_PARAGRAPHS = [
  'Trade All Services is an agency that brings everyday help into one place. From chefs and cleaners to drivers, handymen, errands and event planning, we match you with people who get the job done properly.',
  "We started because getting help at home shouldn't mean calling ten different people.",
];

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const discY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const discRotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <section ref={sectionRef} className="about" id="about">
      <KineticTrackingHeading text="ABOUT US" />

      <div className="about-grid">
        <ScrollScrubAboutCopy
          paragraphs={ABOUT_PARAGRAPHS}
          className="about-copy"
        />

        <motion.div
          className="disc"
          style={
            prefersReduced
              ? undefined
              : {
                  y: discY,
                  rotate: discRotate,
                }
          }
        >
          <img
            src={BRAND_ASSETS.aboutMonogram}
            alt="Trade All Services gold monogram"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
