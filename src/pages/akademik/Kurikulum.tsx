import { BookOpen, CheckCircle2, Layers } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const kurikulumInfo = [
  {
    name: "Kurikulum Merdeka",
    kelas: "Kelas X (Angkatan 2022 ke atas)",
    color: "bg-[#F97316]",
    tagColor: "text-[#F97316]",
    description:
      "Kurikulum Merdeka Belajar memberikan keleluasaan kepada siswa untuk memilih mata pelajaran pilihan sesuai minat dan bakat, dengan pendekatan proyek nyata (P5).",
    features: [
      "Proyek Penguatan Profil Pelajar Pancasila (P5)",
      "Mata pelajaran pilihan sesuai minat",
      "Asesmen formatif dan sumatif berimbang",
      "Pembelajaran berbasis proyek kolaboratif",
    ],
  },
  {
    name: "Kurikulum 2013 (K-13)",
    kelas: "Kelas XI & XII (Peminatan)",
    color: "bg-[#1E3A8A]",
    tagColor: "text-[#1E3A8A]",
    description:
      "Kurikulum 2013 berbasis kompetensi dengan peminatan IPA, IPS, dan program keahlian RPL/DKV, menekankan pada sikap, pengetahuan, dan keterampilan.",
    features: [
      "Peminatan IPA, IPS, Bahasa, dan Vokasi",
      "Pembelajaran berbasis scientific approach",
      "Penilaian autentik komprehensif",
      "Penguatan pendidikan karakter (PPK)",
    ],
  },
];

const mapelWajib = [
  { kode: "A1", nama: "Pendidikan Agama & Budi Pekerti", jpl: "3", kel: "A" },
  { kode: "A2", nama: "Pendidikan Pancasila", jpl: "2", kel: "A" },
  { kode: "A3", nama: "Bahasa Indonesia", jpl: "4", kel: "A" },
  { kode: "A4", nama: "Matematika", jpl: "4", kel: "A" },
  { kode: "A5", nama: "Sejarah Indonesia", jpl: "2", kel: "A" },
  { kode: "A6", nama: "Bahasa Inggris", jpl: "2", kel: "A" },
  { kode: "B1", nama: "Seni Budaya", jpl: "2", kel: "B" },
  { kode: "B2", nama: "Pendidikan Jasmani, OR & Kesehatan", jpl: "3", kel: "B" },
  { kode: "B3", nama: "Prakarya & Kewirausahaan", jpl: "2", kel: "B" },
];

const mapelPeminatan = [
  { peminatan: "IPA", mapel: ["Matematika Peminatan", "Fisika", "Kimia", "Biologi", "Informatika"] },
  { peminatan: "IPS", mapel: ["Geografi", "Sejarah Peminatan", "Sosiologi", "Ekonomi", "Bahasa Inggris Peminatan"] },
  { peminatan: "RPL", mapel: ["Pemrograman Web", "Pemrograman Berorientasi Objek", "Basis Data", "UI/UX Design", "Jaringan Komputer"] },
  { peminatan: "DKV", mapel: ["Desain Grafis", "Fotografi & Videografi", "Animasi 2D/3D", "Tipografi", "Media Sosial Marketing"] },
];

export default function Kurikulum() {
  return (
    <>
      <PageHero
        title="Kurikulum"
        subtitle="Kurikulum nasional yang adaptif dan relevan dengan kebutuhan era modern dan industri global."
        breadcrumbs={[
          { label: "Akademik", to: "/akademik/kurikulum" },
          { label: "Kurikulum" },
        ]}
      />

      {/* Kurikulum Overview */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Kurikulum
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Sistem Kurikulum Kami
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {kurikulumInfo.map((kur) => (
              <div key={kur.name} className="border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
                <div className={`${kur.color} h-2`} />
                <div className="p-7">
                  <div className="flex items-start gap-4 mb-5">
                    <div className={`w-12 h-12 ${kur.color} flex items-center justify-center shrink-0`}>
                      <Layers className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-[#1E3A8A] font-[Outfit] font-bold text-xl leading-tight">{kur.name}</h3>
                      <p className={`text-xs font-semibold font-[Outfit] mt-1 ${kur.tagColor}`}>{kur.kelas}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm font-[Work_Sans] leading-relaxed mb-5">{kur.description}</p>
                  <ul className="flex flex-col gap-2.5">
                    {kur.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" />
                        <span className="text-slate-700 text-sm font-[Work_Sans]">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mata Pelajaran Table */}
      <section className="bg-[#F0F6FF] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Mata Pelajaran
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Struktur Mata Pelajaran
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mata Pelajaran Wajib */}
            <div className="bg-white shadow-sm overflow-hidden">
              <div className="bg-[#1E3A8A] px-5 py-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-white" />
                <h3 className="text-white font-[Outfit] font-bold text-sm uppercase tracking-wide">
                  Mata Pelajaran Wajib (Kelompok A & B)
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F0F6FF] border-b border-slate-200">
                      <th className="px-4 py-2.5 text-left text-xs font-[Outfit] font-semibold text-slate-600 uppercase w-14">Kode</th>
                      <th className="px-4 py-2.5 text-left text-xs font-[Outfit] font-semibold text-slate-600 uppercase">Mata Pelajaran</th>
                      <th className="px-4 py-2.5 text-center text-xs font-[Outfit] font-semibold text-slate-600 uppercase w-16">JPL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mapelWajib.map((mp, i) => (
                      <tr key={mp.kode} className={`border-b border-slate-50 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}>
                        <td className="px-4 py-2.5 text-[#F97316] font-[Outfit] font-bold text-xs">{mp.kode}</td>
                        <td className="px-4 py-2.5 text-slate-700 font-[Work_Sans]">{mp.nama}</td>
                        <td className="px-4 py-2.5 text-center text-slate-500 font-[Work_Sans]">{mp.jpl} jp/mgg</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mata Pelajaran Peminatan */}
            <div className="flex flex-col gap-4">
              {mapelPeminatan.map((pem) => (
                <div key={pem.peminatan} className="bg-white shadow-sm overflow-hidden">
                  <div className="bg-[#0F2460] px-5 py-2 flex items-center justify-between">
                    <h3 className="text-white font-[Outfit] font-bold text-sm">Peminatan {pem.peminatan}</h3>
                    <span className="bg-[#F97316] text-white text-[10px] font-bold px-2 py-0.5 font-[Outfit] uppercase tracking-wide">
                      {pem.peminatan}
                    </span>
                  </div>
                  <div className="p-4 flex flex-wrap gap-2">
                    {pem.mapel.map((m) => (
                      <span key={m} className="bg-[#F0F6FF] text-slate-700 text-xs font-[Work_Sans] px-3 py-1.5 border border-slate-200">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
