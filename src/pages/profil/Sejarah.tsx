import PageHero from "@/components/layout/PageHero";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
}

const timeline: TimelineItem[] = [
  {
    year: "1994",
    title: "Pendirian Sekolah",
    description:
      "SMA Nusantara resmi didirikan oleh Yayasan Pendidikan Nusantara dengan 4 kelas dan 120 siswa angkatan pertama. Berlokasi di kawasan Kebayoran Baru, Jakarta Selatan.",
    highlight: true,
  },
  {
    year: "1997",
    title: "Akreditasi Pertama",
    description:
      "Mendapatkan akreditasi resmi dari Departemen Pendidikan dan Kebudayaan sebagai sekolah swasta bermutu di Jakarta Selatan.",
  },
  {
    year: "2001",
    title: "Perluasan Gedung",
    description:
      "Pembangunan gedung baru berlantai empat dengan 24 ruang kelas modern, laboratorium sains, dan ruang multimedia berstandar tinggi.",
  },
  {
    year: "2005",
    title: "Akreditasi A",
    description:
      "Pertama kali meraih akreditasi A dari Badan Akreditasi Nasional Sekolah/Madrasah (BAN-S/M), membuktikan kualitas pendidikan bertaraf nasional.",
    highlight: true,
  },
  {
    year: "2008",
    title: "Program RPL Dibuka",
    description:
      "Membuka program Rekayasa Perangkat Lunak (RPL) sebagai respons terhadap kebutuhan industri teknologi yang terus berkembang.",
  },
  {
    year: "2012",
    title: "Olimpiade Internasional",
    description:
      "Pertama kali mengirimkan siswa ke kompetisi sains internasional dan berhasil meraih penghargaan di tingkat Asia Tenggara.",
  },
  {
    year: "2015",
    title: "Sekolah Adiwiyata Nasional",
    description:
      "Meraih gelar Sekolah Adiwiyata Nasional dari Kementerian Lingkungan Hidup atas komitmen terhadap lingkungan sekolah yang hijau dan berkelanjutan.",
  },
  {
    year: "2018",
    title: "Digitalisasi Pembelajaran",
    description:
      "Implementasi sistem belajar digital berbasis Learning Management System (LMS) untuk seluruh mata pelajaran, menjadikan SMA Nusantara pelopor edtech di DKI Jakarta.",
    highlight: true,
  },
  {
    year: "2020",
    title: "Adaptasi Pandemi",
    description:
      "Sukses beralih ke pembelajaran daring selama pandemi COVID-19 tanpa gangguan signifikan, berkat infrastruktur digital yang telah dibangun sejak 2018.",
  },
  {
    year: "2022",
    title: "Kurikulum Merdeka",
    description:
      "Menjadi salah satu sekolah pertama di Jakarta yang mengimplementasikan Kurikulum Merdeka Belajar secara penuh untuk kelas X.",
  },
  {
    year: "2024",
    title: "30 Tahun Berdiri",
    description:
      "Merayakan 30 tahun perjalanan mendidik bangsa dengan lebih dari 8.000 alumni tersebar di seluruh Indonesia dan mancanegara, serta berbagai prestasi unggulan.",
    highlight: true,
  },
];

export default function Sejarah() {
  return (
    <>
      <PageHero
        title="Sejarah Sekolah"
        subtitle="Tiga dekade perjalanan panjang membangun generasi penerus bangsa yang unggul dan berkarakter."
        breadcrumbs={[
          { label: "Profil", to: "/profil/visi-misi" },
          { label: "Sejarah Sekolah" },
        ]}
      />

      {/* Intro */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-0.5 w-8 bg-[#F97316]" />
                <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                  Sejarah
                </span>
              </div>
              <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight leading-[1.15] mb-5">
                Tiga Dekade <br />
                Membangun Bangsa
              </h2>
              <p className="text-slate-600 text-base font-[Work_Sans] leading-relaxed mb-4">
                Sejak tahun 1994, SMA Nusantara telah berdiri sebagai lembaga
                pendidikan yang berkomitmen penuh terhadap kualitas dan
                pembentukan karakter generasi muda Indonesia.
              </p>
              <p className="text-slate-600 text-base font-[Work_Sans] leading-relaxed">
                Bermula dari sebuah gedung sederhana dengan empat kelas, kini
                SMA Nusantara telah berkembang menjadi sekolah unggulan dengan
                fasilitas bertaraf internasional, ratusan penghargaan, dan lebih
                dari 8.000 alumni yang berkontribusi di berbagai bidang.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?w=700&q=80"
                alt="Gedung SMA Nusantara"
                className="w-full object-cover aspect-video shadow-2xl"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -left-2 sm:-left-4 bg-[#F97316] text-white p-4 sm:p-5 font-[Outfit] font-bold shadow-xl">
                <p className="text-4xl font-extrabold">30+</p>
                <p className="text-sm uppercase tracking-wide">Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#F0F6FF] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                Kronologi
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Perjalanan Waktu
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line — mobile: closer to left edge */}
            <div className="absolute left-[11px] md:left-1/2 top-0 bottom-0 w-0.5 bg-[#1E3A8A]/20 md:-translate-x-1/2" />

            <div className="flex flex-col gap-8">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex gap-4 md:gap-0 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content card */}
                  <div
                    className={`flex-1 pl-8 md:pl-0 ${
                      i % 2 === 0 ? "md:pr-10 md:text-right" : "md:pl-10"
                    }`}
                  >
                    <div
                      className={`bg-white p-5 shadow-sm border-l-4 hover:shadow-md transition-shadow duration-200 ${
                        item.highlight
                          ? "border-l-[#F97316]"
                          : "border-l-[#1E3A8A]"
                      }`}
                    >
                      <p
                        className={`font-[Outfit] font-extrabold text-xl mb-1 ${
                          item.highlight ? "text-[#F97316]" : "text-[#1E3A8A]"
                        }`}
                      >
                        {item.year}
                      </p>
                      <h3 className="text-slate-800 font-[Outfit] font-bold text-base mb-2">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm font-[Work_Sans] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-[11px] md:left-1/2 -translate-x-1/2 top-5">
                    <div
                      className={`w-4 h-4 rounded-full border-2 border-white shadow ${
                        item.highlight ? "bg-[#F97316]" : "bg-[#1E3A8A]"
                      }`}
                    />
                  </div>

                  {/* Empty side for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
