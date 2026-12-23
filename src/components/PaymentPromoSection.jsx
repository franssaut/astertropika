import React from 'react';
import { projectData } from '../data/projectData';
import Icon from './Icon';

export default function PaymentPromoSection() {
  const promo = projectData.paymentPromo;
  const rows = projectData.paymentSimulation;

  return (
    <section className="w-full py-16 lg:py-24 bg-gradient-to-b from-primary via-primary-container to-primary text-on-primary relative overflow-hidden" id="cash-bertahap">
      {/* Decorative Blur Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-secondary-container/15 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-tertiary-container/20 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-extrabold uppercase tracking-wider mb-4 shadow-lg">
            <Icon name="local_fire_department" className="w-[18px] h-[18px]" />
            <span>{promo.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-primary tracking-tight">
            {promo.title}
          </h2>

          <p className="text-base sm:text-lg text-secondary-fixed font-bold mt-2">
            {promo.subtitle}
          </p>

          <p className="text-xs sm:text-sm text-surface-container-high max-w-2xl mt-2 leading-relaxed">
            Berikut rincian harga, booking fee, sisa harga, dan cicilan bulanan langsung ke pengembang selama 60 bulan dengan bunga 0%, tanpa proses bank, syarat cukup KTP.
          </p>
        </div>

        {/* A1: Exact Simulation Table */}
        <div className="bg-surface-container-lowest text-on-surface rounded-3xl p-5 sm:p-8 shadow-2xl border border-outline-variant/30 mb-12 sm:mb-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <span className="text-xs uppercase tracking-wider text-secondary font-bold block">
                Simulasi Pembayaran Langsung Pengembang
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-primary">
                Tabel Booking & Cicilan Cash Bertahap 60x Bunga 0%
              </h3>
            </div>
            <a
              href="/simulasi-cash-bertahap/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:text-primary transition-colors"
            >
              <span>Buka halaman simulasi lengkap</span>
              <Icon name="arrow_forward" className="w-4 h-4" />
            </a>
          </div>

          {/* Desktop / Tablet Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary text-on-primary text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 rounded-tl-xl">Tipe Unit</th>
                  <th className="py-3.5 px-4">Harga</th>
                  <th className="py-3.5 px-4">Booking Fee</th>
                  <th className="py-3.5 px-4">Sisa Harga</th>
                  <th className="py-3.5 px-4">Cicilan 60x (Bunga 0%)</th>
                  <th className="py-3.5 px-4">Syarat</th>
                  <th className="py-3.5 px-4 rounded-tr-xl text-right">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container text-sm">
                {rows.map((row) => (
                  <tr key={row.id} className="hover:bg-surface-container-low/70 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-extrabold text-primary">{row.type}</div>
                      <div className="text-xs text-on-surface-variant">{row.spec}</div>
                    </td>
                    <td className="py-4 px-4 font-bold text-primary whitespace-nowrap">{row.priceFormatted}</td>
                    <td className="py-4 px-4 font-bold text-secondary whitespace-nowrap">{row.bookingFormatted}</td>
                    <td className="py-4 px-4 font-semibold text-on-surface whitespace-nowrap">{row.remainingFormatted}</td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="font-extrabold text-on-tertiary-fixed-variant text-base">
                        {row.monthlyFormatted}
                      </div>
                      <div className="text-[11px] text-on-surface-variant">Bunga {row.interest} • {row.tenor}</div>
                    </td>
                    <td className="py-4 px-4 font-semibold text-primary whitespace-nowrap">{row.requirement}</td>
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <a
                        href={row.pageUrl}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-container hover:bg-primary hover:text-on-primary text-xs font-bold text-primary transition-colors"
                      >
                        <span>Lihat Unit</span>
                        <Icon name="chevron_right" className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (All text visible, readable without horizontal scroll) */}
          <div className="md:hidden grid grid-cols-1 gap-4">
            {rows.map((row) => (
              <div
                key={row.id}
                className="rounded-2xl border border-outline-variant/40 bg-surface-container-low p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant/30">
                  <div>
                    <div className="font-extrabold text-base text-primary">{row.type}</div>
                    <div className="text-[11px] text-on-surface-variant">{row.spec}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold">
                    Bunga {row.interest}
                  </span>
                </div>

                <dl className="grid grid-cols-2 gap-y-2 text-xs">
                  <dt className="text-on-surface-variant">Harga</dt>
                  <dd className="text-right font-bold text-primary">{row.priceFormatted}</dd>
                  <dt className="text-on-surface-variant">Booking Fee</dt>
                  <dd className="text-right font-bold text-secondary">{row.bookingFormatted}</dd>
                  <dt className="text-on-surface-variant">Sisa Harga</dt>
                  <dd className="text-right font-semibold text-on-surface">{row.remainingFormatted}</dd>
                  <dt className="text-on-surface-variant">Cash Bertahap 60x</dt>
                  <dd className="text-right font-extrabold text-on-tertiary-fixed-variant">{row.monthlyFormatted}</dd>
                  <dt className="text-on-surface-variant">Syarat Berkas</dt>
                  <dd className="text-right font-semibold text-primary">{row.requirement}</dd>
                </dl>

                <a
                  href={row.pageUrl}
                  className="w-full inline-flex items-center justify-center gap-1 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-bold"
                >
                  <span>Detail {row.type}</span>
                  <Icon name="chevron_right" className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-on-surface-variant mt-4 leading-relaxed">
            *Angka cicilan merupakan pembagian langsung sisa harga setelah booking fee dibagi 60 bulan dengan bunga 0% (tanpa proses bank, syarat cukup KTP). Tersedia juga opsi pembayaran Cash Keras. Untuk informasi ketersediaan blok dan dokumen perjanjian, hubungi Frans Rumah Batam di {projectData.marketing.phone}.
          </p>
        </div>

        {/* 4 Core Promo Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 sm:mb-16">
          {promo.benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="bg-surface-container-lowest/10 backdrop-blur-md p-6 rounded-3xl border border-white/10 hover:border-secondary-fixed/50 transition-all card-lift-hover flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-secondary-container/20 border border-secondary-fixed/30 flex items-center justify-center text-secondary-fixed mb-5 shadow-sm">
                  <Icon name={benefit.icon} className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-on-primary mb-2">
                  {benefit.title}
                </h3>
                <p className="text-xs sm:text-sm text-surface-container-high/90 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/10 flex items-center gap-1.5 text-xs text-secondary-fixed font-bold">
                <Icon name="verified" className="w-4 h-4" />
                <span>Skema Langsung Pengembang</span>
              </div>
            </div>
          ))}
        </div>

        {/* Callout Box with Step-by-Step & WhatsApp CTA */}
        <div className="bg-surface-container-lowest text-on-surface rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl border border-outline-variant/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Step Explanation */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                  Alur Pengajuan Praktis
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-primary">
                  4 Langkah Mengambil Unit Tanpa Proses Bank
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface-container-low border border-surface-container">
                  <span className="w-8 h-8 rounded-xl bg-primary text-secondary-fixed font-extrabold text-sm flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div>
                    <span className="text-xs font-bold text-primary block">Pilih Unit & Blok</span>
                    <span className="text-[11px] text-on-surface-variant">Tipe 30/60 atau Tipe 36+/72</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface-container-low border border-surface-container">
                  <span className="w-8 h-8 rounded-xl bg-primary text-secondary-fixed font-extrabold text-sm flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div>
                    <span className="text-xs font-bold text-primary block">Kirim Berkas KTP</span>
                    <span className="text-[11px] text-on-surface-variant">Syarat cukup KTP tanpa slip gaji</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface-container-low border border-surface-container">
                  <span className="w-8 h-8 rounded-xl bg-primary text-secondary-fixed font-extrabold text-sm flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div>
                    <span className="text-xs font-bold text-primary block">Booking & Perjanjian</span>
                    <span className="text-[11px] text-on-surface-variant">Booking Rp2 Jt / Rp3 Jt & tanda tangan SPK</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface-container-low border border-surface-container">
                  <span className="w-8 h-8 rounded-xl bg-primary text-secondary-fixed font-extrabold text-sm flex items-center justify-center shrink-0">
                    4
                  </span>
                  <div>
                    <span className="text-xs font-bold text-primary block">Cicil 60x (Bunga 0%)</span>
                    <span className="text-[11px] text-on-surface-variant">Rp4.883.333 atau Rp8.033.333/bulan</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-tertiary-container/10 border border-tertiary-fixed/40 flex items-center gap-3">
                <Icon name="task_alt" className="w-6 h-6 text-on-tertiary-fixed-variant shrink-0" />
                <p className="text-xs text-on-surface font-semibold">
                  Tanpa proses bank • Tanpa BI checking • Bunga 0% • Syarat cukup KTP
                </p>
              </div>
            </div>

            {/* Quick Action Button Box */}
            <div className="lg:col-span-5 bg-primary-container text-on-primary rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 border border-secondary-fixed/20 shadow-xl">
              <div>
                <span className="text-xs uppercase tracking-wider text-secondary-fixed font-bold block">
                  Konsultasi Unit & Jadwal Survei
                </span>
                <h4 className="text-lg sm:text-xl font-extrabold text-white mt-1">
                  Cek Blok Tersedia untuk Cash Bertahap 60x
                </h4>
                <p className="text-xs text-surface-container-high mt-2 leading-relaxed">
                  Hubungi <strong>Frans Rumah Batam</strong> (konsultan properti) untuk cek ketersediaan blok, jadwal survei ke Kabil, dan salinan dokumen perizinan proyek.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`https://wa.me/${projectData.marketing.phoneRaw}?text=Halo%20Frans,%20saya%20tertarik%20dengan%20skema%20Cash%20Bertahap%2060x%20Bunga%200%25%20(syarat%20cukup%20KTP)%20di%20Aster%20Tropika%20Kabil.%20Mohon%20info%20unit%20tersedia.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shimmer-btn w-full inline-flex items-center justify-center gap-2.5 bg-tertiary-container hover:bg-on-tertiary-container text-on-tertiary font-bold text-xs sm:text-sm py-4 px-6 rounded-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <Icon name="chat" className="w-[22px] h-[22px] text-tertiary-fixed" />
                  <span>Tanya Unit via WhatsApp</span>
                </a>

                <div className="flex items-center justify-center gap-2 text-[11px] text-surface-container-high">
                  <Icon name="phone_in_talk" className="w-[15px] h-[15px] text-secondary-fixed" />
                  <span>WhatsApp: {projectData.marketing.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
