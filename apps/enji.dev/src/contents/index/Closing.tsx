import clsx from 'clsx';
import { m, useMotionValue, useSpring } from 'framer-motion';

import useMotionPause from '@/hooks/useMotionPause';

import track from '@/helpers/track';

import {
  BADGES,
  BOOK_CALL,
  MAILTO_HELLO,
  RESUME_URL,
} from '@/contents/index/data';
import { Label } from '@/contents/index/Manifesto';

function Badges() {
  const paused = useMotionPause();
  return (
    <div className={clsx('overflow-hidden py-6')}>
      <ul
        className={clsx(
          'flex w-max animate-[marquee_70s_linear_infinite_reverse] hover:[animation-play-state:paused]',
          'motion-reduce:animate-none'
        )}
        style={{ animationPlayState: paused ? 'paused' : undefined }}
      >
        {[...BADGES, ...BADGES].map((badge, i) => (
          <li
            // eslint-disable-next-line react/no-array-index-key -- the doubled list repeats labels
            key={`${badge}-${i}`}
            aria-hidden={i >= BADGES.length}
            className={clsx(
              'border-line/10 text-soft mr-3 whitespace-nowrap rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em]'
            )}
          >
            {badge}
          </li>
        ))}
      </ul>
    </div>
  );
}

// the button leans toward the cursor
function Magnetic() {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  return (
    <m.div
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.35);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={clsx('inline-block')}
    >
      <a
        href={BOOK_CALL}
        target="_blank"
        rel="noreferrer"
        onClick={() => track('book_call_closing')}
        className={clsx(
          'bg-accent-600 hover:bg-accent-700 font-display flex h-36 w-36 items-center justify-center rounded-full text-center text-xl font-bold leading-tight text-white transition-colors',
          'md:h-44 md:w-44 md:text-xl'
        )}
      >
        Book a<br />
        call →
      </a>
    </m.div>
  );
}

const LINKS = [
  {
    label: 'Book a call',
    href: BOOK_CALL,
    cta: 'book_call_footer',
    newTab: true,
  },
  { label: 'Email', href: MAILTO_HELLO, cta: 'email_footer' },
  { label: 'Resume', href: RESUME_URL, cta: 'resume_footer', newTab: true },
  { label: 'GitHub', href: 'https://github.com/rocker1166', newTab: true },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/suman-jana-dev',
    newTab: true,
  },
  { label: 'Experience', href: '/work/experience' },
];

function Closing() {
  return (
    <section className={clsx('pt-10')}>
      <Badges />
      <div className={clsx('content-wrapper pb-4 pt-16 md:pt-24')}>
        <Label>(05) — Next</Label>
        <div
          className={clsx(
            'flex flex-col gap-10 md:flex-row md:items-end md:justify-between'
          )}
        >
          <h2
            className={clsx(
              'font-display text-ink text-[12vw] font-semibold leading-[0.92] tracking-[-0.05em]',
              'md:text-8xl lg:text-9xl'
            )}
          >
            Got something hard?
            <span
              className={clsx(
                'text-accent-600 dark:text-accent-500 block font-serif font-normal italic'
              )}
            >
              Let&apos;s build it.
            </span>
          </h2>
          <Magnetic />
        </div>
        <ul
          className={clsx(
            'border-line/10 text-soft mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t pt-6 font-mono text-[11px] uppercase tracking-[0.16em]'
          )}
        >
          {LINKS.map(({ label, href, cta, newTab }) => (
            <li key={label}>
              <a
                href={href}
                target={newTab ? '_blank' : undefined}
                rel={newTab ? 'noreferrer' : undefined}
                onClick={cta ? () => track(cta) : undefined}
                className={clsx(
                  'hover:text-accent-700 dark:hover:text-accent-400 inline-flex min-h-[44px] items-center transition'
                )}
              >
                {label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Closing;
