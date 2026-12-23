import React from 'react';
import { projectData } from '../data/projectData';
import Icon from './Icon';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container text-on-surface pt-16 pb-12 border-t border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-12 border-b border-outline-variant/30">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1.5 shadow-sm border border-outline-variant/30 shrink-0">
                <img
                  src="/images/logo-mark-sm.webp"
                  alt="Logo Aster Tropika"
                  width="32"
                  height="32"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-base tracking-tight text-primary leading-tight">
                  ASTER TROPIKA
                </span>
                <span className="text-[10px] uppercase font-bold text-secondary tracking-widest leading-none mt-0.5">
                  At Kabil • Batam
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Hunian modern tropis di kawasan Kabil, Kec. Nongsa, Batam. Dikembangkan oleh PT Buana Cipta Propertindo (Cipta Group Batam).
            </p>
            <div className="pt-1 text-xs text-on-surface-variant">
              <strong className="text-primary block">Alamat Proyek:</strong>
              <span>{projectData.projectAddress.full}</span>
            </div>
          </div>

          {/* Developer Info */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm sm:text-base text-primary">
              Pengembang & Kantor
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-on-surface-variant">
              <p className="font-bold text-on-surface">
                {projectData.developer.name}
              </p>
              <p className="text-xs">({projectData.developer.group})</p>
              <p className="text-xs leading-relaxed">
                Kantor Pengembang: {projectData.developer.office}
              </p>
              <p className="text-xs pt-1 flex items-center gap-1.5 text-primary font-medium">
                <Icon name="domain" className="w-4 h-4 shrink-0" />
                <span>{projectData.developer.reputation}</span>
              </p>
            </div>
          </div>

          {/* Marketing Info */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm sm:text-base text-primary">
              Pemasaran
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-on-surface-variant">
              <p className="font-bold text-on-surface">
                {projectData.marketing.name}
              </p>
              <p className="text-xs">{projectData.marketing.title}</p>
              <div className="flex items-center gap-2">
                <Icon name="call" className="w-[18px] h-[18px] text-on-tertiary-fixed-variant shrink-0" />
                <a
                  href={`tel:${projectData.marketing.phoneRaw}`}
                  className="font-bold text-primary hover:text-secondary transition-colors"
                >
                  {projectData.marketing.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="chat" className="w-[18px] h-[18px] text-on-tertiary-fixed-variant shrink-0" />
                <a
                  href={`https://wa.me/${projectData.marketing.phoneRaw}?text=Halo%20Frans,%20info%20Aster%20Tropika%20Kabil`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-secondary hover:underline"
                >
                  Chat WhatsApp Direct
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs">
                <a href={projectData.marketing.facebook} target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline font-medium">
                  Facebook
                </a>
                <a href={projectData.marketing.asetInstagram} target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline font-medium">
                  Instagram
                </a>
                <a href={projectData.marketing.asetYoutube} target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline font-medium">
                  YouTube
                </a>
              </div>
              <div className="pt-2">
                <a
                  href={projectData.locationCoordinates.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-secondary hover:text-primary transition-colors font-medium"
                >
                  <Icon name="pin_drop" className="w-[15px] h-[15px] shrink-0" />
                  <span>Koordinat: {projectData.locationCoordinates.display}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Subpages & Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm sm:text-base text-primary">
              Halaman & Panduan
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-on-surface-variant">
              <li>
                <a href="/tipe-30-60/" className="hover:text-primary transition-colors flex items-center gap-1">
                  <Icon name="chevron_right" className="w-4 h-4 shrink-0" />
                  Tipe 30/60 (Rp295 Jt)
                </a>
              </li>
              <li>
                <a href="/tipe-36-72/" className="hover:text-primary transition-colors flex items-center gap-1">
                  <Icon name="chevron_right" className="w-4 h-4 shrink-0" />
                  Tipe 36+/72 (Rp485 Jt)
                </a>
              </li>
              <li>
                <a href="/simulasi-cash-bertahap/" className="hover:text-primary transition-colors flex items-center gap-1">
                  <Icon name="chevron_right" className="w-4 h-4 shrink-0" />
                  Simulasi Cash Bertahap 60x
                </a>
              </li>
              <li>
                <a href="/lokasi-kabil/" className="hover:text-primary transition-colors flex items-center gap-1">
                  <Icon name="chevron_right" className="w-4 h-4 shrink-0" />
                  Lokasi Kabil & Akses Industri
                </a>
              </li>
              <li className="pt-2 border-t border-outline-variant/30">
                <a
                  href={projectData.marketing.catalogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:text-secondary transition-colors flex items-start gap-1.5"
                >
                  <Icon name="open_in_new" className="w-4 h-4 shrink-0 mt-0.5 text-secondary" />
                  <span>Lihat listing Aster Tropika di katalog Aset Rumah Batam</span>
                </a>
              </li>
              <li>
                <a
                  href={projectData.marketing.areaGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:text-secondary transition-colors flex items-start gap-1.5"
                >
                  <Icon name="open_in_new" className="w-4 h-4 shrink-0 mt-0.5 text-secondary" />
                  <span>Panduan kawasan Kabil, Batu Aji, dan Sagulung</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
          <p className="text-center sm:text-left">
            © 2026 Aster Tropika at Kabil. Dikembangkan oleh PT Buana Cipta Propertindo (Cipta Group Batam).
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://www.astertropikakabil.web.id/"
              className="font-bold text-secondary hover:text-primary transition-colors"
            >
              www.astertropikakabil.web.id
            </a>
            <span>•</span>
            <span>Dipasarkan oleh Frans Rumah Batam</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
