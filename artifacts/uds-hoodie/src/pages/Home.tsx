import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#1a1a1a]">
      <Navbar />

      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 xl:gap-16">
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <div className="mb-6 inline-flex items-center rounded-full border border-[#c9921a]/40 bg-[#fdf6e3] px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-[#c9921a]">
                &lt; LIMITED EDITION 2026 /&gt;
              </div>
              <h1 className="mb-2 text-7xl font-black leading-none tracking-tighter md:text-8xl lg:text-9xl">
                <span className="text-[#e8620a]">U</span>
                <span className="text-[#d42b2b]">D</span>
                <span className="text-[#1a6fd4]">S</span>
              </h1>
              <div className="flex flex-col gap-1">
                <img src="/unisa-logo.png" alt="UNISA" className="h-20 w-auto object-contain self-start" />
                <span className="font-bold tracking-[0.2em] text-[#1a1a1a]">DEVELOPER SOCIETY</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#c9921a]/30 bg-[#fdf6e3] p-6 font-mono text-sm leading-relaxed md:text-base">
              <div className="text-[#999]">// developer hoodie 2026</div>
              <div className="mt-1">
                <span className="text-[#b8860b] font-semibold">return</span>{" "}
                <span className="text-[#c9921a] font-semibold">"UNISA"</span>;
              </div>
              <div className="mt-2 text-[#555]">
                <span className="text-[#d4a017]">{"{"}</span> code. solve. innovate. repeat.{" "}
                <span className="text-[#d4a017]">{"}"}</span>
              </div>
              <div className="mt-2 font-semibold text-[#b8860b]">
                ∫₀^∞ (Learn · Build · Innovate) dt = ∞
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/order"
                className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-8 text-lg font-bold text-white shadow-lg transition-opacity hover:opacity-90"
              >
                🛒 Order Now — R370
              </Link>
              <Link
                href="/hoodie"
                className="inline-flex h-14 items-center justify-center rounded-full border-2 border-[#c9921a] bg-white px-8 text-lg font-bold text-[#c9921a] transition-colors hover:bg-[#fdf6e3]"
              >
                View Details
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#ffd700]/30 via-[#f5a623]/15 to-[#c9921a]/20 blur-3xl" />
            <div className="relative">
              <img
                src="/hoodie-real.jpeg"
                alt="UDS Hoodie"
                className="rounded-2xl border border-[#c9921a]/20 object-contain drop-shadow-xl shadow-[#f5a623]/20"
              />
            </div>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-0 overflow-hidden rounded-2xl border-2 border-[#c9921a]/30 bg-gradient-to-r from-[#fdf6e3] via-white to-[#fdf6e3] md:grid-cols-3">
          <div className="flex flex-col items-center justify-center space-y-1 p-8 text-center md:items-start md:text-left">
            <span className="text-3xl font-black text-[#c9921a]">R370</span>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#888]">per hoodie</span>
          </div>
          <div className="flex flex-col items-center justify-center space-y-1 border-y-2 border-[#c9921a]/20 p-8 text-center md:border-x-2 md:border-y-0 md:items-start md:text-left">
            <span className="text-3xl font-black text-[#1a1a1a]">XS-3XL</span>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#888]">all sizes</span>
          </div>
          <div className="flex flex-col items-center justify-center space-y-1 p-8 text-center md:items-start md:text-left">
            <span className="text-3xl font-black text-[#1a1a1a]">350gsm</span>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#888]">cotton fleece</span>
          </div>
        </div>
      </main>
    </div>
  );
}
