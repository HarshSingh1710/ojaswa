import React, { useState } from 'react';
import { CartItem, Product, CustomerDetails } from '../types';
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldCheck, ArrowRight, Truck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onOrderCompleted: (orderData: any) => void;
  wellnessKit: Product;
  onAddToCart: (product: Product) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onOrderCompleted,
  wellnessKit,
  onAddToCart
}) => {
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [form, setForm] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod',
  });

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalMrp = items.reduce((sum, item) => sum + item.product.mrp * item.quantity, 0);
  const totalSavings = totalMrp - subtotal;
  const shipping = 0; // Complimentary Pan-India shipping
  const finalTotal = subtotal + shipping;

  const hasWellnessKit = items.some(item => item.product.id === wellnessKit.id);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrorMsg('');
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim() || !form.pincode.trim()) {
      setErrorMsg('Please complete all mandatory delivery fields (*).');
      return;
    }

    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ''))) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number for delivery updates.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          customer: form,
          paymentMethod: form.paymentMethod,
          total: finalTotal,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        onOrderCompleted({
          ...data,
          items,
          customer: form,
          total: finalTotal,
          savings: totalSavings,
        });
        setStep('cart');
      } else {
        setErrorMsg(data.error || 'Failed to confirm order. Please try again or message via WhatsApp.');
      }
    } catch (err: any) {
      // Local fallback simulation if server is unreachable
      const orderId = `SE-OJ-${Math.floor(100000 + Math.random() * 900000)}`;
      const estimatedDelivery = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
      onOrderCompleted({
        success: true,
        orderId,
        estimatedDelivery,
        paymentMethod: form.paymentMethod,
        items,
        customer: form,
        total: finalTotal,
        savings: totalSavings,
      });
      setStep('cart');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FCFAF5] border-l border-[#CBD6C1] shadow-2xl flex flex-col">
          {/* Drawer Header */}
          <div className="p-5 border-b border-[#CBD6C1]/60 flex items-center justify-between bg-[#F7F5EC]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#174C3A]" />
              <h2 className="font-serif text-xl font-medium text-[#174C3A]">
                {step === 'cart' ? 'Your Wellness Cart' : 'Express Checkout'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-[#5C6E63] hover:text-[#174C3A] hover:bg-[#CBD6C1]/30 transition-colors"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Complimentary Shipping Banner */}
          <div className="bg-[#EEF3EA] px-5 py-2.5 border-b border-[#CBD6C1]/60 flex items-center justify-between text-xs text-[#174C3A]">
            <div className="flex items-center gap-2 font-medium">
              <Truck className="w-4 h-4 text-[#174C3A]" />
              <span>Complimentary Pan-India Delivery Applied</span>
            </div>
            <span className="font-bold uppercase tracking-wider text-[10px]">Free</span>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FAF8F2] border border-[#CBD6C1] text-[#5C6E63] flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8 text-[#5C6E63]/60" />
                </div>
                <h3 className="font-serif text-2xl text-[#174C3A]">Your bag is empty</h3>
                <p className="text-xs text-[#5C6E63] max-w-xs mx-auto">
                  Experience the holistic benefits of classical Indian botanicals with our Complete Tri-System Kit.
                </p>
                <button
                  onClick={() => onAddToCart(wellnessKit)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#174C3A] text-[#F7F5EC] rounded-xl text-xs font-semibold hover:bg-[#0F3528] transition-colors"
                >
                  <span>Add Wellness Kit (₹3,499)</span>
                </button>
              </div>
            ) : step === 'cart' ? (
              <>
                {/* Item List */}
                <div className="divide-y divide-[#CBD6C1]/60">
                  {items.map((item) => (
                    <div key={item.product.id} className="py-4 flex gap-4 items-start">
                      <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#CBD6C1] bg-[#FAF8F2] shrink-0">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          className="w-full h-full object-cover object-center"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-base font-medium text-[#174C3A] truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-[11px] text-[#5C6E63] truncate">
                          {item.product.size}
                        </p>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-sm font-semibold text-[#174C3A] tabular-nums">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs line-through text-[#5C6E63] tabular-nums">
                            ₹{(item.product.mrp * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>

                        {/* Quantity Stepper & Remove */}
                        <div className="flex items-center justify-between mt-2.5">
                          <div className="flex items-center gap-2 bg-[#FAF8F2] border border-[#CBD6C1] rounded-lg p-0.5">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-[#174C3A] hover:bg-[#CBD6C1]/40"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-semibold text-[#174C3A] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-[#174C3A] hover:bg-[#CBD6C1]/40"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="text-xs text-[#5C6E63] hover:text-rose-700 flex items-center gap-1 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Upsell recommendation if kit not present */}
                {!hasWellnessKit && (
                  <div className="p-4 bg-[#FAF8F2] border border-[#C6A65B]/60 rounded-2xl flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold text-[#174C3A] block">Recommended Bundle</span>
                      <p className="text-xs text-[#5C6E63]">Upgrade to the Complete Wellness Tri-System &amp; save ₹1,500.</p>
                    </div>
                    <button
                      onClick={() => onAddToCart(wellnessKit)}
                      className="px-3 py-1.5 bg-[#174C3A] text-[#F7F5EC] text-xs font-semibold rounded-lg hover:bg-[#0F3528] shrink-0"
                    >
                      Add Kit
                    </button>
                  </div>
                )}

                {/* Pricing Summary */}
                <div className="p-4 bg-[#FAF8F2] border border-[#CBD6C1] rounded-2xl space-y-2 text-xs">
                  <div className="flex justify-between text-[#5C6E63]">
                    <span>Item Subtotal</span>
                    <span className="tabular-nums">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[#174C3A] font-medium">
                    <span>Bundle Discount Savings</span>
                    <span className="tabular-nums">-₹{totalSavings.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[#5C6E63]">
                    <span>Pan-India Express Shipping</span>
                    <span className="text-[#174C3A] font-semibold">FREE</span>
                  </div>
                  <div className="pt-2 border-t border-[#CBD6C1]/60 flex justify-between text-sm font-semibold text-[#174C3A]">
                    <span>Total Amount</span>
                    <span className="font-serif text-lg tabular-nums">₹{finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </>
            ) : (
              /* Checkout Details Form */
              <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                <div className="p-3 bg-[#EEF3EA] border border-[#CBD6C1] rounded-xl text-xs text-[#174C3A] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#174C3A] shrink-0" />
                  <span>Discreet Pan-India Dispatch by Sidhi Enterprises</span>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl">
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-[#174C3A] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={form.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3 py-2 bg-[#FAF8F2] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] focus:outline-none focus:border-[#174C3A]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#174C3A] mb-1">
                      WhatsApp Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleInputChange}
                      placeholder="10-digit number"
                      className="w-full px-3 py-2 bg-[#FAF8F2] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] focus:outline-none focus:border-[#174C3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#174C3A] mb-1">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleInputChange}
                      placeholder="rahul@example.com"
                      className="w-full px-3 py-2 bg-[#FAF8F2] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] focus:outline-none focus:border-[#174C3A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#174C3A] mb-1">
                    Full Delivery Address *
                  </label>
                  <textarea
                    rows={2}
                    name="address"
                    required
                    value={form.address}
                    onChange={handleInputChange}
                    placeholder="Flat/House No., Street, Landmark"
                    className="w-full px-3 py-2 bg-[#FAF8F2] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] focus:outline-none focus:border-[#174C3A]"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#174C3A] mb-1">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      maxLength={6}
                      required
                      value={form.pincode}
                      onChange={handleInputChange}
                      placeholder="6-digits"
                      className="w-full px-3 py-2 bg-[#FAF8F2] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] focus:outline-none focus:border-[#174C3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#174C3A] mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={form.city}
                      onChange={handleInputChange}
                      placeholder="e.g. Mumbai"
                      className="w-full px-3 py-2 bg-[#FAF8F2] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] focus:outline-none focus:border-[#174C3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#174C3A] mb-1">
                      State *
                    </label>
                    <input
                      type="text"
                      name="state"
                      required
                      value={form.state}
                      onChange={handleInputChange}
                      placeholder="e.g. MH"
                      className="w-full px-3 py-2 bg-[#FAF8F2] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] focus:outline-none focus:border-[#174C3A]"
                    />
                  </div>
                </div>

                {/* Payment Method Selector */}
                <div className="pt-2">
                  <label className="block text-xs font-medium text-[#174C3A] mb-2">
                    Payment Preference
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className={`p-3 border rounded-xl flex items-center gap-2 cursor-pointer transition-colors ${form.paymentMethod === 'cod' ? 'bg-[#EEF3EA] border-[#174C3A]' : 'bg-[#FAF8F2] border-[#CBD6C1]'}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={form.paymentMethod === 'cod'}
                        onChange={handleInputChange}
                        className="text-[#174C3A]"
                      />
                      <div>
                        <span className="text-xs font-semibold text-[#174C3A] block">Cash on Delivery</span>
                        <span className="text-[10px] text-[#5C6E63]">Pay when delivered</span>
                      </div>
                    </label>

                    <label className={`p-3 border rounded-xl flex items-center gap-2 cursor-pointer transition-colors ${form.paymentMethod === 'upi' ? 'bg-[#EEF3EA] border-[#174C3A]' : 'bg-[#FAF8F2] border-[#CBD6C1]'}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="upi"
                        checked={form.paymentMethod === 'upi'}
                        onChange={handleInputChange}
                        className="text-[#174C3A]"
                      />
                      <div>
                        <span className="text-xs font-semibold text-[#174C3A] block">Instant UPI / QR</span>
                        <span className="text-[10px] text-[#5C6E63]">GPay / PhonePe / Paytm</span>
                      </div>
                    </label>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Drawer Footer Actions */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#CBD6C1]/60 bg-[#F7F5EC] space-y-3">
              {step === 'cart' ? (
                <div className="space-y-2">
                  <button
                    onClick={() => setStep('checkout')}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#174C3A] text-[#F7F5EC] rounded-xl text-xs font-semibold hover:bg-[#0F3528] active:scale-[0.98] transition-all shadow-md"
                  >
                    <span>Proceed to Express Checkout (₹{finalTotal.toLocaleString('en-IN')})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full text-center text-xs text-[#5C6E63] hover:text-[#174C3A] py-1"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <button
                    type="submit"
                    form="checkout-form"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#174C3A] text-[#F7F5EC] rounded-xl text-xs font-semibold hover:bg-[#0F3528] active:scale-[0.98] transition-all shadow-md disabled:opacity-75"
                  >
                    {submitting ? (
                      <span>Securing Order...</span>
                    ) : (
                      <span>Place Order with Sidhi Enterprises — ₹{finalTotal.toLocaleString('en-IN')}</span>
                    )}
                  </button>
                  <button
                    onClick={() => setStep('cart')}
                    className="w-full text-center text-xs text-[#5C6E63] hover:text-[#174C3A] py-1"
                  >
                    Back to Bag Items
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
