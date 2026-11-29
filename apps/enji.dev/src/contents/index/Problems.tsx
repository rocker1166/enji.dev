import clsx from 'clsx';
import Link from 'next/link';

import { PROBLEMS } from '@/contents/index/data';
import { Label } from '@/contents/index/Manifesto';

function Problems() {
  return (
    <section className={clsx('content-wrapper py-24 md:py-32')}>
      <Label>(04) — Hard problems, solved</Label>
      <h2
        className={clsx(
          'font-display text-ink max-w-4xl text-[10vw] font-semibold leading-[0.95] tracking-[-0.045em]',
          'md:text-7xl'
        )}
      >
        Problems I fixed in production.{' '}
        <span className={clsx('text-faint font-serif font-normal italic')}>
          With the numbers.
        </span>
      </h2>
      <ol className={clsx('border-line/10 mt-10 border-t')}>
        {PROBLEMS.map(({ project, problem, fix, post, result, unit }, i) => (
          <li
            key={problem}
            className={clsx(
              'border-line/10 hover:bg-line/[0.03] group relative grid gap-4 border-b py-6 transition-colors duration-300',
              'md:grid-cols-12 md:gap-8 md:py-7'
            )}
          >
            {/* hover draws an accent hairline across the top of the row */}
            <span
              aria-hidden
              className={clsx(
                'bg-accent-500 absolute inset-x-0 top-[-1px] h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100'
              )}
            />
            <div
              className={clsx(
                'text-faint flex gap-3 font-mono text-[11px] uppercase tracking-[0.16em]',
                'md:col-span-2 md:flex-col md:gap-1'
              )}
            >
              <span className={clsx('text-accent-700 dark:text-accent-500')}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{project}</span>
            </div>
            <div className={clsx('md:col-span-6')}>
              <h3
                className={clsx(
                  'font-display text-ink text-2xl font-semibold leading-tight tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-1',
                  'md:text-4xl'
                )}
              >
                {problem}
              </h3>
              <p
                className={clsx(
                  'text-soft mt-3 max-w-xl text-sm leading-relaxed',
                  'md:text-base'
                )}
              >
                {fix}
              </p>
              {post && (
                <Link
                  href={`/blog/${post}`}
                  className={clsx(
                    'text-accent-700 dark:text-accent-400 mt-3 inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.16em] underline-offset-4 hover:underline'
                  )}
                >
                  Read the write-up →
                </Link>
              )}
            </div>
            <div
              className={clsx(
                'flex items-baseline gap-3',
                'md:col-span-4 md:flex-col md:items-end md:gap-1 md:text-right'
              )}
            >
              <span
                className={clsx(
                  'font-display text-accent-600 dark:text-accent-500 origin-left whitespace-nowrap text-4xl font-semibold tracking-[-0.04em]',
                  'md:origin-right md:text-5xl'
                )}
              >
                {result}
              </span>
              <span
                className={clsx(
                  'text-faint font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em]'
                )}
              >
                {unit}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Problems;
