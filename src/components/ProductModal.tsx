import React, { useState } from 'react';
import { Product } from '../types';
import { X, Check, ShieldCheck, ShoppingBag, Plus, Minus, FileText } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleDecrease = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  const handleIncrease = () => setQuantity(prev => prev + 1);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-[#FCFAF5] border border-[#CBD6C1] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-title"
      >
        {/* Modal Header Bar */}
        <div className="px-6 py-4 border-b border-[#CBD6C1]/60 flex items-center justify-between bg-[#F7F5EC]">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5C6E63] font-medium">
            <span>Sidhi Enterprises Apothecary</span>
            <span aria-hidden="true">·</span>
            <span>{product.category}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#5C6E63] hover:text-[#174C3A] hover:bg-[#CBD6C1]/30 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Product Image */}
            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#CBD6C1] bg-[#FAF8F2]">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="mt-3 p-3 bg-[#EEF3EA] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#174C3A] shrink-0" />
                <span>100% Genuine Sidhi Enterprises formulation</span>
              </div>
            </div>

            {/* Product Details */}
            <div className="md:col-span-7">
              <div className="flex items-center gap-2 mb-2">
                <img 
                  src="/public/assets/aistudio/sidhi_48fff809.png" 
                  alt="Sidhi Enterprises" 
                  className="h-8 w-auto object-contain"
                />
                <span className="text-xs uppercase tracking-widest text-[#5C6E63] font-semibold">
                  Sidhi Enterprises Certified Formulation
                </span>
              </div>

              <h3 id="modal-product-title" className="font-serif text-3xl text-[#174C3A] font-medium mb-1">
                {product.name}
              </h3>
              <p className="text-xs text-[#5C6E63] font-medium tracking-wide uppercase mb-4">
                {product.subtitle} · {product.size}
              </p>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-serif text-3xl font-semibold text-[#174C3A] tabular-nums">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="text-sm line-through text-[#5C6E63] tabular-nums">
                  MRP ₹{product.mrp.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-semibold text-[#174C3A] bg-[#CBD6C1]/40 px-2 py-0.5 rounded">
                  Save ₹{(product.mrp - product.price).toLocaleString('en-IN')}
                </span>
              </div>

              <p className="text-sm text-[#29362E]/85 leading-relaxed mb-6">
                {product.fullDescription}
              </p>

              {/* Benefits list */}
              <div className="space-y-2 mb-6">
                <h4 className="text-xs font-semibold text-[#174C3A] uppercase tracking-wider">
                  Verified Botanical Actions
                </h4>
                {product.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#29362E]">
                    <Check className="w-3.5 h-3.5 text-[#174C3A] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Key Ingredients Breakdown */}
          <div className="pt-6 border-t border-[#CBD6C1]/60">
            <h4 className="font-serif text-xl text-[#174C3A] mb-4">
              Herbal Composition &amp; Pharmacological Role
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {product.keyIngredients.map((ing, idx) => (
                <div key={idx} className="p-3 bg-[#FAF8F2] border border-[#CBD6C1]/70 rounded-xl">
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-xs font-semibold text-[#174C3A]">{ing.name}</span>
                    {ing.sanskritName && (
                      <span className="text-[11px] italic text-[#5C6E63]">{ing.sanskritName}</span>
                    )}
                  </div>
                  <p className="text-xs text-[#5C6E63]">{ing.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How to Use / Ritual */}
          <div className="pt-6 border-t border-[#CBD6C1]/60">
            <h4 className="font-serif text-xl text-[#174C3A] mb-4">
              Daily Usage Ritual
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {product.howToUse.map((step, idx) => (
                <div key={idx} className="p-4 bg-[#FAF8F2] border border-[#CBD6C1]/70 rounded-xl">
                  <span className="text-xs font-bold text-[#174C3A] block mb-1">
                    Step 0{idx + 1}: {step.step}
                  </span>
                  <p className="text-xs text-[#5C6E63] leading-relaxed">
                    {step.instruction}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Third-Party Lab Verification Card */}
          <div className="pt-6 border-t border-[#CBD6C1]/60">
            <div className="p-4 bg-[#EEF3EA] border border-[#CBD6C1] rounded-2xl">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-4 h-4 text-[#174C3A]" />
                <h4 className="text-xs font-bold text-[#174C3A] uppercase tracking-wider">
                  Third-Party Lab Quality Certificate
                </h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-[11px] text-[#5C6E63] block">Batch Number</span>
                  <span className="font-medium text-[#174C3A]">{product.labCert.batchNo}</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#5C6E63] block">Heavy Metals</span>
                  <span className="font-medium text-[#174C3A]">{product.labCert.heavyMetals}</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#5C6E63] block">Microbial Safety</span>
                  <span className="font-medium text-[#174C3A]">{product.labCert.microbialPurity}</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#5C6E63] block">AYUSH License</span>
                  <span className="font-medium text-[#174C3A]">{product.labCert.ayushRef}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Bottom Sticky Action Bar */}
        <div className="p-4 sm:p-6 bg-[#F7F5EC] border-t border-[#CBD6C1] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#5C6E63]">Qty:</span>
            <div className="flex items-center gap-2 bg-[#FCFAF5] border border-[#CBD6C1] rounded-xl p-1">
              <button
                onClick={handleDecrease}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#174C3A] hover:bg-[#CBD6C1]/30 transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-6 text-center text-xs font-semibold text-[#174C3A] tabular-nums">
                {quantity}
              </span>
              <button
                onClick={handleIncrease}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#174C3A] hover:bg-[#CBD6C1]/30 transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
            <span className="font-serif text-2xl font-semibold text-[#174C3A] ml-2 tabular-nums">
              ₹{(product.price * quantity).toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-medium text-[#5C6E63] hover:text-[#174C3A] transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                onAddToCart(product, quantity);
                onClose();
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#174C3A] text-[#F7F5EC] rounded-xl text-xs font-semibold hover:bg-[#0F3528] active:scale-[0.98] transition-all shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Bag (₹{(product.price * quantity).toLocaleString('en-IN')})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
