import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { Fragment, useRef } from 'react';

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SplitLineConfig {
  text: string;
  accent?: boolean;
}

interface KineticSplitHeadlineProps {
  lines: SplitLineConfig[];
  className?: string;
}

export function KineticSplitHeadline({
  lines,
  className = '',
}: KineticSplitHeadlineProps) {
  const prefersReduced = useReducedMotion();
  let runningWordIndex = 0;

  return (
    <h1 className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.text.split(' ');
        return (
          <span key={lineIdx} style={{ display: 'block' }}>
            {words.map((word, wordIdx) => {
              const idx = runningWordIndex++;
              const isLastWordInLine = wordIdx === words.length - 1;
              return (
                <Fragment key={`${lineIdx}-${wordIdx}`}>
                  <span
                    style={{
                      display: 'inline-block',
                      overflow: 'hidden',
                      verticalAlign: 'bottom',
                      paddingBottom: '0.08em',
                      marginBottom: '-0.08em',
                    }}
                  >
                    <motion.span
                      className={line.accent ? 'hero-gold-shimmer' : undefined}
                      style={{ display: 'inline-block', willChange: 'transform' }}
                      initial={
                        prefersReduced
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: '112%', rotate: 1.5 }
                      }
                      animate={{ opacity: 1, y: '0%', rotate: 0 }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.85,
                        delay: prefersReduced ? 0 : 0.08 + idx * 0.075,
                        ease: LUXURY_EASE,
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {!isLastWordInLine && ' '}
                </Fragment>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}

interface KineticTrackingHeadingProps {
  text: string;
  className?: string;
}

const headingContainerVariants = {
  hidden: { opacity: 0, letterSpacing: '0.24em' },
  visible: {
    opacity: 1,
    letterSpacing: '0.1em',
    transition: { duration: 0.85, ease: LUXURY_EASE },
  },
};

const headingCharVariants = {
  hidden: { opacity: 0, y: '100%' },
  visible: (idx: number) => ({
    opacity: 1,
    y: '0%',
    transition: {
      duration: 0.6,
      delay: idx * 0.025,
      ease: LUXURY_EASE,
    },
  }),
};

export function KineticTrackingHeading({
  text,
  className = '',
}: KineticTrackingHeadingProps) {
  const prefersReduced = useReducedMotion();
  const characters = Array.from(text);

  return (
    <motion.h2
      className={className}
      variants={headingContainerVariants}
      initial={prefersReduced ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {characters.map((char, idx) => (
        <span
          key={idx}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'bottom',
          }}
        >
          <motion.span
            custom={idx}
            variants={headingCharVariants}
            style={{ display: 'inline-block', willChange: 'transform' }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

interface ScrubWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function ScrubWord({ word, progress, range }: ScrubWordProps) {
  const opacity = useTransform(progress, range, [0.38, 1]);
  const y = useTransform(progress, range, [4, 0]);

  return (
    <motion.span
      style={{ display: 'inline-block', willChange: 'transform', opacity, y }}
    >
      {word}
    </motion.span>
  );
}

interface ScrollScrubAboutCopyProps {
  paragraphs: string[];
  className?: string;
}

export function ScrollScrubAboutCopy({
  paragraphs,
  className = '',
}: ScrollScrubAboutCopyProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.94', 'start 0.44'],
  });

  if (prefersReduced) {
    return (
      <p ref={containerRef} className={className}>
        {paragraphs.map((p, idx) => (
          <Fragment key={idx}>
            {idx > 0 && <br />}
            {p}
          </Fragment>
        ))}
      </p>
    );
  }

  const allWords = paragraphs.flatMap((p) => p.split(' '));
  const totalWords = allWords.length;
  let globalIdx = 0;

  return (
    <p ref={containerRef} className={className}>
      {paragraphs.map((paragraph, pIdx) => {
        const words = paragraph.split(' ');
        return (
          <Fragment key={pIdx}>
            {pIdx > 0 && <br />}
            {words.map((word, wIdx) => {
              const start = globalIdx / totalWords;
              const end = Math.min(1, start + 1.8 / totalWords);
              globalIdx++;
              return (
                <Fragment key={`${pIdx}-${wIdx}`}>
                  <ScrubWord
                    word={word}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                  {wIdx < words.length - 1 ? ' ' : ''}
                </Fragment>
              );
            })}
          </Fragment>
        );
      })}
    </p>
  );
}
