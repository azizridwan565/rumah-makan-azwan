import React from 'react';
import { BUSINESS_INFO } from '../data/menu';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian-ground border-t border-outline-variant/65 py-8 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <a
          href="#home"
          className="font-serif text-base sm:text-lg font-medium text-cream-ink hover:text-copper-accent transition-colors"
        >
          {BUSINESS_INFO.name}
        </a>

        <p className="font-sans text-xs sm:text-sm text-cream-muted">
          {BUSINESS_INFO.slogan} &bull; {BUSINESS_INFO.openHours}
        </p>
      </div>
    </footer>
  );
};
