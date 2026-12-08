import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';
import {
  BRAND_ASSETS,
  EXTRA_SERVICES,
  PRIMARY_SERVICES,
  type ServiceItem,
} from '../data/services';
import { KineticTrackingHeading, LUXURY_EASE } from './KineticText';

function ServiceIllustration({
  kind,
}: {
  kind: 'handymen' | 'errands' | 'event-planning';
}) {
  const prefersReduced = useReducedMotion();
  const gradId = `gg-${kind}`;
  const strokeInit = prefersReduced
    ? { pathLength: 1, opacity: 1 }
    : { pathLength: 0, opacity: 0.25 };
  const strokeAnim = { pathLength: 1, opacity: 1 };

  return (
    <svg
      className="art"
      viewBox="0 0 120 120"
      aria-hidden="true"
      stroke={`url(#${gradId})`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0d98a" />
          <stop offset="1" stopColor="#b8903a" />
        </linearGradient>
      </defs>

      {kind === 'handymen' && (
        <>
          <g transform="rotate(45 60 62)">
            <motion.rect
              x="55"
              y="34"
              width="10"
              height="70"
              rx="4"
              initial={strokeInit}
              animate={strokeAnim}
              transition={{ duration: 0.9, ease: LUXURY_EASE }}
            />
            <motion.rect
              x="38"
              y="20"
              width="44"
              height="18"
              rx="4"
              initial={strokeInit}
              animate={strokeAnim}
              transition={{ duration: 0.9, delay: 0.12, ease: LUXURY_EASE }}
            />
          </g>
          <g transform="rotate(-45 60 62)">
            <motion.rect
              x="55"
              y="42"
              width="10"
              height="62"
              rx="4"
              initial={strokeInit}
              animate={strokeAnim}
              transition={{ duration: 0.9, delay: 0.18, ease: LUXURY_EASE }}
            />
            <motion.path
              d="M45 14a16 16 0 0 0 10 28h10a16 16 0 0 0 10-28v14H65V16H55v12H45z"
              initial={strokeInit}
              animate={strokeAnim}
              transition={{ duration: 1.0, delay: 0.25, ease: LUXURY_EASE }}
            />
          </g>
        </>
      )}

      {kind === 'errands' && (
        <>
          <motion.path
            d="M30 42h60l-5 62H35z"
            initial={strokeInit}
            animate={strokeAnim}
            transition={{ duration: 0.95, ease: LUXURY_EASE }}
          />
          <motion.path
            d="M45 42v-8a15 15 0 0 1 30 0v8"
            initial={strokeInit}
            animate={strokeAnim}
            transition={{ duration: 0.85, delay: 0.18, ease: LUXURY_EASE }}
          />
          <motion.path
            d="M46 74l10 10 19-20"
            initial={strokeInit}
            animate={strokeAnim}
            transition={{ duration: 0.75, delay: 0.35, ease: LUXURY_EASE }}
          />
        </>
      )}

      {kind === 'event-planning' && (
        <>
          <g transform="rotate(-16 42 70)">
            <motion.path
              d="M30 34h24l-3 24a9 9 0 0 1-18 0z"
              initial={strokeInit}
              animate={strokeAnim}
              transition={{ duration: 0.9, ease: LUXURY_EASE }}
            />
            <motion.path
              d="M42 67v26M32 94h20"
              initial={strokeInit}
              animate={strokeAnim}
              transition={{ duration: 0.8, delay: 0.15, ease: LUXURY_EASE }}
            />
          </g>
          <g transform="rotate(16 78 70)">
            <motion.path
              d="M66 34h24l-3 24a9 9 0 0 1-18 0z"
              initial={strokeInit}
              animate={strokeAnim}
              transition={{ duration: 0.9, delay: 0.12, ease: LUXURY_EASE }}
            />
            <motion.path
              d="M78 67v26M68 94h20"
              initial={strokeInit}
              animate={strokeAnim}
              transition={{ duration: 0.8, delay: 0.25, ease: LUXURY_EASE }}
            />
          </g>
          <motion.path
            d="M60 14v12M54 20h12M26 20v8M22 24h8M96 18v8M92 22h8"
            initial={strokeInit}
            animate={strokeAnim}
            transition={{ duration: 0.85, delay: 0.32, ease: LUXURY_EASE }}
          />
        </>
      )}
    </svg>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay: Math.min(index * 0.06, 0.16),
      ease: LUXURY_EASE,
    },
  }),
};

const pillVariants = {
  hidden: { opacity: 0, y: 12, letterSpacing: '0.18em' },
  visible: {
    opacity: 1,
    y: 0,
    letterSpacing: '0.1em',
    transition: { duration: 0.65, delay: 0.06, ease: LUXURY_EASE },
  },
};

const descVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.12, ease: LUXURY_EASE },
  },
};

function ServiceCard({
  service,
  index,
  immediate = false,
}: {
  service: ServiceItem;
  index: number;
  immediate?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const photoRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.07, 1.01, 1.05]);

  return (
    <motion.div
      className="svc"
      custom={index}
      variants={cardVariants}
      initial={prefersReduced ? 'visible' : 'hidden'}
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 0.1 } })}
    >
      <div
        ref={photoRef}
        className={`photo${service.illustrationKey ? ' slot' : ''}`}
        role={service.illustrationKey ? 'img' : undefined}
        aria-label={service.illustrationKey ? service.imageAlt : undefined}
      >
        {service.image ? (
          <motion.img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            className={service.imageClassName}
            style={
              prefersReduced
                ? undefined
                : {
                    y: imgY,
                    scale: imgScale,
                  }
            }
          />
        ) : (
          <>
            <img
              src={BRAND_ASSETS.slotBg}
              alt=""
              loading="lazy"
              className="slot-bg"
            />
            <div className="slot-glow" aria-hidden="true" />
            {service.illustrationKey && (
              <ServiceIllustration kind={service.illustrationKey} />
            )}
          </>
        )}
      </div>

      <motion.div
        className="pill"
        style={{ width: `${service.pillWidthPx}px` }}
        variants={pillVariants}
      >
        {service.title}
      </motion.div>

      <motion.p variants={descVariants}>{service.description}</motion.p>
    </motion.div>
  );
}

export function ServicesSection() {
  const prefersReduced = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="services" id="services">
      <KineticTrackingHeading text="OUR SERVICES" className="title" />

      <div className="svc-list">
        {PRIMARY_SERVICES.map((service, idx) => (
          <ServiceCard key={service.id} service={service} index={idx} />
        ))}

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              className="extra"
              id="extra"
              initial={
                prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }
              }
              animate={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 1, height: 'auto' }
              }
              exit={
                prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }
              }
              transition={{
                duration: prefersReduced ? 0 : 0.45,
                ease: LUXURY_EASE,
              }}
              style={{ overflow: 'hidden' }}
            >
              {EXTRA_SERVICES.map((service, idx) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={idx}
                  immediate
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="more-wrap">
        <button
          type="button"
          className="more"
          id="seeMore"
          aria-expanded={expanded}
          aria-controls="extra"
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? 'See Less' : 'See More'}
        </button>
      </div>
    </section>
  );
}
