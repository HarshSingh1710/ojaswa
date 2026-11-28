import React from 'react';
import { BOTANICAL_INGREDIENTS } from '../data/products';
import { Check, ShieldCheck, MapPin } from 'lucide-react';
import botanicalHerbsImage from '../assets/images/botanical_herbs_ingredients_1793008091385.jpg';

export const BotanicalTransparency: React.FC = () => {
  return (
    <section id="botanicals" className="py-16 sm:py-24 bg-[#FCFAF5] border-b border-[#CBD6C1]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5C6E63] mb-3">
            <span>Botanical Purity &amp; Provenance</span>
            <span aria-hidden="true" className="text-[#C6A65B]">·</span>
            <span>Uncompromised Sourcing</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#174C3A] font-normal tracking-tight mb-4 [text-wrap:balance]">
            Ancient Herbs, Documented Origins
          </h2>
          <p className="text-base sm:text-lg text-[#29362E]/80 leading-relaxed">
            Every plant, mineral, and resin utilized across OJASWA formulations is wild-harvested at peak potency or ethically cultivated by regional generational farmers across India.
          </p>
        </div>

        {/* Hero Ingredient Flatlay Banner */}
        <div className="mb-14 rounded-3xl overflow-hidden border border-[#CBD6C1] shadow-md relative bg-[#FAF8F2]">
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full relative">
            <img 
              src={botanicalHerbsImage}
              alt="Raw Ayurvedic ingredients: Ashwagandha, Himalayan Shilajit, Kashmiri Kesar, Gokshura" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#174C3A]/90 via-[#174C3A]/30 to-transparent flex flex-col justify-end p-6 sm:p-10">
              <span className="text-xs uppercase tracking-widest text-[#DEC88E] font-semibold mb-2">
                Pure Dhatu Poshana · Unadulterated
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#F7F5EC] max-w-2xl font-normal leading-tight">
                Authentic Shilajit, KSM-66, and Kashmiri Saffron at Clinically Meaningful Doses.
              </h3>
            </div>
          </div>
        </div>

        {/* 4 Herb Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BOTANICAL_INGREDIENTS.map((item, idx) => (
            <div 
              key={idx}
              className="p-6 bg-[#FAF8F2] border border-[#CBD6C1] rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#174C3A] font-medium mb-3">
                  <MapPin className="w-3.5 h-3.5 text-[#C6A65B]" />
                  <span>{item.origin}</span>
                </div>

                <h4 className="font-serif text-xl text-[#174C3A] font-semibold mb-1">
                  {item.name}
                </h4>

                <p className="text-xs italic text-[#5C6E63] mb-4">
                  {item.sanskrit} · {item.property}
                </p>

                <p className="text-xs text-[#29362E]/80 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#CBD6C1]/60 flex items-center justify-between text-[11px] text-[#5C6E63]">
                <span>Classical Extraction</span>
                <span className="font-medium text-[#174C3A]">Zero Solvents</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quality Standard Bar */}
        <div className="mt-12 p-6 bg-[#EEF3EA] border border-[#CBD6C1] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#174C3A] text-[#F7F5EC] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#174C3A]">Sidhi Enterprises Purity Guarantee</h4>
              <p className="text-xs text-[#5C6E63]">Strict zero-tolerance policy against synthetic stimulants, heavy metals, or adulterants.</p>
            </div>
          </div>
          <div className="text-xs text-[#174C3A] font-medium tracking-wide border-t sm:border-t-0 sm:border-l border-[#CBD6C1] pt-3 sm:pt-0 sm:pl-6">
            Schedule T Ayurvedic Pharmacopoeia Compliant
          </div>
        </div>
      </div>
    </section>
  );
};
