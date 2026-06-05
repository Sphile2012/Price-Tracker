import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";

const sizes = [
  { size: "XS", chest: "86–91", length: "66" },
  { size: "S",  chest: "91–97", length: "68" },
  { size: "M",  chest: "97–102", length: "71" },
  { size: "L",  chest: "107–112", length: "74" },
  { size: "XL", chest: "112–117", length: "76" },
  { size: "2XL", chest: "122–127", length: "79" },
  { size: "3XL", chest: "132–137", length: "81" },
];

export default function Hoodie() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <main className="container mx-auto px-4 py-12 md:py-24 space-y-20">

        {/* Hero */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <img
              src="/hoodie-real.jpeg"
              alt="UDS Hoodie"
              className="w-full rounded-2xl border border-white/10 object-contain"
            />
          </div>

          <div className="flex flex-col space-y-8">
            <div>
              <div className="font-mono text-sm font-semibold tracking-widest text-[#f5a623]/70 mb-4">
                // THE HOODIE
              </div>
              <div className="mb-2 text-5xl font-black">
                <span className="text-[#e8620a]">U</span>
                <span className="text-[#d42b2b]">D</span>
                <span className="text-[#1a6fd4]">S</span>
              </div>
              <div className="flex items-center gap-3 mt-1">
                <img src="/unisa-logo.png" alt="UNISA" className="h-14 w-auto object-contain drop-shadow-lg" />
                <div className="flex flex-col leading-tight">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-white/50">University of South Africa</span>
                  <span className="text-2xl font-black tracking-wider text-white">UNISA</span>
                </div>
              </div>
              <div className="mt-2 font-bold tracking-wider text-white">DEVELOPER HOODIE 2026</div>
            </div>

            <div className="text-6xl font-black text-[#f5a623]">R370</div>

            {/* Materials */}
            <div className="rounded-xl border border-[#f5a623]/20 bg-[#111] p-6 space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#f5a623]/70">Materials &amp; Composition</div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Fabric</div>
                  <div className="font-semibold text-white">100% Cotton Fleece</div>
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Weight</div>
                  <div className="font-semibold text-white">350 gsm</div>
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Colour</div>
                  <div className="font-semibold text-white">Jet Black</div>
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Fit</div>
                  <div className="font-semibold text-white">Relaxed / Oversized</div>
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Print</div>
                  <div className="font-semibold text-white">Screen Print — Front &amp; Back</div>
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Pocket</div>
                  <div className="font-semibold text-white">Kangaroo (Front)</div>
                </div>
              </div>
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

        {/* Features */}
        <div>
          <div className="font-mono text-sm font-semibold tracking-widest text-[#f5a623]/70 mb-4">// FEATURES</div>
          <h2 className="text-3xl font-black mb-8">What You're Getting</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "🧵", title: "350gsm Cotton Fleece", desc: "Premium heavyweight fabric — warm, durable, and built to last through every deadline." },
              { icon: "📐", title: "Relaxed / Oversized Fit", desc: "Developer-approved silhouette. Roomy shoulders, dropped hem, wide sleeves." },
              { icon: "🎨", title: "Front UDS Logo Print", desc: "Large full-colour UDS lettering on the chest — orange U, red D, blue S — exactly as on the hoodie." },
              { icon: "📐", title: "Back Design", desc: "Mathematical and programming equations printed across the back — the signature UDS developer aesthetic." },
              { icon: "🦘", title: "Kangaroo Pocket", desc: "Deep double-hand front pocket. Laptop chargers not included." },
              { icon: "🖤", title: "Jet Black Colourway", desc: "Classic all-black base — goes with everything in a dev's wardrobe." },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="rounded-xl border border-[#f5a623]/20 bg-[#111] p-6">
                <div className="text-3xl mb-3">{icon}</div>
                <div className="mb-1 font-bold text-[#f5a623]">{title}</div>
                <div className="text-sm text-white/60 leading-relaxed">{desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Size Guide */}
        <div>
          <div className="font-mono text-sm font-semibold tracking-widest text-[#f5a623]/70 mb-4">// SIZE GUIDE</div>
          <h2 className="text-3xl font-black mb-2">Find Your Fit</h2>
          <p className="text-white/50 text-sm mb-8">All measurements in centimetres. This hoodie runs with a relaxed/oversized fit — size down if you prefer a slimmer look.</p>
          <div className="overflow-x-auto rounded-xl border border-[#f5a623]/20">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#f5a623]/10 text-left">
                  <th className="px-6 py-4 font-bold text-[#f5a623] uppercase tracking-wider">Size</th>
                  <th className="px-6 py-4 font-bold text-[#f5a623] uppercase tracking-wider">Chest (cm)</th>
                  <th className="px-6 py-4 font-bold text-[#f5a623] uppercase tracking-wider">Length (cm)</th>
                </tr>
              </thead>
              <tbody>
                {sizes.map((row, i) => (
                  <tr key={row.size} className={`border-t border-white/5 ${i % 2 === 0 ? "bg-[#111]" : "bg-[#0a0a0a]"}`}>
                    <td className="px-6 py-4 font-bold text-white">{row.size}</td>
                    <td className="px-6 py-4 text-white/70">{row.chest}</td>
                    <td className="px-6 py-4 text-white/70">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-white/40 text-xs mt-3">Measure around the fullest part of your chest, keeping the tape horizontal.</p>
        </div>

        {/* Care */}
        <div>
          <div className="font-mono text-sm font-semibold tracking-widest text-[#f5a623]/70 mb-4">// CARE INSTRUCTIONS</div>
          <h2 className="text-3xl font-black mb-8">Keep It Looking Fresh</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "🌊", label: "Machine wash cold", sub: "30°C max" },
              { icon: "🔄", label: "Turn inside out", sub: "protects the print" },
              { icon: "❌", label: "Do not tumble dry", sub: "lay flat to dry" },
              { icon: "🚫", label: "Do not bleach", sub: "or dry clean" },
            ].map(({ icon, label, sub }) => (
              <div key={label} className="rounded-xl border border-white/10 bg-[#111] p-5 text-center">
                <div className="text-3xl mb-2">{icon}</div>
                <div className="font-semibold text-white text-sm">{label}</div>
                <div className="text-white/40 text-xs mt-1">{sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-2xl border border-[#f5a623]/20 bg-[#111] p-10 text-center">
          <div className="text-5xl font-black text-[#f5a623] mb-2">R370</div>
          <p className="text-white/50 mb-8">Limited stock — once they're gone, they're gone.</p>
          <Link
            to="/order"
            className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-12 text-lg font-bold text-black transition-opacity hover:opacity-90"
          >
            🛒 Order Now — R370
          </Link>
        </div>

      </main>
    </div>
  );
}
