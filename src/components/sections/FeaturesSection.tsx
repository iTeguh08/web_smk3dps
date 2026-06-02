
const pillars = [
  {
    title: "Fasilitas Modern",
    description: "Laboratorium sains, komputer, dan ruang multimedia berstandar internasional.",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80",
    alt: "Laboratorium sekolah modern",
  },
  {
    title: "Guru Kompeten",
    description: "Tenaga pendidik bersertifikat dengan pengalaman mengajar lebih dari 10 tahun.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
    alt: "Guru mengajar di kelas",
  },
  {
    title: "Prestasi Internasional",
    description: "Ratusan penghargaan olimpiade, sains, dan seni di tingkat nasional dan global.",
    image:
      "https://plus.unsplash.com/premium_photo-1682974403683-591557aa631b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3R1ZGVudCUyMGFjaGlldm1lbnR8ZW58MHx8MHx8fDA%3D",
    alt: "Siswa berprestasi menerima penghargaan",
  },
  {
    title: "Ekstrakurikuler Aktif",
    description: "Lebih dari 30 kegiatan ekstrakurikuler untuk mengembangkan bakat dan minat siswa.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    alt: "Siswa berkegiatan olahraga ekstrakurikuler",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-white pt-10 md:pt-12 pb-32 md:pb-45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading — line as center pivot */}
        <div className="flex flex-col md:flex-row md:items-center mb-12">
          {/* Left: title, right-aligned toward the line */}
          <div className="flex-1 flex justify-end pr-8 md:pr-12">
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl sm:text-4xl md:text-[2.25rem] uppercase tracking-tight text-right">
              Sekolah <br />
              Berprestasi
            </h2>
          </div>

          {/* Center: thick vertical line — the pivot */}
          <div className="hidden md:block w-1 self-stretch bg-[#1E3A8A] flex-shrink-0 my-2" />

          {/* Right: paragraph, left-aligned away from the line */}
          <div className="flex-1 pl-8 md:pl-12 mt-4 md:mt-0">
            <p className="text-slate-500 text-md sm:text-base leading-relaxed font-[Work_Sans] max-w-sm">
              Sejak tahun 1994, SMA Nusantara telah mendidik ribuan siswa untuk
              menjadi pemimpin masa depan dan meraih prestasi terbaik.
            </p>
          </div>
        </div>

        {/* 4-pillar card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group relative overflow-hidden rounded-sm shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={pillar.image}
                  alt={pillar.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              {/* Title overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2460]/85 via-[#1E3A8A]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-[Outfit] font-bold text-base mb-1">
                  {pillar.title}
                </h3>
                <p className="text-blue-100 text-xs leading-snug opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-[Work_Sans]">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
