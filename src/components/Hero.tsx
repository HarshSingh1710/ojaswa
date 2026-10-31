import React from 'react';
import { ShieldCheck, Sparkles, Check, ArrowRight, Truck, Award } from 'lucide-react';
import { Product } from '../types';

interface HeroProps {
  wellnessKit: Product;
  onAddToCart: (product: Product) => void;
  onOpenAdvisor: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  wellnessKit,
  onAddToCart,
  onOpenAdvisor,
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 border-b border-[#CBD6C1]/50">
      {/* Subtle organic watermark/accent blur */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -top-40 right-[-10%] w-[600px] h-[600px] rounded-full bg-[#CBD6C1]/20 blur-3xl -z-10" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Balanced Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Editorial Copy & Purchase Module */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Unboxed Metadata Header */}
            <div className="flex items-center gap-2 text-xs text-[#5C6E63] font-medium tracking-wider uppercase mb-4">
              <span className="text-[#174C3A] font-semibold">Sidhi Enterprises</span>
              <span aria-hidden="true" className="text-[#C6A65B]">·</span>
              <span>OJASWA Ayurvedic Line</span>
              <span aria-hidden="true">·</span>
              <span>100% Herbal Purity</span>
            </div>

            {/* Display Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.12] text-[#174C3A] font-normal tracking-tight mb-6 [text-wrap:balance]">
              Restoring Inner Vitality &amp; Enduring Strength Through Pure Botanicals.
            </h1>

            {/* Body Description */}
            <p className="text-base sm:text-lg text-[#29362E]/85 leading-relaxed mb-8 max-w-xl">
              Formulated under the rigorous quality standards of <strong className="font-semibold text-[#174C3A]">Sidhi Enterprises</strong>, OJASWA unites three harmonized remedies—<span className="font-medium text-[#174C3A]">OJASWA XL Oil</span>, <span className="font-medium text-[#174C3A]">Gold Capsules</span>, and <span className="font-medium text-[#174C3A]">Gold Powder</span>—into a singular, potent Ayurvedic Tri-System for daylong stamina and deep nocturnal recovery.
            </p>

            {/* Proof & Feature Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-sm text-[#29362E]">
              <div className="flex items-center gap-2.5">
                <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[#174C3A]/10 text-[#174C3A] flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                <span>Swarna Bhasma &amp; Himalayan Shilajit</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[#174C3A]/10 text-[#174C3A] flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                <span>72-Hr Slow Herb-Infused XL Massage Oil</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[#174C3A]/10 text-[#174C3A] flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                <span>Non-Hormonal &amp; Steroid-Free Certified</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[#174C3A]/10 text-[#174C3A] flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                <span>Third-Party ICP-MS Lab Tested</span>
              </div>
            </div>

            {/* Contiguous Price & Purchase CTA Block */}
            <div className="p-6 bg-[#FCFAF5] border border-[#CBD6C1] rounded-2xl shadow-sm mb-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#5C6E63] font-medium block">
                    Special Introductory Price · Tri-System Kit
                  </span>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#174C3A] tabular-nums">
                      ₹3,499
                    </span>
                    <span className="text-sm line-through text-[#5C6E63]/70 tabular-nums">
                      MRP ₹4,999
                    </span>
                    <span className="text-xs font-semibold text-[#174C3A] bg-[#CBD6C1]/40 px-2 py-0.5 rounded">
                      Save ₹1,500 (30% Off)
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#5C6E63]">Includes Pan-India Free Delivery</span>
                  <span className="block text-[11px] font-medium text-[#174C3A]">In Stock · Dispatch in 24h</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onAddToCart(wellnessKit)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#174C3A] text-[#F7F5EC] rounded-xl font-medium text-sm hover:bg-[#0F3528] active:scale-[0.99] transition-all shadow-md group"
                >
                  <span>Order Complete Wellness Kit</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#wellness-kit"
                  className="inline-flex items-center justify-center px-5 py-3.5 bg-transparent border border-[#174C3A]/30 text-[#174C3A] rounded-xl font-medium text-sm hover:bg-[#174C3A]/5 transition-colors"
                >
                  Explore The 3 Formulations
                </a>
              </div>
            </div>

            {/* AI Advisor Prompt Link */}
            <p className="text-xs text-[#5C6E63] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C6A65B]" />
              <span>Unsure which formulation fits your lifestyle?</span>
              <button 
                onClick={onOpenAdvisor}
                className="text-[#174C3A] underline underline-offset-2 font-medium hover:text-[#0F3528]"
              >
                Consult the AI Ayurvedic Guide
              </button>
            </p>
          </div>

          {/* Right Column: Coordinated Wellness Kit Photography */}
          <div className="lg:col-span-6">
            <div className="relative group rounded-3xl overflow-hidden border border-[#CBD6C1] shadow-xl bg-[#FCFAF5] p-3 sm:p-4">
              {/* Product Photography Container */}
              <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-[#FAF8F2]">
                <img 
                  src={wellnessKit.image} 
                  alt="OJASWA Complete Wellness Kit by Sidhi Enterprises" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle Botanical Corner Mark */}
                <div className="absolute top-4 left-4 bg-[#FCFAF5]/95 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-[#CBD6C1]/60 text-xs text-[#174C3A] font-medium">
                  Complete Tri-System
                </div>

                <div className="absolute bottom-4 right-4 bg-[#174C3A]/90 backdrop-blur-sm text-[#F7F5EC] px-3.5 py-1.5 rounded-lg text-xs font-serif font-medium tracking-wider">
                  Oil · Capsules · Powder
                </div>
              </div>

              {/* Sub-strip detailing the 3 coordinated items */}
              <div className="grid grid-cols-3 divide-x divide-[#CBD6C1]/70 mt-3 pt-3 text-center text-xs">
                <div className="px-2">
                  <span className="block font-medium text-[#174C3A]">OJASWA XL Oil</span>
                  <span className="text-[11px] text-[#5C6E63]">30ml/100ml Topical</span>
                </div>
                <div className="px-2">
                  <span className="block font-medium text-[#174C3A]">Gold Capsules</span>
                  <span className="text-[11px] text-[#5C6E63]">60 Pure Veg Caps</span>
                </div>
                <div className="px-2">
                  <span className="block font-medium text-[#174C3A]">Gold Powder</span>
                  <span className="text-[11px] text-[#5C6E63]">100g Night Rasayana</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Proof & Trust Strip Below Hero Split */}
        <div className="mt-14 pt-10 border-t border-[#CBD6C1]/60 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#EEF3EA] text-[#174C3A] flex items-center justify-center shrink-0 border border-[#CBD6C1]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#174C3A]">AYUSH &amp; GMP Facility</h4>
              <p className="text-xs text-[#5C6E63] mt-0.5">Strict Schedule T Ayurvedic pharmacopoeial standards</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#EEF3EA] text-[#174C3A] flex items-center justify-center shrink-0 border border-[#CBD6C1]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#174C3A]">Heavy Metal Cleared</h4>
              <p className="text-xs text-[#5C6E63] mt-0.5">Zero mercury, lead, or toxic adulterants via ICP-MS</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#EEF3EA] text-[#174C3A] flex items-center justify-center shrink-0 border border-[#CBD6C1]">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#174C3A]">Discreet Packaging</h4>
              <p className="text-xs text-[#5C6E63] mt-0.5">Plain, confidential boxing with nationwide express transit</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#EEF3EA] text-[#174C3A] flex items-center justify-center shrink-0 border border-[#CBD6C1]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#174C3A]">Sidhi Enterprises Trust</h4>
              <p className="text-xs text-[#5C6E63] mt-0.5">Verified authenticity QR &amp; batch registration</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
