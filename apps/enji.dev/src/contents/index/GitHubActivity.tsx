import clsx from 'clsx';

import { OPEN_SOURCE } from '@/contents/index/data';
import github from '@/contents/index/github.json';

// snapshot, not live: refresh with apps/enji.dev/scripts/github-snapshot.sh
const PROFILE = 'https://github.com/rocker1166';
const DAY = 86_400_000;
const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

const LEVEL = [
  'bg-line/10',
  'bg-accent-500/25',
  'bg-accent-500/50',
  'bg-accent-500/75',
  'bg-accent-500',
];

const start = Date.parse(`${github.from}T00:00:00Z`);
// GitHub's first week can start mid-week; pad it so rows stay Sun..Sat
const pad = 7 - github.weeks[0].length;

const weeks = github.weeks.map((week, w) =>
  week.map(([count, level], d) => {
    const date = new Date(start + ((w === 0 ? 0 : w * 7 - pad) + d) * DAY);
    return { count, level, date };
  })
);

// a month label sits over the first week that starts in that month
const months = weeks.flatMap((week, w) => {
  const m0 = week[0].date.getUTCMonth();
  const prev = weeks[w - 1]?.[0].date.getUTCMonth();
  return w > 0 && m0 !== prev ? [{ w, label: MONTHS[m0] }] : [];
});

const fmt = (d: Date) =>
  d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

// hero-sized strip: last 20 weeks, jumps to the full calendar below
export function HeroStrip() {
  return (
    <a
      href="#github"
      className={clsx(
        'text-faint hover:text-ink mx-auto mt-6 flex w-fit flex-wrap items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors'
      )}
    >
      <span aria-hidden className={clsx('flex gap-[2px]')}>
        {weeks.slice(-20).map((week) => (
          <span
            key={week[0].date.getTime()}
            className={clsx('grid content-start gap-[2px]')}
          >
            {week.map(({ level, date }) => (
              <span
                key={date.getTime()}
                className={clsx('h-[5px] w-[5px] rounded-[1px]', LEVEL[level])}
              />
            ))}
          </span>
        ))}
      </span>
      <span>
        <span className={clsx('text-ink')}>
          {github.total.toLocaleString('en-US')}
        </span>{' '}
        contributions this year
      </span>
    </a>
  );
}

function GitHubActivity() {
  return (
    <div className={clsx('mt-16 grid gap-6 md:mt-24')}>
      <div
        id="github"
        className={clsx(
          'border-line/10 bg-card min-w-0 scroll-mt-28 rounded-[28px] border p-5 sm:p-8 lg:p-10'
        )}
      >
        <div
          className={clsx(
            'flex flex-col gap-4 md:flex-row md:items-end md:justify-between'
          )}
        >
          <div>
            <p
              className={clsx(
                'font-display text-ink text-4xl font-semibold tabular-nums tracking-[-0.045em] md:text-6xl'
              )}
            >
              Product code,
              <span className={clsx('text-accent-600 dark:text-accent-500')}>
                {' '}
                every day.
              </span>
            </p>
            <p className={clsx('text-faint mt-3 max-w-xl text-base')}>
              One year on GitHub, one square per day. All of it shipped to real
              users, not practice problems.
            </p>
          </div>
          <a
            href={PROFILE}
            target="_blank"
            rel="noreferrer"
            className={clsx(
              'text-faint hover:text-ink shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] underline-offset-4 hover:underline'
            )}
          >
            github.com/rocker1166 ↗
          </a>
        </div>

        {/* rtl container opens the phone-width scroll on the latest months */}
        <div dir="rtl" className={clsx('mt-8 overflow-x-auto')}>
          <div
            dir="ltr"
            className={clsx('grid min-w-[560px] gap-[3px]')}
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
          >
            {months.map(({ w, label }) => (
              <span
                key={w}
                className={clsx(
                  'text-faint whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em]'
                )}
                style={{ gridColumnStart: w + 1, gridRowStart: 1 }}
              >
                {label}
              </span>
            ))}
            {weeks.map((week, w) => (
              <div
                key={week[0].date.getTime()}
                className={clsx('grid content-start gap-[3px]')}
                style={{ gridColumnStart: w + 1, gridRowStart: 2 }}
              >
                {w === 0 &&
                  Array.from({ length: pad }, (_, i) => (
                    <span key={i} className={clsx('aspect-square')} />
                  ))}
                {week.map(({ count, level, date }) => (
                  <span
                    key={date.getTime()}
                    title={`${count} on ${fmt(date)}`}
                    className={clsx(
                      'aspect-square rounded-[2px]',
                      LEVEL[level]
                    )}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={clsx('grid gap-6')}>
        {OPEN_SOURCE.map(({ repo, about, stars, prs, points }) => (
          <a
            key={repo}
            href={`https://github.com/${repo}/pulls?q=is%3Apr+author%3Arocker1166`}
            target="_blank"
            rel="noreferrer"
            className={clsx(
              'border-line/10 bg-card hover:border-line/30 block rounded-[28px] border p-5 transition-colors sm:p-8 md:grid md:grid-cols-2 md:items-end md:gap-10'
            )}
          >
            <div>
              <div
                className={clsx(
                  'text-faint flex flex-wrap items-center gap-x-3 font-mono text-[11px] uppercase tracking-[0.16em]'
                )}
              >
                <span>
                  <span
                    className={clsx('text-accent-700 dark:text-accent-500')}
                  >
                    Open source
                  </span>{' '}
                  · ★ {stars}
                </span>
                <span>· {prs}</span>
              </div>
              <h3
                className={clsx(
                  'font-display text-ink mt-4 break-words text-2xl font-semibold tracking-[-0.03em] md:text-3xl'
                )}
              >
                {repo}
              </h3>
              <p className={clsx('text-faint mt-2')}>{about}</p>
            </div>
            <ul className={clsx('text-ink/80 mt-5 space-y-2 text-sm md:mt-0')}>
              {points.map((p) => (
                <li key={p}>— {p}</li>
              ))}
            </ul>
          </a>
        ))}
      </div>
    </div>
  );
}

export default GitHubActivity;
