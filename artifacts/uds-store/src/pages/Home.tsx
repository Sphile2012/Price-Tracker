import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import { useRef, useState, useEffect } from "react";
import { UDSLogo } from "@/components/UDSLogo";
import { ArrowRight, Code2, Users, Cpu, ShoppingBag, Megaphone, Calendar } from "lucide-react";
import type { Announcement } from "@/pages/Admin";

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

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    setAnnouncements(JSON.parse(localStorage.getItem("uds-announcements") || "[]"));
  }, []);

  return (
    <div className="w-full overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]">
        {/* background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#D4941A]/12 blur-[140px]" />
        </div>

        <div className="container mx-auto px-6 lg:px-12 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-24 pb-16">

          {/* ── LEFT ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            {/* pill badge */}
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 w-fit" style={{ background: "#D4941A" }}>
              <span className="font-mono text-xs font-bold text-black uppercase tracking-widest">★ Est. 2026 · UNISA</span>
            </div>

            {/* UDS logo — kept as-is */}
            <div>
              <UDSLogo size="lg" showIcon />
            </div>

            {/* UNISA institution line */}
            <div className="flex items-center gap-3">
              <img src="/unisa-logo.png" alt="UNISA — University of South Africa" className="h-14 w-auto bg-white rounded-lg p-1" />
            </div>

            {/* sub-label */}
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">Developer Society</p>

            {/* description */}
            <p className="font-sans text-white/70 text-base leading-relaxed max-w-sm">
              A student-led tech community built for UNISA CS students. Code together, grow together, ship together.
            </p>

            {/* mini terminal */}
            <div className="bg-[#111] border border-white/10 overflow-hidden max-w-sm">
              <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/8 bg-[#0d0d0d]">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#B8232A" }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#D4941A" }} />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                <span className="font-mono text-[10px] text-white/25 ml-2">developer_hoodie.ts — 2026</span>
              </div>
              <div className="px-5 py-4 font-mono text-xs leading-6">
                <p className="text-white/30">{"// developer_hoodie.ts - 2026"}</p>
                <p><span style={{ color: "#D4941A" }}>const</span> <span className="text-white/70">hoodie</span> <span className="text-white/40">=</span> <span style={{ color: "#B8232A" }}>"UNISA"</span><span className="text-white/40">;</span></p>
                <p className="text-white/40">{"{ code. solve. innovate. repeat. }"}</p>
                <p className="text-white/25">{"// ∫₀^∞ (Learn · Build · Innovate) dt = ∞"}</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/join"
                data-testid="link-join-uds"
                className="group inline-flex items-center gap-2 font-display font-bold uppercase tracking-widest px-7 py-3.5 text-sm rounded-full"
                style={{ background: "#D4941A", color: "#000" }}
              >
                Join UDS
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/product/uds-signature-hoodie"
                data-testid="link-get-hoodie"
                className="inline-flex items-center gap-2 font-display font-bold uppercase tracking-widest px-7 py-3.5 text-sm border border-white/20 text-white hover:border-white/50 transition-colors rounded-full"
              >
                <Code2 className="w-4 h-4" />
                Get the Hoodie
              </Link>
            </div>
          </motion.div>

          {/* ── RIGHT — hoodie card ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center"
          >
            <div className="relative bg-white/95 rounded-2xl overflow-hidden shadow-2xl w-full max-w-md">
              <img
                src="/uds-hoodie.jpeg"
                alt="UDS Signature Hoodie — Front &amp; Back"
                className="w-full h-auto object-contain"
              />

              {/* FROM R330 badge */}
              <div
                className="absolute bottom-5 right-5 w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-lg"
                style={{ background: "#D4941A" }}
              >
                <span className="font-mono text-[8px] font-bold text-black uppercase tracking-wider leading-none">FROM</span>
                <span className="font-display font-black text-base text-black leading-none">R330</span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ── FEATURES STRIP ── */}
      <section className="bg-[#111] border-b border-white/8">
        <div className="container mx-auto px-6 lg:px-12 py-16">
          <Section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Code2,     color: "#D4941A", title: "Real Code",       body: "C++ algorithm printed on every hoodie straight from our degree challenges." },
              { icon: Users,     color: "#B8232A", title: "CS Community",    body: "A growing society of computing students across all UNISA programs." },
              { icon: Cpu,       color: "#1E3A78", title: "Tech Culture",    body: "Hackathons, workshops, algorithm challenges and networking events." },
              { icon: ShoppingBag, color: "#D4941A", title: "Limited Drop", body: "Season 01 is a limited production run. Once it's gone, it's gone." },
            ].map(({ icon: Icon, color, title, body }) => (
              <motion.div key={title} variants={fadeUp} className="flex flex-col gap-3">
                <div className="w-10 h-10 flex items-center justify-center border border-white/10 mb-1">
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <h3 className="font-display font-bold text-white uppercase tracking-wide text-sm">{title}</h3>
                <p className="font-sans text-white/50 text-sm leading-relaxed">{body}</p>
              </motion.div>
            ))}
          </Section>
        </div>
      </section>

      {/* ── MATH & TECH CULTURE ── */}
      <section className="py-20 bg-[#0a0a0a] border-t border-white/8">
        <div className="container mx-auto px-6 lg:px-12">
          <Section>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 mb-3">// The Foundation</p>
              <h2 className="font-display font-black text-3xl md:text-4xl uppercase tracking-tighter text-white mb-3">
                WHERE <span style={{ color: "#D4941A" }}>MATHEMATICS</span> MEETS CODE
              </h2>
              <p className="font-mono text-xs text-white/40 max-w-md mx-auto">UDS is built on calculus, statistics, and algorithms — real engineers understand the maths beneath the abstraction.</p>
            </motion.div>

            {/* Symbol cards */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {[
                { symbol: "∫₀^∞", name: "Calculus",   desc: "Integration — area under our growth curve",  color: "#D4941A" },
                { symbol: "Σ",    name: "Statistics",  desc: "Summation of every insight and dataset",     color: "#1E3A78" },
                { symbol: "∇",    name: "ML / AI",     desc: "Gradient descent & optimisation",            color: "#B8232A" },
                { symbol: "O(n)", name: "Algorithms",  desc: "Complexity analysis — thinking at scale",    color: "#D4941A" },
              ].map(({ symbol, name, desc, color }) => (
                <div key={name} className="border border-white/10 bg-white/3 p-5 text-center group hover:border-white/20 transition-colors">
                  <div className="font-display font-black text-5xl mb-3 font-mono" style={{ color }}>{symbol}</div>
                  <p className="font-display font-bold text-white text-xs uppercase tracking-wide mb-1">{name}</p>
                  <p className="font-mono text-[10px] text-white/35 leading-relaxed">{desc}</p>
                </div>
              ))}
            </motion.div>

            {/* Formula block */}
            <motion.div variants={fadeUp} className="border border-white/10 bg-[#0d0d0d] p-6 font-mono">
              <p className="text-white/20 text-[10px] uppercase tracking-widest mb-4">// Core identities that power UDS thinking</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { eq: "∫₀^∞ e^(-x²) dx = √π/2",     label: "Gaussian Integral",  note: "Foundation of probability & statistics" },
                  { eq: "P(A|B) = P(B|A)·P(A) / P(B)", label: "Bayes' Theorem",     note: "Rational belief updating in ML" },
                  { eq: "θ := θ − α · ∇L(θ)",          label: "Gradient Descent",   note: "Core of every neural network" },
                ].map(({ eq, label, note }) => (
                  <div key={label} className="border border-white/8 p-4 hover:border-white/15 transition-colors">
                    <p className="font-bold text-sm mb-2 break-all" style={{ color: "#D4941A" }}>{eq}</p>
                    <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-1">{label}</p>
                    <p className="text-white/25 text-[10px]">{note}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </Section>
        </div>
      </section>

      {/* ── NORMAL DISTRIBUTION / BELL CURVE ── */}
      <section className="py-20 bg-[#0d0d0d] border-t border-white/8">
        <div className="container mx-auto px-6 lg:px-12">
          <Section>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 mb-3">// Data Science Division</p>
              <h2 className="font-display font-black text-3xl md:text-4xl uppercase tracking-tighter text-white mb-3">
                The <span style={{ color: "#D4941A" }}>Normal Distribution</span>
              </h2>
              <p className="font-mono text-xs text-white/40 max-w-md mx-auto leading-relaxed">
                The bell curve appears in exam scores, financial returns, and neural activations. Statistical thinking is how UDS members read the world.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="border border-white/10 bg-[#0a0a0a] p-6 md:p-10">
              {/* SVG bell curve */}
              <svg viewBox="0 0 800 210" className="w-full" aria-label="Normal Distribution Bell Curve">
                <defs>
                  <linearGradient id="sg3" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#1E3A78" stopOpacity="0.4"/><stop offset="100%" stopColor="#1E3A78" stopOpacity="0.05"/></linearGradient>
                  <linearGradient id="sg2" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#D4941A" stopOpacity="0.5"/><stop offset="100%" stopColor="#D4941A" stopOpacity="0.08"/></linearGradient>
                  <linearGradient id="sg1" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#B8232A" stopOpacity="0.7"/><stop offset="100%" stopColor="#B8232A" stopOpacity="0.1"/></linearGradient>
                </defs>

                <line x1="0" y1="192" x2="800" y2="192" stroke="white" strokeOpacity="0.08" strokeWidth="1"/>

                <path d={genRegion(-3, 3)} fill="url(#sg3)" />
                <path d={genRegion(-2, 2)} fill="url(#sg2)" />
                <path d={genRegion(-1, 1)} fill="url(#sg1)" />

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

                {[-3, -2, -1, 1, 2, 3].map((sig) => (
                  <line key={`d${sig}`} x1={(sig + 4) * 100} y1="22" x2={(sig + 4) * 100} y2="192"
                    stroke="white" strokeOpacity="0.07" strokeWidth="1" strokeDasharray="4 4"/>
                ))}

                <path d={genCurve(-4, 4)} fill="none" stroke="#D4941A" strokeWidth="2.5" strokeLinejoin="round"/>

                <text x="400" y="16" textAnchor="middle" fill="#D4941A" fillOpacity="0.6" fontSize="10" fontFamily="monospace">f(x) = (1/σ√2π) · e^(-(x-μ)²/2σ²)</text>
              </svg>

              {/* 68-95-99.7 rule */}
              <div className="grid grid-cols-3 gap-3 mt-8">
                {[
                  { pct: "68.27%", rule: "±1σ", desc: "One standard deviation", color: "#B8232A" },
                  { pct: "95.45%", rule: "±2σ", desc: "Two standard deviations", color: "#D4941A" },
                  { pct: "99.73%", rule: "±3σ", desc: "Empirical rule boundary", color: "#1E3A78" },
                ].map(({ pct, rule, desc, color }) => (
                  <div key={rule} className="border border-white/8 p-4 text-center hover:border-white/15 transition-colors">
                    <div className="font-display font-black text-2xl md:text-3xl mb-1" style={{ color }}>{pct}</div>
                    <div className="font-mono text-sm font-bold text-white mb-1">{rule}</div>
                    <div className="font-mono text-[10px] text-white/35 hidden md:block">{desc}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                {[
                  { sym: "μ",  label: "Mean",         val: "Center of symmetry" },
                  { sym: "σ",  label: "Std Deviation", val: "Spread of the data" },
                  { sym: "σ²", label: "Variance",      val: "σ² = E[(X−μ)²]" },
                  { sym: "κ",  label: "Kurtosis",      val: "= 3 for normal dist" },
                ].map(({ sym, label, val }) => (
                  <div key={label} className="border border-white/8 p-3 flex gap-3 items-center hover:border-white/15 transition-colors">
                    <span className="font-mono font-black text-xl shrink-0" style={{ color: "#D4941A" }}>{sym}</span>
                    <div>
                      <div className="font-display font-bold text-white text-xs uppercase tracking-wide">{label}</div>
                      <div className="font-mono text-[10px] text-white/30">{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </Section>
        </div>
      </section>

      {/* ── ANNOUNCEMENTS ── */}
      {announcements.length > 0 && (
        <section className="py-20 bg-[#0a0a0a] border-t border-white/8">
          <div className="container mx-auto px-6 lg:px-12">
            <Section>
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-10">
                <Megaphone className="w-5 h-5" style={{ color: "#D4941A" }} />
                <p className="font-mono text-xs uppercase tracking-widest text-white/50">UDS Announcements</p>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {announcements.map((a) => {
                  const typeColor = a.type === "event" ? "#D4941A" : a.type === "news" ? "#1E3A78" : "#B8232A";
                  return (
                    <motion.div
                      key={a.id}
                      variants={fadeUp}
                      className="border border-white/10 bg-white/3 p-5 flex flex-col gap-3 hover:border-white/20 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span
                          className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 font-bold"
                          style={{ background: typeColor, color: "#fff" }}
                        >
                          {a.type}
                        </span>
                        <span className="flex items-center gap-1.5 font-mono text-[10px] text-white/30 uppercase tracking-widest">
                          <Calendar className="w-3 h-3" />
                          {new Date(a.date).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" })}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-white text-base leading-tight">{a.title}</h3>
                      {a.description && (
                        <p className="font-mono text-xs text-white/50 leading-relaxed">{a.description}</p>
                      )}
                      <button
                        onClick={() => {
                          const text = `📢 *${a.title}*\n📅 ${new Date(a.date).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })}\n\n${a.description || ""}\n\n— UDS | Unisa Developer Society`;
                          window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
                        }}
                        className="mt-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest font-bold py-2 px-3 transition-colors"
                        style={{ background: "#25D36615", border: "1px solid #25D36630", color: "#25D366" }}
                      >
                        {WA_ICON}
                        Share on WhatsApp
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </Section>
          </div>
        </section>
      )}

      {/* ── PRODUCT SPOTLIGHT ── */}
      <section className="py-28 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-12">
          <Section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* image grid */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3">
              <div className="col-span-2 overflow-hidden relative">
                <img
                  src="/uds-hoodie.jpeg"
                  alt="UDS Hoodie — Front"
                  className="w-full h-72 object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm px-3 py-1 font-mono text-xs text-white/60 uppercase tracking-widest">Front</div>
              </div>
              <div className="overflow-hidden relative">
                <img
                  src="/uds-hoodie.jpeg"
                  alt="UDS Hoodie — Back"
                  className="w-full h-52 object-cover object-bottom hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm px-3 py-1 font-mono text-xs text-white/60 uppercase tracking-widest">Back</div>
              </div>
              <div className="overflow-hidden relative flex items-center justify-center bg-[#111] border border-white/8 h-52 p-6">
                <div className="text-center">
                  <p className="font-mono text-xs text-white/40 uppercase tracking-widest mb-3">Price</p>
                  <p className="font-display font-black text-4xl text-white">R330</p>
                  <p className="font-mono text-xs uppercase tracking-widest mt-2" style={{ color: "#D4941A" }}>Drop 1 · XL/XXL +R20</p>
                </div>
              </div>
            </motion.div>

            {/* copy */}
            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: "#D4941A" }}>Season 01 / Algorithm Edition</p>
                <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tighter text-white leading-tight">
                  UDS<br />Signature<br />Hoodie
                </h2>
              </div>

              <pre className="font-mono text-sm text-white/55 leading-7 whitespace-pre">{`/**
 * The chest bears the UDS logo —
 * three letters, three colours, one identity.
 * Flip it around and you'll find a full C++
 * selection algorithm pulled straight from
 * our students' coursework.
 */
String fabric = "Heavyweight cotton blend";
String cut    = "Unisex oversized";`}</pre>

              {/* spec table */}
              <div className="border border-white/10 divide-y divide-white/8">
                {[
                  ["Material",   "100% Heavyweight Cotton"],
                  ["Fit",        "Oversized / Unisex"],
                  ["Print",      "High-density screen print"],
                  ["Sizes",      "XS · S · M · L · XL · XXL"],
                  ["Colour",     "Solid Black"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between px-4 py-3">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/40">{k}</span>
                    <span className="font-mono text-xs text-white/80">{v}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/product/uds-signature-hoodie"
                data-testid="link-product-spotlight"
                className="group inline-flex items-center justify-center gap-3 font-display font-bold uppercase tracking-widest py-4 text-sm border border-white/20 text-white hover:border-white/60 transition-colors w-full"
              >
                View Product
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </Section>
        </div>
      </section>

      {/* ── CODE BLOCK SECTION ── */}
      <section className="py-20 bg-[#0a0a0a] border-t border-white/8">
        <div className="container mx-auto px-6 lg:px-12">
          <Section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp}>
              <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: "#B8232A" }}>About the Print</p>
              <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tighter text-white mb-6">
                The Code on<br />Your Back
              </h2>
              <p className="font-sans text-white/55 leading-relaxed mb-6">
                The back of every UDS hoodie is printed with a real C++ algorithm — a selection 
                challenge from UNISA's computing curriculum. It's not decoration. It's a nod 
                to the grind of compiling, debugging, and finally shipping something that works.
              </p>
              <p className="font-sans text-white/55 leading-relaxed">
                If you can read it, you earned it.
              </p>
            </motion.div>

            {/* fake terminal */}
            <motion.div variants={fadeUp} className="bg-[#111] border border-white/10 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8 bg-[#0d0d0d]">
                <span className="w-3 h-3 rounded-full" style={{ background: "#B8232A" }} />
                <span className="w-3 h-3 rounded-full" style={{ background: "#D4941A" }} />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="font-mono text-xs text-white/30 ml-2">developer_hoodie.ts — 2026</span>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed">
                <p className="text-white/30">{"// Back print — actual algorithm"}</p>
                <p className="mt-2"><span style={{ color: "#1E3A78" }}>#include</span> <span className="text-white/60">{"<iostream>"}</span></p>
                <p><span style={{ color: "#1E3A78" }}>using namespace</span> <span className="text-white/80">std;</span></p>
                <p className="mt-3"><span style={{ color: "#D4941A" }}>int</span> <span className="text-white/80">main() {"{"}</span></p>
                <p className="pl-4"><span className="text-white/50">cout</span> <span className="text-white/30">{"<<"}</span> <span style={{ color: "#B8232A" }}>"Select Degree:\n"</span>;</p>
                <p className="pl-4"><span className="text-white/50">cout</span> <span className="text-white/30">{"<<"}</span> <span style={{ color: "#B8232A" }}>"1. BSc Maths &amp; CS\n"</span>;</p>
                <p className="pl-4"><span className="text-white/50">cout</span> <span className="text-white/30">{"<<"}</span> <span style={{ color: "#B8232A" }}>"2. BSc Computing\n"</span>;</p>
                <p className="pl-4"><span className="text-white/50">cout</span> <span className="text-white/30">{"<<"}</span> <span style={{ color: "#B8232A" }}>"3. BSc Informatics\n"</span>;</p>
                <p className="pl-4"><span className="text-white/50">cin</span>  <span className="text-white/30">{">>"}</span> <span className="text-white/80">choice;</span></p>
                <p className="mt-2 text-white/80">{"  return 0;"}</p>
                <p className="text-white/80">{"}"}</p>
                <p className="mt-4 text-white/25">{"// ∫₀^∞ (Learn · Build · Innovate) dt = ∞"}</p>
              </div>
            </motion.div>
          </Section>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 relative overflow-hidden" style={{ background: "#D4941A" }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[60vw] h-full bg-[#B8232A]/20 blur-[80px]" />
        </div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <Section className="flex flex-col md:flex-row items-center justify-between gap-10">
            <motion.div variants={fadeUp}>
              <h2 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tighter text-black leading-tight">
                Limited Stock.<br />Order Now.
              </h2>
              <p className="font-mono text-sm text-black/60 mt-4 uppercase tracking-widest">Drop 1 · Season 2026</p>
            </motion.div>
            <motion.div variants={fadeUp} className="shrink-0">
              <Link
                href="/shop"
                data-testid="link-cta-shop"
                className="group inline-flex items-center gap-3 font-display font-black uppercase tracking-widest px-10 py-5 text-base bg-black text-white hover:bg-[#1E3A78] transition-colors"
              >
                Get Your Hoodie
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </Section>
        </div>
      </section>

      {/* ── UNISA FOOTER BAND ── */}
      <section className="py-10 bg-[#0a0a0a] border-t border-white/8">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img src="/unisa-logo.png" alt="UNISA — University of South Africa" className="h-12 w-auto bg-white rounded-lg p-1" />
            <div>
              <p className="font-display font-bold text-white/80 text-sm uppercase tracking-widest">University of South Africa</p>
              <p className="font-mono text-xs text-white/30 uppercase tracking-widest">Official Student Society</p>
            </div>
          </div>
          <Link href="/shop" className="font-mono text-xs text-white/30 hover:text-white/70 uppercase tracking-widest transition-colors">
            View the Collection →
          </Link>
        </div>
      </section>

    </div>
  );
}
