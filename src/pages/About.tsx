import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/ui/SafeImage';
import { useLanguage } from '../i18n/useLanguage';

export function About() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <div className="bg-canvas">
      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            {a.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-ink sm:text-5xl">
            {a.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">{a.lead}</p>
        </div>
      </section>

      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <div className="aspect-[16/10] overflow-hidden border border-border bg-surface lg:col-span-7">
            <SafeImage
              src="/images/editorial/about-craft.jpg"
              alt={a.craftImageAlt}
              className="h-full w-full object-cover"
              fallbackLabel={a.craftEyebrow}
            />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {a.craftEyebrow}
            </p>
            <h2 className="font-serif text-3xl text-ink">{a.craftTitle}</h2>
            <p className="text-sm leading-relaxed text-muted">{a.craftP1}</p>
            <p className="text-sm leading-relaxed text-muted">{a.craftP2}</p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface/60 py-14 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-serif text-3xl text-ink">{a.principlesHeading}</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {a.principles.map((item, idx) => (
              <div key={item.title} className="border border-border bg-canvas p-7">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dark-section py-16 text-canvas">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div>
            <h2 className="font-serif text-3xl text-canvas">{a.ctaTitle}</h2>
            <p className="mt-2 text-sm text-canvas/75">{a.ctaDesc}</p>
          </div>
          <Link
            to="/virtual-experience"
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 bg-accent px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-dark-section transition-colors hover:bg-canvas"
          >
            <span>{a.ctaButton}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
