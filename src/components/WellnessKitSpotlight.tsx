import React, { useState } from 'react';
import { Product } from '../types';
import { Check, ShieldCheck, Plus, Minus, ShoppingBag, Info, Sparkles } from 'lucide-react';

interface WellnessKitSpotlightProps {
  kit: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
}

export const WellnessKitSpotlight: React.FC<WellnessKitSpotlightProps> = ({
  kit,
  onAddToCart,
  onSelectProduct
}) => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'synergy' | 'packaging' | 'certification'>('synergy');

  const handleDecrease = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  const handleIncrease = () => setQuantity(prev => prev + 1);

  return (
    <section id="wellness-kit" className="py-16 sm:py-24 bg-[#FAF8F2] border-b border-[#CBD6C1]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5C6E63] mb-3">
            <span>The Unified System</span>
            <span aria-hidden="true" className="text-[#C6A65B]">·</span>
            <span>Tri-Phase Rasayana</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#174C3A] font-normal tracking-tight mb-4 [text-wrap:balance]">
            The OJASWA Complete Wellness Kit
          </h2>
          <p className="text-base sm:text-lg text-[#29362E]/80 leading-relaxed">
            Authentic Ayurvedic vitality cannot be achieved through a single quick fix. Our master formulators at Sidhi Enterprises developed a unified 3-part protocol that works in chronological harmony with your biological rhythms.
          </p>
        </div>

        {/* Big Showcase Card */}
        <div className="bg-[#FCFAF5] border border-[#CBD6C1] rounded-3xl p-6 sm:p-10 shadow-sm mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Visual Photography Column */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-[#FAF8F2] border border-[#CBD6C1]/70">
                <img 
                  src={kit.image} 
                  alt="OJASWA Complete Wellness Kit: Oil, Capsules, and Powder" 
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-[#174C3A] text-[#F7F5EC] text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm">
                  Full 30-Day Regimen
                </div>
              </div>

              {/* Aesthetic Packaging Guarantee Note */}
              <div className="p-4 bg-[#EEF3EA]/70 border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-[#C6A65B] shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold text-[#174C3A]">Eco-Botanical Packaging Design:</strong>
                  <p className="text-[#5C6E63] mt-0.5">
                    Housed in warm ivory vessels accented with deep forest green calligraphy and tasteful gold hot-stamping. Engineered to protect delicate plant bio-actives from UV light degradation.
                  </p>
                </div>
              </div>
            </div>

            {/* Information & Synergy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                {/* Unboxed Metadata with Sidhi Enterprises Brand Mark */}
                <div className="flex items-center gap-2 mb-2">
                  <img 
                    src="/public/assets/aistudio/sidhi_48fff809.png" 
                    alt="Sidhi Enterprises" 
                    className="h-7 w-auto object-contain"
                  />
                  <div className="flex items-center gap-1.5 text-xs text-[#5C6E63] font-semibold tracking-wide uppercase">
                    <span>Sidhi Enterprises Master Formulation</span>
                    <span aria-hidden="true">·</span>
                    <span>Tri-System</span>
                  </div>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#174C3A] font-medium mb-3">
                  All Three Coordinated Formulations in One Regimen
                </h3>

                <p className="text-sm sm:text-base text-[#29362E]/85 leading-relaxed mb-6">
                  {kit.fullDescription}
                </p>

                {/* The 3 Coordinated Pillars */}
                <div className="space-y-3.5 mb-8">
                  <div className="p-3.5 bg-[#FAF8F2] border border-[#CBD6C1]/80 rounded-xl flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#174C3A] text-[#F7F5EC] text-xs font-bold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-sm font-semibold text-[#174C3A]">OJASWA XL Oil (100ml)</strong>
                        <span className="text-[11px] text-[#5C6E63]">· External Revitalisation</span>
                      </div>
                      <p className="text-xs text-[#5C6E63] mt-0.5">
                        72-hour slow herb-cooked sesame oil with Bala and Ashwagandha to tone muscles and stimulate local micro-circulation.
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 bg-[#FAF8F2] border border-[#CBD6C1]/80 rounded-xl flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#174C3A] text-[#F7F5EC] text-xs font-bold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-sm font-semibold text-[#174C3A]">OJASWA Gold Capsules (60 Caps)</strong>
                        <span className="text-[11px] text-[#5C6E63]">· Daytime Cellular Stamina</span>
                      </div>
                      <p className="text-xs text-[#5C6E63] mt-0.5">
                        Purified Himalayan Shilajit (50% fulvic acid), Swarna Bhasma, and KSM-66 Ashwagandha for non-jittery, sustained endurance.
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 bg-[#FAF8F2] border border-[#CBD6C1]/80 rounded-xl flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#174C3A] text-[#F7F5EC] text-xs font-bold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-sm font-semibold text-[#174C3A]">OJASWA Gold Powder (100g)</strong>
                        <span className="text-[11px] text-[#5C6E63]">· Nocturnal Rejuvenation</span>
                      </div>
                      <p className="text-xs text-[#5C6E63] mt-0.5">
                        Pure Kashmiri Saffron (Kesar), Gokshura, and Shatavari in warm milk before bedtime to synthesize deep Ojas reserves.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Purchase Strip */}
              <div className="pt-6 border-t border-[#CBD6C1]/70">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-xs text-[#5C6E63] block">Tri-System Bundle Price</span>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-serif text-3xl font-semibold text-[#174C3A] tabular-nums">
                        ₹{(kit.price * quantity).toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm line-through text-[#5C6E63] tabular-nums">
                        ₹{(kit.mrp * quantity).toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs font-medium text-[#174C3A] bg-[#CBD6C1]/40 px-2 py-0.5 rounded">
                        Save ₹{((kit.mrp - kit.price) * quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-3 bg-[#FAF8F2] border border-[#CBD6C1] rounded-xl p-1">
                    <button
                      onClick={handleDecrease}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#174C3A] hover:bg-[#CBD6C1]/40 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold text-[#174C3A] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      onClick={handleIncrease}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#174C3A] hover:bg-[#CBD6C1]/40 transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => onAddToCart(kit, quantity)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#174C3A] text-[#F7F5EC] rounded-xl font-medium text-sm hover:bg-[#0F3528] active:scale-[0.99] transition-all shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add Complete Kit to Bag</span>
                  </button>

                  <button
                    onClick={() => onSelectProduct(kit)}
                    className="inline-flex items-center justify-center px-4 py-3.5 bg-transparent border border-[#CBD6C1] text-[#174C3A] rounded-xl font-medium text-sm hover:bg-[#174C3A]/5 transition-colors"
                  >
                    <Info className="w-4 h-4 mr-1.5" />
                    <span>View Lab Certificate</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
