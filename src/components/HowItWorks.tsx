import { motion, useReducedMotion } from 'motion/react';
import { HOW_IT_WORKS_STEPS, WHATSAPP_BOOK_URL } from '../data/services';
import { KineticTrackingHeading, LUXURY_EASE } from './KineticText';

const stepVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (idx: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: idx * 0.14,
      ease: LUXURY_EASE,
    },
  }),
};

const circleVariants = {
  hidden: { scale: 0.86 },
  visible: (idx: number) => ({
    scale: 1,
    transition: {
      duration: 0.65,
      delay: idx * 0.14,
      ease: LUXURY_EASE,
    },
  }),
};

const numberVariants = {
  hidden: { y: '100%', opacity: 0 },
  visible: (idx: number) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.65,
      delay: 0.1 + idx * 0.14,
      ease: LUXURY_EASE,
    },
  }),
};

export function HowItWorks() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="how" id="how">
      <KineticTrackingHeading text="HOW IT WORKS" className="title" />

      <div className="steps">
        {HOW_IT_WORKS_STEPS.map((step, idx) => (
          <motion.div
            key={step.number}
            className="step"
            custom={idx}
            variants={stepVariants}
            initial={prefersReduced ? 'visible' : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.div className="circle" custom={idx} variants={circleVariants}>
              <span
                style={{
                  display: 'inline-block',
                  overflow: 'hidden',
                  padding: '2px 6px',
                  lineHeight: 1.15,
                }}
              >
                <motion.b
                  custom={idx}
                  variants={numberVariants}
                  style={{ display: 'inline-block', willChange: 'transform' }}
                >
                  {step.number}
                </motion.b>
              </span>
            </motion.div>

            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="book"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: prefersReduced ? 0 : 0.65,
          delay: 0.12,
          ease: LUXURY_EASE,
        }}
      >
        <a
          className="gold"
          href={WHATSAPP_BOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{ minWidth: '146px' }}
        >
          Book Now
        </a>
      </motion.div>
    </section>
  );
}
