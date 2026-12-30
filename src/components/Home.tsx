import React from 'react';
import { MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppLink } from '../data/menu';

export const Home: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[78vh] sm:min-h-[84vh] flex items-center justify-center overflow-hidden bg-obsidian-ground"
    >
      {/* Background Banner Photo */}
      <img
        src="/images/hero-feast.jpg"
        alt="Jamuan aneka hidangan khas Rumah Makan Azwan di atas meja kayu gelap bermandikan cahaya hangat"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
      />

      {/* Atmospheric Multi-Layer Dark Vignette for Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-obsidian-ground/68"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-obsidian-ground/80 via-obsidian-ground/35 to-obsidian-ground"
      />

      {/* Centered Editorial Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-20 text-center">
        <p className="uppercase tracking-[0.24em] text-[11px] sm:text-xs font-sans font-semibold text-copper-accent mb-4 sm:mb-5">
          {BUSINESS_INFO.name}
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-medium text-cream-ink leading-[1.14] tracking-tight mb-5 sm:mb-6">
          {BUSINESS_INFO.slogan}
        </h1>

        <p className="font-sans text-sm sm:text-base text-cream-muted max-w-xl mx-auto leading-relaxed mb-8 sm:mb-10">
          Masakan rumahan Indonesia yang diracik dari bumbu segar pilihan setiap hari,
          disajikan dengan kehangatan dan ketenangan suasana bersantap modern.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
          <a
            href={createWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-copper-accent hover:bg-copper-deep text-obsidian-ground font-sans font-semibold text-sm px-6 py-3.5 rounded-md transition-all shadow-lg"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pesan via WhatsApp</span>
          </a>

          <a
            href="#produk"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-espresso-card/80 hover:bg-espresso-card text-cream-ink border border-outline hover:border-copper-accent font-sans font-medium text-sm px-6 py-3.5 rounded-md transition-all"
          >
            Jelajahi Menu
          </a>
        </div>
      </div>
    </section>
  );
};
