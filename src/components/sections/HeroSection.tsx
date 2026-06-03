import { Button } from "@/components/ui/button";
import { UserPlus, PlayCircle } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[580px] md:min-h-[640px] flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80')",
        }}
        role="img"
        aria-label="Foto gedung sekolah modern"
      />

      {/* Gradient overlay: dark navy-left → transparent right (matches insurance screenshot) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F2460]/90 via-[#162D6E]/75 to-[#1E3A8A]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F2460]/60 via-transparent to-transparent" />

      {/* Scroll-indicator dots (matching screenshot's right-side dots) */}
      <div className="absolute right-5 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2">
        {[true, false, false].map((active, i) => (
          <button
            key={i}
            aria-label={`Slide ${i + 1}`}
            className={`rounded-full cursor-pointer transition-all duration-200 ${
              active
                ? "w-2.5 h-2.5 bg-white"
                : "w-2 h-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* Content */}
      {/*
       * Mobile  (<md): navbar is in-flow above the hero, no overlap → pt-8.
       * Desktop (md+): navbar floats 24px into the hero → pt-24 to clear it.
       */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-8 pb-14 md:pt-24 md:pb-24">
        <div className="max-w-xl">

          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-white text-xs font-semibold tracking-widest uppercase font-[Outfit]">
              Selamat Datang
            </span>
            <div className="h-[1.5px] w-8 bg-white/40" />
          </div>

          {/* Headline — text-2xl on mobile prevents awkward mid-word wrapping */}
          <h1 className="text-white font-[Outfit] font-bold text-2xl sm:text-3xl md:text-4xl leading-tight mb-4">
            MEWUJUDKAN GENERASI{" "}
            <span className="text-orange-400">BERKARAKTER,</span>{" "}
            BERTEKNOLOGI
          </h1>

          {/* Sub-text */}
          <p className="text-blue-100 text-md leading-relaxed mb-7 max-w-lg font-[Work_Sans] border-l-1 md:border-l-2 border-white/40 pl-4">
            Selama lebih dari 30 tahun, kami telah membentuk generasi penerus
            bangsa yang berprestasi dan berkarakter kuat.
          </p>

          {/*
           * CTA Buttons — stacked vertically on mobile (space-y-3 prevents
           * accidental mis-taps), side-by-side on sm+ screens.
           * h-12 (48px) satisfies Apple HIG & Material Design touch-target minimum.
           */}
          <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:gap-3">
            <Button
              size="lg"
              className="h-12 bg-white text-[#1E3A8A] font-semibold px-6 rounded-none text-sm cursor-pointer transition-colors duration-200 border-0 shadow-lg w-full sm:w-auto justify-center"
            >
              <UserPlus className="w-4 h-4 mr-2 shrink-0" />
              Pendaftaran Online
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1E3A8A] font-semibold px-6 rounded-none text-sm cursor-pointer transition-all duration-200 shadow-lg w-full sm:w-auto justify-center"
            >
              <PlayCircle className="w-4 h-4 mr-2 shrink-0" />
              Tur Virtual Sekolah
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}
