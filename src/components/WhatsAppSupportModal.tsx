import React, { useState } from 'react';
import { MessageCircle, X, ShieldCheck, Clock, Phone, Send, Check } from 'lucide-react';

interface WhatsAppSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WhatsAppSupportModal: React.FC<WhatsAppSupportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [inquiryType, setInquiryType] = useState('Wellness Kit Consultation');
  const [callbackRequested, setCallbackRequested] = useState(false);

  if (!isOpen) return null;

  const handleDirectWhatsApp = () => {
    const encodedText = encodeURIComponent(
      `Namaste Sidhi Enterprises, I am inquiring about OJASWA botanical remedies (${inquiryType}). Please guide me.`
    );
    // WhatsApp direct deep link
    window.open(`https://wa.me/917206444244?text=${encodedText}`, '_blank');
  };

  const handleRequestCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim()) return;
    setCallbackRequested(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-md bg-[#FCFAF5] border border-[#CBD6C1] rounded-3xl shadow-2xl p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full text-[#5C6E63] hover:text-[#174C3A] hover:bg-[#CBD6C1]/30"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-[#EEF3EA] border border-[#CBD6C1] flex items-center justify-center text-[#174C3A]">
            <MessageCircle className="w-6 h-6 text-[#174C3A]" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#5C6E63] font-bold block">
              Sidhi Enterprises Patron Care
            </span>
            <h3 className="font-serif text-2xl text-[#174C3A] font-medium leading-tight">
              WhatsApp Wellness Desk
            </h3>
          </div>
        </div>

        <p className="text-xs text-[#29362E]/80 mb-6 leading-relaxed">
          Connect immediately with a verified Ayurvedic counselor at Sidhi Enterprises for confidential product guidance, order tracking, or dosage instructions.
        </p>

        {/* Live Support Hours */}
        <div className="p-3.5 bg-[#FAF8F2] border border-[#CBD6C1] rounded-2xl space-y-2 text-xs mb-6">
          <div className="flex items-center gap-2 text-[#174C3A]">
            <Clock className="w-3.5 h-3.5 text-[#C6A65B]" />
            <span className="font-medium">Direct Chat Hours: Mon – Sat, 9:00 AM – 7:00 PM IST</span>
          </div>
          <div className="flex items-center gap-2 text-[#5C6E63]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#174C3A]" />
            <span>100% Confidential &amp; Discreet Support</span>
          </div>
        </div>

        {/* Quick Inquiry Options */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-medium text-[#174C3A] mb-1.5">
              Select Your Inquiry Topic
            </label>
            <select
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value)}
              className="w-full px-3 py-2 bg-[#FAF8F2] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] focus:outline-none focus:border-[#174C3A]"
            >
              <option value="Wellness Kit Consultation">Complete Wellness Kit Consultation</option>
              <option value="OJASWA XL Oil Ritual">OJASWA XL Oil Usage &amp; Ritual</option>
              <option value="Gold Capsules & Shilajit">Gold Capsules Ingredients &amp; Shilajit</option>
              <option value="Order Tracking & Discreet COD">Order Tracking &amp; Discreet COD</option>
            </select>
          </div>

          {/* Primary Action Button: Direct WhatsApp Link */}
          <button
            onClick={handleDirectWhatsApp}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#174C3A] text-[#F7F5EC] rounded-xl text-xs font-semibold hover:bg-[#0F3528] active:scale-[0.98] transition-all shadow-md"
          >
            <MessageCircle className="w-4 h-4 text-[#DEC88E]" />
            <span>Open Official WhatsApp Chat (+91 7206444244)</span>
          </button>
        </div>

        {/* Alternative: Request a Callback */}
        <div className="pt-4 border-t border-[#CBD6C1]/60">
          <span className="block text-xs font-semibold text-[#174C3A] mb-2">
            Prefer a direct phone callback?
          </span>

          {callbackRequested ? (
            <div className="p-3 bg-[#EEF3EA] border border-[#CBD6C1] rounded-xl text-xs text-[#174C3A] flex items-center gap-2">
              <Check className="w-4 h-4 text-[#174C3A] shrink-0" />
              <span>Callback request logged. An advisor will contact you within 2 hours.</span>
            </div>
          ) : (
            <form onSubmit={handleRequestCallback} className="flex gap-2">
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 10-digit mobile number"
                maxLength={10}
                required
                className="flex-1 px-3 py-2 bg-[#FAF8F2] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] focus:outline-none focus:border-[#174C3A]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#FAF8F2] border border-[#CBD6C1] text-[#174C3A] hover:bg-[#EEF3EA] rounded-xl text-xs font-semibold transition-colors shrink-0"
              >
                Request Call
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
