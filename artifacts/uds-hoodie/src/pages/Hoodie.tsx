import { Navbar } from "@/components/layout/Navbar";

export default function Hoodie() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="mb-12">
          <div className="font-mono text-sm font-medium tracking-widest text-white/40">
            // THE HOODIE
          </div>
          <h1 className="mt-4 text-5xl font-black tracking-tight md:text-6xl lg:text-7xl">
            Wear Your <span className="text-[#f5a623]">Code</span>
          </h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <img
              src="/hoodie-front.png"
              alt="UDS Hoodie Front"
              className="w-full rounded-2xl border border-white/10 bg-[#111] object-cover"
            />
            <img
              src="/hoodie-back.png"
              alt="UDS Hoodie Back"
              className="w-full rounded-2xl border border-white/10 bg-[#111] object-cover"
            />
          </div>

          <div className="flex flex-col space-y-10">
            <div>
              <div className="mb-2 text-4xl font-black">
                <span className="text-[#e8620a]">U</span>
                <span className="text-[#d42b2b]">D</span>
                <span className="text-[#1a6fd4]">S</span>
              </div>
              <div className="text-sm font-medium text-white/50">university of south africa</div>
              <div className="font-bold tracking-wider text-white">UNISA DEVELOPER HOODIE 2026</div>
            </div>

            <div className="text-6xl font-black text-[#f5a623]">R370</div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#111] p-6">
                <div className="mb-2 font-bold text-white">350gsm Cotton</div>
                <div className="text-sm text-white/60">Premium heavyweight fleece</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#111] p-6">
                <div className="mb-2 font-bold text-white">Relaxed Fit</div>
                <div className="text-sm text-white/60">Oversized developer style</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#111] p-6">
                <div className="mb-2 font-bold text-white">Full Print</div>
                <div className="text-sm text-white/60">Front UDS + back equations</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#111] p-6">
                <div className="mb-2 font-bold text-white">Kangaroo Pocket</div>
                <div className="text-sm text-white/60">Deep front pocket</div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#111] p-6 font-mono text-sm">
              <div className="text-white/40">// BSc_MathsnCS limits</div>
              <div className="mt-2 text-[#1a6fd4]">
                lim (x → ∞)
              </div>
              <div className="text-white">
                f(code) = success
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
