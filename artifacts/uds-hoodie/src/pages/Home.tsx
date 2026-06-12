import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { useState, useEffect } from "react";

interface Announcement {
  id: string;
  title: string;
  description: string;
  date: string;
  type: "event" | "news" | "update";
  createdAt: string;
}

const divisions = [
  { name: "Software Engineering",         desc: "Build production-grade systems, contribute to open-source, and ship real products.",               icon: "⚙️", color: "#1a6fd4" },
  { name: "Cybersecurity & Cryptography", desc: "Defend the digital frontier — CTF competitions, ethical hacking, and cryptographic protocols.",    icon: "🔐", color: "#d42b2b" },
  { name: "AI / Machine Learning",        desc: "Design intelligent systems, work with real datasets, and explore cutting-edge ML research.",        icon: "🧠", color: "#f5a623" },
  { name: "AWS Student Builder",          desc: "Cloud-native engineering on AWS — deploy, scale, and architect serverless solutions.",              icon: "☁️", color: "#e8620a" },
  { name: "Data Science",                 desc: "Turn raw data into insight — statistics, visualisation, and storytelling with data.",               icon: "📊", color: "#1a6fd4" },
  { name: "Quant Finance & Blockchain",   desc: "Where code meets capital — algorithmic trading, DeFi protocols, and financial modelling.",         icon: "₿",  color: "#f5a623" },
  { name: "Career Development",           desc: "Bridge academia and industry — CVs, interviews, networking, and industry partnerships.",           icon: "🎯", color: "#d42b2b" },
];

const stats = [
  { value: "200+", label: "Members",   sub: "Active UNISA students" },
  { value: "7",    label: "Divisions", sub: "Specialised tracks" },
  { value: "3",    label: "Partners",  sub: "Industry collaborators" },
  { value: "2026", label: "Founded",   sub: "First UNISA dev society" },
];

const TYPE_COLORS: Record<string, string> = {
  event:  "#f5a623",
  news:   "#1a6fd4",
  update: "#d42b2b",
};

function genCurve(x0: number, x1: number, step = 0.04) {
  let d = "";
  for (let x = x0; x <= x1 + step * 0.01; x += step) {
    const cx = Math.min(x, x1);
    const sx = (cx + 4) * 100;
    const sy = 190 - Math.exp(-cx * cx / 2) * 168;
    d += `${d ? "L" : "M"} ${sx.toFixed(1)} ${sy.toFixed(1)} `;
  }
  return d.trim();
}
function genRegion(x0: number, x1: number) {
  const lx = ((x1 + 4) * 100).toFixed(1);
  const rx = ((x0 + 4) * 100).toFixed(1);
  return `${genCurve(x0, x1)} L ${lx} 192 L ${rx} 192 Z`;
}

