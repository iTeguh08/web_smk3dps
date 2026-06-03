import { Target, Lightbulb, Award } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const misiList = [
  "Menyelenggarakan pendidikan berkualitas yang mengintegrasikan nilai keimanan, ilmu pengetahuan, dan budaya bangsa.",
  "Mengembangkan potensi siswa secara holistik melalui kegiatan akademik, ekstrakurikuler, dan pembentukan karakter.",
  "Membangun lingkungan belajar yang kondusif, inovatif, dan berbasis teknologi informasi terkini.",
  "Meningkatkan profesionalisme tenaga pendidik dan kependidikan secara berkelanjutan melalui pelatihan dan sertifikasi.",
  "Menjalin kerjasama yang kuat dengan orang tua, masyarakat, dunia usaha, dan lembaga pendidikan tinggi.",
];

const tujuanList = [
  {
    icon: Target,
    title: "Lulusan Siap Perguruan Tinggi",
    description:
      "Menyiapkan siswa dengan kompetensi akademik dan non-akademik yang dibutuhkan untuk masuk ke universitas terbaik di Indonesia dan dunia.",
  },
  {
    icon: Lightbulb,
    title: "Inovasi & Kreativitas",
    description:
      "Mendorong budaya berpikir kritis, inovatif, dan kreatif sebagai bekal menghadapi tantangan era digital dan persaingan global.",
  },
  {
    icon: Award,
    title: "Karakter & Integritas",
    description:
      "Membentuk pemimpin masa depan yang berintegritas tinggi, berjiwa nasionalis, dan memiliki kepedulian sosial terhadap masyarakat.",
  },
];

export default function VisiMisi() {
  return (
    <>
      <PageHero
        title="Visi & Misi"
        subtitle="Landasan nilai dan tujuan mulia yang memandu perjalanan SMA Nusantara menuju pendidikan berkualitas."
        breadcrumbs={[
          { label: "Profil", to: "/profil/visi-misi" },
          { label: "Visi & Misi" },
        ]}
      />

      {/* Visi Section */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Visi Sekolah
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Visi Kami
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-[#0F2460] p-10 md:p-14 relative overflow-hidden shadow-2xl">
              <div className="absolute top-3 left-5 text-white/10 font-serif text-[8rem] leading-none select-none pointer-events-none">
                "
              </div>
              <div className="absolute bottom-3 right-5 text-white/10 font-serif text-[8rem] leading-none select-none pointer-events-none">
                "
              </div>
              <p className="relative z-10 text-white font-[Outfit] font-semibold text-xl md:text-2xl leading-relaxed text-center">
                Menjadi lembaga pendidikan unggulan yang menghasilkan lulusan
                berkarakter kuat, berprestasi tinggi, dan mampu bersaing di
                tingkat global dengan landasan keimanan dan budaya bangsa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Misi Section */}
      <section className="bg-[#F0F6FF] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Misi Sekolah
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Lima Pilar Misi Kami
            </h2>
          </div>

          <div className="max-w-3xl mx-auto flex flex-col gap-4">
            {misiList.map((misi, i) => (
              <div
                key={i}
                className="flex items-start gap-5 bg-white p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-200"
              >
                <div className="w-10 h-10 bg-[#1E3A8A] flex items-center justify-center text-white font-[Outfit] font-bold text-lg shrink-0">
                  {i + 1}
                </div>
                <p className="text-slate-700 text-base font-[Work_Sans] leading-relaxed pt-1.5">
                  {misi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tujuan Section */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Tujuan
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Tujuan Pendidikan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tujuanList.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#F0F6FF] p-8 border border-blue-100 hover:border-[#1E3A8A] hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-[#1E3A8A] flex items-center justify-center mb-5 group-hover:bg-[#F97316] transition-colors duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-[#1E3A8A] font-[Outfit] font-bold text-lg mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm font-[Work_Sans] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
