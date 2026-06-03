import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import unisaLogo from "@assets/image_1780510897068.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 xl:gap-16">
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <div className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/5 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-white/80">
                &lt; LIMITED EDITION 2026 /&gt;
              </div>
              <h1 className="mb-2 text-7xl font-black leading-none tracking-tighter md:text-8xl lg:text-9xl">
                <span className="text-[#e8620a]">U</span>
                <span className="text-[#d42b2b]">D</span>
                <span className="text-[#1a6fd4]">S</span>
              </h1>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-white/50">university of south africa</span>
                <span className="font-bold tracking-[0.2em] text-white">UNISA DEVELOPER SOCIETY</span>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#111] p-6 font-mono text-sm leading-relaxed md:text-base">
              <div className="text-white/40">// developer hoodie 2026</div>
              <div>
                <span className="text-pink-500">return</span> <span className="text-yellow-500">"UNISA"</span>;
              </div>
              <div className="mt-2 text-white/80">
                <span className="text-blue-400">{"{"}</span> code. solve. innovate. repeat. <span className="text-blue-400">{"}"}</span>
              </div>
              <div className="mt-2 text-[#e8620a]">
                ∫₀^∞ (Learn · Build · Innovate) dt = ∞
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/order"
                className="inline-flex h-14 items-center justify-center rounded-full bg-[#f5a623] px-8 text-lg font-bold text-black transition-colors hover:bg-[#e0941a]"
              >
                🛒 Order Now — R370
              </Link>
              <Link
                href="/hoodie"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/20 bg-transparent px-8 text-lg font-bold text-white transition-colors hover:bg-white/5"
              >
                View Details
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1a6fd4]/20 via-[#d42b2b]/10 to-[#e8620a]/20 blur-3xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <img
                src="/hoodie-front.png"
                alt="UDS Hoodie Front"
                className="rounded-2xl border border-white/10 bg-[#111] object-cover drop-shadow-2xl"
              />
              <img
                src="/hoodie-back.png"
                alt="UDS Hoodie Back"
                className="mt-12 rounded-2xl border border-white/10 bg-[#111] object-cover drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-6 rounded-2xl border border-white/10 bg-[#111] p-8 md:grid-cols-3">
          <div className="flex flex-col items-center justify-center space-y-1 text-center md:items-start md:text-left">
            <span className="text-3xl font-bold text-white">R370</span>
            <span className="text-sm font-medium uppercase tracking-wider text-white/50">per hoodie</span>
          </div>
          <div className="flex flex-col items-center justify-center space-y-1 border-y border-white/10 py-6 text-center md:border-x md:border-y-0 md:py-0 md:items-start md:px-8 md:text-left">
            <span className="text-3xl font-bold text-white">XS-3XL</span>
            <span className="text-sm font-medium uppercase tracking-wider text-white/50">all sizes</span>
          </div>
          <div className="flex flex-col items-center justify-center space-y-1 text-center md:items-start md:px-8 md:text-left">
            <span className="text-3xl font-bold text-white">350gsm</span>
            <span className="text-sm font-medium uppercase tracking-wider text-white/50">cotton fleece</span>
          </div>
        </div>
      </main>
    </div>
  );
}
