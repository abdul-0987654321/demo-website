import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, Tag } from 'lucide-react';
import { CATALOG_CATEGORIES, CATALOG_PRODUCTS } from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function CatalogSection({ onSelectProduct }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sectionRef, isVisible] = useScrollReveal();

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') {
      // Show the 5 core catalog items prominently first, followed by the rest
      return CATALOG_PRODUCTS;
    }
    return CATALOG_PRODUCTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="catalog"
      ref={sectionRef}
      className={`reveal ${isVisible ? 'is-visible' : ''} border-y border-[#1E293B] bg-[#070B14]/70 py-16 sm:py-20`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-sky-300 uppercase">
              <Layers className="h-3.5 w-3.5" />
              Complete Software Catalog
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Genuine Licenses for Every Workflow
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Transparent demo pricing with flexible payment support and 1-year warranty.
              Filter by category to find your exact license.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Software categories"
            className="flex flex-wrap gap-2 rounded-2xl border border-[#1E293B] bg-[#0F172A]/85 p-1.5 backdrop-blur-md"
          >
            {CATALOG_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-[0_6px_20px_-6px_rgba(245,158,11,0.6)]'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Split Rows */}
        <div
          key={activeCategory}
          className="mt-10 space-y-4 transition-opacity duration-300"
        >
          {filteredProducts.map((product) => {
            const accentBadge =
              product.accent === 'teal'
                ? 'border-teal-500/30 bg-teal-500/10 text-teal-300'
                : product.accent === 'sky'
                  ? 'border-sky-500/30 bg-sky-500/10 text-sky-300'
                  : 'border-amber-500/30 bg-amber-500/10 text-amber-300';

            return (
              <div
                key={product.id}
                className="glass-card glass-card-hover group rounded-2xl p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                  {/* Left Split: Info & Highlights */}
                  <div className="flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-lg font-bold text-white transition group-hover:text-amber-300 sm:text-xl">
                        {product.name}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${accentBadge}`}
                      >
                        <Tag className="h-3 w-3" />
                        {product.badge}
                      </span>
                      <span className="rounded-full border border-[#1E293B] bg-[#070B14] px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                        {product.licenseType}
                      </span>
                    </div>

                    <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
                      {product.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-slate-400">
                      <span className="font-medium text-sky-300">
                        {product.activation}
                      </span>
                      {product.highlights.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1 text-slate-300"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-teal-400" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Split: Price & Order CTA */}
                  <div className="flex shrink-0 items-center justify-between gap-5 border-t border-[#1E293B] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                    <div className="lg:text-right">
                      <div className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                        Demo Price
                      </div>
                      <div className="font-mono-num mt-0.5 text-2xl font-extrabold text-amber-400">
                        {product.price}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectProduct({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          subtitle: product.licenseType,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_8px_24px_-8px_rgba(245,158,11,0.55)] transition hover:-translate-y-0.5 hover:from-amber-400 hover:to-yellow-300"
                    >
                      <span>Order Now</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
