import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";

export default function Hoodie() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="mb-12">
          <div className="font-mono text-sm font-semibold tracking-widest text-[#f5a623]/70">
            // THE HOODIE
          </div>
          <h1 className="mt-4 text-5xl font-black tracking-tight md:text-6xl lg:text-7xl">
            Wear Your <span className="text-[#f5a623]">Code</span>
          </h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <img
              src="/hoodie-real.jpeg"
              alt="UDS Hoodie"
              className="w-full rounded-2xl border border-white/10 object-contain"
            />
          </div>

          <div className="flex flex-col space-y-10">
            <div>
              <div className="mb-2 text-4xl font-black">
                <span className="text-[#e8620a]">U</span>
                <span className="text-[#d42b2b]">D</span>
                <span className="text-[#1a6fd4]">S</span>
              </div>
              <img src="/unisa-logo.png" alt="UNISA" className="h-20 w-auto object-contain self-start" />
              <div className="mt-1 font-bold tracking-wider text-white">DEVELOPER HOODIE 2026</div>
            </div>

            <div className="text-6xl font-black text-[#f5a623]">R370</div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { title: "350gsm Cotton", desc: "Premium heavyweight fleece" },
                { title: "Relaxed Fit", desc: "Oversized developer style" },
                { title: "Full Print", desc: "Front UDS + back equations" },
                { title: "Kangaroo Pocket", desc: "Deep front pocket" },
              ].map(({ title, desc }) => (
                <div key={title} className="rounded-xl border border-[#f5a623]/20 bg-[#111] p-6">
                  <div className="mb-1 font-bold text-[#f5a623]">{title}</div>
                  <div className="text-sm text-white/60">{desc}</div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#f5a623]/20 bg-[#111] p-6 font-mono text-sm">
              <div className="text-white/40">// BSc_MathsnCS limits</div>
              <div className="mt-2 text-[#ffd700]">lim (x → ∞)</div>
              <div className="text-white">f(code) = success</div>
            </div>

            <Link
              to="/order"
              className="inline-flex h-14 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] text-lg font-bold text-black transition-opacity hover:opacity-90"
            >
              🛒 Order Now — R370
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
