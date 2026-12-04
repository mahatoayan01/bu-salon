import React, { useState } from 'react';
import { Camera, CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import { SALON_DATA } from '../data/salonData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43663]">
          Get in Touch
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold text-[#171415] sm:text-5xl">
          Contact B·U Salon
        </h1>
        <p className="mt-2 text-sm text-[#6B625D]">
          Have a question about bridal packages, nail art references, or group bookings? Call us
          directly, message us on WhatsApp, or send an enquiry below.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
              Direct Phone
            </p>
            <a
              href={SALON_DATA.contact.phoneHref}
              className="font-display mt-1 flex items-center gap-2 text-3xl font-semibold text-[#171415] hover:text-[#C43663]"
            >
              <Phone className="h-6 w-6 text-[#C43663]" />
              {SALON_DATA.contact.phoneDisplay}
            </a>
            <p className="mt-2 text-xs text-[#6B625D]">
              Answered daily during salon hours (Mon–Fri 10 AM–9 PM, Sat–Sun 9 AM–9 PM).
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
              WhatsApp Desk
            </p>
            <p className="mt-1 text-sm text-[#1A1718]">
              Share nail art reference photos or ask about same-day chair availability.
            </p>
            <a
              href={SALON_DATA.socials.whatsapp.url}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" />
              Message on WhatsApp
            </a>
          </div>

          <div className="rounded-2xl border border-[#E4DBD0] bg-[#F2ECE4]/70 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
              Social Links (Placeholders)
            </p>
            <div className="mt-3 space-y-2 text-sm text-[#171415]">
              <p className="flex items-center gap-2">
                <Camera className="h-4 w-4 text-[#C43663]" />
                <span>{SALON_DATA.socials.instagram.handle}</span>
              </p>
              <p className="text-xs text-[#6B625D]">
                Facebook: {SALON_DATA.socials.facebook.handle}
              </p>
              <p className="text-xs text-[#6B625D]">
                Email: {SALON_DATA.contact.emailPlaceholder}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#E4DBD0] bg-white p-6 shadow-xs sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-[#171415]">
              Send an Enquiry (Demo Form)
            </h2>
            <p className="mt-1 text-xs text-[#6B625D]">
              Static demo preview — no backend server is connected. For immediate booking, use WhatsApp or call.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/10 p-6">
                <div className="flex items-center gap-2.5 text-[#176938]">
                  <CheckCircle2 className="h-5 w-5" />
                  <h3 className="font-semibold">Enquiry Recorded (Demo)</h3>
                </div>
                <p className="mt-2 text-sm text-[#1A1718]">
                  Thank you, <strong>{name}</strong>! Since this is a static demo website, please also
                  tap below to send your message directly to B U Salon on WhatsApp if needed.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${SALON_DATA.contact.whatsappNumber}?text=${encodeURIComponent(
                      `Hi B U Salon, I'm ${name} (${phone}). ${message}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" /> Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="rounded-full border border-[#E4DBD0] px-5 py-2.5 text-xs font-semibold text-[#6B625D]"
                  >
                    Reset Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Reddy"
                    className="mt-1.5 w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2]/50 px-4 py-3 text-sm outline-none focus:border-[#C43663]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2]/50 px-4 py-3 text-sm outline-none focus:border-[#C43663]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B625D]">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the service or date you have in mind..."
                    className="mt-1.5 w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2]/50 px-4 py-3 text-sm outline-none focus:border-[#C43663]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#171415] px-7 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#C43663]"
                >
                  <Send className="h-4 w-4" /> Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
