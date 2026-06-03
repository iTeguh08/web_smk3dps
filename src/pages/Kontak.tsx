import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/layout/PageHero";

const contactInfo = [
  {
    icon: MapPin,
    label: "Alamat",
    primary: "Jl. Pendidikan No. 1, Kebayoran Baru",
    secondary: "Jakarta Selatan, DKI Jakarta 12110",
  },
  {
    icon: Phone,
    label: "Telepon",
    primary: "(021) 123-4567",
    secondary: "WhatsApp: 0812-3456-7890",
  },
  {
    icon: Mail,
    label: "Email",
    primary: "info@smanusantara.sch.id",
    secondary: "humas@smanusantara.sch.id",
  },
  {
    icon: Clock,
    label: "Jam Operasional",
    primary: "Senin – Jumat: 07.00 – 16.00 WIB",
    secondary: "Sabtu: 07.00 – 12.00 WIB",
  },
];

const subjekOptions = [
  "Pilih Subjek",
  "Informasi Umum",
  "Penerimaan Siswa Baru (PPDB)",
  "Program Beasiswa",
  "Kerjasama Institusi",
  "Pengaduan & Saran",
  "Lainnya",
];

export default function Kontak() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
  };

  return (
    <>
      <PageHero
        title="Kontak Kami"
        subtitle="Hubungi kami untuk informasi, pertanyaan, atau kerjasama. Tim kami siap membantu Anda."
        breadcrumbs={[{ label: "Kontak" }]}
      />

      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-0.5 w-8 bg-[#F97316]" />
                  <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                    Pesan
                  </span>
                </div>
                <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
                  Kirim Pesan
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="nama" className="text-slate-700 text-sm font-[Outfit] font-semibold">
                      Nama Lengkap <span className="text-[#F97316]">*</span>
                    </label>
                    <input
                      id="nama"
                      name="nama"
                      type="text"
                      required
                      placeholder="Masukkan nama lengkap"
                      className="px-4 py-3 border border-slate-200 text-slate-800 text-sm font-[Work_Sans] outline-none focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] transition-colors duration-200 placeholder-slate-400"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-slate-700 text-sm font-[Outfit] font-semibold">
                      Alamat Email <span className="text-[#F97316]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="nama@email.com"
                      className="px-4 py-3 border border-slate-200 text-slate-800 text-sm font-[Work_Sans] outline-none focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] transition-colors duration-200 placeholder-slate-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="telepon" className="text-slate-700 text-sm font-[Outfit] font-semibold">
                      Nomor Telepon
                    </label>
                    <input
                      id="telepon"
                      name="telepon"
                      type="tel"
                      placeholder="08xx-xxxx-xxxx"
                      className="px-4 py-3 border border-slate-200 text-slate-800 text-sm font-[Work_Sans] outline-none focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] transition-colors duration-200 placeholder-slate-400"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="subjek" className="text-slate-700 text-sm font-[Outfit] font-semibold">
                      Subjek <span className="text-[#F97316]">*</span>
                    </label>
                    <select
                      id="subjek"
                      name="subjek"
                      required
                      defaultValue=""
                      className="px-4 py-3 border border-slate-200 text-slate-800 text-sm font-[Work_Sans] outline-none focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] transition-colors duration-200 appearance-none bg-white cursor-pointer"
                    >
                      {subjekOptions.map((opt, i) => (
                        <option key={opt} value={i === 0 ? "" : opt} disabled={i === 0}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="pesan" className="text-slate-700 text-sm font-[Outfit] font-semibold">
                    Pesan <span className="text-[#F97316]">*</span>
                  </label>
                  <textarea
                    id="pesan"
                    name="pesan"
                    rows={6}
                    required
                    placeholder="Tulis pesan atau pertanyaan Anda di sini..."
                    className="px-4 py-3 border border-slate-200 text-slate-800 text-sm font-[Work_Sans] outline-none focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] transition-colors duration-200 placeholder-slate-400 resize-none"
                  />
                </div>

                <div className="flex items-start gap-2.5">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    required
                    className="mt-0.5 w-4 h-4 border border-slate-300 cursor-pointer accent-[#1E3A8A]"
                  />
                  <label htmlFor="consent" className="text-slate-500 text-sm font-[Work_Sans] cursor-pointer">
                    Saya setuju bahwa data yang saya berikan akan digunakan untuk keperluan komunikasi dengan SMA Nusantara.
                  </label>
                </div>

                <div>
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-[#1E3A8A] hover:bg-[#162D6E] text-white font-bold rounded-none text-sm cursor-pointer transition-colors duration-200 border-0 h-12 px-8"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Kirim Pesan
                  </Button>
                </div>
              </form>
            </div>

            {/* Contact Info & Map */}
            <div className="flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-0.5 w-8 bg-[#F97316]" />
                  <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                    Info
                  </span>
                </div>
                <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-2xl uppercase tracking-tight mb-5">
                  Informasi Kontak
                </h2>
              </div>

              <div className="flex flex-col gap-4">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  return (
                    <div
                      key={info.label}
                      className="flex items-start gap-4 bg-[#F0F6FF] p-4 border border-blue-100"
                    >
                      <div className="w-10 h-10 bg-[#1E3A8A] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-[#1E3A8A] font-[Outfit] font-bold text-sm">{info.label}</p>
                        <p className="text-slate-700 text-sm font-[Work_Sans] mt-0.5">{info.primary}</p>
                        <p className="text-slate-500 text-sm font-[Work_Sans]">{info.secondary}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Map placeholder */}
              <div className="bg-[#F0F6FF] border border-blue-100 aspect-square flex flex-col items-center justify-center gap-3 text-center p-6">
                <div className="w-12 h-12 bg-[#1E3A8A] flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-[#1E3A8A] font-[Outfit] font-bold text-sm mb-1">Peta Lokasi</p>
                  <p className="text-slate-500 text-xs font-[Work_Sans] mb-3">
                    Jl. Pendidikan No. 1, Kebayoran Baru, Jakarta Selatan
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#1E3A8A] text-white text-xs font-[Outfit] font-semibold px-4 py-2 hover:bg-[#162D6E] transition-colors duration-200 cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    Buka di Google Maps
                  </a>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-[#1E3A8A] p-5 flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-[Outfit] font-bold text-sm">Chat Langsung</p>
                  <p className="text-blue-200 text-xs font-[Work_Sans]">Respon cepat via WhatsApp</p>
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F97316] text-xs font-[Outfit] font-bold hover:text-orange-300 transition-colors duration-200 cursor-pointer"
                  >
                    0812-3456-7890 →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#F0F6FF] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-[#F97316]" />
              <span className="text-[#F97316] text-xs font-bold tracking-widest uppercase font-[Outfit]">
                FAQ
              </span>
              <div className="h-0.5 w-8 bg-[#F97316]" />
            </div>
            <h2 className="text-[#1E3A8A] font-[Outfit] font-extrabold text-3xl md:text-[2rem] uppercase tracking-tight">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>

          <div className="max-w-3xl mx-auto flex flex-col gap-4">
            {[
              {
                q: "Bagaimana cara mendaftar sebagai siswa baru SMA Nusantara?",
                a: "Pendaftaran siswa baru dilakukan secara online melalui portal PPDB di website kami. Anda dapat memilih jalur reguler, prestasi, atau afirmasi sesuai ketentuan yang berlaku.",
              },
              {
                q: "Apakah SMA Nusantara menyediakan program beasiswa?",
                a: "Ya, SMA Nusantara menyediakan program beasiswa penuh bagi siswa berprestasi dari keluarga kurang mampu. Informasi selengkapnya tersedia di halaman Berita atau hubungi kami langsung.",
              },
              {
                q: "Berapa biaya pendidikan di SMA Nusantara?",
                a: "Biaya pendidikan bervariasi tergantung jalur masuk dan program. Silakan hubungi bagian administrasi kami melalui telepon atau email untuk informasi rinci tentang biaya.",
              },
              {
                q: "Apakah ada asrama untuk siswa yang berasal dari luar Jakarta?",
                a: "SMA Nusantara saat ini tidak memiliki asrama sendiri, namun kami bekerja sama dengan beberapa boarding house di sekitar sekolah yang dapat direkomendasikan untuk siswa dari luar kota.",
              },
            ].map((faq, i) => (
              <div key={i} className="bg-white p-6 border border-slate-100 shadow-sm">
                <h3 className="text-[#1E3A8A] font-[Outfit] font-bold text-sm mb-3 flex items-start gap-2">
                  <span className="w-5 h-5 bg-[#F97316] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    Q
                  </span>
                  {faq.q}
                </h3>
                <p className="text-slate-600 text-sm font-[Work_Sans] leading-relaxed pl-7">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
