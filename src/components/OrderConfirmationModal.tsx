import React from 'react';
import { CheckCircle2, ShieldCheck, Truck, MessageCircle, X } from 'lucide-react';

interface OrderConfirmationModalProps {
  order: any | null;
  onClose: () => void;
  onOpenWhatsApp: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  order,
  onClose,
  onOpenWhatsApp
}) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#FCFAF5] border border-[#CBD6C1] rounded-3xl shadow-2xl p-6 sm:p-8 text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full text-[#5C6E63] hover:text-[#174C3A] hover:bg-[#CBD6C1]/30"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 rounded-full bg-[#EEF3EA] border border-[#CBD6C1] text-[#174C3A] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-10 h-10 text-[#174C3A]" />
        </div>

        <span className="text-xs uppercase tracking-widest text-[#5C6E63] font-semibold">
          Order Confirmed · Sidhi Enterprises
        </span>
        <h3 className="font-serif text-3xl text-[#174C3A] font-medium mt-1 mb-2">
          Thank You for Your Trust
        </h3>
        <p className="text-xs sm:text-sm text-[#29362E]/80 max-w-sm mx-auto mb-6">
          Your order has been registered under reference <strong className="text-[#174C3A]">{order.orderId}</strong>. We are preparing your fresh botanical batch for priority dispatch.
        </p>

        {/* Receipt Details Box */}
        <div className="p-4 bg-[#FAF8F2] border border-[#CBD6C1] rounded-2xl text-left text-xs space-y-2 mb-6">
          <div className="flex justify-between text-[#5C6E63]">
            <span>Order Reference:</span>
            <span className="font-semibold text-[#174C3A] tabular-nums">{order.orderId}</span>
          </div>
          <div className="flex justify-between text-[#5C6E63]">
            <span>Recipient:</span>
            <span className="text-[#29362E]">{order.customer?.fullName} ({order.customer?.phone})</span>
          </div>
          <div className="flex justify-between text-[#5C6E63]">
            <span>Delivery Destination:</span>
            <span className="text-[#29362E]">{order.customer?.city}, {order.customer?.pincode}</span>
          </div>
          <div className="flex justify-between text-[#5C6E63]">
            <span>Payment Mode:</span>
            <span className="font-semibold uppercase text-[#174C3A]">
              {order.paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Instant UPI'}
            </span>
          </div>
          <div className="flex justify-between text-[#5C6E63]">
            <span>Estimated Arrival:</span>
            <span className="font-semibold text-[#174C3A]">{order.estimatedDelivery}</span>
          </div>
          <div className="pt-2 border-t border-[#CBD6C1]/60 flex justify-between text-sm font-semibold text-[#174C3A]">
            <span>Total Payable:</span>
            <span className="font-serif text-base tabular-nums">₹{order.total?.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="p-3 bg-[#EEF3EA] border border-[#CBD6C1] rounded-xl text-xs text-[#174C3A] flex items-center justify-center gap-2 mb-6">
          <Truck className="w-4 h-4 text-[#174C3A]" />
          <span>Dispatched in plain, discreet brown tamper-evident packaging</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              onClose();
              onOpenWhatsApp();
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#EEF3EA] border border-[#CBD6C1] text-[#174C3A] rounded-xl text-xs font-semibold hover:bg-[#CBD6C1]/50 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#174C3A]" />
            <span>Track on WhatsApp</span>
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-5 py-3 bg-[#174C3A] text-[#F7F5EC] rounded-xl text-xs font-semibold hover:bg-[#0F3528] transition-colors"
          >
            Return to Store
          </button>
        </div>
      </div>
    </div>
  );
};
