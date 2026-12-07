import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/ui/SafeImage';

const PRINCIPLES = [
  {
    title: 'Spatial Context First',
    description:
      'Furniture belongs in architectural light and proportion. Our virtual showroom presents each object inside full rooms rather than detached white-box cutouts.',
  },
  {
    title: 'Honest Material Palette',
    description:
      'Solid European white oak, honed travertine, undyed wool, and raw Belgian flax bring warmth without synthetic coatings or visual noise.',
  },
  {
    title: 'Quiet Utility',
    description:
      'Every piece is shaped around daily use—generous seating depth, balanced table clearings, and soft ambient illumination.',
  },
];

export function About() {
  return (
    <div className="bg-canvas">
      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            About MODA SPACE
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-ink sm:text-5xl">
            Contemporary Furniture Presented Within Living Architecture.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
            MODA SPACE is a contemporary furniture and interior design showroom concept built
            around calm spatial composition and remote 360° exploration.
          </p>
        </div>
      </section>

      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <div className="aspect-[16/10] overflow-hidden border border-border bg-surface lg:col-span-7">
            <SafeImage
              src="/images/editorial/about-craft.jpg"
              alt="Natural white oak joinery, travertine stone, and linen fabric material study"
              className="h-full w-full object-cover"
              fallbackLabel="Materials and Craftsmanship"
            />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Materials &amp; Craftsmanship
            </p>
            <h2 className="font-serif text-3xl text-ink">
              Tactile Surfaces That Age with Grace.
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              From kiln-dried oak joinery to unglazed stoneware and matte-sealed travertine, our
              curated collection emphasizes natural grain, mineral variation, and breathable woven
              upholstery.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              In our 360° virtual showroom, visitors can inspect how light moves across these
              surfaces and review exact dimensions before arranging an in-person consultation.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface/60 py-14 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-serif text-3xl text-ink">Design Principles</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PRINCIPLES.map((item, idx) => (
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
            <h2 className="font-serif text-3xl text-canvas">
              Step Inside the Virtual Showroom
            </h2>
            <p className="mt-2 text-sm text-canvas/75">
              Move across four connected rooms and inspect curated furniture pieces in 360°.
            </p>
          </div>
          <Link
            to="/virtual-experience"
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 bg-accent px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-dark-section transition-colors hover:bg-canvas"
          >
            <span>Explore Virtual Showroom</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
