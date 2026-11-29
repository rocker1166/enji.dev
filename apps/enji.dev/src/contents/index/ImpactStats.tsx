import clsx from 'clsx';

import { STATS } from '@/contents/index/data';
import GitHubActivity from '@/contents/index/GitHubActivity';
import { Label } from '@/contents/index/Manifesto';

function ImpactStats() {
  return (
    <section className={clsx('content-wrapper pb-20 md:pb-28')}>
      <Label>(02) — By the numbers</Label>
      <div
        className={clsx(
          'border-line/10 grid grid-cols-2 border-t',
          'md:grid-cols-3'
        )}
      >
        {STATS.map(({ value, suffix, label, decimals }, i) => (
          <div
            key={label}
            className={clsx(
              'border-line/10 border-b py-8 pr-4',
              'md:py-12 md:pr-8',
              i % 2 === 0 ? 'border-r' : 'border-r-0 pl-4',
              i % 3 === 2 ? 'md:border-r-0' : 'md:border-r',
              i % 3 === 0 ? 'md:pl-0' : 'md:pl-8'
            )}
          >
            <div
              className={clsx(
                'font-display text-ink text-5xl font-semibold tabular-nums tracking-[-0.04em]',
                'md:text-7xl lg:text-8xl'
              )}
            >
              {decimals ? value.toFixed(decimals) : value}
              <span className={clsx('text-accent-600 dark:text-accent-500')}>
                {suffix}
              </span>
            </div>
            <p
              className={clsx(
                'text-faint mt-3 max-w-[16rem] font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em]'
              )}
            >
              {label}
            </p>
          </div>
        ))}
      </div>
      <GitHubActivity />
    </section>
  );
}

export default ImpactStats;
