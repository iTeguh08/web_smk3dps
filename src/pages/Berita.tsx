import { Calendar, ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";

interface Article {
  id: number;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  featured?: boolean;
}

const articles: Article[] = [
  {
    id: 1,
    title: "SMA Nusantara Raih Penghargaan Sekolah Terbaik Tingkat Nasional 2024",
    category: "Prestasi",
    date: "28 November 2024",
    excerpt:
      "SMA Nusantara berhasil meraih penghargaan bergengsi sebagai Sekolah Menengah Atas Terbaik Tingkat Nasional dari Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. Penghargaan ini diraih atas komitmen konsisten dalam peningkatan mutu pendidikan.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
    featured: true,
  },
  {
    id: 2,
    title: "Tim Olimpiade Matematika SMA Nusantara Raih Emas di OSN 2024",
    category: "Prestasi",
    date: "15 November 2024",
    excerpt:
      "Sebanyak 3 siswa SMA Nusantara berhasil meraih medali emas di ajang Olimpiade Sains Nasional (OSN) cabang Matematika tingkat nasional di Jakarta.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80",
  },
  {
    id: 3,
    title: "Peluncuran Program Beasiswa Unggulan 2025 Dibuka untuk Siswa Berprestasi",
    category: "Pengumuman",
    date: "10 November 2024",
    excerpt:
      "SMA Nusantara membuka pendaftaran program beasiswa penuh untuk tahun pelajaran 2025/2026 bagi calon siswa dari keluarga kurang mampu namun berprestasi akademik tinggi.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
  },
  {
    id: 4,
    title: "Workshop Coding Nasional: 500 Pelajar SMA Belajar AI dan Machine Learning",
    category: "Kegiatan",
    date: "5 November 2024",
    excerpt:
      "SMA Nusantara menjadi tuan rumah Workshop Coding Nasional yang dihadiri lebih dari 500 pelajar SMA se-Jakarta, belajar langsung tentang kecerdasan buatan dari praktisi industri teknologi.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
  },
  {
    id: 5,
    title: "Tim Robotika Nusantara Borong Silver Medal di Kompetisi Asia 2024",
    category: "Prestasi",
    date: "28 Oktober 2024",
    excerpt:
      "Tim Robotika SMA Nusantara kembali mengharumkan nama sekolah dengan meraih Silver Medal pada kompetisi robotika bergengsi tingkat Asia Tenggara yang diselenggarakan di Singapura.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
  },
  {
    id: 6,
    title: "Kunjungan Delegasi Universitas Nasional Australia ke SMA Nusantara",
    category: "Kegiatan",
    date: "20 Oktober 2024",
    excerpt:
      "Delegasi dari Australian National University (ANU) mengunjungi SMA Nusantara untuk menjajaki kerjasama pertukaran pelajar dan program beasiswa bagi lulusan terbaik.",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=600&q=80",
  },
  {
    id: 7,
    title: "Pengumuman Penerimaan Peserta Didik Baru (PPDB) Tahun 2025/2026",
    category: "Pengumuman",
    date: "15 Oktober 2024",
    excerpt:
      "SMA Nusantara resmi membuka pendaftaran Penerimaan Peserta Didik Baru (PPDB) tahun pelajaran 2025/2026. Tersedia jalur prestasi, reguler, dan afirmasi.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
  },
  {
    id: 8,
    title: "Festival Seni dan Budaya Nusantara 2024: Merayakan Keberagaman Indonesia",
    category: "Kegiatan",
    date: "5 Oktober 2024",
    excerpt:
      "Festival Seni dan Budaya Tahunan SMA Nusantara 2024 sukses digelar dengan menampilkan 40 pertunjukan seni dari berbagai daerah Indonesia, dihadiri lebih dari 2.000 penonton.",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80",
  },
  {
    id: 9,
    title: "Implementasi Kurikulum Merdeka Belajar: Evaluasi Semester Pertama",
    category: "Akademik",
    date: "25 September 2024",
    excerpt:
      "Wakasek Bidang Kurikulum memaparkan hasil evaluasi implementasi Kurikulum Merdeka Belajar semester pertama, dengan peningkatan signifikan pada keterlibatan dan prestasi siswa.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
  },
];

const categories = ["Semua", "Prestasi", "Kegiatan", "Pengumuman", "Akademik"];

const categoryColors: Record<string, string> = {
  Prestasi: "bg-[#F97316] text-white",
  Kegiatan: "bg-[#1E3A8A] text-white",
  Pengumuman: "bg-purple-600 text-white",
  Akademik: "bg-emerald-600 text-white",
};

export default function Berita() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const featured = articles.find((a) => a.featured);
  const regular = articles.filter((a) => !a.featured);
  const filtered =
    activeCategory === "Semua"
      ? regular
      : regular.filter((a) => a.category === activeCategory);

  return (
    <>
      <PageHero
        title="Berita & Pengumuman"
        subtitle="Informasi terkini seputar kegiatan, prestasi, dan pengumuman resmi SMA Nusantara."
        breadcrumbs={[{ label: "Berita" }]}
      />

      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Featured Article */}
          {featured && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-5">
                <div className="h-0.5 w-8 bg-[#F97316]" />
                <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                  Berita Utama
                </span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 shadow-lg overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow duration-300 lg:min-h-[320px]">
                <div className="relative overflow-hidden aspect-video lg:aspect-auto lg:min-h-[280px]">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                  />
                  <span className={`absolute top-4 left-4 text-xs font-bold font-[Outfit] uppercase tracking-wider px-3 py-1 ${categoryColors[featured.category]}`}>
                    {featured.category}
                  </span>
                </div>
                <div className="bg-[#F0F6FF] p-8 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-[Work_Sans] mb-4">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    {featured.date}
                  </div>
                  <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-2xl md:text-3xl leading-tight mb-4">
                    {featured.title}
                  </h2>
                  <p className="text-slate-600 font-[Work_Sans] leading-relaxed mb-6 line-clamp-3">
                    {featured.excerpt}
                  </p>
                  <Button className="bg-[#1E3A8A] hover:bg-[#162D6E] text-white font-semibold rounded-none text-sm self-start cursor-pointer transition-colors duration-200 border-0">
                    Baca Selengkapnya
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm font-[Outfit] font-semibold transition-colors duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#1E3A8A] text-white"
                    : "bg-[#F0F6FF] text-slate-600 hover:bg-[#1E3A8A] hover:text-white border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Article Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300 group cursor-pointer overflow-hidden flex flex-col"
              >
                {/* Thumbnail */}
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className={`absolute top-3 left-3 text-[10px] font-bold font-[Outfit] uppercase tracking-wider px-2 py-0.5 ${categoryColors[article.category]}`}>
                    {article.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-[Work_Sans] mb-3">
                    <Calendar className="w-3 h-3 shrink-0" />
                    {article.date}
                    <span className="text-slate-200">|</span>
                    <Tag className="w-3 h-3 shrink-0" />
                    {article.category}
                  </div>
                  <h3 className="text-[#1E3A8A] font-[Outfit] font-bold text-base leading-tight mb-3 line-clamp-2 group-hover:text-[#F97316] transition-colors duration-200">
                    {article.title}
                  </h3>
                  <p className="text-slate-500 text-sm font-[Work_Sans] leading-relaxed line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <Link
                      to="#"
                      className="flex items-center gap-1 text-[#1E3A8A] font-[Outfit] font-semibold text-sm hover:text-[#F97316] transition-colors duration-200 group/link"
                    >
                      Baca Selengkapnya
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load more */}
          <div className="mt-10 text-center">
            <Button
              variant="outline"
              size="lg"
              className="border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white rounded-none font-semibold text-sm cursor-pointer transition-all duration-200"
            >
              Muat Berita Lainnya
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
