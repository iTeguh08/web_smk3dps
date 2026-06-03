import PageHero from "@/components/layout/PageHero";

interface OrgNode {
  name: string;
  title: string;
  nip?: string;
}

const kepalaSek: OrgNode = {
  name: "Drs. H. Suherman, M.Pd.",
  title: "Kepala Sekolah",
  nip: "19680305 199503 1 001",
};

const wakaseks: OrgNode[] = [
  { name: "Drs. Ahmad Fauzi, M.Pd.", title: "Wakasek Kurikulum", nip: "19720410 200003 1 005" },
  { name: "Hendra Wijaya, S.Pd.", title: "Wakasek Kesiswaan", nip: "19750812 200012 1 003" },
  { name: "Ir. Bambang Santoso", title: "Wakasek Sarana & Prasarana", nip: "19700225 199801 1 002" },
  { name: "Dra. Sri Wahyuni, M.M.", title: "Wakasek Humas", nip: "19730617 200003 2 004" },
];

const staffUnits: OrgNode[] = [
  { name: "Nurhayati, S.Pd.", title: "Kepala Tata Usaha" },
  { name: "Dr. Rina Marlina, M.Si.", title: "Kepala Lab IPA" },
  { name: "Budi Santoso, S.Kom.", title: "Kepala Lab Komputer" },
  { name: "Suci Rahayu, S.Psi.", title: "Koordinator BK" },
  { name: "Drs. Suparman, M.Pd.", title: "Kepala Perpustakaan" },
  { name: "Nursyam Hidayat, S.Pd.", title: "Koordinator OSIS" },
];

const tableData = [
  { no: 1, jabatan: "Kepala Sekolah", pemegang: "Drs. H. Suherman, M.Pd.", periode: "2019 – Sekarang" },
  { no: 2, jabatan: "Wakasek Kurikulum", pemegang: "Drs. Ahmad Fauzi, M.Pd.", periode: "2020 – Sekarang" },
  { no: 3, jabatan: "Wakasek Kesiswaan", pemegang: "Hendra Wijaya, S.Pd.", periode: "2021 – Sekarang" },
  { no: 4, jabatan: "Wakasek Sarana & Prasarana", pemegang: "Ir. Bambang Santoso", periode: "2019 – Sekarang" },
  { no: 5, jabatan: "Wakasek Humas", pemegang: "Dra. Sri Wahyuni, M.M.", periode: "2022 – Sekarang" },
  { no: 6, jabatan: "Kepala Tata Usaha", pemegang: "Nurhayati, S.Pd.", periode: "2018 – Sekarang" },
  { no: 7, jabatan: "Koordinator BK", pemegang: "Suci Rahayu, S.Psi.", periode: "2020 – Sekarang" },
  { no: 8, jabatan: "Kepala Lab IPA", pemegang: "Dr. Rina Marlina, M.Si.", periode: "2021 – Sekarang" },
  { no: 9, jabatan: "Kepala Lab Komputer", pemegang: "Budi Santoso, S.Kom.", periode: "2019 – Sekarang" },
  { no: 10, jabatan: "Kepala Perpustakaan", pemegang: "Drs. Suparman, M.Pd.", periode: "2020 – Sekarang" },
];

function OrgCard({
  node,
  accent = false,
  fullWidth = false,
}: {
  node: OrgNode;
  accent?: boolean;
  fullWidth?: boolean;
}) {
  return (
    <div
      className={`border-2 p-3 md:p-4 text-center shadow-sm ${
        fullWidth ? "w-full" : "w-36 sm:w-40 md:w-44"
      } ${
        accent
          ? "border-[#F97316] bg-[#F97316] text-white"
          : "border-[#1E3A8A] bg-white text-[#1E3A8A]"
      }`}
    >
      <p className="font-[Outfit] font-bold text-xs md:text-sm leading-tight">{node.name}</p>
      <p className={`text-[10px] md:text-xs mt-1 font-[Work_Sans] ${accent ? "text-orange-100" : "text-slate-500"}`}>
        {node.title}
      </p>
      {node.nip && (
        <p className={`text-[9px] md:text-[10px] mt-0.5 font-[Work_Sans] ${accent ? "text-orange-100/80" : "text-slate-400"}`}>
          NIP: {node.nip}
        </p>
      )}
    </div>
  );
}

