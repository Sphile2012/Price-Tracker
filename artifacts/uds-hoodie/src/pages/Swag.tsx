import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";

export default function Swag() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#f5a623]/5 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#c9921a]/5 blur-[120px]" />
      </div>

      <main className="relative container mx-auto px-4 py-14 md:py-24">

        {/* Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#f5a623]/30 bg-gradient-to-r from-[#f5a623]/10 to-transparent px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#f5a623] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f5a623] animate-pulse" />
            Limited Edition 2026
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            UDS <span className="text-[#f5a623]">Merch</span>
          </h1>
          <p className="text-white/50 text-lg">Represent the society. Limited batch — order before stock closes.</p>
        </div>

        {/* Pricing note */}
        <div className="mb-10 flex items-center justify-center gap-3 flex-wrap">
          <div className="rounded-full border border-[#f5a623]/30 bg-[#f5a623]/10 px-5 py-2 text-sm font-bold text-[#f5a623]">
            Members: R330
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-white/60">
            Non-members: R360
          </div>
          <Link to="/join" className="text-xs text-[#f5a623] underline underline-offset-2 hover:no-underline">
            Become a member →
          </Link>
        </div>

        {/* Product grid — single product for Phase 1 */}
        <div className="max-w-sm mx-auto md:max-w-none md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Hoodie card */}
          <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden hover:border-[#f5a623]/30 transition-all group">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#f5a623]/10 to-[#111]">
              <img
                src="/hoodie-real.jpeg"
                alt="UDS Developer Hoodie 2026"
                className="w-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="rounded-full bg-[#f5a623] px-3 py-1 text-xs font-black text-black uppercase tracking-wider">
                  Limited
                </span>
              </div>
              <div className="absolute top-4 right-4 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-center">
                <span className="text-[9px] font-bold text-white/50 uppercase leading-none">from</span>
                <span className="text-base font-black text-[#f5a623] leading-tight">R330</span>
              </div>
            </div>
            <div className="p-6">
              <p className="text-xs font-mono text-[#f5a623]/60 mb-1">// 2026 collection</p>
              <h2 className="text-xl font-black text-white mb-2">UDS Developer Hoodie</h2>
              <p className="text-white/50 text-sm leading-relaxed mb-5">
                350gsm cotton fleece. Jet black. Embroidered UDS logo. Oversized fit. Sizes XS–3XL — XL carries a R20 surcharge.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["XS", "S", "M", "L", "XL", "2XL", "3XL"].map(s => (
                  <span key={s} className="rounded-lg border border-white/10 px-2.5 py-1 text-xs font-semibold text-white/50">{s}</span>
                ))}
              </div>
              <Link
                to="/swag/hoodie"
                className="block w-full rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] py-3.5 text-center font-black text-black transition-opacity hover:opacity-90"
              >
                Order Now →
              </Link>
            </div>
          </div>

          {/* Coming soon card */}
          <div className="hidden md:flex rounded-2xl border border-dashed border-white/10 items-center justify-center p-10 text-center">
            <div>
              <div className="text-4xl mb-4 opacity-30">👕</div>
              <p className="text-white/20 font-semibold mb-1">More coming</p>
              <p className="text-white/15 text-sm">T-shirts, caps, and more in Phase 2.</p>
            </div>
          </div>

        </div>

        {/* Info strip */}
        <div className="mt-16 grid gap-4 md:grid-cols-4">
          {[
            { icon: "🧵", label: "350gsm Fleece", sub: "Premium heavyweight cotton" },
            { icon: "📦", label: "PAXI Delivery",  sub: "Store-to-store or door-to-door" },
            { icon: "💳", label: "EFT Payment",    sub: "Secure bank transfer" },
            { icon: "🎓", label: "UNISA Official", sub: "Society-endorsed merch" },
          ].map(({ icon, label, sub }) => (
            <div key={label} className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 flex items-center gap-3">
              <span className="text-2xl">{icon}</span>
              <div>
                <p className="font-bold text-white text-sm">{label}</p>
                <p className="text-white/40 text-xs">{sub}</p>
              </div>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}
