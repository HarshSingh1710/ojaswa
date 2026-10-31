import React from 'react';
import { Sun, Sunset, Moon, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface DailyRitualProps {
  onAddToCart: (product: Product) => void;
  wellnessKit: Product;
}

export const DailyRitual: React.FC<DailyRitualProps> = ({
  onAddToCart,
  wellnessKit
}) => {
  return (
    <section id="ritual" className="py-16 sm:py-24 bg-[#F7F5EC] border-b border-[#CBD6C1]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5C6E63] mb-3">
            <span>Dinacharya Protocol</span>
            <span aria-hidden="true" className="text-[#C6A65B]">·</span>
            <span>Ayurvedic Daily Harmony</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#174C3A] font-normal tracking-tight mb-4 [text-wrap:balance]">
            The 3-Step Daily Vitality Ritual
          </h2>
          <p className="text-base sm:text-lg text-[#29362E]/80 leading-relaxed">
            By aligning supplementation with your natural circadian dosha cycles, the OJASWA Tri-System ensures optimal metabolic assimilation and restorative cell regeneration.
          </p>
        </div>

        {/* 3 Steps in Chronological Order */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {/* Step 1: Morning */}
          <div className="p-8 bg-[#FCFAF5] border border-[#CBD6C1] rounded-3xl flex flex-col justify-between relative group hover:border-[#174C3A]/40 transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EEF3EA] border border-[#CBD6C1] text-[#174C3A] flex items-center justify-center mb-6">
                <Sun className="w-6 h-6 text-[#C6A65B]" />
              </div>

              <div className="flex items-center gap-2 text-xs text-[#5C6E63] uppercase tracking-wider mb-2 font-medium">
                <span>08:00 AM · Post-Breakfast</span>
              </div>

              <h3 className="font-serif text-2xl text-[#174C3A] font-medium mb-2">
                01. OJASWA Gold Capsules
              </h3>

              <p className="text-xs text-[#174C3A] font-semibold mb-3">
                Daily Stamina &amp; Adaptogenic Shield
              </p>

              <p className="text-sm text-[#29362E]/80 leading-relaxed">
                Take 1 capsule with lukewarm water or almond milk. The purified Himalayan Shilajit and KSM-66 Ashwagandha provide sustained, non-jittery energy, mental clarity, and protection against daylong physiological stress.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-[#CBD6C1]/60 text-xs text-[#5C6E63] flex items-center justify-between">
              <span>Carrier: Warm Water / Milk</span>
              <span className="font-medium text-[#174C3A]">Internal Vigor</span>
            </div>
          </div>

          {/* Step 2: Evening */}
          <div className="p-8 bg-[#FCFAF5] border border-[#CBD6C1] rounded-3xl flex flex-col justify-between relative group hover:border-[#174C3A]/40 transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EEF3EA] border border-[#CBD6C1] text-[#174C3A] flex items-center justify-center mb-6">
                <Sunset className="w-6 h-6 text-[#174C3A]" />
              </div>

              <div className="flex items-center gap-2 text-xs text-[#5C6E63] uppercase tracking-wider mb-2 font-medium">
                <span>07:00 PM · Evening Unwind</span>
              </div>

              <h3 className="font-serif text-2xl text-[#174C3A] font-medium mb-2">
                02. OJASWA XL Oil
              </h3>

              <p className="text-xs text-[#174C3A] font-semibold mb-3">
                Topical Invigoration &amp; Ease
              </p>

              <p className="text-sm text-[#29362E]/80 leading-relaxed">
                Warm 4–6 drops between your palms and gently massage in smooth circular motions. The 72-hour slow-cooked sesame oil and Bala root penetrate dermal layers to awaken micro-circulation and relieve muscular stiffness.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-[#CBD6C1]/60 text-xs text-[#5C6E63] flex items-center justify-between">
              <span>Application: Circular Massage</span>
              <span className="font-medium text-[#174C3A]">External Tonic</span>
            </div>
          </div>

          {/* Step 3: Night */}
          <div className="p-8 bg-[#FCFAF5] border border-[#CBD6C1] rounded-3xl flex flex-col justify-between relative group hover:border-[#174C3A]/40 transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EEF3EA] border border-[#CBD6C1] text-[#174C3A] flex items-center justify-center mb-6">
                <Moon className="w-6 h-6 text-[#174C3A]" />
              </div>

              <div className="flex items-center gap-2 text-xs text-[#5C6E63] uppercase tracking-wider mb-2 font-medium">
                <span>10:00 PM · 30m Before Rest</span>
              </div>

              <h3 className="font-serif text-2xl text-[#174C3A] font-medium mb-2">
                03. OJASWA Gold Powder
              </h3>

              <p className="text-xs text-[#174C3A] font-semibold mb-3">
                Nocturnal Rasayana &amp; Ojas Restoratives
              </p>

              <p className="text-sm text-[#29362E]/80 leading-relaxed">
                Stir 1 scoop into a glass of warm milk. Royal Kashmiri saffron, Gokshura, and Shatavari support deep non-REM restorative sleep, helping your bodily tissues synthesize and store vital Ojas overnight.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-[#CBD6C1]/60 text-xs text-[#5C6E63] flex items-center justify-between">
              <span>Carrier: Warm Milk &amp; Saffron</span>
              <span className="font-medium text-[#174C3A]">Nocturnal Repair</span>
            </div>
          </div>
        </div>

        {/* CTA Bar */}
        <div className="p-8 bg-[#FAF8F2] border border-[#CBD6C1] rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl text-[#174C3A] font-medium mb-1">
              Begin Your 30-Day Tri-System Wellness Journey
            </h3>
            <p className="text-xs sm:text-sm text-[#5C6E63]">
              All three formulations packaged together at an exclusive ₹1,500 saving.
            </p>
          </div>
          <button
            onClick={() => onAddToCart(wellnessKit)}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#174C3A] text-[#F7F5EC] rounded-xl text-xs font-semibold hover:bg-[#0F3528] active:scale-[0.98] transition-all shadow-md shrink-0"
          >
            <span>Add Tri-System Kit to Bag — ₹3,499</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
