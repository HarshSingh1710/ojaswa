import React, { useState } from 'react';
import { TRUST_PILLARS, FREQUENT_QUESTIONS } from '../data/products';
import { ShieldCheck, Truck, Check, ChevronDown, ChevronUp, MapPin, Search } from 'lucide-react';

export const TrustQuality: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<{
    valid: boolean;
    city?: string;
    timeline?: string;
    cod: boolean;
  } | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(prev => (prev === index ? null : index));
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pincode.trim();
    if (!/^\d{6}$/.test(clean)) {
      setPincodeResult({
        valid: false,
        cod: false
      });
      return;
    }

    // Realistic pincode mapper for Indian metro zones and tiers
    let zone = 'National Express Zone';
    let days = '3–4 business days';
    const firstDigit = clean[0];
    if (firstDigit === '1' || firstDigit === '2') {
      zone = 'North Zone (Delhi NCR, Punjab, UP, Rajasthan)';
      days = '2–3 business days';
    } else if (firstDigit === '4') {
      zone = 'West Zone (Maharashtra, Gujarat, Goa)';
      days = '2–3 business days';
    } else if (firstDigit === '5' || firstDigit === '6') {
      zone = 'South Zone (Bengaluru, Chennai, Hyderabad, Kerala)';
      days = '2–4 business days';
    } else if (firstDigit === '7') {
      zone = 'East Zone (Kolkata, Odisha, WB)';
      days = '3–4 business days';
    }

    setPincodeResult({
      valid: true,
      city: zone,
      timeline: days,
      cod: true
    });
  };

  return (
    <section id="trust-quality" className="py-16 sm:py-24 bg-[#FCFAF5] border-b border-[#CBD6C1]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5C6E63] mb-3">
            <span>Corporate Integrity</span>
            <span aria-hidden="true" className="text-[#C6A65B]">·</span>
            <span>Sidhi Enterprises Standards</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#174C3A] font-normal tracking-tight mb-4 [text-wrap:balance]">
            Trust, Quality, and Classical Verification
          </h2>
          <p className="text-base sm:text-lg text-[#29362E]/80 leading-relaxed">
            In an industry fraught with false claims and hidden chemicals, Sidhi Enterprises anchors OJASWA in absolute analytical transparency.
          </p>
        </div>

        {/* Brand Banner Card displaying original uploaded combined mark */}
        <div className="mb-16 p-8 sm:p-12 bg-[#FAF8F2] border border-[#CBD6C1] rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex justify-center">
            <div className="max-w-xs p-4 bg-[#FCFAF5] border border-[#CBD6C1] rounded-2xl shadow-sm">
              <img 
                src="/public/assets/aistudio/58ef228f-7bc9-4d12-806a-6d79b816bce3_cfb710bf.png" 
                alt="Sidhi Enterprises and OJASWA Brand Seal" 
                className="w-full h-auto object-contain max-h-56"
              />
            </div>
          </div>
          <div className="md:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#174C3A] mb-2 block">
              The Enterprise Pledge
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#174C3A] font-medium mb-3">
              Formulated with Reverence, Packaged with Precision
            </h3>
            <p className="text-sm sm:text-base text-[#29362E]/85 leading-relaxed mb-6">
              Sidhi Enterprises was founded on three unshakable tenets: <strong>Trust, Quality, and Wellness</strong>. Every OJASWA formulation is batched in small runs to preserve the delicate aroma, potency, and active botanical constituents. No shortcuts, no compromises.
            </p>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-[#EEF3EA] border border-[#CBD6C1]/80 rounded-xl">
                <span className="font-semibold text-[#174C3A] block">Zero Steroids</span>
                <span className="text-[#5C6E63]">Independent ICP-MS tested</span>
              </div>
              <div className="p-3 bg-[#EEF3EA] border border-[#CBD6C1]/80 rounded-xl">
                <span className="font-semibold text-[#174C3A] block">Discrete Delivery</span>
                <span className="text-[#5C6E63]">Unbranded plain outer cartons</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {TRUST_PILLARS.map((pillar, idx) => (
            <div key={idx} className="p-6 bg-[#FCFAF5] border border-[#CBD6C1] rounded-2xl flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#174C3A]/10 text-[#174C3A] flex items-center justify-center font-serif font-bold text-sm mb-4">
                  0{idx + 1}
                </div>
                <h4 className="font-serif text-lg text-[#174C3A] font-medium mb-2">
                  {pillar.title}
                </h4>
                <p className="text-xs text-[#29362E]/80 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pincode Delivery Estimator Module */}
        <div className="mb-16 p-8 bg-[#EEF3EA]/70 border border-[#CBD6C1] rounded-3xl max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <span className="text-xs uppercase tracking-wider text-[#174C3A] font-semibold block mb-1">
              Pan-India Logistics Service
            </span>
            <h3 className="font-serif text-2xl text-[#174C3A]">
              Check Delivery Timeline to Your Pincode
            </h3>
            <p className="text-xs text-[#5C6E63] mt-1">
              Serving 19,000+ pin codes across India with complimentary express shipping and Cash on Delivery (COD).
            </p>
          </div>

          <form onSubmit={handleCheckPincode} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <MapPin className="w-4 h-4 text-[#5C6E63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 6-digit PIN code (e.g. 110001)"
                className="w-full pl-10 pr-4 py-3 bg-[#FCFAF5] border border-[#CBD6C1] rounded-xl text-sm text-[#29362E] focus:outline-none focus:border-[#174C3A]"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-[#174C3A] text-[#F7F5EC] rounded-xl text-xs font-semibold hover:bg-[#0F3528] transition-colors shrink-0 flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Verify PIN</span>
            </button>
          </form>

          {pincodeResult && (
            <div className="mt-4 p-4 bg-[#FCFAF5] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] animate-fade-in">
              {pincodeResult.valid ? (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[#174C3A] font-semibold">
                    <Check className="w-4 h-4" />
                    <span>Deliverable to {pincodeResult.city} ({pincode})</span>
                  </div>
                  <p className="text-[#5C6E63]">
                    Estimated Delivery: <strong>{pincodeResult.timeline}</strong> via BlueDart / Delhivery Air.
                  </p>
                  <p className="text-[#174C3A]">
                    ✓ Cash on Delivery (COD) and Online UPI available at this pincode.
                  </p>
                </div>
              ) : (
                <p className="text-rose-700 font-medium">
                  Please enter a valid 6-digit Indian postal PIN code.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Frequently Asked Questions */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#174C3A]">
              Frequently Addressed Inquiries
            </h3>
            <p className="text-xs sm:text-sm text-[#5C6E63] mt-1">
              Grounded, factual answers regarding formulation safety and usage.
            </p>
          </div>

          <div className="space-y-3">
            {FREQUENT_QUESTIONS.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-[#FCFAF5] border border-[#CBD6C1] rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F2] transition-colors"
                >
                  <span className="font-serif text-base sm:text-lg text-[#174C3A] font-medium">
                    {faq.question}
                  </span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-[#174C3A] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#5C6E63] shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#29362E]/80 leading-relaxed border-t border-[#CBD6C1]/40 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
