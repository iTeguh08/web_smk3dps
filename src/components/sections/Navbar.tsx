import { useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Search,
  LayoutGrid,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  MonitorSmartphone,
} from "lucide-react";

interface DropdownChild {
  label: string;
  to: string;
}

interface SimpleNavItem {
  label: string;
  to: string;
  hasDropdown: false;
}

interface DropdownNavItem {
  label: string;
  to: string;
  hasDropdown: true;
  children: DropdownChild[];
}

type MenuItem = SimpleNavItem | DropdownNavItem;

const menuItems: MenuItem[] = [
  { label: "HOME", to: "/", hasDropdown: false },
  {
    label: "PROFIL",
    to: "/profil/visi-misi",
    hasDropdown: true,
    children: [
      { label: "Visi & Misi", to: "/profil/visi-misi" },
      { label: "Sejarah Sekolah", to: "/profil/sejarah" },
      { label: "Struktur Organisasi", to: "/profil/struktur-organisasi" },
      { label: "Tenaga Pendidik", to: "/profil/tenaga-pendidik" },
    ],
  },
  {
    label: "AKADEMIK",
    to: "/akademik/kurikulum",
    hasDropdown: true,
    children: [
      { label: "Kurikulum", to: "/akademik/kurikulum" },
      { label: "Ekstrakurikuler", to: "/akademik/ekstrakurikuler" },
      { label: "Prestasi", to: "/akademik/prestasi" },
      { label: "Jadwal Pelajaran", to: "/akademik/jadwal" },
    ],
  },
  { label: "BERITA", to: "/berita", hasDropdown: false },
  { label: "KONTAK", to: "/kontak", hasDropdown: false },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string[]>([]);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { pathname } = useLocation();

  const isActive = (item: MenuItem): boolean => {
    if (item.to === "/") return pathname === "/";
    if (item.hasDropdown) {
      return item.children.some((child) => pathname.startsWith(child.to));
    }
    return pathname === item.to || pathname.startsWith(item.to + "/");
  };

  const openDropdownMenu = (label: string): void => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveDropdown(label);
  };

  const scheduleCloseDropdown = (): void => {
    hoverTimeoutRef.current = setTimeout(() => setActiveDropdown(null), 200);
  };

  const cancelCloseDropdown = (): void => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
  };

  const toggleMobileSection = (label: string): void => {
    setMobileExpanded((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const closeMobileMenu = (): void => {
    setMobileOpen(false);
    setMobileExpanded([]);
  };

  return (
    /*
     * absolute bottom-0 → anchored to bottom edge of the HeaderBar container
     * translate-y-1/2   → shifts the bar 24px (half of h-12) into the content
     */
    <div
      className="absolute bottom-0 inset-x-0 z-50 translate-y-1/2 px-4 sm:px-6 lg:px-8"
      role="navigation"
      aria-label="Menu utama"
    >
      <nav className="relative bg-[#003478] text-white max-w-7xl mx-auto shadow-2xl">

        {/* ── Main strip ──────────────────────────────────────────────────── */}
        <div className="px-3 sm:px-6">
          <div className="flex items-center justify-between h-12">

            {/* Desktop: nav links */}
            <div className="hidden md:flex items-center h-full">
              {menuItems.map((item) => {
                const active = isActive(item);

                if (!item.hasDropdown) {
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      className={`flex items-center gap-1 px-4 h-full text-sm font-semibold text-white transition-colors duration-200 cursor-pointer uppercase tracking-wide ${
                        active
                          ? "bg-white/15 border-b-2 border-[#F97316]"
                          : "hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }

                const isOpen = activeDropdown === item.label;
                return (
                  <div
                    key={item.label}
                    className="relative flex items-center h-full"
                    onMouseEnter={() => openDropdownMenu(item.label)}
                    onMouseLeave={scheduleCloseDropdown}
                  >
                    <button
                      className={`flex items-center gap-1 px-4 h-full text-sm font-semibold text-white transition-colors duration-200 cursor-pointer uppercase tracking-wide ${
                        active || isOpen
                          ? "bg-white/15 border-b-2 border-[#F97316]"
                          : "hover:bg-white/10"
                      }`}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-white" : "text-white/60"
                        }`}
                      />
                    </button>

                    {/* Dropdown panel */}
                    {isOpen && (
                      <div
                        className="absolute top-full left-0 z-50 pt-1.5"
                        onMouseEnter={cancelCloseDropdown}
                        onMouseLeave={scheduleCloseDropdown}
                      >
                        <div className="min-w-56 overflow-hidden border border-slate-200/80 bg-white shadow-[0_12px_40px_rgba(15,36,96,0.16)]">
                          {/* Section label — replaces redundant orange top line */}
                          <div className="bg-[#003478] px-4 py-2 border-b border-white/10">
                            <p className="text-[10px] font-bold tracking-widest uppercase text-blue-200/80 font-[Outfit]">
                              {item.label}
                            </p>
                          </div>

                          <div className="py-1">
                            {item.children.map((child) => {
                              const childActive = pathname === child.to;
                              return (
                                <Link
                                  key={child.to}
                                  to={child.to}
                                  className={`group/link flex items-center justify-between gap-3 px-4 py-2.5 text-sm font-[Work_Sans] transition-all duration-150 border-l-[3px] ${
                                    childActive
                                      ? "border-l-[#F97316] bg-[#F0F6FF] text-[#1E3A8A] font-semibold"
                                      : "border-l-transparent text-slate-600 hover:border-l-[#1E3A8A] hover:bg-[#F0F6FF] hover:text-[#1E3A8A]"
                                  }`}
                                  onClick={() => setActiveDropdown(null)}
                                >
                                  <span>{child.label}</span>
                                  <ChevronRight
                                    className={`w-3.5 h-3.5 shrink-0 transition-all duration-150 ${
                                      childActive
                                        ? "text-[#F97316] opacity-100"
                                        : "text-slate-300 opacity-0 group-hover/link:opacity-100 group-hover/link:text-[#F97316] group-hover/link:translate-x-0.5"
                                    }`}
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile: hamburger */}
            <button
              className="md:hidden flex items-center gap-2 h-12 text-white/80 hover:text-white transition-colors duration-200 cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5 shrink-0" />
              ) : (
                <Menu className="w-5 h-5 shrink-0" />
              )}
              <span className="text-[11px] font-bold tracking-widest uppercase select-none">
                {mobileOpen ? "Tutup" : "Menu"}
              </span>
            </button>

            {/* Desktop right: search + grid icon */}
            <div className="hidden md:flex items-center h-full gap-0 -mr-4 sm:-mr-6">
              <div className="relative flex items-center h-full">
                <Search className="absolute left-3 w-3.5 h-3.5 text-white/80 shrink-0 pointer-events-none" />
                <input
                  type="search"
                  placeholder="Cari..."
                  className="h-full w-44 text-sm bg-[#1A3C92] hover:bg-[#183789] focus:bg-[#183789] border-0 outline-none pl-9 pr-3 text-white placeholder-white/60 transition-colors duration-200"
                />
              </div>
              <button
                className="h-full w-12 flex items-center justify-center shrink-0 text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-200 cursor-pointer"
                aria-label="Menu grid"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile: Portal button */}
            <a
              href="#"
              className="md:hidden flex items-center gap-2 h-9 px-4 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors duration-200 cursor-pointer shrink-0"
              aria-label="Portal Siswa / SIAKAD"
            >
              <MonitorSmartphone className="w-3.5 h-3.5 shrink-0 opacity-90" />
              <span>Portal</span>
            </a>
          </div>
        </div>

        {/* ── Mobile dropdown — floats OVER content, never shifts layout ──── */}
        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden absolute top-full left-0 right-0 z-50 bg-[#163070] border-t border-white/10 shadow-2xl"
          >
            <div className="flex flex-col">
              {menuItems.map((item) => {
                const active = isActive(item);

                if (!item.hasDropdown) {
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      className={`flex items-center px-4 h-12 text-sm font-semibold transition-colors duration-200 cursor-pointer uppercase tracking-wide border-b border-white/10 ${
                        active
                          ? "text-white bg-white/15 border-l-[3px] border-l-[#F97316] pl-3.5"
                          : "text-white/90 hover:text-white hover:bg-white/10 active:bg-white/20"
                      }`}
                      onClick={closeMobileMenu}
                    >
                      {item.label}
                    </Link>
                  );
                }

                const isExpanded = mobileExpanded.includes(item.label);
                return (
                  <div key={item.label} className="border-b border-white/10">
                    <button
                      className={`flex items-center justify-between w-full px-4 h-12 text-sm font-semibold transition-colors duration-200 cursor-pointer uppercase tracking-wide ${
                        active
                          ? "text-white bg-white/15"
                          : "text-white/90 hover:text-white hover:bg-white/10"
                      }`}
                      onClick={() => toggleMobileSection(item.label)}
                      aria-expanded={isExpanded}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-white/70" : "text-white/40"
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="bg-[#0F1E4A] border-t border-white/10">
                        {item.children.map((child) => {
                          const childActive = pathname === child.to;
                          return (
                            <Link
                              key={child.to}
                              to={child.to}
                              className={`flex items-center gap-2 pl-8 pr-4 h-11 text-sm transition-colors duration-200 border-b border-white/5 last:border-0 ${
                                childActive
                                  ? "text-white bg-white/10 font-semibold"
                                  : "text-white/70 hover:text-white hover:bg-white/5"
                              }`}
                              onClick={closeMobileMenu}
                            >
                              <span className="text-[#F97316] text-xs font-bold shrink-0">—</span>
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Mobile search */}
              <div className="relative flex items-center mx-4 my-3 bg-[#4B82F0]/30">
                <Search className="absolute left-3 w-4 h-4 text-white/60 shrink-0 pointer-events-none" />
                <input
                  type="search"
                  placeholder="Cari konten sekolah..."
                  className="w-full pl-9 pr-3 py-3 text-sm border-0 outline-none text-white placeholder-white/60 bg-transparent focus:bg-[#4B82F0]/20 transition-colors duration-200"
                />
              </div>
            </div>
          </div>
        )}

      </nav>
    </div>
  );
}
