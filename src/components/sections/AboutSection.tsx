import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const highlights = [
  "Akreditasi A dari Badan Akreditasi Nasional",
  "Lebih dari 500 alumni berkarier di perusahaan global",
  "Rasio guru-siswa 1:18 untuk pembelajaran optimal",
  "Program beasiswa penuh bagi siswa berprestasi",
];

export default function AboutSection() {
  return (
    <section className="bg-[#F0F6FF] pb-16 md:pb-15 pt-14 md:pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left: image with decorative offset frame peeking bottom-right */}
          <div className="relative -mt-30 pr-8 pb-8">

            {/* Frame: starts 32px from top-left of photo, extends to container edge → peeks bottom-right */}
            <div className="absolute top-8 left-8 right-0 bottom-0 border-[5px] border-[#1E3A8A] z-0" />

            {/* Photo sits at top-left, z-10 covers top-left of frame */}
            <div className="relative z-10 shadow-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=700&q=80"
                alt="Kepala Sekolah SMA Nusantara"
                className="w-full object-cover aspect-1/1"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: text — starts flush with the section top, ignoring the image negative margin */}
          <div className="flex flex-col gap-5 pt-4 lg:pt-2">

            {/* Eyebrow */}
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Sambutan Pimpinan
              </span>
            </div>

            {/* Title: uppercase, extrabold, strong — matches reference */}
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-2xl sm:text-3xl md:text-[2rem] leading-[1.15] uppercase tracking-tight">
              Anda Menaruh <br />
              Kepercayaan, Kami <br />
              Wujudkan Potensi Terbaik
            </h2>

            <p className="text-slate-500 text-md sm:text-base leading-relaxed font-[Work_Sans] max-w-xl">
              Sejak 1994, SMA Nusantara hadir dengan satu keyakinan: setiap
              anak memiliki potensi luar biasa yang menunggu untuk dikembangkan.
            </p>

            {/* Highlight list */}
            <ul className="flex flex-col gap-2.5 mt-1">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1E3A8A] mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm font-[Work_Sans]">{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-3">
              <Button
                size="lg"
                className="bg-[#1E3A8A] hover:bg-[#162D6E] text-white font-bold px-6 rounded-none text-xs uppercase tracking-widest cursor-pointer transition-colors duration-200 border-0 shadow-md group"
              >
                <ArrowRight className="w-3.5 h-3.5 mr-2" />
                Selengkapnya
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
