import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, Clock, Plus, Search } from 'lucide-react';
import { SALON_DATA, type ServiceCategory } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const ServicesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [query, setQuery] = useState('');
  const { cart, addToCart } = useSalon();

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredServices = useMemo(() => {
    return SALON_DATA.services.filter((s) => {
      const matchesCat = selectedCategory === 'All' || s.category === (selectedCategory as ServiceCategory);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  const isInCart = (id: string) => cart.some((c) => c.id === id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#E4DBD0] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
            B·U Salon Menu
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold text-[#171415] sm:text-5xl">
            Services &amp; Treatments
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#6B625D]">
            Offering Hair, Nails, Skin &amp; Spa, Makeup &amp; Bridal, and Men’s Grooming. Price labels
            are clearly marked placeholders ready to be filled in from <code className="rounded bg-[#F2ECE4] px-1.5 py-0.5 text-xs">salonData.ts</code>.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B625D]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hair spa, nails, beard..."
            className="w-full rounded-full border border-[#E4DBD0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#171415] outline-none focus:border-[#C43663]"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(['All', ...SALON_DATA.categories] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
              selectedCategory === cat
                ? 'bg-[#171415] text-[#FAF7F2]'
                : 'border border-[#E4DBD0] bg-white text-[#6B625D] hover:border-[#171415] hover:text-[#171415]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Floating Cart Summary Banner if items selected */}
      {cart.length > 0 && (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#C69C5D]/40 bg-[#F2ECE4] p-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C43663]">
              Selected for Appointment ({cart.length})
            </p>
            <p className="text-sm font-medium text-[#171415]">
              {cart.map((c) => c.name).join(' · ')}
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#171415] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43663]"
          >
            Proceed to Book <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {/* Services Grid */}
      {filteredServices.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#E4DBD0] bg-white p-10 text-center">
          <p className="font-display text-2xl font-semibold text-[#171415]">
            No matching services found
          </p>
          <p className="mt-1 text-sm text-[#6B625D]">
            Try clearing your search or selecting “All”.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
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
                      <span className="rounded-full bg-[#171415]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                        {service.category}
                      </span>
                      {service.isSampleImage && (
                        <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#171415]">
                          Sample Image
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-5">
                    <h2 className="font-display text-2xl font-semibold text-[#171415]">
                      {service.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B625D]">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#E4DBD0] bg-[#FAF7F2]/70 px-5 py-4">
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
      )}
    </div>
  );
};
