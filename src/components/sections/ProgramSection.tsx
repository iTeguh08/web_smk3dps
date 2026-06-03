import { ArrowRight, BookOpen, Monitor, FlaskConical, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

const programs = [
  {
    icon: BookOpen,
    title: "IPA (Ilmu Pengetahuan Alam)",
    description:
      "Program unggulan sains & matematika dengan laboratorium canggih dan pengajar berpengalaman olimpiade.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80",
    alt: "Siswa belajar IPA di laboratorium",
    badge: "Paling Diminati",
    badgeColor: "bg-[#F97316]",
  },
  {
    icon: Monitor,
    title: "RPL (Rekayasa Perangkat Lunak)",
    description:
      "Kurikulum coding, desain UI/UX, dan pengembangan aplikasi untuk mencetak talenta digital masa depan.",
    image: "https://images.unsplash.com/photo-1550439062-609e1531270e?w=600&q=80",
    alt: "Siswa belajar coding",
    badge: "Teknologi",
    badgeColor: "bg-[#1E3A8A]",
  },
  {
    icon: FlaskConical,
    title: "IPS (Ilmu Pengetahuan Sosial)",
    description:
      "Memahami dinamika sosial, ekonomi, dan sejarah dengan metode pembelajaran berbasis kasus nyata.",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80",
    alt: "Diskusi kelas siswa IPS",
    badge: "Sosial & Ekonomi",
    badgeColor: "bg-slate-600",
  },
  {
    icon: Palette,
    title: "DKV (Desain Komunikasi Visual)",
    description:
      "Eksplorasi kreativitas melalui seni, desain grafis, fotografi, dan multimedia dengan studio profesional.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80",
    alt: "Siswa desain grafis kreatif",
    badge: "Seni & Kreasi",
    badgeColor: "bg-purple-600",
  },
];

export default function ProgramSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header — same pivot-line style as FeaturesSection */}
        <div className="flex flex-col md:flex-row md:items-center mb-14">
          {/* Left: title, right-aligned toward the line */}
          <div className="flex-1 flex justify-end pr-8 md:pr-12">
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl sm:text-4xl md:text-[2.25rem] leading-[1.1] uppercase tracking-tight text-right">
              Jenjang
              Pendidikan &amp; <br />
              Program Keahlian
            </h2>
          </div>

          {/* Center: thick vertical line — the pivot */}
          <div className="hidden md:block w-1 self-stretch bg-[#1E3A8A] flex-shrink-0 my-2" />

          {/* Right: paragraph, left-aligned away from the line */}
          <div className="flex-1 pl-8 md:pl-12 mt-4 md:mt-0">
            <p className="text-slate-500 text-base md:text-lg leading-relaxed font-[Work_Sans] max-w-sm">
              Pilih program yang sesuai dengan minat dan bakat Anda. Kami hadir
              untuk mendukung setiap pilihan dengan fasilitas dan pengajar terbaik.
            </p>
          </div>
        </div>

        {/* Program cards grid
            Mobile  (<md) : 1 col, card vertical
            Tablet  (md)  : 2 col, card vertical  — image on top, content below
            Desktop (lg+) : 2 col, card horizontal — image left, content right
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <div
                key={program.title}
                className="group flex flex-col lg:flex-row gap-0 overflow-hidden rounded-sm shadow-sm hover:shadow-lg border border-slate-100 transition-shadow duration-300 cursor-pointer"
              >
                {/* Image */}
                <div className="relative lg:w-44 shrink-0 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.alt}
                    className="w-full h-52 lg:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Badge */}
                  <span
                    className={`absolute top-3 left-3 ${program.badgeColor} text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider font-[Outfit]`}
                  >
                    {program.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between p-5 flex-1">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-sm bg-blue-50 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#1E3A8A]" />
                      </div>
                      <h3 className="text-[#1E3A8A] font-[Outfit] font-bold text-base leading-tight">
                        {program.title}
                      </h3>
                    </div>
                    <p className="text-slate-500 text-md leading-relaxed font-[Work_Sans]">
                      {program.description}
                    </p>
                  </div>
                  <div className="mt-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-0 h-auto text-[#1E3A8A] font-semibold text-sm hover:bg-transparent hover:text-[#F97316] cursor-pointer transition-colors duration-200 group/btn"
                    >
                      Pelajari Lebih Lanjut
                      <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform duration-200" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <Button
            size="lg"
            className="bg-[#1E3A8A] hover:bg-[#162D6E] text-white font-semibold px-8 rounded-none text-sm cursor-pointer transition-colors duration-200 border-0 shadow-md"
          >
            Lihat Semua Program
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
