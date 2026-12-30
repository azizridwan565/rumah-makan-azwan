import React, { useState } from 'react';
import { Menu, X, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppLink } from '../data/menu';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'Produk', href: '#produk' },
  { label: 'Galeri Foto', href: '#galeri' },
  { label: 'Lokasi', href: '#lokasi' },
  { label: 'Kontak', href: '#kontak' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-obsidian-ground/92 backdrop-blur-md border-b border-outline-variant/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <a
            href="#home"
            className="font-serif text-lg sm:text-xl font-medium text-cream-ink tracking-tight hover:text-copper-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-accent rounded"
          >
            {BUSINESS_INFO.name}
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs lg:text-sm font-sans font-medium text-cream-muted hover:text-copper-accent transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop WhatsApp CTA */}
          <div className="hidden md:flex items-center">
            <a
              href={createWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-copper-accent hover:bg-copper-deep text-obsidian-ground font-sans font-semibold text-xs lg:text-sm px-4 py-2.5 rounded-md transition-colors shadow-sm"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Pesan via WhatsApp</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-cream-ink hover:text-copper-accent hover:bg-espresso-card border border-outline-variant/60 transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-espresso-card border-t border-outline-variant/70 px-4 py-5 space-y-2 shadow-xl">
          <nav aria-label="Navigasi mobile" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="block px-3 py-2.5 rounded-md text-sm font-medium text-cream-ink hover:bg-obsidian-ground hover:text-copper-accent transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-outline-variant/60">
            <a
              href={createWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center gap-2 bg-copper-accent hover:bg-copper-deep text-obsidian-ground font-semibold text-sm px-4 py-3 rounded-md transition-colors"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Pesan via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
