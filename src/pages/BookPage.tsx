import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Plus,
  Trash2,
  User,
} from 'lucide-react';
import { type DemoBooking, SALON_DATA } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const BookPage: React.FC = () => {
  const { cart, addToCart, removeFromCart, clearCart, addBooking } = useSalon();

  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState(SALON_DATA.bookingTimeSlots[1]);
  const [stylist, setStylist] = useState('Any Available Specialist');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Pay at Salon' | 'Demo Online UPI / Card'>(
    'Pay at Salon'
  );
  const [confirmedBooking, setConfirmedBooking] = useState<DemoBooking | null>(null);
  const [error, setError] = useState('');

  const demoTotal = cart.reduce((acc, item) => acc + item.demoEstimate, 0);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (cart.length === 0) {
      setError('Please select at least one service before confirming.');
      return;
    }
    if (!customerName.trim() || !customerPhone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }

    const created = addBooking({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      services: cart.map((c) => c.name),
      stylist,
      date,
      timeSlot,
      status: paymentMethod === 'Demo Online UPI / Card' ? 'Confirmed' : 'Pending',
      paymentMethod,
      paymentStatus: paymentMethod === 'Demo Online UPI / Card' ? 'Demo Paid' : 'Pay at Salon',
      amountLabel: `₹${demoTotal.toLocaleString('en-IN')} (Demo Estimate)`,
      demoAmount: demoTotal,
    });

    setConfirmedBooking(created);
    clearCart();
  };

  if (confirmedBooking) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 pb-24 sm:px-6">
        <div className="rounded-3xl border border-[#E4DBD0] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]/15 text-[#176938]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
            Demo Appointment Saved
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold text-[#171415]">
            Booking #{confirmedBooking.id}
          </h1>
          <p className="mt-2 text-sm text-[#6B625D]">
            Thank you, <strong className="text-[#171415]">{confirmedBooking.customerName}</strong>.
            Your appointment is now visible in the Owner Dashboard demo.
          </p>

          <div className="mt-6 rounded-2xl border border-[#E4DBD0] bg-[#FAF7F2] p-5 text-left text-sm">
            <div className="grid gap-2.5">
              <p>
                <span className="text-[#6B625D]">Date &amp; Time:</span>{' '}
                <strong>
                  {confirmedBooking.date} at {confirmedBooking.timeSlot}
                </strong>
              </p>
              <p>
                <span className="text-[#6B625D]">Specialist:</span>{' '}
                <strong>{confirmedBooking.stylist}</strong>
              </p>
              <p>
                <span className="text-[#6B625D]">Services:</span>{' '}
                <strong>{confirmedBooking.services.join(', ')}</strong>
              </p>
              <p>
                <span className="text-[#6B625D]">Payment:</span>{' '}
                <strong>
                  {confirmedBooking.paymentMethod} ({confirmedBooking.paymentStatus})
                </strong>
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/services"
              className="rounded-full bg-[#171415] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43663]"
            >
              Browse More Services
            </Link>
            <Link
              to="/owner/login"
              className="rounded-full border border-[#E4DBD0] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#171415]"
            >
              View in Owner Demo
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
          Reserve Your Chair
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold text-[#171415] sm:text-5xl">
          Book Appointment &amp; Checkout
        </h1>
        <p className="mt-2 text-sm text-[#6B625D]">
          Choose your services, preferred date, time slot, and specialist. Online payment is a{' '}
          <strong className="text-[#171415]">DEMO ONLY</strong> preview with no real charge.
        </p>
      </div>

      <form onSubmit={handleConfirm} className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left Column: Booking Choices */}
        <div className="space-y-6 lg:col-span-7">
          {/* Quick Service Picker */}
          <div className="rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#171415]">
                1. Selected Services
              </h2>
              <Link
                to="/services"
                className="text-xs font-semibold uppercase tracking-wider text-[#C43663] hover:underline"
              >
                + Browse Full Menu
              </Link>
            </div>

            {cart.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-[#E4DBD0] bg-[#FAF7F2] p-5 text-center">
                <p className="text-sm text-[#6B625D]">
                  No services added yet. Pick from popular services below or visit the Services page:
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {SALON_DATA.services.slice(0, 5).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: s.id,
                          name: s.name,
                          duration: s.duration,
                          priceLabel: s.priceLabel,
                          demoEstimate: s.demoEstimate,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-full border border-[#E4DBD0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#171415] hover:border-[#C43663]"
                    >
                      <Plus className="h-3.5 w-3.5 text-[#C43663]" /> {s.name}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-[#E4DBD0]">
                {cart.map((item) => (
                  <li key={item.id} className="flex items-center justify-between py-3">
                    <div>
                      <p className="text-sm font-semibold text-[#171415]">{item.name}</p>
                      <p className="text-xs text-[#6B625D]">
                        {item.duration} · {item.priceLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="rounded-full p-2 text-[#6B625D] hover:bg-[#F2ECE4] hover:text-[#C43663]"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Date, Time & Stylist */}
          <div className="rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#171415]">
              2. Date, Time &amp; Specialist
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
                  <Calendar className="h-3.5 w-3.5 text-[#C43663]" /> Preferred Date
                </label>
                <input
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm outline-none focus:border-[#C43663]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
                  <User className="h-3.5 w-3.5 text-[#C43663]" /> Preferred Specialist
                </label>
                <select
                  value={stylist}
                  onChange={(e) => setStylist(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm outline-none focus:border-[#C43663]"
                >
                  <option value="Any Available Specialist">Any Available Specialist</option>
                  {SALON_DATA.team.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name} ({m.role})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
                <Clock className="h-3.5 w-3.5 text-[#C43663]" /> Time Slot
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SALON_DATA.bookingTimeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      timeSlot === slot
                        ? 'border-[#171415] bg-[#171415] text-white'
                        : 'border-[#E4DBD0] bg-[#FAF7F2]/60 text-[#1A1718] hover:border-[#C43663]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Guest Info */}
          <div className="rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#171415]">
              3. Your Details
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm outline-none focus:border-[#C43663]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1.5 w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm outline-none focus:border-[#C43663]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Demo Checkout Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs">
            <h2 className="font-display text-2xl font-semibold text-[#171415]">
              Booking Summary
            </h2>

            <div className="mt-4 space-y-2 border-b border-[#E4DBD0] pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6B625D]">Services</span>
                <span className="font-semibold">{cart.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B625D]">Date &amp; Slot</span>
                <span className="font-semibold">
                  {date} · {timeSlot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B625D]">Specialist</span>
                <span className="font-semibold">{stylist}</span>
              </div>
              <div className="flex justify-between pt-2 text-base">
                <span className="font-semibold text-[#171415]">Demo Estimate</span>
                <span className="font-bold text-[#C43663]">
                  ₹{demoTotal.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-[11px] text-[#6B625D]">
                Final pricing is confirmed in-salon at B U Salon (prices in this demo are sample estimates).
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
                Payment Option
              </p>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E4DBD0] p-3.5 hover:border-[#171415]">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'Pay at Salon'}
                  onChange={() => setPaymentMethod('Pay at Salon')}
                  className="mt-1 accent-[#C43663]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#171415]">Pay at Salon</p>
                  <p className="text-xs text-[#6B625D]">
                    Pay via Google Pay, Card, or Cash after your service.
                  </p>
                </div>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#C43663]/40 bg-[#C43663]/5 p-3.5">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'Demo Online UPI / Card'}
                  onChange={() => setPaymentMethod('Demo Online UPI / Card')}
                  className="mt-1 accent-[#C43663]"
                />
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-[#171415]">
                    <CreditCard className="h-4 w-4 text-[#C43663]" />
                    Online Payment (DEMO ONLY)
                  </p>
                  <p className="text-xs text-[#6B625D]">
                    Simulates instant UPI/Card confirmation for demo testing. No real money is charged.
                  </p>
                </div>
              </label>
            </div>

            {error && (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs font-medium text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-[#171415] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#C43663]"
            >
              Confirm Demo Appointment
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
