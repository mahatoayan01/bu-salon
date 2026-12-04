import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  Plus,
  Sparkles,
  Star,
} from 'lucide-react';
import { SALON_DATA, type ServiceCategory } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

const PILLAR_IMAGES: Record<ServiceCategory, { img: string; isSample: boolean }> = {
  Hair: { img: '/images/bu-salon-interior-styling-01.jpg', isSample: false },
  Nails: { img: '/images/bu-salon-nails-burgundy-01.jpg', isSample: false },
  'Skin & Spa': { img: '/images/bu-salon-sample-skin-facial-01.jpg', isSample: true },
  'Makeup & Bridal': { img: '/images/bu-salon-sample-bridal-makeup-01.jpg', isSample: true },
  "Men's Grooming": { img: '/images/bu-salon-sample-mens-grooming-01.jpg', isSample: true },
};

export const HomePage: React.FC = () => {
  const { cart, addToCart } = useSalon();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [galleryFilter, setGalleryFilter] = useState<'All' | 'Nails' | 'Interior'>('All');

  const popularServices = SALON_DATA.services.filter((s) => s.popular).slice(0, 6);
  const filteredGallery = SALON_DATA.gallery.filter((item) => {
    if (galleryFilter === 'All') return true;
    return item.category === galleryFilter;
  });

  const isInCart = (id: string) => cart.some((c) => c.id === id);

  return (
    <div className="pb-16 md:pb-0">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E4DBD0] bg-[#FAF7F2]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4DBD0] bg-[#F2ECE4] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#1A1718]">
              <Star className="h-3.5 w-3.5 fill-[#C69C5D] text-[#C69C5D]" />
              <span>
                {SALON_DATA.contact.rating} ★ ({SALON_DATA.contact.reviewCount.toLocaleString()} Google Reviews)
              </span>
              <span className="text-[#6B625D]">·</span>
              <span className="text-[#C43663]">Est. {SALON_DATA.brand.establishedYear}</span>
            </div>

            <h1 className="font-display mt-6 text-5xl font-semibold leading-[1.03] tracking-tight text-[#171415] sm:text-6xl lg:text-[4.25rem]">
              Be You,{' '}
              <span className="italic font-normal text-[#C43663]">Effortlessly</span>{' '}
              Crafted.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6B625D] sm:text-lg">
              Welcome to <strong className="font-semibold text-[#171415]">B U Salon</strong> — Suchitra &amp; Kompally’s
              unisex family salon and bridal studio for tailored haircuts, restorative hair spas, bespoke nail art,
              glowing facials, and calm hospitality.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#171415] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] shadow-sm transition hover:bg-[#C43663]"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#171415]/25 bg-white/60 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171415] transition hover:border-[#171415] hover:bg-white"
              >
                Explore Services
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E4DBD0] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6B625D]">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-[#171415]">
                  1st Floor, Hotel KASS, Suchitra
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6B625D]">
                  Open Daily
                </p>
                <p className="mt-1 text-sm font-medium text-[#171415]">
                  Mon–Fri 10–9 · Sat–Sun 9–9
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6B625D]">
                  Call / Walk-in
                </p>
                <a
                  href={SALON_DATA.contact.phoneHref}
                  className="mt-1 inline-block text-sm font-semibold text-[#C43663] hover:underline"
                >
                  {SALON_DATA.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Editorial Visual Collage */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              <div className="arch-frame overflow-hidden border border-[#E4DBD0] bg-[#F2ECE4] shadow-xl">
                <img
                  src="/images/bu-salon-interior-styling-01.jpg"
                  alt="B U Salon main hair styling floor in Suchitra"
                  className="h-[420px] w-full object-cover sm:h-[490px]"
                />
              </div>

              {/* Inset Real Nail Art Card */}
              <div className="absolute -bottom-5 -left-3 w-40 overflow-hidden rounded-2xl border-2 border-[#FAF7F2] bg-white shadow-lg sm:-left-8 sm:w-48">
                <img
                  src="/images/bu-salon-nails-burgundy-01.jpg"
                  alt="Cat-eye burgundy nail extensions at B U Salon"
                  className="h-32 w-full object-cover sm:h-36"
                />
                <div className="px-3 py-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C43663]">
                    Real Salon Work
                  </p>
                  <p className="text-xs font-semibold text-[#171415]">Cat-Eye Nail Art</p>
                </div>
              </div>

              {/* Rotating Studio Stamp */}
              <div className="absolute -right-2 top-8 hidden h-24 w-24 items-center justify-center rounded-full bg-[#171415] text-center text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C69C5D] shadow-lg ring-2 ring-[#FAF7F2] sm:flex">
                <div className="animate-slow-spin px-2 leading-tight">
                  BE YOU • FAMILY SALON • BRIDAL •
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 SERVICE PILLARS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
              Hair · Skin · Spa · Nails · Makeup
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#171415] sm:text-4xl">
              Crafted for Every Member of the Family
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171415] hover:text-[#C43663]"
          >
            View Full Service Menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SALON_DATA.categories.map((cat) => {
            const media = PILLAR_IMAGES[cat];
            return (
              <Link
                key={cat}
                to={`/services?category=${encodeURIComponent(cat)}`}
                className="group relative overflow-hidden rounded-2xl border border-[#E4DBD0] bg-[#F2ECE4]"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={media.img}
                    alt={`${cat} services at B U Salon`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#171415]/85 via-[#171415]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF7F2]">
                  {media.isSample && (
                    <span className="mb-1.5 inline-block rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-[#FAF7F2]/85 backdrop-blur-sm">
                      Sample Image
                    </span>
                  )}
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-semibold">{cat}</h3>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition group-hover:bg-[#C43663]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ABOUT & THE SPACE (OBSIDIAN CONTRAST BAND) */}
      <section className="bg-[#171415] py-16 text-[#FAF7F2] lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <img
                  src="/images/bu-salon-interior-shampoo-01.jpg"
                  alt="B U Salon hair wash station and Be You Salon Family Salon & Bridal Studio emblem"
                  loading="lazy"
                  className="h-60 w-full object-cover sm:h-72"
                />
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#221D1F] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C69C5D]">
                  Since 2019
                </p>
                <p className="mt-1 text-sm text-[#FAF7F2]/80">
                  Trusted by 1,000+ families across Suchitra, Kompally &amp; Secunderabad.
                </p>
              </div>
            </div>
            <div className="pt-8 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <img
                  src="/images/bu-salon-interior-mirrors-01.jpg"
                  alt="Hexagonal LED mirrors inside B U Salon"
                  loading="lazy"
                  className="h-56 w-full object-cover sm:h-64"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <img
                  src="/images/bu-salon-interior-pedicure-01.jpg"
                  alt="Dedicated pedicure suite at B U Salon"
                  loading="lazy"
                  className="h-40 w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C69C5D]">
              Inside B·U Salon
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
              Unhurried Care in a Warm, Inclusive Space.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#FAF7F2]/75">
              {SALON_DATA.brand.shortStory} Whether you are visiting for a quiet mid-week hair spa,
              reference-matched bridal nails, or a sharp weekend haircut, our team listens carefully and
              never rushes your chair time.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {SALON_DATA.brand.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#221D1F] p-3.5 text-sm text-[#FAF7F2]/90"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C43663]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/location"
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#171415] transition hover:bg-[#C69C5D] hover:text-[#171415]"
              >
                <MapPin className="h-4 w-4" />
                Directions &amp; Parking
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF7F2] transition hover:border-[#C43663] hover:text-[#C43663]"
              >
                Reserve a Chair
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR SERVICES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
              Guest Favourites
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#171415] sm:text-4xl">
              Popular Services
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171415] hover:text-[#C43663]"
          >
            Browse All {SALON_DATA.services.length} Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {popularServices.map((service) => {
            const added = isInCart(service.id);
            return (
              <div
                key={service.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4DBD0] bg-white shadow-xs transition hover:shadow-md"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-[#F2ECE4]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute left-3 top-3 flex gap-1.5">
                      <span className="rounded-full bg-[#171415]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
                        {service.category}
                      </span>
                      {service.isSampleImage && (
                        <span className="rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-semibold text-[#171415]">
                          Sample Image
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold text-[#171415]">
                        {service.name}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B625D]">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#E4DBD0] bg-[#FAF7F2]/60 px-5 py-3.5">
                  <div>
                    <p className="flex items-center gap-1 text-xs text-[#6B625D]">
                      <Clock className="h-3.5 w-3.5" /> {service.duration}
                    </p>
                    <p className="text-xs font-semibold text-[#171415]">{service.priceLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        id: service.id,
                        name: service.name,
                        duration: service.duration,
                        priceLabel: service.priceLabel,
                        demoEstimate: service.demoEstimate,
                      })
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      added
                        ? 'bg-[#25D366]/15 text-[#176938]'
                        : 'bg-[#171415] text-white hover:bg-[#C43663]'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Added
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" /> Add to booking
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CURATED PACKAGES (BRIDAL, PARTY, GROOM) */}
      <section className="border-y border-[#E4DBD0] bg-[#F2ECE4]/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
              Packages &amp; Offers
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#171415] sm:text-4xl">
              Bridal, Party &amp; Groom Rituals
            </h2>
            <p className="mt-2 text-sm text-[#6B625D]">
              Curated multi-service sessions. Exact package pricing can be updated anytime in{' '}
              <code className="rounded bg-white px-1.5 py-0.5 text-xs">salonData.ts</code>.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {SALON_DATA.packages.map((pkg) => {
              const added = isInCart(pkg.id);
              return (
                <div
                  key={pkg.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4DBD0] bg-white shadow-xs"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[#C43663] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
                        {pkg.tag}
                      </span>
                      {pkg.isSampleImage && (
                        <span className="absolute right-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-medium text-white">
                          Sample Image
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-2xl font-semibold text-[#171415]">
                        {pkg.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#6B625D]">{pkg.subtitle}</p>
                      <ul className="mt-4 space-y-2 border-t border-[#E4DBD0] pt-4 text-sm text-[#1A1718]">
                        {pkg.includes.map((inc) => (
                          <li key={inc} className="flex items-center gap-2">
                            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C69C5D]" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#E4DBD0] bg-[#FAF7F2] px-6 py-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#6B625D]">
                        {pkg.duration}
                      </p>
                      <p className="text-xs font-semibold text-[#171415]">{pkg.priceLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: pkg.id,
                          name: pkg.title,
                          duration: pkg.duration,
                          priceLabel: pkg.priceLabel,
                          demoEstimate: pkg.demoEstimate,
                        })
                      }
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                        added
                          ? 'bg-[#25D366]/15 text-[#176938]'
                          : 'bg-[#171415] text-white hover:bg-[#C43663]'
                      }`}
                    >
                      {added ? 'Added to Booking' : 'Add Package'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORK GALLERY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
              Real Salon Portfolio
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#171415] sm:text-4xl">
              Work &amp; Studio Gallery
            </h2>
          </div>
          <div className="flex gap-2">
            {(['All', 'Nails', 'Interior'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setGalleryFilter(tab)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  galleryFilter === tab
                    ? 'bg-[#171415] text-white'
                    : 'border border-[#E4DBD0] bg-white text-[#6B625D] hover:text-[#171415]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredGallery.slice(0, 8).map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl border border-[#E4DBD0] bg-[#F2ECE4]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171415]/90 via-[#171415]/45 to-transparent p-4 text-white">
                <span className="inline-block rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium backdrop-blur-xs">
                  {item.isSample ? 'Sample Image' : 'Google Maps Photo'}
                </span>
                <p className="mt-1 text-xs font-medium">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MEET THE TEAM (NEUTRAL MONOGRAM AVATARS — NO FAKE STOCK PEOPLE) */}
      <section className="border-t border-[#E4DBD0] bg-[#F2ECE4]/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
              Recognised by Guests
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#171415] sm:text-4xl">
              Meet the Specialists
            </h2>
            <p className="mt-2 text-sm text-[#6B625D]">
              Team members praised by name in B U Salon’s Google Maps reviews. Neutral monogram badges are shown
              until real staff portraits are uploaded.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SALON_DATA.team.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-[#E4DBD0] bg-white p-5 shadow-xs"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#171415] font-display text-lg font-semibold text-[#C69C5D] ring-1 ring-[#C69C5D]/40">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#171415]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#C43663]">{member.role}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs font-medium text-[#1A1718]">{member.specialty}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B625D]">{member.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REAL GOOGLE MAPS REVIEWS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
              Verified Google Maps Reviews
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#171415] sm:text-4xl">
              Loved Across {SALON_DATA.contact.reviewCount.toLocaleString()}+ Visits
            </h2>
          </div>
          <a
            href={SALON_DATA.contact.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171415] hover:text-[#C43663]"
          >
            Read All on Google Maps <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SALON_DATA.reviews.map((rev) => (
            <article
              key={rev.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#C69C5D] text-[#C69C5D]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#6B625D]">{rev.timeAgo}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#1A1718]">“{rev.text}”</p>
              </div>
              <div className="mt-5 border-t border-[#E4DBD0] pt-3">
                <p className="text-sm font-semibold text-[#171415]">{rev.author}</p>
                {rev.serviceTag && (
                  <p className="text-xs text-[#C43663]">{rev.serviceTag}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INSTAGRAM SECTION */}
      <section className="border-y border-[#E4DBD0] bg-[#FAF7F2] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171415] text-white">
                <Camera className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#171415]">
                  From Our Studio Feed
                </h2>
                <p className="text-xs text-[#6B625D]">{SALON_DATA.socials.instagram.handle}</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="text-xs font-semibold uppercase tracking-[0.15em] text-[#C43663] hover:underline"
            >
              Connect Social Links →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SALON_DATA.instagramPlaceholderPosts.map((post) => (
              <div
                key={post.id}
                className="overflow-hidden rounded-2xl border border-[#E4DBD0] bg-white"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
                <div className="p-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C43663]">
                    {post.tag}
                  </span>
                  <p className="mt-0.5 text-xs text-[#1A1718]">{post.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
            Good to Know
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#171415] sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-8 divide-y divide-[#E4DBD0] rounded-2xl border border-[#E4DBD0] bg-white">
          {SALON_DATA.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-xl font-semibold text-[#171415]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#6B625D] transition-transform ${
                      isOpen ? 'rotate-180 text-[#C43663]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-relaxed text-[#6B625D]">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
