import React from 'react';
import { ShieldCheck, Award, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onOpenAdvisor: () => void;
  onOpenWhatsApp: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAdvisor,
  onOpenWhatsApp
}) => {
  return (
    <footer className="bg-[#FAF8F2] border-t border-[#CBD6C1] text-[#29362E] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#CBD6C1]/60">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/public/assets/aistudio/sidhi_48fff809.png" 
                alt="Sidhi Enterprises" 
                className="h-12 w-auto object-contain"
              />
              <div>
                <span className="font-serif text-2xl tracking-widest font-semibold text-[#174C3A] uppercase block">
                  OJASWA
                </span>
                <span className="text-xs tracking-wider text-[#5C6E63] font-medium uppercase">
                  A Flagship of Sidhi Enterprises
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#29362E]/80 leading-relaxed max-w-sm">
              Dedicated to authentic botanical wellness, uncompromised ingredient provenance, and time-honored Ayurvedic Rasayana alchemy. Crafted with pride in India.
            </p>

            <div className="flex items-center gap-4 text-xs text-[#5C6E63] pt-2">
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#C6A65B]" />
                <span>AYUSH Compliant</span>
              </div>
              <span aria-hidden="true">·</span>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#174C3A]" />
                <span>GMP Certified Facility</span>
              </div>
            </div>
          </div>

          {/* Formulations Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold text-[#174C3A] uppercase tracking-wider">
              Formulations
            </h4>
            <ul className="space-y-2 text-xs text-[#5C6E63]">
              <li>
                <a href="#wellness-kit" className="hover:text-[#174C3A] transition-colors">
                  Complete Wellness Kit
                </a>
              </li>
              <li>
                <a href="#formulations" className="hover:text-[#174C3A] transition-colors">
                  OJASWA XL Oil (100ml)
                </a>
              </li>
              <li>
                <a href="#formulations" className="hover:text-[#174C3A] transition-colors">
                  OJASWA Gold Capsules
                </a>
              </li>
              <li>
                <a href="#formulations" className="hover:text-[#174C3A] transition-colors">
                  OJASWA Gold Powder
                </a>
              </li>
              <li>
                <a href="#botanicals" className="hover:text-[#174C3A] transition-colors">
                  Herbal Sourcing Map
                </a>
              </li>
            </ul>
          </div>

          {/* Client Care & Verification */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold text-[#174C3A] uppercase tracking-wider">
              Verification &amp; Care
            </h4>
            <ul className="space-y-2 text-xs text-[#5C6E63]">
              <li>
                <a href="#trust-quality" className="hover:text-[#174C3A] transition-colors">
                  Lab Test Certificates
                </a>
              </li>
              <li>
                <a href="#trust-quality" className="hover:text-[#174C3A] transition-colors">
                  Check PIN Code Service
                </a>
              </li>
              <li>
                <button onClick={onOpenAdvisor} className="hover:text-[#174C3A] transition-colors text-left">
                  AI Ayurvedic Advisor
                </button>
              </li>
              <li>
                <button onClick={onOpenWhatsApp} className="hover:text-[#174C3A] transition-colors text-left">
                  WhatsApp Support Desk
                </button>
              </li>
              <li>
                <a href="#ritual" className="hover:text-[#174C3A] transition-colors">
                  Daily Usage Protocol
                </a>
              </li>
            </ul>
          </div>

          {/* Enterprise Contact & Registered Office */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold text-[#174C3A] uppercase tracking-wider">
              Sidhi Enterprises
            </h4>
            <div className="space-y-2 text-xs text-[#5C6E63]">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#174C3A] shrink-0 mt-0.5" />
                <span>Industrial Area Phase II, Okhla, New Delhi 110020, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#174C3A] shrink-0" />
                <span>+91 7206444244 (Toll-Free Mon–Sat)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#174C3A] shrink-0" />
                <span>care@sidhienterprises.com</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[11px] font-semibold text-[#174C3A] block">
                Discreet Delivery Promise:
              </span>
              <p className="text-[11px] text-[#5C6E63] mt-0.5">
                All products ship in unmarked, plain, tamper-evident cartons without product names printed on the exterior parcel.
              </p>
            </div>
          </div>
        </div>

        {/* Regulatory & Safety Disclaimer */}
        <div className="py-6 border-b border-[#CBD6C1]/60 text-[11px] text-[#5C6E63]/80 leading-relaxed text-center sm:text-left">
          <p>
            <strong>Statutory Ayurvedic Disclaimer:</strong> OJASWA formulations are traditional herbal dietary and topical supplements manufactured in strict accordance with the classical Ayurvedic formulary under AYUSH license guidelines. These statements have not been evaluated for prescription disease treatment. These products are not intended to diagnose, mitigate, treat, or cure chronic clinical illnesses. Individual results may vary based on personal Prakriti (constitution) and adherence to a wholesome lifestyle. Always consult a qualified Ayurvedic physician or medical practitioner before initiating any supplement regimen.
          </p>
        </div>

        {/* Copyright & Sub-links */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C6E63]">
          <div>
            © {new Date().getFullYear()} Sidhi Enterprises. All Rights Reserved. OJASWA™ is a registered trademark.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-[#174C3A] cursor-pointer">Privacy Policy</span>
            <span aria-hidden="true">·</span>
            <span className="hover:text-[#174C3A] cursor-pointer">Terms of Service</span>
            <span aria-hidden="true">·</span>
            <span className="hover:text-[#174C3A] cursor-pointer">Shipping &amp; COD Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
