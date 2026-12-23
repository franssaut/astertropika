import React, { useState } from 'react';
import { projectData } from '../data/projectData';
import Icon from './Icon';

export default function DenahRuangSection({ onOpenImage }) {
  const [activeView, setActiveView] = useState('both'); // 'both', 'tipe-30', 'tipe-36'

  const denahList = [
    {
      id: 'tipe-30',
      title: 'TIPE 30/60',
      subtitle: 'Hunian Modern Tropis',
      image: '/images/denah-tipe-30.webp',
      mdImage: '/images/denah-tipe-30-md.webp',
      price: 'Rp295.000.000',
      booking: 'Rp3.000.000',
      remaining: 'Rp292.000.000',
      installment: 'Rp4.866.667/bulan',
      pageUrl: '/tipe-30-60/',
      code: 'Tipe 30/60',
      kitchenNotice: 'Sisa pekarangan belakang dapat dimanfaatkan untuk penambahan dapur sesuai kebutuhan.',
      roomList: [
        { name: 'Kamar Tidur Utama', desc: 'Sirkulasi Udara & Jendela Alami', icon: 'king_bed' },
        { name: 'Kamar Tidur 2', desc: 'Kamar Anak / Tamu Nyaman', icon: 'single_bed' },
        { name: 'Ruang Tamu & Keluarga', desc: 'Area Kumpul Lapang', icon: 'weekend' },
        { name: 'Kamar Mandi / Toilet', desc: 'Sanitasi Bersih & Higienis', icon: 'bathtub' },
        { name: 'Carport Mobil', desc: 'Parkir Kendaraan Pribadi', icon: 'directions_car' },
        { name: 'Taman Depan & Belakang', desc: 'Area Hijau & Sisa Lahan', icon: 'yard' }
      ],
      highlights: [
        'Booking Rp3.000.000',
        'Cicilan 60x Rp4.866.667/bln',
        'Bunga 0% • Cukup KTP',
        '2 Kamar Tidur',
        '1 Carport Mobil'
      ],
      tag: 'Pilihan Favorit Keluarga Muda',
      tagColor: 'bg-tertiary-container text-tertiary-fixed',
      hasKitchenNow: false
    },
    {
      id: 'tipe-36',
      title: 'TIPE 36+/72',
      subtitle: 'Ekstra Luas & Sudah Ada Dapurnya',
      image: '/images/denah-tipe-36.webp',
      mdImage: '/images/denah-tipe-36-md.webp',
      price: 'Rp485.000.000',
      booking: 'Rp3.000.000',
      remaining: 'Rp482.000.000',
      installment: 'Rp8.033.333/bulan',
      pageUrl: '/tipe-36-72/',
      code: 'Tipe 36+/72',
      kitchenNotice: 'Sudah dilengkapi area dapur terpadu di dalam rumah, siap digunakan untuk memasak tanpa renovasi tambahan.',
      roomList: [
        { name: 'Dapur Terpadu (Sudah Ada)', desc: 'Siap Pakai untuk Memasak', icon: 'soup_kitchen', isSpecial: true },
        { name: 'Kamar Tidur Utama', desc: 'Lebih Luas & Nyaman', icon: 'king_bed' },
        { name: 'Kamar Tidur 2', desc: 'Kamar Tidur Lega', icon: 'single_bed' },
        { name: 'Ruang Tamu', desc: 'Ruang Tamu Terpisah', icon: 'weekend' },
        { name: 'Ruang Makan', desc: 'Area Santap Keluarga Terpisah', icon: 'dining' },
        { name: 'Kamar Mandi / Toilet', desc: 'Sanitasi Modern Higienis', icon: 'bathtub' },
        { name: 'Carport Mobil', desc: 'Parkir Kendaraan Mobil', icon: 'directions_car' },
        { name: 'Taman Depan & Belakang', desc: 'Ruang Terbuka Hijau & Asri', icon: 'yard' }
      ],
      highlights: [
        'SUDAH ADA DAPURNYA',
        'Booking Rp3.000.000',
        'Cicilan 60x Rp8.033.333/bln',
        'Bunga 0% • Cukup KTP',
        '2 Kamar Tidur'
      ],
      tag: 'Sudah Ada Dapur & Lebih Luas',
      tagColor: 'bg-secondary-container text-on-secondary-container',
      hasKitchenNow: true
    }
  ];

  const displayedDenah =
    activeView === 'both'
      ? denahList
      : denahList.filter((d) => d.id === activeView);

  return (
    <section className="w-full py-16 lg:py-24 bg-surface-container-low text-on-surface" id="denah-ruang">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container text-xs font-bold uppercase tracking-wider mb-2.5">
            <Icon name="architecture" className="w-[17px] h-[17px]" />
            Denah Tata Ruang Aster Tropika
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight">
            Denah Tata Ruang: Tipe 30/60 & Tipe 36+/72 Aster Tropika Kabil
          </h2>
          <p className="text-xs sm:text-base text-on-surface-variant max-w-xl mt-2">
            Perbandingan tata letak ruangan beserta rincian booking dan cicilan cash bertahap 60x bunga 0%. Khusus <strong>Tipe 36+/72 sudah ada dapurnya</strong> di dalam rumah.
          </p>

          {/* Filter Pills */}
          <div className="inline-flex flex-wrap justify-center p-1.5 rounded-2xl bg-surface-container border border-outline-variant/30 shadow-inner mt-6 gap-1">
            <button
              type="button"
              onClick={() => setActiveView('both')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeView === 'both'
                  ? 'bg-primary-container text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Bandingkan Keduanya
            </button>
            <button
              type="button"
              onClick={() => setActiveView('tipe-30')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeView === 'tipe-30'
                  ? 'bg-primary-container text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Tipe 30/60
            </button>
            <button
              type="button"
              onClick={() => setActiveView('tipe-36')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeView === 'tipe-36'
                  ? 'bg-primary-container text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Tipe 36+/72 (Ada Dapur)
            </button>
          </div>
        </div>

        {/* 2-Column Side-by-Side Posters Grid */}
        <div className={`grid grid-cols-1 ${activeView === 'both' ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto'} gap-8 lg:gap-10 items-stretch`}>
          {displayedDenah.map((denah) => (
            <div
              key={denah.id}
              className={`bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xl border flex flex-col justify-between card-lift-hover ${
                denah.hasKitchenNow ? 'border-secondary/40 ring-1 ring-secondary/20' : 'border-outline-variant/30'
              }`}
            >
              {/* Poster Image Container */}
              <div className="relative bg-primary-container group cursor-pointer overflow-hidden">
                <div
                  className="w-full aspect-[3/4] sm:aspect-[4/5] flex items-center justify-center p-2 bg-[#091e36]"
                  onClick={() => onOpenImage && onOpenImage(denah.image, `Denah ${denah.title} Aster Tropika Kabil`)}
                >
                  <img
                    src={denah.mdImage}
                    alt={`Denah Tata Ruang ${denah.title} Aster Tropika Kabil Batam - Harga ${denah.price}`}
                    width="720"
                    height="1020"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Hover overlay hint */}
                <div
                  className="absolute inset-0 bg-primary/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]"
                  onClick={() => onOpenImage && onOpenImage(denah.image, `Denah ${denah.title} Aster Tropika Kabil`)}
                >
                  <div className="bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2.5 rounded-2xl text-primary font-bold text-xs sm:text-sm shadow-2xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <Icon name="zoom_in" className="w-5 h-5 text-secondary" />
                    <span>Klik untuk Perbesar Gambar Penuh</span>
                  </div>
                </div>

                {/* Floating Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-xl font-bold text-xs shadow-md backdrop-blur-md uppercase tracking-wider ${denah.tagColor}`}>
                    {denah.tag}
                  </span>
                </div>

                <div className="absolute top-4 right-4 bg-primary/90 text-secondary-fixed px-3 py-1 rounded-xl font-bold text-xs shadow-md backdrop-blur-md border border-secondary-fixed/20">
                  {denah.title}
                </div>
              </div>

              {/* Information & Breakdown Area */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-surface-container">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-primary">
                        {denah.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-secondary mt-0.5">
                        {denah.subtitle}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] text-on-surface-variant block uppercase font-medium">
                        Harga
                      </span>
                      <span className="text-lg sm:text-xl font-extrabold text-primary">
                        {denah.price}
                      </span>
                    </div>
                  </div>

                  {/* Quick Cash Bertahap Breakdown Box */}
                  <div className="grid grid-cols-3 gap-2 my-4 p-3 rounded-2xl bg-primary text-on-primary text-center">
                    <div>
                      <span className="text-[10px] text-secondary-fixed block uppercase font-semibold">Booking</span>
                      <span className="text-xs sm:text-sm font-extrabold">{denah.booking}</span>
                    </div>
                    <div className="border-x border-white/15 px-1">
                      <span className="text-[10px] text-secondary-fixed block uppercase font-semibold">Sisa</span>
                      <span className="text-xs sm:text-sm font-extrabold">{denah.remaining}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-secondary-fixed block uppercase font-semibold">60x (0%)</span>
                      <span className="text-xs sm:text-sm font-extrabold text-tertiary-fixed">{denah.installment.replace('/bulan', '')}</span>
                    </div>
                  </div>

                  {/* Highlights Bar */}
                  <div className="flex flex-wrap items-center gap-2 py-2 mb-3">
                    {denah.highlights.map((h, i) => (
                      <span
                        key={i}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${
                          h === 'SUDAH ADA DAPURNYA'
                            ? 'bg-secondary-container text-on-secondary-container border-secondary font-extrabold shadow-sm'
                            : 'bg-surface-container-low text-primary border-outline-variant/30'
                        }`}
                      >
                        <Icon
                          name={h === 'SUDAH ADA DAPURNYA' ? 'soup_kitchen' : 'check_circle'}
                          className="w-4 h-4 text-secondary shrink-0"
                        />
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>

                  {/* Special Kitchen Notice Banner */}
                  {denah.hasKitchenNow ? (
                    <div className="p-3.5 rounded-2xl bg-secondary-container/30 border border-secondary/30 flex items-start gap-2.5 mb-4">
                      <Icon name="restaurant" className="w-[22px] h-[22px] text-secondary shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-extrabold text-primary block">
                          Sudah Ada Dapurnya!
                        </span>
                        <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                          {denah.kitchenNotice}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-2xl bg-surface-container-low border border-surface-container flex items-start gap-2.5 mb-4">
                      <Icon name="yard" className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-primary block">
                          Sisa Lahan Belakang
                        </span>
                        <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                          {denah.kitchenNotice}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Room List */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider block">
                      Daftar Pembagian Ruangan:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {denah.roomList.map((room, idx) => (
                        <div
                          key={idx}
                          className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-colors ${
                            room.isSpecial
                              ? 'bg-secondary-container/20 border-secondary/40 text-primary font-bold'
                              : 'bg-surface-container-low border-surface-container'
                          }`}
                        >
                          <Icon name={room.icon} className="w-[18px] h-[18px] shrink-0 text-secondary" />
                          <div className="truncate">
                            <span className="font-bold text-primary block truncate">
                              {room.name}
                            </span>
                            <span className="text-[11px] text-on-surface-variant truncate block">
                              {room.desc}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-surface-container flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={denah.pageUrl}
                    className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 bg-surface-container hover:bg-surface-variant text-primary px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-colors"
                  >
                    <Icon name="arrow_forward" className="w-[18px] h-[18px] text-secondary" />
                    <span>Halaman {denah.title}</span>
                  </a>

                  <a
                    href={`https://wa.me/${projectData.marketing.phoneRaw}?text=Halo%20Frans,%20saya%20tertarik%20dengan%20denah%20ruang%20Aster%20Tropika%20${encodeURIComponent(denah.title)}.%20Boleh%20minta%20info%20blok%20unit%20tersedia?`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer-btn w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-container px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow hover:shadow-md"
                  >
                    <Icon name="chat" className="w-[18px] h-[18px] text-tertiary-fixed" />
                    <span>Konsultasi {denah.title}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
