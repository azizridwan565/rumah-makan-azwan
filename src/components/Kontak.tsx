import React, { useState, FormEvent } from 'react';
import {
  MessageSquare,
  Store,
  ArrowUpRight,
  Phone,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
import { BUSINESS_INFO, createWhatsAppLink } from '../data/menu';

export const Kontak: React.FC = () => {
  const [nama, setNama] = useState('');
  const [nomorWa, setNomorWa] = useState('');
  const [pesan, setPesan] = useState('');
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedNama = nama.trim();
    const trimmedNomor = nomorWa.trim();
    const trimmedPesan = pesan.trim();

    if (!trimmedNama || !trimmedNomor || !trimmedPesan) {
      setStatusMessage({
        type: 'error',
        text: 'Mohon lengkapi nama lengkap, nomor WhatsApp, dan detail pesanan Anda.',
      });
      return;
    }

    const formattedText = [
      `Halo *${BUSINESS_INFO.name}*, saya ingin mengirim pesan / pesanan:`,
      '',
      `*Nama:* ${trimmedNama}`,
      `*No. WhatsApp:* ${trimmedNomor}`,
      `*Pesan / Detail Pesanan:*`,
      trimmedPesan,
    ].join('\n');

    const waUrl = createWhatsAppLink(formattedText);
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setStatusMessage({
      type: 'success',
      text: 'Pesan Anda siap dikirim melalui WhatsApp. Jendela obrolan telah dibuka.',
    });
  };

  return (
    <section
      id="kontak"
      className="py-20 sm:py-24 lg:py-28 bg-obsidian-ground border-t border-outline-variant/40"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Contact Channels */}
          <div className="lg:col-span-5">
            <p className="uppercase tracking-[0.22em] text-[11px] font-sans font-semibold text-copper-accent mb-2.5">
              KONTAK
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-cream-ink leading-tight mb-4">
              Hubungi &amp; Pesan Sekarang
            </h2>
            <p className="font-sans text-sm text-cream-muted leading-relaxed mb-7">
              Untuk pemesanan harian, reservasi meja, atau paket acara keluarga,
              silakan hubungi kami melalui kanal berikut.
            </p>

            {/* 3 Channel Cards */}
            <div className="space-y-3.5">
              {/* WhatsApp */}
              <a
                href={createWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-espresso-card border border-outline-variant/80 hover:border-copper-accent/70 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-4 transition-all shadow-md"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-copper-accent/12 border border-copper-accent/25 text-copper-accent shrink-0">
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-sans text-cream-muted mb-0.5">
                      WhatsApp
                    </p>
                    <p className="font-serif text-base sm:text-lg font-medium text-cream-ink group-hover:text-copper-accent transition-colors truncate">
                      {BUSINESS_INFO.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-cream-muted group-hover:text-copper-accent shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Instagram */}
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-espresso-card border border-outline-variant/80 hover:border-copper-accent/70 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-4 transition-all shadow-md"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-copper-accent/12 border border-copper-accent/25 text-copper-accent shrink-0">
                    <InstagramIcon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-sans text-cream-muted mb-0.5">
                      Instagram
                    </p>
                    <p className="font-serif text-base sm:text-lg font-medium text-cream-ink group-hover:text-copper-accent transition-colors truncate">
                      {BUSINESS_INFO.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-cream-muted group-hover:text-copper-accent shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Alamat */}
              <a
                href="#lokasi"
                className="group bg-espresso-card border border-outline-variant/80 hover:border-copper-accent/70 rounded-xl p-4 sm:p-5 flex items-center gap-3.5 transition-all shadow-md"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-copper-accent/12 border border-copper-accent/25 text-copper-accent shrink-0">
                  <Store className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-sans text-cream-muted mb-0.5">
                    Alamat
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-cream-ink group-hover:text-copper-accent transition-colors">
                    {BUSINESS_INFO.addressShort}
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Order & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-espresso-card border border-outline-variant/85 rounded-xl p-6 sm:p-8 shadow-2xl">
              <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-cream-ink mb-2">
                Formulir Pesan
              </h3>
              <p className="font-sans text-xs sm:text-sm text-cream-muted mb-6">
                Tinggalkan catatan pesanan atau pertanyaan Anda, pesan akan
                otomatis diteruskan ke WhatsApp resmi kami.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Nama Lengkap */}
                  <div>
                    <label
                      htmlFor="nama-lengkap"
                      className="block font-sans text-xs font-medium text-cream-ink mb-2"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="nama-lengkap"
                      name="nama"
                      type="text"
                      required
                      value={nama}
                      onChange={(e) => {
                        setNama(e.target.value);
                        if (statusMessage) setStatusMessage(null);
                      }}
                      placeholder="Masukkan nama Anda"
                      className="w-full bg-obsidian-ground border border-outline-variant focus:border-copper-accent focus:outline-none focus:ring-1 focus:ring-copper-accent rounded-md px-3.5 py-2.5 text-sm font-sans text-cream-ink placeholder:text-cream-muted/45 transition-colors"
                    />
                  </div>

                  {/* Nomor WhatsApp */}
                  <div>
                    <label
                      htmlFor="nomor-whatsapp"
                      className="block font-sans text-xs font-medium text-cream-ink mb-2"
                    >
                      Nomor WhatsApp
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-copper-accent">
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <input
                        id="nomor-whatsapp"
                        name="nomorWa"
                        type="tel"
                        required
                        value={nomorWa}
                        onChange={(e) => {
                          setNomorWa(e.target.value);
                          if (statusMessage) setStatusMessage(null);
                        }}
                        placeholder="0812-3456-7890"
                        className="w-full bg-obsidian-ground border border-outline-variant focus:border-copper-accent focus:outline-none focus:ring-1 focus:ring-copper-accent rounded-md pl-9 pr-3.5 py-2.5 text-sm font-sans text-cream-ink placeholder:text-cream-muted/45 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Pesan atau Detail Pesanan */}
                <div>
                  <label
                    htmlFor="detail-pesanan"
                    className="block font-sans text-xs font-medium text-cream-ink mb-2"
                  >
                    Pesan atau Detail Pesanan
                  </label>
                  <textarea
                    id="detail-pesanan"
                    name="pesan"
                    rows={4}
                    required
                    value={pesan}
                    onChange={(e) => {
                      setPesan(e.target.value);
                      if (statusMessage) setStatusMessage(null);
                    }}
                    placeholder="Tuliskan menu yang ingin dipesan atau pertanyaan Anda..."
                    className="w-full bg-obsidian-ground border border-outline-variant focus:border-copper-accent focus:outline-none focus:ring-1 focus:ring-copper-accent rounded-md px-3.5 py-2.5 text-sm font-sans text-cream-ink placeholder:text-cream-muted/45 transition-colors resize-y min-h-[112px]"
                  />
                </div>

                {/* Form Validation / Feedback Banner */}
                {statusMessage && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-md px-3.5 py-2.5 text-xs font-sans border ${
                      statusMessage.type === 'error'
                        ? 'bg-error/15 border-error/50 text-cream-ink'
                        : 'bg-success/15 border-success/50 text-cream-ink'
                    }`}
                  >
                    {statusMessage.type === 'error' ? (
                      <AlertCircle className="w-4 h-4 text-copper-accent shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-copper-accent shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-copper-accent hover:bg-copper-deep text-obsidian-ground font-sans font-semibold text-sm px-6 py-3 rounded-md transition-colors cursor-pointer shadow-md"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Kirim Pesan</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
