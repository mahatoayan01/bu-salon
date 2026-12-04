import React from 'react';
import { Accessibility, Car, Clock, ExternalLink, MapPin, Phone, Wifi } from 'lucide-react';
import { SALON_DATA } from '../data/salonData';

export const LocationPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
          Visit the Studio
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold text-[#171415] sm:text-5xl">
          Location &amp; Hours
        </h1>
        <p className="mt-2 text-sm text-[#6B625D]">
          Conveniently situated on the 1st Floor of the KASS Hotel Building along NH 44 in Suchitra,
          Kompally — with free on-site parking and full wheelchair accessibility.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs">
            <h2 className="font-display text-2xl font-semibold text-[#171415]">Address</h2>
            <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-[#1A1718]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C43663]" />
              <span>
                {SALON_DATA.contact.addressLine1}
                <br />
                {SALON_DATA.contact.addressLine2}
              </span>
            </p>
            <p className="mt-2 text-xs text-[#6B625D]">
              Google Plus Code: <strong className="text-[#171415]">{SALON_DATA.contact.plusCode}</strong>
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SALON_DATA.contact.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#171415] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43663]"
              >
                Get Directions <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={SALON_DATA.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#E4DBD0] px-5 py-2.5 text-xs font-semibold text-[#171415] hover:border-[#171415]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C43663]" />
                {SALON_DATA.contact.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs">
            <h2 className="font-display flex items-center gap-2 text-2xl font-semibold text-[#171415]">
              <Clock className="h-5 w-5 text-[#C69C5D]" />
              Opening Hours
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {SALON_DATA.hours.map((h) => (
                <li
                  key={h.day}
                  className="flex items-center justify-between border-b border-[#E4DBD0]/70 py-1.5"
                >
                  <span className="font-medium text-[#6B625D]">{h.day}</span>
                  <span className="font-semibold text-[#171415]">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[#E4DBD0] bg-[#F2ECE4]/70 p-4 text-center">
              <Car className="mx-auto h-5 w-5 text-[#C43663]" />
              <p className="mt-2 text-xs font-semibold text-[#171415]">Free Parking</p>
              <p className="text-[11px] text-[#6B625D]">On-site lot</p>
            </div>
            <div className="rounded-2xl border border-[#E4DBD0] bg-[#F2ECE4]/70 p-4 text-center">
              <Accessibility className="mx-auto h-5 w-5 text-[#C43663]" />
              <p className="mt-2 text-xs font-semibold text-[#171415]">Accessible</p>
              <p className="text-[11px] text-[#6B625D]">Lift, seating &amp; WC</p>
            </div>
            <div className="rounded-2xl border border-[#E4DBD0] bg-[#F2ECE4]/70 p-4 text-center">
              <Wifi className="mx-auto h-5 w-5 text-[#C43663]" />
              <p className="mt-2 text-xs font-semibold text-[#171415]">Free Wi-Fi</p>
              <p className="text-[11px] text-[#6B625D]">&amp; refreshments</p>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#E4DBD0] bg-white shadow-xs">
            <iframe
              title="B U Salon Suchitra Location Map"
              src={SALON_DATA.contact.googleMapsEmbedUrl}
              className="h-[360px] w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-[#E4DBD0] bg-white">
              <img
                src="/images/bu-salon-exterior-signboard-01.jpg"
                alt="B U Salon building exterior at KASS Hotel, Suchitra"
                loading="lazy"
                className="h-48 w-full object-cover"
              />
              <p className="p-3 text-xs font-medium text-[#171415]">
                KASS Hotel Building — 1st Floor (Google Maps Photo)
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#E4DBD0] bg-white">
              <img
                src="/images/bu-salon-exterior-balcony-01.jpg"
                alt="B U Salon signboard and balcony branding"
                loading="lazy"
                className="h-48 w-full object-cover"
              />
              <p className="p-3 text-xs font-medium text-[#171415]">
                B·U Salon Main Signboard on NH 44 (Google Maps Photo)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
