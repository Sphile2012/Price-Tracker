import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar />

      {/* Ambient background blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#f5a623]/5 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#c9921a]/5 blur-[120px]" />
      </div>

      <main className="relative container mx-auto px-4 py-14 md:py-24">

        {/* Hero */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-20 items-center">
          <div className="flex flex-col space-y-8">

            {/* Badge */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#f5a623]/30 bg-gradient-to-r from-[#f5a623]/10 to-transparent px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#f5a623]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f5a623] animate-pulse" />
              Limited Edition 2026
            </div>

            {/* Title */}
            <div>
              <h1 className="text-[clamp(5rem,14vw,9rem)] font-black leading-none tracking-tighter">
                <span className="text-[#e8620a]">U</span>
                <span className="text-[#d42b2b]">D</span>
                <span className="text-[#1a6fd4]">S</span>
              </h1>
              <div className="mt-2 flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <img src="/unisa-logo.png" alt="UNISA" className="h-14 w-auto object-contain drop-shadow-lg" />
                  <div className="flex flex-col leading-tight">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-white/50">University of South Africa</span>
                    <span className="text-2xl font-black tracking-wider text-white">UNISA</span>
                  </div>
                </div>
                <span className="text-sm font-extrabold tracking-[0.25em] text-white/80 uppercase">Developer Society</span>
              </div>
            </div>

            {/* Code snippet */}
            <div className="relative rounded-2xl border border-white/10 bg-[#0f0f0f] p-6 font-mono text-sm leading-7 shadow-xl">
              <div className="absolute top-4 right-4 flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
              </div>
              <div className="text-white/30 text-xs mb-2">// developer_hoodie.ts — 2026</div>
              <div>
                <span className="text-[#d4a017]">const</span>{" "}
                <span className="text-white">hoodie</span>{" "}
                <span className="text-white/50">=</span>{" "}
                <span className="text-[#ffd700]">"UNISA"</span>;
              </div>
              <div className="mt-1 text-white/70">
                <span className="text-[#f5a623]">{"{"}</span>{" "}
                code. solve. innovate. repeat.{" "}
                <span className="text-[#f5a623]">{"}"}</span>
              </div>
              <div className="mt-1 text-[#c9921a]">
                <span className="text-white/30">{"// "}</span>∫₀^∞ (Learn · Build · Innovate) dt = ∞
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/order"
                className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-8 text-base font-black text-black shadow-lg shadow-[#f5a623]/20 transition-all hover:shadow-[#f5a623]/40 hover:scale-[1.02]"
              >
                🛒 Order Now — R370
              </Link>
              <Link
                to="/hoodie"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[#f5a623]/30 bg-white/5 px-8 text-base font-bold text-[#f5a623] backdrop-blur-sm transition-all hover:bg-[#f5a623]/10 hover:border-[#f5a623]/60"
              >
                View Details →
              </Link>
            </div>
          </div>

          {/* Product image */}
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-radial-gradient rounded-full bg-gradient-to-tr from-[#c9921a]/25 via-[#f5a623]/10 to-transparent blur-[80px]" />
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#f5a623]/10 to-transparent" />
              <img
                src="/hoodie-real.jpeg"
                alt="UDS Hoodie"
                className="relative w-full rounded-3xl border border-white/10 object-contain shadow-2xl shadow-black/60"
              />
              {/* Price badge */}
              <div className="absolute -bottom-4 -right-4 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#b8860b] via-[#f5a623] to-[#ffd700] text-black shadow-xl">
                <span className="text-[10px] font-bold uppercase leading-none">ONLY</span>
                <span className="text-xl font-black leading-tight">R370</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 md:mt-28">
          <div className="relative overflow-hidden rounded-2xl border border-[#f5a623]/20 bg-gradient-to-r from-[#111] via-[#161616] to-[#111]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f5a623]/40 to-transparent" />
            <div className="grid grid-cols-1 divide-y divide-[#f5a623]/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {[
                { value: "R370", label: "Per Hoodie", sub: "All-in, no hidden costs", gold: true },
                { value: "XS–3XL", label: "All Sizes", sub: "7 sizes available", gold: false },
                { value: "350gsm", label: "Cotton Fleece", sub: "Premium heavyweight fabric", gold: false },
              ].map(({ value, label, sub, gold }) => (
                <div key={label} className="flex flex-col gap-1 px-8 py-7">
                  <span className={`text-4xl font-black ${gold ? "text-[#f5a623]" : "text-white"}`}>{value}</span>
                  <span className="text-sm font-bold text-white">{label}</span>
                  <span className="text-xs text-white/40">{sub}</span>
                </div>
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f5a623]/20 to-transparent" />
          </div>
        </div>

      </main>
    </div>
  );
}
