import React, { useState } from 'react';
import { MapPin, Compass, Sun, Moon } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menu';

export const Lokasi: React.FC = () => {
  const [darkMapMode, setDarkMapMode] = useState(true);

  return (
    <section
      id="lokasi"
      className="py-20 sm:py-24 lg:py-28 bg-obsidian-ground border-t border-outline-variant/40"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Location Details & Address Card */}
          <div className="lg:col-span-5">
            <p className="uppercase tracking-[0.22em] text-[11px] font-sans font-semibold text-copper-accent mb-2.5">
              LOKASI KAMI
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-cream-ink leading-tight mb-4">
              Kunjungi {BUSINESS_INFO.name}
            </h2>
            <p className="font-sans text-sm sm:text-base text-cream-muted leading-relaxed mb-7">
              Berlokasi strategis di kawasan Kemang dengan area parkir yang
              nyaman serta ruang makan tenang bernuansa hangat.
            </p>

            {/* Address Card */}
            <div className="bg-espresso-card border border-outline-variant/80 rounded-xl p-5 sm:p-6 shadow-lg">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] font-sans font-semibold text-cream-muted mb-2.5">
                <MapPin className="w-3.5 h-3.5 text-copper-accent" aria-hidden="true" />
                <span>ALAMAT LENGKAP</span>
              </div>

              <p className="font-sans text-sm sm:text-base text-cream-ink leading-relaxed mb-5">
                {BUSINESS_INFO.addressFull}
              </p>

              <div className="pt-4 border-t border-outline-variant/60">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-medium text-copper-accent hover:text-cream-ink transition-colors"
                >
                  <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Buka Petunjuk Arah di Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Google Map Iframe */}
          <div className="lg:col-span-7">
            <div className="bg-espresso-card border border-outline-variant/85 rounded-xl overflow-hidden shadow-2xl">
              {/* Map Wrapper with Floating Label & Dark Theme Toggle */}
              <div className="relative w-full h-[320px] sm:h-[360px] bg-obsidian-ground">
                <iframe
                  title={`Peta lokasi ${BUSINESS_INFO.name} di Kemang Raya, Jakarta Selatan`}
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-full border-0 transition-all duration-300"
                  style={
                    darkMapMode
                      ? {
                          filter:
                            'invert(92%) hue-rotate(180deg) brightness(0.88) contrast(0.95) sepia(0.22)',
                        }
                      : undefined
                  }
                />

                {/* Top Left Pill Badge */}
                <div className="pointer-events-none absolute top-3.5 left-3.5 bg-obsidian-ground/90 backdrop-blur-sm border border-outline-variant/80 px-3 py-1.5 rounded-md shadow-md">
                  <p className="font-sans text-[11px] font-medium text-cream-ink">
                    Peta Lokasi &mdash; Kemang Raya
                  </p>
                </div>

                {/* Top Right Theme Toggle Button */}
                <button
                  type="button"
                  onClick={() => setDarkMapMode((prev) => !prev)}
                  title={
                    darkMapMode
                      ? 'Ubah ke tampilan peta terang standar'
                      : 'Ubah ke tampilan peta gelap'
                  }
                  aria-label={
                    darkMapMode
                      ? 'Ubah ke tampilan peta terang standar'
                      : 'Ubah ke tampilan peta gelap'
                  }
                  className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 bg-obsidian-ground/90 hover:bg-espresso-card backdrop-blur-sm border border-outline-variant/80 hover:border-copper-accent text-cream-ink px-2.5 py-1.5 rounded-md text-[11px] font-sans font-medium transition-colors cursor-pointer shadow-md"
                >
                  {darkMapMode ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-copper-accent" aria-hidden="true" />
                      <span className="hidden sm:inline">Mode Terang</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-copper-accent" aria-hidden="true" />
                      <span className="hidden sm:inline">Mode Gelap</span>
                    </>
                  )}
                </button>
              </div>

              {/* Bottom Map Status Bar matching Stitch UI */}
              <div className="px-4 sm:px-5 py-3 bg-espresso-card border-t border-outline-variant/75 flex flex-wrap items-center justify-between gap-2 text-xs font-sans">
                <span className="text-cream-muted">
                  {darkMapMode ? 'Tampilan Peta Gelap' : 'Tampilan Peta Standar'} &bull; Jakarta Selatan
                </span>
                <span className="text-copper-accent font-medium tabular-nums">
                  {BUSINESS_INFO.coordinates}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
