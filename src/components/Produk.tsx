import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import {
  MENU_ITEMS,
  MenuCategory,
  createWhatsAppLink,
} from '../data/menu';

const CATEGORIES: MenuCategory[] = ['Semua', 'Makanan', 'Minuman'];

export const Produk: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('Semua');

  const filteredItems =
    selectedCategory === 'Semua'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="produk"
      className="py-20 sm:py-24 lg:py-28 bg-obsidian-ground border-t border-outline-variant/40"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row with Title & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="uppercase tracking-[0.22em] text-[11px] font-sans font-semibold text-copper-accent mb-2.5">
              MENU PILIHAN
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-cream-ink">
              Sajian Makanan &amp; Minuman
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter kategori menu"
            className="inline-flex items-center gap-2 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-sans font-medium transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-copper-accent text-obsidian-ground border-copper-accent font-semibold shadow-sm'
                      : 'bg-espresso-card text-cream-muted hover:text-cream-ink border-outline-variant/80 hover:border-outline'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const orderLink = createWhatsAppLink(
              `Halo Rumah Makan Azwan, saya ingin memesan ${item.name} (${item.price}).`
            );

            return (
              <article
                key={item.id}
                className="group bg-espresso-card border border-outline-variant/75 hover:border-copper-accent/60 rounded-xl overflow-hidden flex flex-col transition-all duration-300 shadow-md"
              >
                {/* Dish Image */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-obsidian-ground">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Dish Details */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-3 mb-2.5">
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-cream-ink group-hover:text-copper-accent transition-colors">
                      {item.name}
                    </h3>
                    <span className="font-sans text-sm sm:text-base font-semibold text-copper-accent shrink-0">
                      {item.price}
                    </span>
                  </div>

                  <p className="font-sans text-xs sm:text-sm text-cream-muted leading-relaxed flex-1">
                    {item.description}
                  </p>

                  {/* Discreet Category & Direct WhatsApp Order Action */}
                  <div className="mt-5 pt-3.5 border-t border-outline-variant/50 flex items-center justify-between text-xs">
                    <span className="text-cream-muted/75 font-sans">
                      {item.category}
                    </span>
                    <a
                      href={orderLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-copper-accent hover:text-cream-ink font-sans font-medium transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pesan Menu</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
