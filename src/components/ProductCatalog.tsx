import React from 'react';
import { Product } from '../types';
import { ShoppingBag, Eye, Check } from 'lucide-react';

interface ProductCatalogProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  onAddToCart,
  onSelectProduct
}) => {
  return (
    <section id="formulations" className="py-16 sm:py-24 bg-[#F7F5EC] border-b border-[#CBD6C1]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5C6E63] mb-3">
            <span>Apothecary Dispensary</span>
            <span aria-hidden="true" className="text-[#C6A65B]">·</span>
            <span>Individual Formulations</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#174C3A] font-normal tracking-tight mb-4 [text-wrap:balance]">
            Explore Individual Remedies
          </h2>
          <p className="text-base sm:text-lg text-[#29362E]/80 leading-relaxed">
            While designed to operate in union within the Complete Kit, each OJASWA remedy is also available individually to complement your existing holistic regimen.
          </p>
        </div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div 
              key={product.id}
              className="bg-[#FCFAF5] border border-[#CBD6C1] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Product Card Top: Image & Header */}
              <div>
                {/* 4:3 Aspect Ratio Product Imagery */}
                <div className="relative aspect-[4/3] bg-[#FAF8F2] overflow-hidden border-b border-[#CBD6C1]/60">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#FCFAF5]/90 backdrop-blur-sm text-[#174C3A] text-xs font-medium px-2.5 py-1 rounded border border-[#CBD6C1]/60">
                    {product.tag}
                  </div>
                  <div className="absolute bottom-3 right-3 text-xs text-[#5C6E63] bg-[#FCFAF5]/90 backdrop-blur-sm px-2 py-0.5 rounded">
                    {product.size}
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6">
                  {/* Clean unboxed metadata with Sidhi Enterprises Brand Seal */}
                  <div className="flex items-center gap-2 mb-2">
                    <img 
                      src="/public/assets/aistudio/sidhi_48fff809.png" 
                      alt="Sidhi Enterprises" 
                      className="h-6 w-auto object-contain"
                    />
                    <div className="flex items-center gap-1.5 text-[11px] text-[#5C6E63] uppercase tracking-wider font-semibold">
                      <span>Sidhi Enterprises</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.category}</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl text-[#174C3A] font-medium mb-1 group-hover:text-[#0F3528] transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-xs text-[#5C6E63] font-medium tracking-wide mb-3">
                    {product.subtitle}
                  </p>

                  <p className="text-sm text-[#29362E]/80 line-clamp-3 mb-5 leading-relaxed">
                    {product.shortDescription}
                  </p>

                  {/* Top 2 Benefits checklist */}
                  <div className="space-y-1.5 mb-6 text-xs text-[#29362E]">
                    {product.benefits.slice(0, 2).map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#174C3A] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Product Card Bottom: Pricing & CTA */}
              <div className="p-6 pt-0 mt-auto border-t border-[#CBD6C1]/50 bg-[#FCFAF5]">
                <div className="flex items-baseline justify-between pt-4 mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-2xl font-semibold text-[#174C3A] tabular-nums">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs line-through text-[#5C6E63] tabular-nums">
                      ₹{product.mrp.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <span className="text-xs text-[#174C3A] font-medium bg-[#CBD6C1]/40 px-2 py-0.5 rounded">
                    Save ₹{(product.mrp - product.price).toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => onSelectProduct(product)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-transparent border border-[#CBD6C1] text-[#174C3A] rounded-xl text-xs font-medium hover:bg-[#174C3A]/5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>

                  <button
                    onClick={() => onAddToCart(product)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#174C3A] text-[#F7F5EC] rounded-xl text-xs font-semibold hover:bg-[#0F3528] active:scale-[0.98] transition-all shadow-sm"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
