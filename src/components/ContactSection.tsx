import React, { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Send,
} from 'lucide-react';
import { RESTAURANT_CONTACT } from '../data/restaurantData';
import { SectionDivider } from './WoodEmblems';

export function ContactSection() {
  const [zoom, setZoom] = useState(1);
  const [showPinCard, setShowPinCard] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const full = `${RESTAURANT_CONTACT.addressLine1}, ${RESTAURANT_CONTACT.addressLine2}`;
    try {
      await navigator.clipboard.writeText(full);
    } catch {
      // Clipboard API may be restricted in headless contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="relative bg-wood-ambient py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal-up">
          <SectionDivider label="Visit Us" />
          <h2
            className="font-display font-semibold text-[#FFFFFF] mt-5 leading-[1.06]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
          >
            Contact &amp; Location
          </h2>
          <p className="mt-3 text-[14px] text-[#F1E8D8]/65">
            Sample contact details displayed for demonstration — ready to replace with your venue
            address.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-5 gold-frame bg-wood-panel p-7 sm:p-9 flex flex-col justify-between reveal-left">
            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full border border-[#C9A15B]/45 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#DFBD7C]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#C9A15B]">
                    Address
                  </h3>
                  <p className="mt-1.5 text-[15px] text-[#FFFFFF] leading-relaxed">
                    {RESTAURANT_CONTACT.addressLine1}
                    <br />
                    <span className="text-[#F1E8D8]/70">{RESTAURANT_CONTACT.addressLine2}</span>
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-[12px] text-[#DFBD7C] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full border border-[#C9A15B]/45 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#DFBD7C]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#C9A15B]">
                    Phone
                  </h3>
                  <p className="mt-1.5 text-[15px] text-[#FFFFFF] tabular-nums">
                    {RESTAURANT_CONTACT.phone}
                  </p>
                  <p className="text-[13px] text-[#F1E8D8]/60 mt-0.5">{RESTAURANT_CONTACT.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full border border-[#C9A15B]/45 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#DFBD7C]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#C9A15B]">
                    Opening Hours
                  </h3>
                  <p className="mt-1.5 text-[14.5px] text-[#F1E8D8]/85 tabular-nums">
                    {RESTAURANT_CONTACT.hoursWeekday}
                  </p>
                  <p className="text-[14.5px] text-[#F1E8D8]/85 tabular-nums mt-0.5">
                    {RESTAURANT_CONTACT.hoursWeekend}
                  </p>
                </div>
              </div>
            </div>

            {/* Social channels */}
            <div className="mt-9 pt-6 border-t border-[#C9A15B]/20 flex flex-wrap items-center gap-3">
              <a
                href={RESTAURANT_CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#C9A15B]/40 text-[12px] text-[#F1E8D8] hover:border-[#DFBD7C] hover:text-[#DFBD7C] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href={RESTAURANT_CONTACT.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#C9A15B]/40 text-[12px] text-[#F1E8D8] hover:border-[#DFBD7C] hover:text-[#DFBD7C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={RESTAURANT_CONTACT.telegram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#C9A15B]/40 text-[12px] text-[#F1E8D8] hover:border-[#DFBD7C] hover:text-[#DFBD7C] transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Telegram</span>
              </a>
            </div>
          </div>

          {/* Interactive architectural dark location map */}
          <div className="lg:col-span-7 gold-frame bg-[#0B0A08] relative min-h-[380px] overflow-hidden reveal-right">
            <div
              className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `scale(${zoom})` }}
            >
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full object-cover"
                aria-hidden="true"
              >
                <rect width="800" height="500" fill="#0D0B09" />
                {/* Subtle city blocks */}
                <g fill="#15120F" stroke="#282018" strokeWidth="1">
                  <rect x="40" y="30" width="160" height="100" />
                  <rect x="230" y="30" width="140" height="100" />
                  <rect x="400" y="30" width="180" height="100" />
                  <rect x="610" y="30" width="150" height="100" />
                  <rect x="40" y="160" width="160" height="130" />
                  <rect x="230" y="160" width="140" height="130" />
                  <rect x="400" y="160" width="180" height="130" fill="#1C150F" stroke="#C9A15B" strokeOpacity="0.28" />
                  <rect x="610" y="160" width="150" height="130" />
                  <rect x="40" y="320" width="210" height="140" />
                  <rect x="280" y="320" width="190" height="140" />
                  <rect x="500" y="320" width="260" height="140" />
                </g>
                {/* Arterial boulevards */}
                <path d="M0 145H800M0 305H800M215 0V500M385 0V500M595 0V500" stroke="#2C2217" strokeWidth="10" />
                <path d="M0 145H800M0 305H800M215 0V500M385 0V500M595 0V500" stroke="#C9A15B" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="6 8" />
                {/* Diagonal avenue */}
                <path d="M0 440L800 95" stroke="#251C14" strokeWidth="8" />
                <text
                  x="412"
                  y="124"
                  fill="#DFBD7C"
                  fillOpacity="0.62"
                  fontSize="10.5"
                  letterSpacing="2.2"
                >
                  HERITAGE TIMBER BLVD
                </text>
                <text
                  x="240"
                  y="282"
                  fill="#F1E8D8"
                  fillOpacity="0.46"
                  fontSize="10"
                  letterSpacing="2"
                >
                  CULINARY QUARTER
                </text>
              </svg>
            </div>

            {/* Interactive location pin */}
            <button
              type="button"
              onClick={() => setShowPinCard((prev) => !prev)}
              aria-label="Toggle WOOD FOOD location details on map"
              className="absolute left-[56%] top-[44%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center cursor-pointer group focus-visible:outline-none"
            >
              <span className="w-12 h-12 rounded-full bg-[#C9A15B]/20 border border-[#DFBD7C] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <MapPin className="w-6 h-6 text-[#DFBD7C] fill-[#C9A15B]/25" />
              </span>
              <span className="mt-1.5 px-2.5 py-0.5 bg-[#080807]/90 border border-[#C9A15B]/50 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#FFFFFF]">
                WOOD FOOD
              </span>
            </button>

            {/* Map Info Card */}
            {showPinCard && (
              <div className="absolute left-5 bottom-5 right-16 sm:right-auto sm:w-80 bg-[#080807]/94 backdrop-blur-md border border-[#C9A15B]/45 p-4 z-10">
                <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#C9A15B]">
                  Configurable Map Pin (Demo)
                </p>
                <p className="font-display text-xl text-[#FFFFFF] mt-1">WOOD FOOD Flagship</p>
                <p className="text-[13px] text-[#F1E8D8]/70 mt-1 leading-snug">
                  {RESTAURANT_CONTACT.addressLine1} · Valet parking available evenings.
                </p>
              </div>
            )}

            {/* Zoom Controls */}
            <div className="absolute right-4 bottom-4 flex flex-col gap-2 z-10">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
                aria-label="Zoom in map"
                className="w-9 h-9 bg-[#080807]/92 border border-[#C9A15B]/45 text-[#F1E8D8] hover:text-[#DFBD7C] hover:border-[#DFBD7C] flex items-center justify-center cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
                aria-label="Zoom out map"
                className="w-9 h-9 bg-[#080807]/92 border border-[#C9A15B]/45 text-[#F1E8D8] hover:text-[#DFBD7C] hover:border-[#DFBD7C] flex items-center justify-center cursor-pointer transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
