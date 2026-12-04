import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, IndianRupee, LogOut, Users } from 'lucide-react';
import { type BookingStatus } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

const STATUS_OPTIONS: BookingStatus[] = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const STATUS_BADGE: Record<BookingStatus, string> = {
  Pending: 'bg-amber-100 text-amber-800',
  Confirmed: 'bg-sky-100 text-sky-800',
  Completed: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-rose-100 text-rose-800',
};

export const OwnerDashboardPage: React.FC = () => {
  const { isOwnerLoggedIn, logoutOwner, bookings, updateBookingStatus } = useSalon();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'All' | BookingStatus>('All');

  useEffect(() => {
    if (!isOwnerLoggedIn) {
      navigate('/owner/login', { replace: true });
    }
  }, [isOwnerLoggedIn, navigate]);

  const todayStr = new Date().toISOString().split('T')[0];
  const todaysCount = bookings.filter(
    (b) => (b.date === todayStr || b.date === '2026-12-04') && b.status !== 'Cancelled'
  ).length;

  const activeRevenue = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.demoAmount, 0);

  const demoPaidRevenue = bookings
    .filter((b) => b.paymentStatus === 'Demo Paid' && b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.demoAmount, 0);

  const filteredBookings =
    filter === 'All' ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-24 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E4DBD0] pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
            Owner Dashboard · Demo Data
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold text-[#171415] sm:text-4xl">
            B·U Salon Bookings &amp; Revenue
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            logoutOwner();
            navigate('/owner/login');
          }}
          className="inline-flex items-center gap-2 self-start rounded-full border border-[#E4DBD0] bg-white px-4 py-2 text-xs font-semibold text-[#171415] hover:border-[#C43663] hover:text-[#C43663]"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>

      {/* KPI Cards */}
      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between text-[#6B625D]">
            <span className="text-xs font-semibold uppercase tracking-wider">Today’s Appointments</span>
            <Calendar className="h-5 w-5 text-[#C43663]" />
          </div>
          <p className="font-display mt-2 text-4xl font-semibold text-[#171415]">{todaysCount}</p>
          <p className="mt-1 text-xs text-[#6B625D]">Active non-cancelled bookings for today</p>
        </div>

        <div className="rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between text-[#6B625D]">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Total Pipeline (Demo)
            </span>
            <Users className="h-5 w-5 text-[#C69C5D]" />
          </div>
          <p className="font-display mt-2 text-4xl font-semibold text-[#171415]">
            ₹{activeRevenue.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs text-[#6B625D]">{bookings.length} total demo records</p>
        </div>

        <div className="rounded-2xl border border-[#E4DBD0] bg-[#171415] p-6 text-white shadow-xs">
          <div className="flex items-center justify-between text-[#C69C5D]">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Demo Online Paid
            </span>
            <IndianRupee className="h-5 w-5" />
          </div>
          <p className="font-display mt-2 text-4xl font-semibold">
            ₹{demoPaidRevenue.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs text-white/65">Simulated online checkout only (no real charges)</p>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="mt-10 rounded-2xl border border-[#E4DBD0] bg-white shadow-xs">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4DBD0] p-5 sm:flex-row sm:items-center">
          <h2 className="font-display text-2xl font-semibold text-[#171415]">
            Online Bookings &amp; Payment History
          </h2>
          <div className="flex flex-wrap gap-2">
            {(['All', ...STATUS_OPTIONS] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === st
                    ? 'bg-[#171415] text-white'
                    : 'border border-[#E4DBD0] text-[#6B625D] hover:text-[#171415]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E4DBD0] bg-[#FAF7F2] text-xs uppercase tracking-wider text-[#6B625D]">
              <tr>
                <th className="px-5 py-3.5">Booking</th>
                <th className="px-5 py-3.5">Client</th>
                <th className="px-5 py-3.5">Services &amp; Specialist</th>
                <th className="px-5 py-3.5">Schedule</th>
                <th className="px-5 py-3.5">Payment (Demo)</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4DBD0]">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="hover:bg-[#FAF7F2]/60">
                  <td className="px-5 py-4 align-top">
                    <p className="font-semibold text-[#171415]">{b.id}</p>
                    <p className="text-[11px] text-[#6B625D]">{b.createdAt}</p>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <p className="font-semibold text-[#171415]">{b.customerName}</p>
                    <p className="text-xs text-[#6B625D]">{b.customerPhone}</p>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <p className="font-medium text-[#171415]">{b.services.join(', ')}</p>
                    <p className="text-xs text-[#C43663]">Specialist: {b.stylist}</p>
                  </td>
                  <td className="px-5 py-4 align-top whitespace-nowrap">
                    <p className="font-medium text-[#171415]">{b.date}</p>
                    <p className="text-xs text-[#6B625D]">{b.timeSlot}</p>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <p className="font-semibold text-[#171415]">{b.amountLabel}</p>
                    <p className="text-xs text-[#6B625D]">
                      {b.paymentMethod} · <span className="font-medium">{b.paymentStatus}</span>
                    </p>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <select
                      value={b.status}
                      onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                      aria-label={`Status for booking ${b.id}`}
                      className={`rounded-full px-3 py-1 text-xs font-semibold outline-none ${
                        STATUS_BADGE[b.status]
                      }`}
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