export default function StrukturOrganisasi() {
  return (
    <>
      <PageHero
        title="Struktur Organisasi"
        subtitle="Susunan kepemimpinan dan organisasi SMA Nusantara untuk periode 2024/2025."
        breadcrumbs={[
          { label: "Profil", to: "/profil/visi-misi" },
          { label: "Struktur Organisasi" },
        ]}
      />

      {/* Org Chart */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Bagan Organisasi
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Struktur Kepemimpinan
            </h2>
          </div>

          {/* Mobile: vertical stack — no horizontal overflow */}
          <div className="md:hidden max-w-sm mx-auto">
            <div className="flex flex-col items-center">
              <OrgCard node={kepalaSek} accent fullWidth />
              <div className="w-0.5 h-6 bg-[#1E3A8A]" aria-hidden="true" />
              <p className="text-[10px] font-bold tracking-widest uppercase text-slate-400 font-[Outfit] mb-3">
                Wakil Kepala Sekolah
              </p>
            </div>
            <div className="flex flex-col items-center gap-0">
              {wakaseks.map((w, i) => (
                <div key={w.title} className="w-full flex flex-col items-center">
                  {i > 0 && <div className="w-0.5 h-4 bg-[#1E3A8A]" aria-hidden="true" />}
                  <OrgCard node={w} fullWidth />
                </div>
              ))}
            </div>
          </div>

          {/* Desktop: horizontal tree chart */}
          <div className="org-tree hidden md:flex">
            <ul>
              <li>
                <div className="org-tree-node">
                  <OrgCard node={kepalaSek} accent />
                </div>
                <ul>
                  {wakaseks.map((w) => (
                    <li key={w.title}>
                      <div className="org-tree-node">
                        <OrgCard node={w} />
                      </div>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>

          {/* Unit pendukung */}
          <div className="mt-12 md:mt-16 pt-10 border-t border-slate-200">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="h-0.5 w-6 bg-[#F97316]" />
                <span className="text-[#F97316] text-[10px] font-bold tracking-widest uppercase font-[Outfit]">
                  Unit Pendukung
                </span>
                <div className="h-0.5 w-6 bg-[#F97316]" />
              </div>
              <p className="text-slate-500 text-sm font-[Work_Sans]">
                Staf dan koordinator unit operasional sekolah
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4 max-w-3xl mx-auto">
              {staffUnits.map((s) => (
                <OrgCard key={s.title} node={s} fullWidth />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Positions Table */}
      <section className="bg-[#F0F6FF] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Data
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Daftar Pejabat Sekolah
            </h2>
          </div>

          <div className="bg-white shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#1E3A8A] text-white">
                    <th className="px-4 py-3 text-left font-[Outfit] font-semibold uppercase tracking-wide text-xs w-12">No</th>
                    <th className="px-4 py-3 text-left font-[Outfit] font-semibold uppercase tracking-wide text-xs">Jabatan</th>
                    <th className="px-4 py-3 text-left font-[Outfit] font-semibold uppercase tracking-wide text-xs">Pemegang Jabatan</th>
                    <th className="px-4 py-3 text-left font-[Outfit] font-semibold uppercase tracking-wide text-xs">Periode</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, i) => (
                    <tr
                      key={row.no}
                      className={`border-b border-slate-100 ${
                        i % 2 === 0 ? "bg-white" : "bg-[#F0F6FF]"
                      } hover:bg-blue-50 transition-colors duration-150`}
                    >
                      <td className="px-4 py-3 text-slate-500 font-[Work_Sans]">{row.no}</td>
                      <td className="px-4 py-3 text-slate-800 font-[Work_Sans] font-medium">{row.jabatan}</td>
                      <td className="px-4 py-3 text-slate-700 font-[Work_Sans]">{row.pemegang}</td>
                      <td className="px-4 py-3 text-slate-500 font-[Work_Sans]">{row.periode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
