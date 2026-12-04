import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CalendarCheck, Lock, Menu, X } from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import { SALON_DATA } from '../data/salonData';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { cart, isOwnerLoggedIn } = useSalon();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DBD0]/80 bg-[#FAF7F2]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171415] text-xs font-semibold tracking-wider text-[#FAF7F2] ring-1 ring-[#C69C5D]/60 transition-transform group-hover:scale-105">
            B<span className="text-[#C43663] mx-0.5">·</span>U
          </div>
          <div className="leading-tight">
            <span className="font-display block text-xl font-semibold tracking-wide text-[#171415]">
              {SALON_DATA.brand.stylizedName}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B625D]">
              Suchitra · Est. {SALON_DATA.brand.establishedYear}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  isActive ? 'text-[#C43663]' : 'text-[#1A1718]/80 hover:text-[#1A1718]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to={isOwnerLoggedIn ? '/owner/dashboard' : '/owner/login'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DBD0] px-3.5 py-2 text-xs font-medium text-[#6B625D] transition hover:border-[#171415] hover:text-[#171415]"
          >
            <Lock className="h-3.5 w-3.5" />
            Owner
          </Link>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 rounded-full bg-[#171415] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] transition hover:bg-[#C43663]"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            Book Now
            {cart.length > 0 && (
              <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C43663] px-1.5 text-[11px] font-bold text-white">
                {cart.length}
              </span>
            )}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-full border border-[#E4DBD0] p-2 text-[#171415] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E4DBD0] bg-[#FAF7F2] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-semibold ${
                    isActive ? 'bg-[#F2ECE4] text-[#C43663]' : 'text-[#1A1718]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-[#E4DBD0] pt-3">
              <Link
                to="/book"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full bg-[#171415] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-widest text-[#FAF7F2]"
              >
                Book Appointment {cart.length > 0 ? `(${cart.length})` : ''}
              </Link>
              <Link
                to={isOwnerLoggedIn ? '/owner/dashboard' : '/owner/login'}
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#E4DBD0] px-4 py-2.5 text-xs font-semibold text-[#6B625D]"
              >
                Owner
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
