import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { SALON_DATA } from '../data/salonData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#171415] text-[#FAF7F2] border-t border-[#2D2628]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C69C5D]/60 text-xs font-semibold tracking-wider">
                B<span className="text-[#C43663] mx-0.5">·</span>U
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-wide">
                  {SALON_DATA.brand.stylizedName}
                </h3>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C69C5D]">
                  Family Salon & Bridal Studio
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/70">
              {SALON_DATA.brand.shortStory}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69C5D]">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/80">
              <li>
                <Link to="/" className="hover:text-[#C43663] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#C43663] transition-colors">
                  Services & Packages
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[#C43663] transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/location" className="hover:text-[#C43663] transition-colors">
                  Location & Parking
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C43663] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/owner/login" className="hover:text-[#C69C5D] transition-colors">
                  Owner Portal (Demo)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69C5D]">
              Opening Hours
            </h4>
            <ul className="mt-4 space-y-1.5 text-sm text-[#FAF7F2]/75">
              {SALON_DATA.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 border-b border-white/10 py-1">
                  <span>{h.day}</span>
                  <span className="text-[#FAF7F2]">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69C5D]">
              Visit & Call
            </h4>
            <div className="mt-4 space-y-3 text-sm text-[#FAF7F2]/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C43663]" />
                <span>
                  {SALON_DATA.contact.addressLine1}, {SALON_DATA.contact.addressLine2}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C43663]" />
                <a href={SALON_DATA.contact.phoneHref} className="hover:text-white">
                  {SALON_DATA.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#C69C5D]" />
                <span>4.7★ ({SALON_DATA.contact.reviewCount.toLocaleString()} Google Reviews)</span>
              </p>
              <a
                href={SALON_DATA.contact.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold uppercase tracking-wider text-[#C69C5D] hover:underline"
              >
                Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF7F2]/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SALON_DATA.brand.name} · Suchitra, Kompally, Secunderabad.
          </p>
          <p>Demo Website — Static Build · Online Payments Marked as Demo Only</p>
        </div>
      </div>
    </footer>
  );
};
