/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WellnessKitSpotlight } from './components/WellnessKitSpotlight';
import { ProductCatalog } from './components/ProductCatalog';
import { BotanicalTransparency } from './components/BotanicalTransparency';
import { DailyRitual } from './components/DailyRitual';
import { TrustQuality } from './components/TrustQuality';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { AiBotanicalAdvisor } from './components/AiBotanicalAdvisor';
import { WhatsAppSupportModal } from './components/WhatsAppSupportModal';
import { WELLNESS_KIT, INDIVIDUAL_PRODUCTS } from './data/products';
import { CartItem, Product } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: WELLNESS_KIT, quantity: 1 }
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [completedOrder, setCompletedOrder] = useState<any | null>(null);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleOrderCompleted = (orderData: any) => {
    setCompletedOrder(orderData);
    setCartItems([]);
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F7F5EC] text-[#29362E] font-sans selection:bg-[#DEC88E]/40 selection:text-[#174C3A]">
      {/* Navigation Bar adhering to Top Bar Contract */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
      />

      <main>
        {/* Split Editorial Hero */}
        <Hero
          wellnessKit={WELLNESS_KIT}
          onAddToCart={handleAddToCart}
          onOpenAdvisor={() => setIsAdvisorOpen(true)}
        />

        {/* Coordinated Wellness Kit Spotlight */}
        <WellnessKitSpotlight
          kit={WELLNESS_KIT}
          onAddToCart={handleAddToCart}
          onSelectProduct={(prod) => setSelectedProduct(prod)}
        />

        {/* Individual Formulations Catalog */}
        <ProductCatalog
          products={INDIVIDUAL_PRODUCTS}
          onAddToCart={handleAddToCart}
          onSelectProduct={(prod) => setSelectedProduct(prod)}
        />

        {/* Botanical Ingredients & Sourcing Provenance */}
        <BotanicalTransparency />

        {/* Daily Dinacharya Ayurvedic Ritual */}
        <DailyRitual
          wellnessKit={WELLNESS_KIT}
          onAddToCart={handleAddToCart}
        />

        {/* Sidhi Enterprises Trust Standards, Pincode Estimator & FAQs */}
        <TrustQuality />
      </main>

      {/* Comprehensive Footer */}
      <Footer
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
      />

      {/* Interactive Cart & Express Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOrderCompleted={handleOrderCompleted}
        wellnessKit={WELLNESS_KIT}
        onAddToCart={handleAddToCart}
      />

      {/* In-depth Product Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Post-order Confirmation Modal */}
      <OrderConfirmationModal
        order={completedOrder}
        onClose={() => setCompletedOrder(null)}
        onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
      />

      {/* Safe AI Botanical Product Information Advisor */}
      <AiBotanicalAdvisor
        isOpen={isAdvisorOpen}
        onClose={() => setIsAdvisorOpen(false)}
        onOpen={() => setIsAdvisorOpen(true)}
      />

      {/* WhatsApp Support & Desk Modal */}
      <WhatsAppSupportModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
      />
    </div>
  );
}
