import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin, Clock } from 'lucide-react';

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM10 15V9l5.2 3z" />
    </svg>
  );
}

const profilLinks = [
  { label: 'Visi & Misi', to: '/profil/visi-misi' },
  { label: 'Sejarah Sekolah', to: '/profil/sejarah' },
  { label: 'Struktur Organisasi', to: '/profil/struktur-organisasi' },
  { label: 'Tenaga Pendidik', to: '/profil/tenaga-pendidik' },
];

const akademikLinks = [
  { label: 'Kurikulum', to: '/akademik/kurikulum' },
  { label: 'Ekstrakurikuler', to: '/akademik/ekstrakurikuler' },
  { label: 'Prestasi', to: '/akademik/prestasi' },
  { label: 'Jadwal Pelajaran', to: '/akademik/jadwal' },
  { label: 'Berita', to: '/berita' },
  { label: 'Kontak', to: '/kontak' },
];

const socialLinks = [
  { label: 'Facebook', icon: <FacebookIcon />, href: '#' },
  { label: 'Instagram', icon: <InstagramIcon />, href: '#' },
  { label: 'YouTube', icon: <YoutubeIcon />, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F2460] text-white">
      <div className="h-1 bg-[#F97316]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4 cursor-pointer">
              <div className="w-10 h-10 bg-[#1E3A8A] rounded-full flex items-center justify-center shadow-sm shrink-0">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight">
                <p className="text-white font-bold text-base font-[Outfit] tracking-tight">SMA Nusantara</p>
                <p className="text-blue-300 text-[10px] font-[Outfit] tracking-widest uppercase">Sekolah Unggulan</p>
              </div>
            </Link>
            <p className="text-blue-200 text-sm leading-relaxed font-[Work_Sans] mb-5">
              Mendidik generasi penerus bangsa yang berkarakter, berprestasi, dan siap menghadapi tantangan global sejak 1994.
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map(({ label, icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#F97316] flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Profil links */}
          <div>
            <h3 className="text-white font-[Outfit] font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-[#F97316] shrink-0" />
              Profil
            </h3>
            <ul className="flex flex-col gap-2.5">
              {profilLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-blue-200 text-sm font-[Work_Sans] hover:text-white hover:pl-1 transition-all duration-200 flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-400 shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Akademik & more links */}
          <div>
            <h3 className="text-white font-[Outfit] font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-[#F97316] shrink-0" />
              Akademik
            </h3>
            <ul className="flex flex-col gap-2.5">
              {akademikLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-blue-200 text-sm font-[Work_Sans] hover:text-white hover:pl-1 transition-all duration-200 flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-400 shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-[Outfit] font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-[#F97316] shrink-0" />
              Kontak
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <p className="text-blue-200 text-sm font-[Work_Sans] leading-relaxed">
                  Jl. Pendidikan No. 1, Kebayoran Baru,<br />
                  Jakarta Selatan 12110
                </p>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
                <p className="text-blue-200 text-sm font-[Work_Sans]">(021) 123-4567</p>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#F97316] shrink-0" />
                <p className="text-blue-200 text-sm font-[Work_Sans]">info@smanusantara.sch.id</p>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#F97316] shrink-0" />
                <p className="text-blue-200 text-sm font-[Work_Sans]">Senin – Jumat, 07:00 – 16:00</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-[#0A1A4A] border-t border-white/10 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-300">
          <p>© 2024 SMA Nusantara. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors cursor-pointer">Kebijakan Privasi</a>
            <a href="#" className="hover:text-white transition-colors cursor-pointer">Syarat &amp; Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
