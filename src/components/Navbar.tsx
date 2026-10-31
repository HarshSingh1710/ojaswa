import React from 'react';
import { ShoppingBag, MessageCircle } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdvisor: () => void;
  onOpenWhatsApp: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenAdvisor,
  onOpenWhatsApp
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F5EC]/95 backdrop-blur-md border-b border-[#CBD6C1]/60 transition-all">
      {/* Editorial Announcement Bar */}
      <div className="bg-[#174C3A] text-[#F7F5EC] text-xs py-2 px-4 text-center tracking-wide font-medium flex items-center justify-center gap-3">
        <span>Sidhi Enterprises Authenticity Guarantee</span>
        <span aria-hidden="true" className="text-[#C6A65B]">·</span>
        <span>Complimentary Pan-India Express Delivery</span>
        <span aria-hidden="true" className="text-[#C6A65B]">·</span>
        <span className="hidden sm:inline">Cash on Delivery Available</span>
      </div>

      {/* Strict 3-Zone Top Bar Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a 
          href="#" 
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group text-left"
          aria-label="OJASWA by Sidhi Enterprises"
        >
          <img 
            src="/public/assets/aistudio/sidhi_48fff809.png" 
            alt="Sidhi Enterprises Emblem" 
            className="h-10 w-auto object-contain"
          />
          <div className="flex flex-col">
            <span className="font-serif text-2xl tracking-[0.08em] font-semibold text-[#174C3A] uppercase">
              OJASWA
            </span>
            <span className="text-[10px] tracking-[0.16em] uppercase text-[#5C6E63] font-medium">
              Sidhi Enterprises
            </span>
          </div>
        </a>

        {/* Zone 2: 4–5 Concise Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#29362E]/80">
          <a 
            href="#wellness-kit" 
            className="hover:text-[#174C3A] transition-colors whitespace-nowrap shrink-0"
          >
            Wellness Kit
          </a>
          <a 
            href="#formulations" 
            className="hover:text-[#174C3A] transition-colors whitespace-nowrap shrink-0"
          >
            Formulations
          </a>
          <a 
            href="#botanicals" 
            className="hover:text-[#174C3A] transition-colors whitespace-nowrap shrink-0"
          >
            Botanicals
          </a>
          <a 
            href="#ritual" 
            className="hover:text-[#174C3A] transition-colors whitespace-nowrap shrink-0"
          >
            Daily Ritual
          </a>
          <a 
            href="#trust-quality" 
            className="hover:text-[#174C3A] transition-colors whitespace-nowrap shrink-0"
          >
            Lab Quality
          </a>
        </nav>

        {/* Zone 3: Primary Action & Quick Tools */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenWhatsApp}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#174C3A] bg-[#EEF3EA] border border-[#CBD6C1] rounded-lg hover:bg-[#CBD6C1]/50 transition-colors whitespace-nowrap shrink-0"
            title="Chat on WhatsApp with Sidhi Enterprises"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#174C3A]" />
            <span>WhatsApp Care</span>
          </button>

          <button
            onClick={onOpenAdvisor}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#174C3A] bg-[#FAF8F2] border border-[#C6A65B]/60 rounded-lg hover:border-[#174C3A] transition-colors whitespace-nowrap shrink-0"
            title="Ask the AI Ayurvedic Advisor"
          >
            <span className="w-2 h-2 rounded-full bg-[#C6A65B]" />
            <span>Ayurveda Guide</span>
          </button>

          <button
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F7F5EC] bg-[#174C3A] rounded-lg hover:bg-[#0F3528] transition-colors shadow-sm whitespace-nowrap shrink-0 relative"
            aria-label={`View Cart, ${cartCount} items`}
          >
            <ShoppingBag className="w-4 h-4 text-[#F7F5EC]" />
            <span className="hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 text-[11px] font-bold text-[#174C3A] bg-[#DEC88E] rounded-full tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
