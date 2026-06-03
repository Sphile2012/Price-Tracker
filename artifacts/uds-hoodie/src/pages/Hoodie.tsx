import { Navbar } from "@/components/layout/Navbar";

export default function Hoodie() {
  return (
    <div className="min-h-screen bg-white text-[#1a1a1a]">
      <Navbar />

      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="mb-12">
          <div className="font-mono text-sm font-semibold tracking-widest text-[#c9921a]">
            // THE HOODIE
          </div>
          <h1 className="mt-4 text-5xl font-black tracking-tight md:text-6xl lg:text-7xl">
            Wear Your <span className="text-[#c9921a]">Code</span>
          </h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <img
              src="/hoodie-real.jpeg"
              alt="UDS Hoodie"
              className="w-full rounded-2xl border border-[#c9921a]/20 object-contain shadow-lg"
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
              <div className="mt-1 font-bold tracking-wider text-[#1a1a1a]">DEVELOPER HOODIE 2026</div>
            </div>

            <div className="text-6xl font-black text-[#c9921a]">R370</div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { title: "350gsm Cotton", desc: "Premium heavyweight fleece" },
                { title: "Relaxed Fit", desc: "Oversized developer style" },
                { title: "Full Print", desc: "Front UDS + back equations" },
                { title: "Kangaroo Pocket", desc: "Deep front pocket" },
              ].map(({ title, desc }) => (
                <div key={title} className="rounded-xl border-2 border-[#c9921a]/25 bg-[#fdf6e3] p-6">
                  <div className="mb-1 font-bold text-[#c9921a]">{title}</div>
                  <div className="text-sm text-[#666]">{desc}</div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border-2 border-[#c9921a]/25 bg-[#fdf6e3] p-6 font-mono text-sm">
              <div className="text-[#aaa]">// BSc_MathsnCS limits</div>
              <div className="mt-2 font-semibold text-[#b8860b]">lim (x → ∞)</div>
              <div className="text-[#333]">f(code) = success</div>
            </div>

            <a
              href="/order"
              className="inline-flex h-14 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] text-lg font-bold text-white shadow-lg transition-opacity hover:opacity-90"
            >
              🛒 Order Now — R370
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
