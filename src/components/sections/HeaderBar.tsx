import { Mail, Phone, GraduationCap, MonitorSmartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function HeaderBar() {
  return (
    /*
     * pb-6 reserves space for the Navbar (h-12) to translate-y-1/2
     * into the hero section without clipping the header content.
     * Previously achieved via a hacky mb-9 on the inner flex div.
     */
    <div className="bg-white pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 cursor-pointer shrink-0">
            <div className="w-10 h-10 bg-[#1E3A8A] rounded-full flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <p className="text-[#1E3A8A] font-bold text-base font-[Outfit] tracking-tight">
                SMA Nusantara
              </p>
              <p className="text-slate-400 text-[10px] font-[Outfit] tracking-widest uppercase">
                Sekolah Unggulan
              </p>
            </div>
          </Link>

          {/* Center: Contact info — large desktop only to avoid cramping on tablets */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-50 rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-[#1E3A8A]" />
              </div>
              <div>
                <p className="text-slate-800 text-sm font-medium leading-tight">
                  info@smanusantara.sch.id
                </p>
                <p className="text-slate-400 text-xs leading-tight">Kirim email kami</p>
              </div>
            </div>

            <div className="w-px h-8 bg-slate-100" />

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-50 rounded-full flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-[#1E3A8A]" />
              </div>
              <div>
                <p className="text-slate-800 text-sm font-medium leading-tight">
                  (021) 123-4567
                </p>
                <p className="text-slate-400 text-xs leading-tight">Hubungi kami</p>
              </div>
            </div>
          </div>

          {/*
           * Portal CTA — hidden on mobile because a compact version lives in
           * the blue Navbar strip, filling that dead space on the right side.
           * Shown from sm+ breakpoint where the white header has room for it.
           */}
          <Button
            asChild
            variant="default"
            className="hidden sm:inline-flex shrink-0 h-10 px-5 rounded-none bg-[#003478] hover:bg-[#002a63] !text-white text-sm font-semibold transition-colors duration-200 cursor-pointer"
          >
            <a href="#">
              <MonitorSmartphone className="w-4 h-4 mr-2" />
              Portal Siswa / SIAKAD
            </a>
          </Button>

        </div>
      </div>
    </div>
  );
}
