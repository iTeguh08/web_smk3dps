import { Clock, Calendar, AlertCircle } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

interface ScheduleRow {
  no: number;
  jam: string;
  isBreak?: boolean;
  mata?: Record<string, string>;
}

const scheduleData: ScheduleRow[] = [
  { no: 1, jam: "07.00 – 07.45", mata: { Senin: "Matematika", Selasa: "Fisika", Rabu: "Kimia", Kamis: "Biologi", Jumat: "PAI" } },
  { no: 2, jam: "07.45 – 08.30", mata: { Senin: "Matematika", Selasa: "Fisika", Rabu: "Kimia", Kamis: "Biologi", Jumat: "PAI" } },
  { no: 3, jam: "08.30 – 09.15", mata: { Senin: "B. Indonesia", Selasa: "B. Inggris", Rabu: "Informatika", Kamis: "Sejarah", Jumat: "PKn" } },
  { no: 0, jam: "09.15 – 09.30", isBreak: true },
  { no: 4, jam: "09.30 – 10.15", mata: { Senin: "B. Indonesia", Selasa: "B. Inggris", Rabu: "Informatika", Kamis: "Sejarah", Jumat: "PKn" } },
  { no: 5, jam: "10.15 – 11.00", mata: { Senin: "Fisika", Selasa: "Kimia", Rabu: "Matematika", Kamis: "B. Inggris", Jumat: "Penjaskes" } },
  { no: 6, jam: "11.00 – 11.45", mata: { Senin: "Fisika", Selasa: "Kimia", Rabu: "Matematika", Kamis: "B. Inggris", Jumat: "Penjaskes" } },
  { no: 0, jam: "11.45 – 12.30", isBreak: true },
  { no: 7, jam: "12.30 – 13.15", mata: { Senin: "Biologi", Selasa: "Matematika", Rabu: "Sejarah", Kamis: "PAI", Jumat: "—" } },
  { no: 8, jam: "13.15 – 14.00", mata: { Senin: "Biologi", Selasa: "Seni Budaya", Rabu: "Sejarah", Kamis: "B. Indonesia", Jumat: "—" } },
];

const mapelColors: Record<string, string> = {
  "Matematika": "bg-blue-50 text-blue-800",
  "Fisika": "bg-indigo-50 text-indigo-800",
  "Kimia": "bg-violet-50 text-violet-800",
  "Biologi": "bg-emerald-50 text-emerald-800",
  "B. Indonesia": "bg-orange-50 text-orange-800",
  "B. Inggris": "bg-amber-50 text-amber-800",
  "Informatika": "bg-cyan-50 text-cyan-800",
  "Sejarah": "bg-yellow-50 text-yellow-800",
  "PKn": "bg-red-50 text-red-800",
  "PAI": "bg-teal-50 text-teal-800",
  "Penjaskes": "bg-lime-50 text-lime-800",
  "Seni Budaya": "bg-pink-50 text-pink-800",
};

const academicCalendar = [
  { bulan: "Juli 2024", kegiatan: "Awal Tahun Pelajaran & MOS/MPLS", type: "start" },
  { bulan: "Agustus 2024", kegiatan: "HUT RI, Penilaian Harian 1", type: "event" },
  { bulan: "September 2024", kegiatan: "Penilaian Tengah Semester (PTS) Ganjil", type: "exam" },
  { bulan: "Oktober 2024", kegiatan: "Ujian Praktik, Penilaian Harian 2", type: "exam" },
  { bulan: "November 2024", kegiatan: "Penilaian Akhir Semester (PAS) Ganjil", type: "exam" },
  { bulan: "Desember 2024", kegiatan: "Pengumuman Rapor, Libur Semester", type: "holiday" },
  { bulan: "Januari 2025", kegiatan: "Awal Semester Genap", type: "start" },
  { bulan: "Maret 2025", kegiatan: "PTS Genap, Ujian Sekolah Praktik", type: "exam" },
  { bulan: "April 2025", kegiatan: "Ujian Nasional / Asesmen Nasional", type: "exam" },
  { bulan: "Mei 2025", kegiatan: "Perpisahan Kelas XII, PAS Genap", type: "event" },
  { bulan: "Juni 2025", kegiatan: "Pengumuman Kelulusan, Libur Akhir Tahun", type: "holiday" },
];

const calTypeColors: Record<string, string> = {
  start: "bg-[#1E3A8A]",
  exam: "bg-[#F97316]",
  event: "bg-purple-600",
  holiday: "bg-emerald-600",
};

