import { Navbar } from "@/components/layout/Navbar";
import { Link } from "react-router-dom";

const committee: { name: string; role: string; study: string; bio: string; initials: string; color: string; }[] = [];

export default function Committee() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#f5a623]/5 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#c9921a]/5 blur-[120px]" />
      </div>

      <main className="relative container mx-auto px-4 py-14 md:py-24">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 md:p-12 text-center">
          <div className="font-mono text-xs text-[#f5a623] uppercase tracking-widest mb-3">// open positions</div>
          <h2 className="text-2xl md:text-3xl font-black mb-4">Want to Join the Committee?</h2>
          <p className="text-white/50 max-w-md mx-auto mb-8">
            We open committee applications at the start of each academic year. Any registered UNISA CS/IT student can apply.
          </p>
          <Link
            to="/contact"
            className="inline-block rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-8 py-3 font-bold text-black transition-opacity hover:opacity-90"
          >
            Get in Touch →
          </Link>
        </div>
      </main>
    </div>
  );
}
