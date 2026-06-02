import { useState } from "react";
import {
  Search,
  LayoutGrid,
  ChevronDown,
  Menu,
  X,
  MonitorSmartphone,
} from "lucide-react";


const navItems = [
  { label: "Home", href: "#", hasDropdown: true },
  { label: "Profil", href: "#", hasDropdown: true },
  { label: "Akademik", href: "#", hasDropdown: true },
  { label: "Berita", href: "#", hasDropdown: true },
  { label: "Kontak", href: "#", hasDropdown: false },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    /*
     * absolute bottom-0 → anchored to bottom edge of the HeaderBar container
     * translate-y-1/2   → shifts the bar 24px (half of h-12) into the hero section
     * relative wrapper in App.tsx ensures this is scoped to that container
     */
    <div
      className="absolute bottom-0 inset-x-0 z-50 translate-y-1/2 px-4 sm:px-6 lg:px-8"
      role="navigation"
      aria-label="Menu utama"
    >
      {/*
       * `relative` on <nav> scopes the absolute mobile dropdown (top-full)
       * to the nav bar itself — keeping it positioned flush below the strip.
       * `overflow-hidden` removed: it was clipping the floating dropdown.
       */}
      <nav className="relative bg-[#003478] text-white max-w-7xl mx-auto shadow-2xl">

        {/* ── Main strip ──────────────────────────────────────────────────── */}
        <div className="px-3 sm:px-6">
          <div className="flex items-center justify-between h-12">

            {/* Desktop: nav links (left) */}
            <div className="hidden md:flex items-center h-full">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-1 px-4 h-full text-sm font-semibold text-white hover:bg-white/10 transition-colors duration-200 cursor-pointer uppercase tracking-wide group"
                >
                  {item.label}
                  {item.hasDropdown && (
                    <ChevronDown className="w-3.5 h-3.5 text-white/60 group-hover:text-white transition-colors duration-200" />
                  )}
                </a>
              ))}
            </div>

            {/* Mobile left: hamburger + "MENU / TUTUP" label */}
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

            {/*
             * Desktop right: search + grid icon
             * -mr-4 sm:-mr-6 cancels the parent px-4 sm:px-6 so the grid
             * button sits flush to the nav's right edge — matching the
             * reference design exactly, with the icon truly centered.
             */}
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

        {/* ── Mobile dropdown — floats OVER hero, never shifts layout ────── */}
        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden absolute top-full left-0 right-0 z-50 bg-[#163070] border-t border-white/10 shadow-2xl"
          >
            <div className="flex flex-col">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  /*
                   * h-12 (48px) satisfies Apple HIG & Material Design
                   * minimum touch-target. border-b provides clear row
                   * separation for comfortable thumb navigation.
                   */
                  className="flex items-center justify-between px-4 h-12 text-sm font-semibold text-white/90 hover:text-white hover:bg-white/10 active:bg-white/20 border-b border-white/10 transition-colors duration-200 cursor-pointer uppercase tracking-wide"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown className="w-4 h-4 text-white/40 shrink-0" />
                  )}
                </a>
              ))}

              {/* Mobile search — full width, no border, vibrant light-blue bg */}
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
