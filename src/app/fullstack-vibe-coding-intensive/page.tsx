import { paymentDetails } from "./payment";
import { ArrowDownRight, CalendarDays, Clock3, Sparkles, CodeXml, Layers, Database, Rocket, Presentation } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/common/container";
import { Registration } from "./registration";

export const metadata = {
  title: "Fullstack Vibe Coding Intensive — From Prompt to Product",
  description: "Kelas intensif fullstack vibe coding, 2–3 Januari 2027. Bangun dan luncurkan aplikasi web pertamamu di tahun baru bersama Nonakoding.",
};

const topics = [
  [Sparkles, "AI-Powered Development", "Ubah ide jadi prompt yang menjelaskan pengguna, masalah, dan fitur utama."],
  [CodeXml, "Fullstack Vibe Coding", "Bangun antarmuka dengan bantuan AI dan hubungkan setiap tombol ke logika aplikasi."],
  [Layers, "Real-World Product Building", "Coba alur produkmu dari awal sampai akhir seperti pengguna sungguhan."],
  [Database, "Backend & Database Integration", "Simpan data di database dan tampilkan kembali saat halaman dibuka."],
  [Rocket, "Live Product Deployment", "Publikasikan aplikasimu dan bagikan tautannya untuk dicoba orang lain."],
  [Presentation, "Project Challenge & Showcase", "Ambil tantangan proyek dan tunjukkan cara kerja produkmu lewat demo."],
] as const;

export default function FullstackVibeCodingIntensive() {
  return <>
    <Navbar />
    <main className="pt-16">
      <section className="overflow-hidden bg-[radial-gradient(ellipse_at_80%_50%,#ffc6e5,transparent_58%)]">
        <Container className="grid items-center gap-14 py-14 lg:grid-cols-[1.2fr_1fr] lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-pink-dark">Nonakoding presents ✳ 2027 New Year Edition</p>
            <h1 className="my-6 text-[clamp(2.65rem,8vw,5.75rem)] leading-[.91] font-extrabold tracking-[-.065em]">Fullstack<br/> <span className="text-pink-dark">Vibe Coding</span><br/> Intensive</h1>
            <h2 className="text-3xl font-bold tracking-tight">From Prompt to Product</h2>
            <p className="mt-3 max-w-md text-lg text-stone-700">Awali 2027 dengan aplikasi web buatanmu sendiri. Dalam dua hari, kamu akan merancang tampilan, menghubungkan database, dan meluncurkan produk dengan bantuan AI.</p>
            <a href="#daftar" className="mt-7 inline-flex items-center gap-6 rounded-full bg-pink-dark px-7 py-4 font-bold text-white transition hover:bg-stone-900">Daftar sekarang <ArrowDownRight /></a>
          </div>
          <div className="relative mx-auto w-full max-w-[425px] rotate-3 rounded-3xl border-2 bg-[#221922] text-white shadow-[9px_10px_0_#e5007e]">
            <div className="flex justify-between px-6 py-5 font-mono text-xs tracking-widest"><span>● ● ●</span> CLASS PASS / 2027</div>
            <div className="relative overflow-hidden bg-[#ff92cc] py-8 text-center text-stone-950" style={{backgroundImage:"radial-gradient(#42122b55 1px, transparent 1px)",backgroundSize:"14px 14px"}}>
              <div className="absolute inset-x-6 top-1/3 h-24 -rotate-12 rounded-[100%] border-2"/>
              <Rocket className="relative mx-auto fill-white" size={144} strokeWidth={1.3}/>
              <span className="absolute top-5 left-[15%] text-5xl">✳</span>
              <span className="absolute right-[17%] bottom-7 text-4xl">✦</span>
            </div>
            <div className="p-6">
              <p className="text-xl font-bold">2-Day Fullstack Vibe Coding Intensive</p>
              <div className="my-4 border-t border-dashed border-white/40"/>
              <p className="flex items-center gap-3"><CalendarDays size={18}/> Sabtu &amp; Minggu, 2–3 Januari 2027</p>
              <p className="mt-2 flex items-center gap-3"><Clock3 size={18}/> 08.00–20.00 WIB setiap hari</p>
            </div>
          </div>
        </Container>
      </section>
      <Container className="py-20">
        <p className="font-bold uppercase tracking-widest text-pink-dark">What you’ll experience</p>
        <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-6xl">Learn. Build. Launch.</h2>
        <div className="mt-10 grid gap-x-9 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(([Icon,title,copy]) => <article key={title} className="border-t border-stone-300 pt-5">
            <Icon className="mb-4 text-pink-dark" size={30}/>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="mt-2 text-stone-600">{copy}</p>
          </article>)}
        </div>
      </Container>
      <section id="daftar" className="scroll-mt-16 bg-[#271824] text-white">
        <Container className="grid gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-5 font-bold uppercase tracking-widest text-[#ff98d1]">Pendaftaran ✳ Fullstack Vibe Coding Intensive</p>
            <h2 className="text-5xl leading-none font-extrabold tracking-tight sm:text-7xl">New Year.<br/>New Build.<br/><span className="text-[#ff98d1]">Go Live.</span></h2>
            <p className="mt-6 text-lg">2–3 Januari 2027 · 08.00–20.00 WIB</p>
            <p className="mt-3 max-w-sm text-stone-300">Kelas tatap muka di IDN Boarding School Jonggol, Jawa Barat. Siapkan bukti transfer untuk menyelesaikan pendaftaran.</p>
          </div>
          <Registration payment={paymentDetails()} active={Boolean(process.env.INTENSIVE_URL && process.env.INTENSIVE_TOKEN)} />
        </Container>
      </section>
    </main>
    <Footer />
  </>;
}
