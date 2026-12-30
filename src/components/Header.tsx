import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { WoodFoodLogo } from './WoodEmblems';

interface HeaderProps {
  cartCount: number;
  cartBounce: boolean;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Menu', target: 'menu' },
  { label: 'About Us', target: 'about' },
  { label: 'Gallery', target: 'gallery' },
  { label: 'Special Offers', target: 'offers' },
  { label: 'Contact', target: 'contact' },
];

export function Header({ cartCount, cartBounce, onOpenCart, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleLinkClick = (event: React.MouseEvent, target: string) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080807]/90 backdrop-blur-md border-b border-[#C9A15B]/35 shadow-[0_12px_40px_rgba(0,0,0,0.6)] py-3'
          : 'bg-gradient-to-b from-[#080807]/90 via-[#080807]/55 to-transparent border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A15B] rounded-sm"
          aria-label="WOOD FOOD home"
        >
          <WoodFoodLogo />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => handleLinkClick(e, link.target)}
              className="group relative py-1 text-[13px] font-medium tracking-[0.06em] text-[#F1E8D8]/85 hover:text-[#DFBD7C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A15B]"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#C9A15B] scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className={`relative inline-flex items-center justify-center w-10 h-10 border border-[#C9A15B]/45 bg-[#12100E]/75 text-[#F1E8D8] hover:border-[#DFBD7C] hover:text-[#DFBD7C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A15B] ${
              cartBounce ? 'animate-cart-bounce' : ''
            }`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
            <span
              data-testid="header-cart-count"
              className="tabular-nums absolute -top-1.5 -right-1.5 min-w-[19px] h-[19px] px-1 rounded-full bg-[#C9A15B] text-[#080807] text-[10px] font-bold flex items-center justify-center leading-none"
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('reservation')}
            className="hidden sm:inline-flex items-center justify-center btn-gold-primary px-5 h-10 text-[11px] font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD7C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080807]"
          >
            Reserve a Table
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#C9A15B]/45 bg-[#12100E]/75 text-[#F1E8D8] hover:text-[#DFBD7C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A15B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-[#0B0A08]/98 backdrop-blur-lg border-t border-b border-[#C9A15B]/30 px-6 py-5 mt-3">
          <nav className="flex flex-col divide-y divide-[#C9A15B]/15" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => handleLinkClick(e, link.target)}
                className="py-3 text-[15px] font-medium tracking-[0.06em] text-[#F1E8D8] hover:text-[#C9A15B] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('reservation');
            }}
            className="mt-5 w-full btn-gold-primary py-3 text-[12px] font-bold tracking-[0.14em] uppercase cursor-pointer"
          >
            Reserve a Table
          </button>
        </div>
      </div>
    </header>
  );
}
