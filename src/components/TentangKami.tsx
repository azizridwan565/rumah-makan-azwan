import React from 'react';
import { Leaf, Utensils, Tag, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menu';

const KEUNGGULAN_LIST = [
  {
    id: 'bumbu-segar',
    icon: Leaf,
    title: 'Bumbu Segar Harian',
    description:
      'Rempah dan bahan pilihan diolah setiap pagi tanpa pengawet.',
  },
  {
    id: 'resep-autentik',
    icon: Utensils,
    title: 'Resep Autentik',
    description:
      'Takaran bumbu warisan yang menjaga konsistensi rasa di setiap porsi.',
  },
  {
    id: 'harga-bersahabat',
    icon: Tag,
    title: 'Harga Bersahabat',
    description:
      'Kualitas sajian terbaik dengan harga terjangkau mulai Rp4.000.',
  },
];

export const TentangKami: React.FC = () => {
  return (
    <section
      id="tentang-kami"
      className="py-20 sm:py-24 lg:py-28 bg-obsidian-ground border-t border-outline-variant/40"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Dining Room Photo */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-outline-variant/80 bg-espresso-card shadow-2xl aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3]">
              <img
                src="/images/ruang-makan.jpg"
                alt="Suasana ruang makan Rumah Makan Azwan yang hangat dengan pencahayaan lampu tembaga"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-obsidian-ground/40 via-transparent to-transparent"
              />
            </div>
          </div>

          {/* Right Column: Story, 3 Advantages, Open Hours */}
          <div className="lg:col-span-7">
            <p className="uppercase tracking-[0.22em] text-[11px] font-sans font-semibold text-copper-accent mb-2.5">
              TENTANG KAMI
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-cream-ink leading-tight mb-5">
              Cerita dari Dapur Keluarga
            </h2>
            <p className="font-sans text-sm sm:text-base text-cream-muted leading-relaxed mb-8">
              Berawal dari resep turun-temurun keluarga, Rumah Makan Azwan hadir
              untuk membawa kembali keaslian cita rasa masakan rumahan Indonesia.
              Kami percaya hidangan yang dimasak dengan sepenuh hati, bumbu
              segar, dan penyajian yang rapi dapat dinikmati siapa saja setiap
              hari tanpa harus mahal.
            </p>

            {/* 3 Keunggulan Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-8 border-b border-outline-variant/70">
              {KEUNGGULAN_LIST.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div key={item.id} className="space-y-2">
                    <div className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-copper-accent/12 border border-copper-accent/25 text-copper-accent">
                      <IconComponent className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-base font-medium text-cream-ink">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-cream-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Jam Buka Card */}
            <div className="mt-7 bg-espresso-card border border-outline-variant/80 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-copper-accent/12 border border-copper-accent/25 text-copper-accent shrink-0">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] font-sans font-semibold text-cream-muted">
                    JAM BUKA
                  </p>
                  <p className="font-sans text-sm sm:text-base font-medium text-cream-ink">
                    {BUSINESS_INFO.openHours}
                  </p>
                </div>
              </div>
              <p className="text-xs font-sans font-medium text-copper-accent sm:text-right">
                {BUSINESS_INFO.serviceMode}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
