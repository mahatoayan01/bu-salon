import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import { SALON_DATA } from '../data/salonData';

export const FloatingActions: React.FC = () => {
  const { cart } = useSalon();

  return (
    <>
      {/* Floating WhatsApp & Call buttons */}
      <div className="fixed bottom-20 right-4 z-40 flex flex-col gap-2.5 md:bottom-6 md:right-6">
        <a
          href={SALON_DATA.socials.whatsapp.url}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
          title="WhatsApp B U Salon"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href={SALON_DATA.contact.phoneHref}
          aria-label="Call B U Salon"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#171415] text-[#FAF7F2] shadow-lg ring-1 ring-[#C69C5D]/50 transition hover:scale-105 hover:bg-[#C43663]"
          title={`Call ${SALON_DATA.contact.phoneDisplay}`}
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>

      {/* Sticky Mobile Book Now bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E4DBD0] bg-[#FAF7F2]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B625D]">
              B·U Salon · Suchitra
            </p>
            <p className="text-xs font-medium text-[#171415]">
              {cart.length > 0 ? `${cart.length} service(s) selected` : 'Open Today · Until 9:00 PM'}
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C43663] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm"
          >
            <CalendarCheck className="h-4 w-4" />
            Book Now
          </Link>
        </div>
      </div>
    </>
  );
};
