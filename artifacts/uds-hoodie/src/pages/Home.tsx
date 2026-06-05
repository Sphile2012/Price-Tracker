import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 xl:gap-16">
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <div className="mb-6 inline-flex items-center rounded-full border border-[#f5a623]/40 bg-[#f5a623]/10 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-[#f5a623]">
                &lt; LIMITED EDITION 2026 /&gt;
              </div>
              <h1 className="mb-2 text-7xl font-black leading-none tracking-tighter md:text-8xl lg:text-9xl">
                <span className="text-[#e8620a]">U</span>
                <span className="text-[#d42b2b]">D</span>
                <span className="text-[#1a6fd4]">S</span>
              </h1>
              <div className="flex flex-col gap-1">
                <img src="/unisa-logo.png" alt="UNISA" className="h-20 w-auto object-contain self-start" />
                <span className="font-bold tracking-[0.2em] text-white">DEVELOPER SOCIETY</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#f5a623]/20 bg-[#111] p-6 font-mono text-sm leading-relaxed md:text-base">
              <div className="text-white/40">// developer hoodie 2026</div>
              <div className="mt-1">
                <span className="text-[#d4a017]">return</span>{" "}
                <span className="text-[#ffd700]">"UNISA"</span>;
              </div>
              <div className="mt-2 text-white/80">
                <span className="text-[#f5a623]">{"{"}</span> code. solve. innovate. repeat.{" "}
                <span className="text-[#f5a623]">{"}"}</span>
              </div>
              <div className="mt-2 text-[#c9921a]">
                ∫₀^∞ (Learn · Build · Innovate) dt = ∞
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/order"
                className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-8 text-lg font-bold text-black transition-opacity hover:opacity-90"
              >
                🛒 Order Now — R370
              </Link>
              <Link
                to="/hoodie"
                className="inline-flex h-14 items-center justify-center rounded-full border border-[#f5a623]/40 bg-transparent px-8 text-lg font-bold text-[#f5a623] transition-colors hover:bg-[#f5a623]/10"
              >
                View Details
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#c9921a]/20 via-[#f5a623]/10 to-[#ffd700]/20 blur-3xl" />
            <div className="relative">
              <img
                src="/hoodie-real.jpeg"
                alt="UDS Hoodie"
                className="rounded-2xl border border-white/10 object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-0 overflow-hidden rounded-2xl border border-[#f5a623]/20 bg-[#111] md:grid-cols-3">
          <div className="flex flex-col items-center justify-center space-y-1 p-8 text-center md:items-start md:text-left">
            <span className="text-3xl font-black text-[#f5a623]">R370</span>
            <span className="text-sm font-semibold uppercase tracking-wider text-white/50">per hoodie</span>
          </div>
          <div className="flex flex-col items-center justify-center space-y-1 border-y border-[#f5a623]/20 p-8 text-center md:border-x md:border-y-0 md:items-start md:text-left">
            <span className="text-3xl font-black text-white">XS-3XL</span>
            <span className="text-sm font-semibold uppercase tracking-wider text-white/50">all sizes</span>
          </div>
          <div className="flex flex-col items-center justify-center space-y-1 p-8 text-center md:items-start md:text-left">
            <span className="text-3xl font-black text-white">350gsm</span>
            <span className="text-sm font-semibold uppercase tracking-wider text-white/50">cotton fleece</span>
          </div>
        </div>
      </main>
    </div>
  );
}
