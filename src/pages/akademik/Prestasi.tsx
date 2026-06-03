import { Trophy, Medal, Star, Globe } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

interface Achievement {
  title: string;
  event: string;
  level: "Internasional" | "Nasional" | "Provinsi";
  result: string;
  year: string;
  category: string;
}

const achievements: Achievement[] = [
  { title: "Olimpiade Matematika Nasional", event: "OSN 2024", level: "Nasional", result: "Juara 1 (Emas)", year: "2024", category: "Akademik" },
  { title: "Kompetisi Robotika Asia Tenggara", event: "ASEAN Robotics 2024", level: "Internasional", result: "Silver Medal", year: "2024", category: "Teknologi" },
  { title: "Debat Bahasa Inggris Nasional", event: "LDBI Nasional 2023", level: "Nasional", result: "Best Speaker", year: "2023", category: "Bahasa" },
  { title: "Olimpiade Sains Provinsi DKI", event: "OSK DKI 2023", level: "Provinsi", result: "Juara Umum", year: "2023", category: "Akademik" },
  { title: "Futsal Pelajar Antar Provinsi", event: "Piala Menpora 2023", level: "Nasional", result: "Juara 1", year: "2023", category: "Olahraga" },
  { title: "Lomba Karya Ilmiah Remaja", event: "LKIR LIPI 2022", level: "Nasional", result: "Juara 2 (Perak)", year: "2022", category: "Sains" },
  { title: "National Science Olympiad", event: "NSO Singapore 2022", level: "Internasional", result: "Gold Medal", year: "2022", category: "Sains" },
  { title: "Lomba Desain Web Nasional", event: "Web Design Comp 2022", level: "Nasional", result: "Juara 1", year: "2022", category: "Teknologi" },
  { title: "Karate Pencak Silat PON Pelajar", event: "PON Pelajar 2022", level: "Nasional", result: "2 Medali Emas", year: "2022", category: "Olahraga" },
  { title: "Lomba Film Pendek Pelajar", event: "FLS2N 2021", level: "Nasional", result: "Juara 3 (Perunggu)", year: "2021", category: "Seni" },
  { title: "Olimpiade Fisika Internasional", event: "IPhO 2021", level: "Internasional", result: "Honorable Mention", year: "2021", category: "Akademik" },
  { title: "Basket Putra Jabodetabek", event: "DBL 2021", level: "Provinsi", result: "Juara 1", year: "2021", category: "Olahraga" },
];

const levelConfig = {
  Internasional: { color: "bg-[#F97316] text-white", icon: Globe },
  Nasional: { color: "bg-[#1E3A8A] text-white", icon: Trophy },
  Provinsi: { color: "bg-slate-600 text-white", icon: Medal },
};

const stats = [
  { icon: Trophy, value: "500+", label: "Total Penghargaan", sub: "Sejak berdiri 1994" },
  { icon: Globe, value: "30+", label: "Kompetisi Internasional", sub: "Asia & dunia" },
  { icon: Star, value: "150+", label: "Alumni Universitas Top", sub: "UI, ITB, Harvard, MIT" },
  { icon: Medal, value: "98%", label: "Tingkat Kelulusan", sub: "Rata-rata 5 tahun terakhir" },
];

export default function Prestasi() {
  return (
    <>
      <PageHero
        title="Prestasi"
        subtitle="Rekam jejak gemilang siswa SMA Nusantara di berbagai kompetisi akademik dan non-akademik."
        breadcrumbs={[
          { label: "Akademik", to: "/akademik/kurikulum" },
          { label: "Prestasi" },
        ]}
      />

      {/* Stats */}
      <section className="bg-[#0F2460] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center text-white">
                  <div className="w-12 h-12 bg-[#F97316] flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-[Outfit] font-extrabold text-4xl mb-1">{stat.value}</p>
                  <p className="font-[Outfit] font-semibold text-sm">{stat.label}</p>
                  <p className="text-blue-300 text-xs font-[Work_Sans] mt-0.5">{stat.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievement cards */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Penghargaan
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Prestasi Unggulan 2021–2024
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {achievements.map((a) => {
              const cfg = levelConfig[a.level];
              const Icon = cfg.icon;
              return (
                <div
                  key={`${a.title}-${a.year}`}
                  className="bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
                >
                  <div className="bg-[#F0F6FF] px-5 py-4 flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#1E3A8A] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-[#1E3A8A] font-[Outfit] font-bold text-sm leading-tight">{a.title}</h3>
                      <p className="text-slate-500 text-xs font-[Work_Sans] mt-0.5">{a.event}</p>
                    </div>
                  </div>
                  <div className="px-5 py-4 flex items-center justify-between">
                    <div>
                      <p className="text-[#F97316] font-[Outfit] font-extrabold text-lg">{a.result}</p>
                      <p className="text-slate-400 text-xs font-[Work_Sans]">{a.year}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className={`text-[10px] font-bold font-[Outfit] uppercase tracking-wide px-2 py-0.5 ${cfg.color}`}>
                        {a.level}
                      </span>
                      <span className="text-[10px] font-[Outfit] text-slate-400 uppercase tracking-wide">
                        {a.category}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Legacy section */}
      <section className="bg-[#F0F6FF] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-0.5 w-8 bg-[#F97316]" />
                <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                  Warisan
                </span>
              </div>
              <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight leading-[1.15] mb-5">
                Budaya Berprestasi <br />
                yang Mengakar
              </h2>
              <p className="text-slate-600 text-base font-[Work_Sans] leading-relaxed mb-5">
                Selama tiga dekade, SMA Nusantara telah menanamkan budaya kompetisi yang sehat dan semangat berprestasi yang mengakar kuat dalam diri setiap siswa.
              </p>
              <p className="text-slate-600 text-base font-[Work_Sans] leading-relaxed">
                Dari olympiade sains hingga turnamen olahraga, dari kompetisi seni hingga lomba teknologi — siswa SMA Nusantara selalu hadir dan bersinar.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Olimpiade Sains", count: "120+", icon: Star },
                { label: "Kompetisi Teknologi", count: "80+", icon: Trophy },
                { label: "Kejuaraan Olahraga", count: "150+", icon: Medal },
                { label: "Festival Seni & Budaya", count: "100+", icon: Globe },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="bg-white p-5 border border-slate-100 shadow-sm text-center">
                    <div className="w-10 h-10 bg-[#1E3A8A] flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl">{item.count}</p>
                    <p className="text-slate-500 text-xs font-[Work_Sans] mt-1">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
