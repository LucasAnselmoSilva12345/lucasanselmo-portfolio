import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ArrowRightIcon } from '@radix-ui/react-icons';

export function Hero() {
  const { t } = useTranslation();

  const stats = [
    { value: '4+', label: t('hero.stats.years') },
    { value: '10+', label: t('hero.stats.projects') },
    { value: 'B2B', label: t('hero.stats.focus') },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl bg-ink text-white p-6 md:p-10 shadow-xl">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl animate-float"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl animate-float"
      />

      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-emerald-300 animate-fade-up">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
          {t('hero.available')}
        </span>

        <h2 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight animate-fade-up delay-100">
          {t('hero.headline_start')}{' '}
          <span className="bg-gradient-to-r from-brand-400 to-indigo-400 bg-clip-text text-transparent">
            {t('hero.headline_highlight')}
          </span>
        </h2>

        <p className="mt-4 max-w-xl text-base md:text-lg text-neutral-300 animate-fade-up delay-200">
          {t('hero.subtitle')}
        </p>

        <div className="mt-6 flex flex-wrap gap-3 animate-fade-up delay-300">
          <a
            href="https://www.linkedin.com/in/lucas-anselmo-desenvolvedor/"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-400 hover:-translate-y-0.5"
          >
            {t('hero.cta_primary')}
            <ArrowRightIcon className="transition group-hover:translate-x-1" />
          </a>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10 hover:-translate-y-0.5"
          >
            {t('hero.cta_secondary')}
          </Link>
        </div>

        <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 animate-fade-up delay-400">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-2xl md:text-3xl font-extrabold text-white">
                {stat.value}
              </dt>
              <dd className="text-xs md:text-sm text-neutral-400">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
