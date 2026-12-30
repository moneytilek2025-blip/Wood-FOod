import React, { useState } from 'react';
import { Check, Instagram, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { RESTAURANT_CONTACT } from '../data/restaurantData';
import { isValidEmail } from '../utils/reservationValidation';
import { WoodFoodLogo } from './WoodEmblems';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <footer className="relative bg-[#070605] border-t border-[#C9A15B]/28 pt-16 pb-10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#C9A15B]/16">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="WOOD FOOD home"
            >
              <WoodFoodLogo />
            </a>
            <p className="mt-4 text-[14px] leading-[1.7] text-[#F1E8D8]/68 max-w-xs">
              More Than Food. It&apos;s an Experience. A contemporary luxury restaurant bringing
              European, American, and Asian cuisine together over open white oak.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={RESTAURANT_CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="WOOD FOOD on Instagram"
                className="w-9 h-9 rounded-full border border-[#C9A15B]/40 flex items-center justify-center text-[#F1E8D8]/80 hover:border-[#DFBD7C] hover:text-[#DFBD7C] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_CONTACT.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WOOD FOOD on WhatsApp"
                className="w-9 h-9 rounded-full border border-[#C9A15B]/40 flex items-center justify-center text-[#F1E8D8]/80 hover:border-[#DFBD7C] hover:text-[#DFBD7C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_CONTACT.telegram}
                target="_blank"
                rel="noreferrer"
                aria-label="WOOD FOOD on Telegram"
                className="w-9 h-9 rounded-full border border-[#C9A15B]/40 flex items-center justify-center text-[#F1E8D8]/80 hover:border-[#DFBD7C] hover:text-[#DFBD7C] transition-colors"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-semibold tracking-[0.2em] uppercase text-[#DFBD7C] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#F1E8D8]/70">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Menu', id: 'menu' },
                { label: 'About Us', id: 'about' },
                { label: 'Gallery', id: 'gallery' },
                { label: 'Special Offers', id: 'offers' },
                { label: 'Reservation', id: 'reservation' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="hover:text-[#DFBD7C] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-semibold tracking-[0.2em] uppercase text-[#DFBD7C] mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-[13.5px] text-[#F1E8D8]/72">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A15B] shrink-0 mt-0.5" />
                <span>{RESTAURANT_CONTACT.addressLine1}</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#C9A15B] shrink-0" />
                <span>{RESTAURANT_CONTACT.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C9A15B] shrink-0" />
                <span className="break-all">{RESTAURANT_CONTACT.email}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-semibold tracking-[0.2em] uppercase text-[#DFBD7C] mb-4">
              Newsletter
            </h3>
            <p className="text-[13.5px] leading-[1.6] text-[#F1E8D8]/68 mb-4">
              Subscribe for seasonal tasting menus and private dining invitations.
            </p>
            {status === 'subscribed' ? (
              <div className="flex items-center gap-2 px-4 py-3 border border-[#C9A15B]/45 bg-[#C9A15B]/10 text-[13px] text-[#DFBD7C]">
                <Check className="w-4 h-4 shrink-0" />
                <span>Subscribed (demo preview).</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="Your email address"
                  aria-label="Newsletter email address"
                  className="w-full bg-[#100E0C] border border-[#C9A15B]/30 px-3.5 py-2.5 text-[13.5px] text-[#FFFFFF] placeholder:text-[#F1E8D8]/35 focus:outline-none focus:border-[#DFBD7C]"
                />
                {status === 'error' && (
                  <p role="alert" className="text-[12px] text-[#F09A7B]">
                    Please enter a valid email address.
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full btn-gold-primary py-2.5 text-[11.5px] font-bold tracking-[0.16em] uppercase cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] tracking-[0.12em] uppercase text-[#F1E8D8]/50">
          <p>© 2026 WOOD FOOD. ALL RIGHTS RESERVED.</p>
          <p>More Than Food. It&apos;s an Experience.</p>
        </div>
      </div>
    </footer>
  );
}
