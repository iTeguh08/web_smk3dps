import {
  Dumbbell,
  Music,
  FlaskConical,
  Heart,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import PageHero from "@/components/layout/PageHero";

interface EkskulItem {
  icon: LucideIcon;
  name: string;
  category: string;
  hari: string;
  pembina: string;
  prestasi?: string;
}

const ekskulList: EkskulItem[] = [
  { icon: Dumbbell, name: "Basket Putra/Putri", category: "Olahraga", hari: "Selasa & Kamis", pembina: "Agus Prasetyo, S.Or.", prestasi: "Juara 1 Liga Pelajar DKI 2023" },
  { icon: Dumbbell, name: "Futsal", category: "Olahraga", hari: "Senin & Rabu", pembina: "Hadi Susanto, S.Or.", prestasi: "Juara 1 Antar Provinsi 2023" },
  { icon: Dumbbell, name: "Karate", category: "Olahraga", hari: "Sabtu", pembina: "Wahyu Prasetya, Dan III", prestasi: "2 Medali Emas PON Pelajar 2022" },
  { icon: Music, name: "Paduan Suara", category: "Seni", hari: "Jumat", pembina: "Neny Rahayu, S.Pd.", prestasi: "Juara 2 Festival Nasional 2023" },
  { icon: Music, name: "Seni Tari Tradisional", category: "Seni", hari: "Rabu", pembina: "Dwi Astuti, S.Sn.", prestasi: "Penampilan di TMII 2023" },
  { icon: Music, name: "Teater", category: "Seni", hari: "Sabtu", pembina: "Bimo Hartono, S.Sn." },
  { icon: FlaskConical, name: "Olimpiade Sains", category: "Akademik", hari: "Selasa & Jumat", pembina: "Dr. Rina Marlina", prestasi: "Juara Umum OSK DKI 2024" },
  { icon: FlaskConical, name: "Robotika", category: "Akademik", hari: "Rabu & Sabtu", pembina: "Budi Santoso, S.Kom.", prestasi: "Silver Medal Kompetisi Asia 2024" },
  { icon: FlaskConical, name: "English Club", category: "Akademik", hari: "Kamis", pembina: "Rizal Pratama, S.Pd.", prestasi: "Best Speaker Nasional 2023" },
  { icon: FlaskConical, name: "KIR (Karya Ilmiah Remaja)", category: "Akademik", hari: "Jumat", pembina: "Dra. Yuli Astuti", prestasi: "Juara 2 Lkir Nasional 2022" },
  { icon: Heart, name: "Pramuka", category: "Sosial", hari: "Jumat", pembina: "Nursyam Hidayat, S.Pd.", prestasi: "Ambalan Terbaik DKI 2023" },
  { icon: Heart, name: "PMR (Palang Merah Remaja)", category: "Sosial", hari: "Sabtu", pembina: "Suci Rahayu, S.Psi." },
];

const categoryColors: Record<string, string> = {
  Olahraga: "bg-[#1E3A8A] text-white",
  Seni: "bg-purple-600 text-white",
  Akademik: "bg-[#F97316] text-white",
  Sosial: "bg-emerald-600 text-white",
};

export default function Ekstrakurikuler() {
  return (
    <>
      <PageHero
        title="Ekstrakurikuler"
        subtitle="Lebih dari 30 kegiatan ekstrakurikuler untuk mengembangkan bakat, minat, dan karakter siswa."
        breadcrumbs={[
          { label: "Akademik", to: "/akademik/kurikulum" },
          { label: "Ekstrakurikuler" },
        ]}
      />

      {/* Stats Banner */}
      <section className="bg-[#1E3A8A] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center text-white">
            {[
              { icon: Dumbbell, val: "12+", label: "Ekskul Olahraga" },
              { icon: Music, val: "8+", label: "Ekskul Seni" },
              { icon: FlaskConical, val: "6+", label: "Ekskul Akademik" },
              { icon: Trophy, val: "50+", label: "Prestasi Tahunan" },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 bg-white/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="font-[Outfit] font-extrabold text-3xl">{s.val}</p>
                  <p className="text-blue-200 text-sm font-[Work_Sans]">{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ekskul Grid */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Kegiatan
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Daftar Ekstrakurikuler
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ekskulList.map((ekskul) => {
              const Icon = ekskul.icon;
              return (
                <div
                  key={ekskul.name}
                  className="bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-[#1E3A8A] transition-all duration-300 group p-5"
                >
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-10 h-10 bg-[#F0F6FF] flex items-center justify-center shrink-0 group-hover:bg-[#1E3A8A] transition-colors duration-300">
                      <Icon className="w-5 h-5 text-[#1E3A8A] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#1E3A8A] font-[Outfit] font-bold text-base leading-tight">{ekskul.name}</h3>
                      <span className={`text-[10px] font-bold font-[Outfit] uppercase tracking-wide px-2 py-0.5 inline-block mt-1 ${categoryColors[ekskul.category]}`}>
                        {ekskul.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 text-xs font-[Work_Sans] text-slate-500">
                    <p><span className="font-semibold text-slate-600">Latihan:</span> {ekskul.hari}</p>
                    <p><span className="font-semibold text-slate-600">Pembina:</span> {ekskul.pembina}</p>
                    {ekskul.prestasi && (
                      <p className="flex items-start gap-1 mt-1">
                        <Trophy className="w-3.5 h-3.5 text-[#F97316] shrink-0 mt-0.5" />
                        <span className="text-[#F97316] font-medium">{ekskul.prestasi}</span>
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to join */}
      <section className="bg-[#F0F6FF] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Bergabung
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Cara Bergabung
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { step: "01", title: "Pilih Ekskul", desc: "Pilih 1-3 kegiatan ekstrakurikuler yang sesuai minat dan bakat kamu." },
              { step: "02", title: "Daftar via OSIS", desc: "Isi formulir pendaftaran di sekretariat OSIS atau melalui aplikasi e-Siswa." },
              { step: "03", title: "Mulai Berlatih", desc: "Hadiri sesi pertama pada jadwal yang ditentukan dan bergabung dengan komunitas." },
            ].map((s) => (
              <div key={s.step} className="bg-white p-6 border border-slate-100 shadow-sm text-center">
                <p className="text-[#F97316] font-[Outfit] font-extrabold text-4xl mb-3">{s.step}</p>
                <h3 className="text-[#1E3A8A] font-[Outfit] font-bold text-base mb-2">{s.title}</h3>
                <p className="text-slate-600 text-sm font-[Work_Sans] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm font-[Work_Sans]">
              Informasi lebih lanjut hubungi: <span className="text-[#1E3A8A] font-semibold">osis@smanusantara.sch.id</span>
            </p>
            <div className="flex items-center justify-center gap-1.5 mt-2 text-slate-400 text-xs font-[Work_Sans]">
              <Users className="w-3.5 h-3.5" />
              <span>Setiap siswa wajib mengikuti minimal 1 ekstrakurikuler</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