const WA_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function Home() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    setAnnouncements(JSON.parse(localStorage.getItem("uds-announcements") || "[]"));
  }, []);

  const shareWhatsApp = (a: Announcement) => {
    const text = `📢 *${a.title}*\n📅 ${new Date(a.date).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })}\n\n${a.description || ""}\n\n— UDS | Unisa Developer Society`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#f5a623]/5 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#c9921a]/5 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full bg-[#1a6fd4]/3 blur-[160px]" />
      </div>

      <main className="relative container mx-auto px-4">

        {/* ── Hero ── */}
        <section className="py-14 md:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-20 items-center">
            <div className="flex flex-col space-y-8">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#f5a623]/30 bg-gradient-to-r from-[#f5a623]/10 to-transparent px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#f5a623]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f5a623] animate-pulse" />
                Est. 2026 · UNISA
              </div>

              <div>
                <h1 className="text-[clamp(5rem,14vw,9rem)] font-black leading-none tracking-tighter">
                  <span className="text-[#e8620a]">U</span>
                  <span className="text-[#d42b2b]">D</span>
                  <span className="text-[#1a6fd4]">S</span>
                </h1>
                <div className="mt-4 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="/unisa-logo.png"
                      alt="UNISA — University of South Africa"
                      className="h-14 w-auto object-contain bg-white rounded-lg p-1 drop-shadow-lg"
                    />
                  </div>
                  <img
                    src="/uds-logo.png"
                    alt="UDS — Unisa Developer Society"
                    className="h-12 w-auto object-contain bg-white rounded-lg p-1 self-start"
                  />
                  <span className="text-sm font-extrabold tracking-[0.25em] text-white/60 uppercase">Developer Society</span>
                </div>
              </div>

              <p className="text-lg text-white/60 leading-relaxed max-w-md">
                A student-led tech community built for UNISA CS students. Code together, grow together, ship together.
              </p>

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

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/join"
                  className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-8 text-base font-black text-black shadow-lg shadow-[#f5a623]/20 transition-all hover:shadow-[#f5a623]/40 hover:scale-[1.02]"
                >
                  Join UDS →
                </Link>
                <Link
                  to="/swag"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[#f5a623]/30 bg-white/5 px-8 text-base font-bold text-[#f5a623] backdrop-blur-sm transition-all hover:bg-[#f5a623]/10 hover:border-[#f5a623]/60"
                >
                  🛒 Get the Hoodie
                </Link>
              </div>
            </div>

            {/* Hoodie image */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#c9921a]/25 via-[#f5a623]/10 to-transparent blur-[80px]" />
              <div className="relative w-full max-w-lg">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#f5a623]/10 to-transparent" />
                <img
                  src="/hoodie-real.jpeg"
                  alt="UDS Hoodie"
                  className="relative w-full rounded-3xl border border-white/10 object-contain shadow-2xl shadow-black/60"
                />
                <div className="absolute -bottom-4 -right-4 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#b8860b] via-[#f5a623] to-[#ffd700] text-black shadow-xl">
                  <span className="text-[10px] font-bold uppercase leading-none">FROM</span>
                  <span className="text-xl font-black leading-tight">R330</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats ── */}
        <section className="pb-20">
          <div className="relative overflow-hidden rounded-2xl border border-[#f5a623]/20 bg-gradient-to-r from-[#111] via-[#161616] to-[#111]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f5a623]/40 to-transparent" />
            <div className="grid grid-cols-2 divide-y divide-[#f5a623]/10 md:grid-cols-4 md:divide-x md:divide-y-0">
              {stats.map(({ value, label, sub }) => (
                <div key={label} className="flex flex-col gap-1 px-8 py-7">
                  <span className="text-4xl font-black text-[#f5a623]">{value}</span>
                  <span className="text-sm font-bold text-white">{label}</span>
                  <span className="text-xs text-white/40">{sub}</span>
                </div>
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f5a623]/20 to-transparent" />
          </div>
        </section>

        {/* ── Math & Tech Culture ── */}
        <section className="pb-24">
          <div className="text-center mb-12">
            <div className="font-mono text-xs font-semibold tracking-widest text-[#f5a623]/60 mb-3">// THE FOUNDATION</div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-3">
              Where <span className="text-[#f5a623]">Mathematics</span> meets Code
            </h2>
            <p className="text-white/40 max-w-lg mx-auto text-sm">UDS is built on calculus, statistics, algorithms, and the conviction that real engineers understand the maths beneath the abstraction.</p>
          </div>

          {/* Symbol cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { symbol: "∫₀^∞", name: "Calculus",    desc: "Integration — the area under our growth curve",     color: "#f5a623" },
              { symbol: "Σ",    name: "Statistics",   desc: "Summation of every student insight and dataset",    color: "#1a6fd4" },
              { symbol: "∇",    name: "ML / AI",      desc: "Gradient descent powering our AI division",         color: "#d42b2b" },
              { symbol: "O(n)", name: "Algorithms",   desc: "Complexity analysis — thinking at scale",           color: "#e8620a" },
            ].map(({ symbol, name, desc, color }) => (
              <div key={name} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center hover:border-white/20 transition-all group hover:-translate-y-1 duration-300">
                <div className="text-5xl md:text-6xl font-black mb-3 font-mono transition-transform group-hover:scale-110 duration-300" style={{ color }}>{symbol}</div>
                <p className="font-bold text-white text-sm mb-1">{name}</p>
                <p className="text-white/35 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* Formula block */}
          <div className="rounded-2xl border border-white/10 bg-[#0d0d0d] p-6 font-mono">
            <div className="text-white/20 text-xs mb-4 uppercase tracking-widest">// Core identities that power UDS thinking</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { eq: "∫₀^∞ e^(-x²) dx = √π/2",        label: "Gaussian Integral",  note: "Foundation of probability & statistics" },
                { eq: "P(A|B) = P(B|A)·P(A) / P(B)",    label: "Bayes' Theorem",     note: "Rational belief updating in ML" },
                { eq: "θ := θ - α · ∇L(θ)",             label: "Gradient Descent",   note: "Core of every neural network" },
              ].map(({ eq, label, note }) => (
                <div key={label} className="border border-white/8 rounded-xl p-4 hover:border-[#f5a623]/20 transition-colors">
                  <p className="text-[#f5a623] font-black text-sm md:text-base mb-2 break-all">{eq}</p>
                  <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-1">{label}</p>
                  <p className="text-white/25 text-xs">{note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Normal Distribution / Bell Curve ── */}
        <section className="pb-24">
          <div className="text-center mb-12">
            <div className="font-mono text-xs font-semibold tracking-widest text-[#f5a623]/60 mb-3">// DATA SCIENCE DIVISION</div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-3">
              The <span className="text-[#f5a623]">Normal Distribution</span>
            </h2>
            <p className="text-white/40 max-w-xl mx-auto text-sm leading-relaxed">
              The bell curve appears everywhere — exam scores, financial returns, neural activations. Statistical thinking is the lens through which UDS members see data.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d0d0d] p-6 md:p-10">
            {/* SVG bell curve */}
            <svg viewBox="0 0 800 210" className="w-full" aria-label="Normal Distribution Bell Curve">
              <defs>
                <linearGradient id="g3" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#1a6fd4" stopOpacity="0.35"/><stop offset="100%" stopColor="#1a6fd4" stopOpacity="0.05"/></linearGradient>
                <linearGradient id="g2" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#f5a623" stopOpacity="0.45"/><stop offset="100%" stopColor="#f5a623" stopOpacity="0.08"/></linearGradient>
                <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#d42b2b" stopOpacity="0.65"/><stop offset="100%" stopColor="#d42b2b" stopOpacity="0.12"/></linearGradient>
              </defs>

              {/* Baseline */}
              <line x1="0" y1="192" x2="800" y2="192" stroke="white" strokeOpacity="0.08" strokeWidth="1"/>

              {/* ±3σ region (99.7%) */}
              <path d={genRegion(-3, 3)} fill="url(#g3)" />
              {/* ±2σ region (95.4%) */}
              <path d={genRegion(-2, 2)} fill="url(#g2)" />
              {/* ±1σ region (68.3%) */}
              <path d={genRegion(-1, 1)} fill="url(#g1)" />

              {/* Sigma tick marks + labels */}
              {[-3, -2, -1, 0, 1, 2, 3].map((sig) => {
                const sx = (sig + 4) * 100;
                const label = sig === 0 ? "μ" : `${sig > 0 ? "+" : ""}${sig}σ`;
                return (
                  <g key={sig}>
                    <line x1={sx} y1="192" x2={sx} y2="198" stroke="white" strokeOpacity="0.3" strokeWidth="1"/>
                    <text x={sx} y="208" textAnchor="middle" fill="white" fillOpacity="0.4" fontSize="11" fontFamily="monospace">{label}</text>
                  </g>
                );
              })}

              {/* Sigma separator dashed lines */}
              {[-3, -2, -1, 1, 2, 3].map((sig) => (
                <line key={`d${sig}`} x1={(sig + 4) * 100} y1="22" x2={(sig + 4) * 100} y2="192"
                  stroke="white" strokeOpacity="0.07" strokeWidth="1" strokeDasharray="4 4"/>
              ))}

              {/* Bell curve outline */}
              <path d={genCurve(-4, 4)} fill="none" stroke="#f5a623" strokeWidth="2.5" strokeLinejoin="round"/>

              {/* Mean label at peak */}
              <text x="400" y="16" textAnchor="middle" fill="#f5a623" fillOpacity="0.7" fontSize="10" fontFamily="monospace">f(x) = (1/σ√2π) · e^(-(x-μ)²/2σ²)</text>
            </svg>

            {/* 68-95-99.7 rule */}
            <div className="grid grid-cols-3 gap-3 mt-8">
              {[
                { pct: "68.27%", rule: "±1σ", desc: "One standard deviation — most values cluster here", color: "#d42b2b" },
                { pct: "95.45%", rule: "±2σ", desc: "Two standard deviations — nearly all typical outcomes", color: "#f5a623" },
                { pct: "99.73%", rule: "±3σ", desc: "Three standard deviations — the empirical rule boundary", color: "#1a6fd4" },
              ].map(({ pct, rule, desc, color }) => (
                <div key={rule} className="rounded-xl border border-white/8 bg-white/3 p-4 text-center hover:border-white/15 transition-colors">
                  <div className="text-2xl md:text-3xl font-black mb-1" style={{ color }}>{pct}</div>
                  <div className="font-mono text-sm font-bold text-white mb-1">{rule}</div>
                  <div className="text-white/35 text-xs leading-relaxed hidden md:block">{desc}</div>
                </div>
              ))}
            </div>

            {/* Extra stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
              {[
                { sym: "μ", label: "Mean",              val: "Center of symmetry" },
                { sym: "σ",  label: "Std Deviation",    val: "Spread of the data" },
                { sym: "σ²", label: "Variance",         val: "σ² = E[(X−μ)²]" },
                { sym: "κ",  label: "Kurtosis",         val: "= 3 for normal" },
              ].map(({ sym, label, val }) => (
                <div key={label} className="border border-white/8 rounded-lg p-3 flex gap-3 items-center hover:border-[#f5a623]/20 transition-colors">
                  <span className="font-mono font-black text-xl text-[#f5a623] shrink-0">{sym}</span>
                  <div>
                    <div className="text-white text-xs font-bold">{label}</div>
                    <div className="text-white/30 text-[10px] font-mono">{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Announcements (live from admin) ── */}
        {announcements.length > 0 && (
          <section className="pb-24">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="font-mono text-xs font-semibold tracking-widest text-[#f5a623]/60 mb-2">// LATEST</div>
                <h2 className="text-3xl md:text-4xl font-black tracking-tighter">
                  Announcements <span className="text-[#f5a623]">&amp; Events</span>
                </h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {announcements.slice(0, 6).map((a) => (
                <div
                  key={a.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-[#f5a623]/20 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="flex flex-col items-center justify-center h-12 w-12 rounded-xl border text-center shrink-0"
                      style={{ background: `${TYPE_COLORS[a.type]}15`, borderColor: `${TYPE_COLORS[a.type]}30` }}
                    >
                      <span className="font-black text-xs leading-none" style={{ color: TYPE_COLORS[a.type] }}>
                        {new Date(a.date).toLocaleString("en-ZA", { month: "short" }).toUpperCase()}
                      </span>
                      <span className="text-white font-black text-lg leading-none">
                        {new Date(a.date).getDate()}
                      </span>
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: TYPE_COLORS[a.type] }}>
                      {a.type}
                    </p>
                  </div>
                  <h3 className="font-bold text-white mb-1">{a.title}</h3>
                  {a.description && (
                    <p className="text-white/45 text-sm leading-relaxed mt-1">{a.description}</p>
                  )}
                  <button
                    onClick={() => shareWhatsApp(a)}
                    className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-bold transition-colors"
                    style={{ background: "#25D36615", border: "1px solid #25D36630", color: "#25D366" }}
                  >
                    {WA_ICON}
                    Share on WhatsApp
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Divisions ── */}
        <section className="pb-24">
          <div className="mb-12 text-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#f5a623]/30 bg-gradient-to-r from-[#f5a623]/10 to-transparent px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#f5a623] mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f5a623] animate-pulse" />
              Divisions
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
              Find Your <span className="text-[#f5a623]">Track</span>
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">
              Seven specialised divisions. One community. Pick the track that matches your passion.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {divisions.map((div) => (
              <div
                key={div.name}
                className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `radial-gradient(circle at top left, ${div.color}10, transparent 60%)` }}
                />
                <div className="text-3xl mb-4">{div.icon}</div>
                <h3 className="font-bold text-white mb-2 leading-snug">{div.name}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{div.desc}</p>
                <div
                  className="mt-4 h-0.5 w-8 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: div.color }}
                />
              </div>
            ))}

            {/* Join CTA card */}
            <div className="rounded-2xl border border-[#f5a623]/30 bg-gradient-to-br from-[#f5a623]/10 to-transparent p-6 flex flex-col justify-between">
              <div>
                <div className="text-3xl mb-4">🚀</div>
                <h3 className="font-bold text-white mb-2">Ready to join?</h3>
                <p className="text-white/50 text-sm leading-relaxed">Applications are open for all registered UNISA CS/IT students.</p>
              </div>
              <Link
                to="/join"
                className="mt-6 inline-block rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-6 py-2.5 text-sm font-bold text-black text-center transition-opacity hover:opacity-90"
              >
                Apply Now →
              </Link>
            </div>
          </div>
        </section>

        {/* ── About strip ── */}
        <section className="pb-24">
          <div className="rounded-2xl border border-white/10 bg-[#111] overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-10 md:p-14 flex flex-col justify-center">
                <div className="font-mono text-xs font-semibold tracking-widest text-[#f5a623]/60 mb-4">// ABOUT UDS</div>
                <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
                  Built by students,<br />for students
                </h2>
                <p className="text-white/50 leading-relaxed mb-8">
                  UDS exists to bridge the gap between self-study and collaborative growth. We run workshops, hackathons, industry panels, and coding sessions — all built around the UNISA academic community.
                </p>
                <div className="flex gap-4">
                  <Link
                    to="/about"
                    className="inline-block rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-7 py-3 font-bold text-black text-sm transition-opacity hover:opacity-90"
                  >
                    Meet the Team →
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center rounded-full border border-white/10 px-7 py-3 font-bold text-white/70 text-sm hover:border-white/20 transition-colors"
                  >
                    Contact
                  </Link>
                </div>
              </div>
              <div className="bg-gradient-to-br from-[#f5a623]/5 to-[#1a6fd4]/5 p-10 md:p-14 flex flex-col justify-center gap-6 border-t md:border-t-0 md:border-l border-white/10">
                {[
                  { label: "lim (x → ∞) f(code)", result: "= success" },
                  { label: "∀ student ∈ UNISA",   result: "→ welcome" },
                  { label: "UDS.mission()",         result: "= 'grow together'" },
                ].map(({ label, result }) => (
                  <div key={label} className="font-mono text-sm">
                    <span className="text-white/40">{label} </span>
                    <span className="text-[#f5a623]">{result}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/uds-logo.png" alt="UDS" className="h-7 w-auto object-contain bg-white rounded px-1" />
            <span className="text-white/40 text-sm">© 2026 UNISA Developer Society</span>
          </div>
          <div className="flex gap-6 text-sm text-white/30">
            <Link to="/about"   className="hover:text-white/60 transition-colors">About</Link>
            <Link to="/swag"    className="hover:text-white/60 transition-colors">Swag</Link>
            <Link to="/faq"     className="hover:text-white/60 transition-colors">FAQ</Link>
            <Link to="/contact" className="hover:text-white/60 transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
