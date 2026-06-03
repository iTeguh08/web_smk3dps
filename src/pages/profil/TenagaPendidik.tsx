import { BookOpen, Users, Award } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

interface Teacher {
  initials: string;
  name: string;
  subject: string;
  jabatan: string;
  nip: string;
  color: string;
}

const teachers: Teacher[] = [
  { initials: "AF", name: "Drs. Ahmad Fauzi, M.Pd.", subject: "Matematika", jabatan: "Wakasek Kurikulum", nip: "19720410 200003 1 005", color: "bg-[#1E3A8A]" },
  { initials: "HW", name: "Hendra Wijaya, S.Pd.", subject: "Bahasa Indonesia", jabatan: "Wakasek Kesiswaan", nip: "19750812 200012 1 003", color: "bg-[#0F2460]" },
  { initials: "SW", name: "Dra. Sri Wahyuni, M.M.", subject: "Ekonomi", jabatan: "Wakasek Humas", nip: "19730617 200003 2 004", color: "bg-[#163070]" },
  { initials: "RM", name: "Dr. Rina Marlina, M.Si.", subject: "Fisika", jabatan: "Kepala Lab IPA", nip: "19800315 200604 2 001", color: "bg-[#1D4ED8]" },
  { initials: "BS", name: "Budi Santoso, S.Kom.", subject: "Informatika / RPL", jabatan: "Kepala Lab Komputer", nip: "19820520 200904 1 002", color: "bg-[#1E3A8A]" },
  { initials: "SP", name: "Drs. Suparman, M.Pd.", subject: "Sejarah", jabatan: "Kepala Perpustakaan", nip: "19680712 199601 1 003", color: "bg-[#0F2460]" },
  { initials: "NH", name: "Nursyam Hidayat, S.Pd.", subject: "Pendidikan Agama Islam", jabatan: "Koordinator OSIS", nip: "19870925 201101 1 005", color: "bg-[#2563EB]" },
  { initials: "YA", name: "Dra. Yuli Astuti", subject: "Biologi", jabatan: "Kepala Lab Biologi", nip: "19710303 199803 2 002", color: "bg-[#1D4ED8]" },
  { initials: "RP", name: "Rizal Pratama, S.Pd., M.Hum.", subject: "Bahasa Inggris", jabatan: "Koordinator English Club", nip: "19850618 201001 1 004", color: "bg-[#163070]" },
  { initials: "NR", name: "Neny Rahayu, S.Pd.", subject: "Seni Budaya", jabatan: "Koordinator Ekskul Seni", nip: "19890112 201401 2 003", color: "bg-[#1E3A8A]" },
  { initials: "AP", name: "Agus Prasetyo, S.Or.", subject: "Pendidikan Jasmani", jabatan: "Koordinator Ekskul Olahraga", nip: "19830805 201001 1 006", color: "bg-[#0F2460]" },
  { initials: "DK", name: "Dewi Kurniasari, S.Pd.", subject: "Kimia", jabatan: "Wali Kelas XII IPA 1", nip: "19910207 201601 2 002", color: "bg-[#2563EB]" },
];

const stats = [
  { icon: Users, label: "Total Guru", value: "48", desc: "Tenaga pengajar aktif" },
  { icon: Award, label: "Bersertifikat", value: "42", desc: "Guru tersertifikasi nasional" },
  { icon: BookOpen, label: "S2 / S3", value: "24", desc: "Gelar pascasarjana" },
];

export default function TenagaPendidik() {
  return (
    <>
      <PageHero
        title="Tenaga Pendidik"
        subtitle="Guru-guru berdedikasi dengan kualifikasi tinggi yang berkomitmen untuk mencerdaskan generasi bangsa."
        breadcrumbs={[
          { label: "Profil", to: "/profil/visi-misi" },
          { label: "Tenaga Pendidik" },
        ]}
      />

      {/* Stats */}
      <section className="bg-[#1E3A8A] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-[Outfit] font-extrabold text-3xl leading-none">
                      {stat.value}
                    </p>
                    <p className="text-blue-200 text-sm font-[Work_Sans]">{stat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Teacher Grid */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Pendidik
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Daftar Tenaga Pengajar
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {teachers.map((teacher) => (
              <div
                key={teacher.nip}
                className="bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300 group overflow-hidden"
              >
                {/* Avatar strip */}
                <div className={`${teacher.color} h-2`} />
                <div className="p-5">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`w-12 h-12 ${teacher.color} rounded-full flex items-center justify-center text-white font-[Outfit] font-bold text-lg shrink-0`}
                    >
                      {teacher.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[#1E3A8A] font-[Outfit] font-bold text-sm leading-tight truncate">
                        {teacher.name}
                      </p>
                      <p className="text-[#F97316] font-[Work_Sans] text-xs font-semibold mt-0.5">
                        {teacher.subject}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-slate-100 pt-3">
                    <p className="text-slate-500 text-xs font-[Work_Sans]">
                      <span className="font-semibold text-slate-600">Jabatan:</span> {teacher.jabatan}
                    </p>
                    <p className="text-slate-400 text-[10px] font-[Work_Sans] mt-1">
                      NIP: {teacher.nip}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments table */}
      <section className="bg-[#F0F6FF] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Departemen
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Sebaran Per Mata Pelajaran
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { mapel: "Matematika & Sains", jumlah: 10, badge: "IPA" },
              { mapel: "Bahasa & Sastra", jumlah: 8, badge: "Bahasa" },
              { mapel: "Ilmu Sosial & Humaniora", jumlah: 7, badge: "IPS" },
              { mapel: "Teknologi & Informatika", jumlah: 6, badge: "RPL" },
              { mapel: "Pendidikan Agama & Karakter", jumlah: 5, badge: "Karakter" },
              { mapel: "Seni, Olahraga & BK", jumlah: 8, badge: "Ekskul" },
              { mapel: "Tata Usaha & Administrasi", jumlah: 4, badge: "TU" },
            ].map((dept) => (
              <div
                key={dept.mapel}
                className="bg-white p-5 border border-slate-100 shadow-sm flex items-center justify-between hover:border-[#1E3A8A] transition-colors duration-200"
              >
                <div>
                  <p className="text-slate-800 font-[Outfit] font-semibold text-sm">{dept.mapel}</p>
                  <p className="text-slate-400 text-xs font-[Work_Sans] mt-0.5">{dept.jumlah} tenaga pengajar</p>
                </div>
                <span className="bg-[#1E3A8A] text-white text-[10px] font-[Outfit] font-bold px-2 py-1 uppercase tracking-wide shrink-0">
                  {dept.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
