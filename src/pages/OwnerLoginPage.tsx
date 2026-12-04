import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, AlertCircle } from 'lucide-react';
import { SALON_DATA } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const OwnerLoginPage: React.FC = () => {
  const { isOwnerLoggedIn, loginOwner } = useSalon();
  const navigate = useNavigate();

  const [email, setEmail] = useState(SALON_DATA.demoOwnerAuth.email);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOwnerLoggedIn) {
      navigate('/owner/dashboard', { replace: true });
    }
  }, [isOwnerLoggedIn, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const ok = loginOwner(email, pin);
    if (ok) {
      navigate('/owner/dashboard');
    } else {
      setError('Invalid demo owner email or PIN. Please use the demo credentials shown below.');
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 pb-24 sm:px-6">
      <div className="rounded-3xl border border-[#E4DBD0] bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#171415] text-[#C69C5D]">
          <Lock className="h-5 w-5" />
        </div>

        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
          Owner Portal (Demo)
        </p>
        <h1 className="font-display mt-1 text-3xl font-semibold text-[#171415]">
          B·U Salon Owner Login
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-[#6B625D]">
          Sign in to view online bookings, update appointment statuses, and inspect demo payment
          history.
        </p>

        <div className="mt-4 rounded-xl border border-[#C69C5D]/40 bg-[#F2ECE4]/70 p-3.5 text-xs text-[#171415]">
          <p className="font-semibold uppercase tracking-wider text-[#C43663]">Demo Credentials</p>
          <p className="mt-1">
            Email: <code className="font-semibold">{SALON_DATA.demoOwnerAuth.email}</code>
          </p>
          <p>
            PIN: <code className="font-semibold">{SALON_DATA.demoOwnerAuth.pin}</code>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
              Owner Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm outline-none focus:border-[#C43663]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
              PIN Code
            </label>
            <input
              type="password"
              required
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter 4-digit PIN (2019)"
              className="mt-1.5 w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm outline-none focus:border-[#C43663]"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-[#171415] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#C43663]"
          >
            Enter Owner Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};