export default function Jadwal() {
  return (
    <>
      <PageHero
        title="Jadwal Pelajaran"
        subtitle="Jadwal pembelajaran dan kalender akademik Tahun Pelajaran 2024/2025."
        breadcrumbs={[
          { label: "Akademik", to: "/akademik/kurikulum" },
          { label: "Jadwal Pelajaran" },
        ]}
      />

      {/* Class Schedule */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Jadwal
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight mb-2">
              Jadwal Kelas XII IPA 1
            </h2>
            <p className="text-slate-500 text-sm font-[Work_Sans]">Tahun Pelajaran 2024/2025 · Semester Ganjil</p>
          </div>

          {/* Class selector (visual) */}
          <div className="flex flex-wrap gap-2 mb-6 justify-center">
            {["XII IPA 1", "XII IPA 2", "XII IPS 1", "XII IPS 2", "XII RPL", "XI IPA 1"].map((cls, i) => (
              <button
                key={cls}
                className={`px-4 py-2 text-sm font-[Outfit] font-semibold transition-colors duration-200 cursor-pointer ${
                  i === 0
                    ? "bg-[#1E3A8A] text-white"
                    : "bg-[#F0F6FF] text-slate-600 hover:bg-[#1E3A8A] hover:text-white border border-slate-200"
                }`}
              >
                {cls}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 mb-4 text-xs text-slate-500 font-[Work_Sans]">
            <AlertCircle className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
            <span>Pemilihan kelas hanya untuk tampilan. Hubungi wali kelas untuk jadwal lengkap.</span>
          </div>

          <div className="bg-white shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[700px]">
                <thead>
                  <tr className="bg-[#1E3A8A] text-white">
                    <th className="px-3 py-3 text-left font-[Outfit] font-semibold uppercase tracking-wide text-xs w-10">No</th>
                    <th className="px-3 py-3 text-left font-[Outfit] font-semibold uppercase tracking-wide text-xs w-36">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        Jam
                      </div>
                    </th>
                    {days.map((d) => (
                      <th key={d} className="px-3 py-3 text-left font-[Outfit] font-semibold uppercase tracking-wide text-xs">{d}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {scheduleData.map((row, i) => {
                    if (row.isBreak) {
                      return (
                        <tr key={`break-${i}`} className="bg-slate-50 border-b border-slate-100">
                          <td className="px-3 py-2 text-slate-300 text-xs">—</td>
                          <td className="px-3 py-2 text-slate-500 text-xs font-[Work_Sans]">{row.jam}</td>
                          <td colSpan={5} className="px-3 py-2 text-center text-slate-400 text-xs font-[Work_Sans] italic">
                            {row.jam.includes("11.45") ? "— ISTIRAHAT & SHOLAT DZUHUR —" : "— ISTIRAHAT —"}
                          </td>
                        </tr>
                      );
                    }
                    return (
                      <tr key={`row-${i}`} className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/40"}`}>
                        <td className="px-3 py-2.5 text-slate-400 font-[Work_Sans] text-xs">{row.no}</td>
                        <td className="px-3 py-2.5 text-slate-600 font-[Work_Sans] text-xs whitespace-nowrap">{row.jam}</td>
                        {days.map((d) => {
                          const mapel = row.mata?.[d] ?? "—";
                          const colorClass = mapelColors[mapel] ?? "text-slate-400";
                          return (
                            <td key={d} className="px-3 py-2.5">
                              {mapel !== "—" ? (
                                <span className={`text-xs font-[Work_Sans] font-medium px-2 py-1 inline-block ${colorClass}`}>
                                  {mapel}
                                </span>
                              ) : (
                                <span className="text-slate-300 text-xs font-[Work_Sans]">—</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Calendar */}
      <section className="bg-[#F0F6FF] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Kalender
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Kalender Akademik 2024/2025
            </h2>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mb-8 justify-center">
            {[
              { label: "Awal Semester", color: "bg-[#1E3A8A]" },
              { label: "Ujian / Asesmen", color: "bg-[#F97316]" },
              { label: "Kegiatan Sekolah", color: "bg-purple-600" },
              { label: "Libur / Cuti", color: "bg-emerald-600" },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-2 text-xs font-[Work_Sans] text-slate-600">
                <span className={`w-3 h-3 ${l.color} shrink-0`} />
                {l.label}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {academicCalendar.map((item) => (
              <div
                key={item.bulan}
                className="bg-white p-4 border border-slate-100 shadow-sm flex items-start gap-3 hover:shadow-md transition-shadow duration-200"
              >
                <div className={`w-1 self-stretch ${calTypeColors[item.type]} shrink-0`} />
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                    <p className="text-[#1E3A8A] font-[Outfit] font-bold text-sm">{item.bulan}</p>
                  </div>
                  <p className="text-slate-600 text-sm font-[Work_Sans] leading-relaxed">{item.kegiatan}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
