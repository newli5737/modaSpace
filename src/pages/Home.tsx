import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { SafeImage } from '../components/ui/SafeImage';

const FEATURED_CATEGORIES = [
  {
    name: 'Living Room',
    subtitle: 'Modular seating, travertine tables, and calm lounge proportions.',
    imageUrl: '/images/editorial/category-living.jpg',
    to: '/collections?category=Living%20Room',
    aspectClass: 'aspect-[4/5]',
  },
  {
    name: 'Dining Room',
    subtitle: 'Solid white oak tables and sculpted chairs crafted for gathering.',
    imageUrl: '/images/editorial/category-dining.jpg',
    to: '/collections?category=Dining%20Room',
    aspectClass: 'aspect-[4/3]',
  },
  {
    name: 'Bedroom',
    subtitle: 'Low architectural timber frames, linen upholstery, and soft light.',
    imageUrl: '/images/editorial/category-bedroom.jpg',
    to: '/collections?category=Bedroom',
    aspectClass: 'aspect-[4/5]',
  },
];

export function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border bg-canvas">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-20">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Contemporary Living
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Spaces Designed to Be Experienced.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
              Discover thoughtfully curated interiors, timeless furniture and inspiring living
              spaces. Explore our showroom from anywhere through an immersive 360° experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/virtual-experience"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-dark-section px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-accent"
              >
                <span>Explore Virtual Showroom</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/collections"
                className="inline-flex min-h-[48px] items-center justify-center border border-ink/25 bg-transparent px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-surface"
              >
                Discover Collections
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden border border-border bg-surface">
              <SafeImage
                src="/images/editorial/hero-showroom.jpg"
                alt="Sunlit MODA SPACE contemporary furniture showroom with modular sofa and travertine coffee table"
                className="h-full w-full object-cover"
                fallbackLabel="MODA SPACE Showroom"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Virtual Showroom */}
      <section className="border-b border-border bg-surface/65 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                360° Virtual Showroom
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
                Your Next Space, Just a Click Away.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-muted">
                Walk through our showroom, discover every corner and experience the details before
                your visit.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border border-border bg-canvas p-4 sm:p-6 lg:grid-cols-12 lg:items-center">
            <div className="relative aspect-[16/9] overflow-hidden bg-dark-section lg:col-span-8">
              <SafeImage
                src="/images/editorial/virtual-preview.jpg"
                alt="Interactive 360-degree showroom preview spanning living and dining zones"
                className="h-full w-full object-cover"
                fallbackLabel="360° Showroom Preview"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-dark-section/90 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-canvas">
                <Compass className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>360° Interactive Tour</span>
              </span>
            </div>

            <div className="flex flex-col justify-between p-2 lg:col-span-4 lg:p-4">
              <div>
                <h3 className="font-serif text-2xl text-ink">Four Curated Rooms</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Look around the Living Room, Dining Room, Master Bedroom, and Main Showroom in
                  full 360 degrees. Select furniture markers inside each space to inspect materials,
                  dimensions, and demo pricing.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/virtual-experience"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-dark-section px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-accent sm:w-auto"
                >
                  <span>Enter 360° Showroom</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Collections */}
      <section className="border-b border-border bg-canvas py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                Curated Catalog
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
                Collections by Room
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent"
            >
              <span>View All Collections</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-10 md:grid-cols-12">
            <Link
              to={FEATURED_CATEGORIES[0].to}
              className="group block md:col-span-4"
            >
              <div className={`${FEATURED_CATEGORIES[0].aspectClass} overflow-hidden border border-border bg-surface`}>
                <SafeImage
                  src={FEATURED_CATEGORIES[0].imageUrl}
                  alt="Living Room furniture collection"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackLabel="Living Room"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <h3 className="font-serif text-2xl text-ink group-hover:text-accent transition-colors">
                  {FEATURED_CATEGORIES[0].name}
                </h3>
                <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-sm text-muted">{FEATURED_CATEGORIES[0].subtitle}</p>
            </Link>

            <Link
              to={FEATURED_CATEGORIES[1].to}
              className="group block md:col-span-4 md:mt-12"
            >
              <div className={`${FEATURED_CATEGORIES[1].aspectClass} overflow-hidden border border-border bg-surface`}>
                <SafeImage
                  src={FEATURED_CATEGORIES[1].imageUrl}
                  alt="Dining Room furniture collection"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackLabel="Dining Room"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <h3 className="font-serif text-2xl text-ink group-hover:text-accent transition-colors">
                  {FEATURED_CATEGORIES[1].name}
                </h3>
                <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-sm text-muted">{FEATURED_CATEGORIES[1].subtitle}</p>
            </Link>

            <Link
              to={FEATURED_CATEGORIES[2].to}
              className="group block md:col-span-4"
            >
              <div className={`${FEATURED_CATEGORIES[2].aspectClass} overflow-hidden border border-border bg-surface`}>
                <SafeImage
                  src={FEATURED_CATEGORIES[2].imageUrl}
                  alt="Bedroom furniture collection"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackLabel="Bedroom"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <h3 className="font-serif text-2xl text-ink group-hover:text-accent transition-colors">
                  {FEATURED_CATEGORIES[2].name}
                </h3>
                <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-sm text-muted">{FEATURED_CATEGORIES[2].subtitle}</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="bg-dark-section py-16 text-canvas sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Brand Philosophy
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-canvas sm:text-4xl">
              Thoughtful Design. Meaningful Living.
            </h2>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-canvas/80 lg:col-span-7">
            <p>
              MODA SPACE pairs tactile natural materials—solid white oak, honed travertine,
              undyed wool, and Belgian linen—with architectural proportions meant to endure
              everyday living.
            </p>
            <p>
              By presenting each piece within full-scale, navigable rooms rather than isolated
              product thumbnails, our virtual showroom lets you evaluate scale, sightlines, and
              material harmony before stepping inside.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex min-h-[44px] items-center gap-2 border-b border-accent pb-1 text-xs font-medium uppercase tracking-[0.14em] text-canvas transition-colors hover:text-accent"
              >
                <span>Read Our Design Approach</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
