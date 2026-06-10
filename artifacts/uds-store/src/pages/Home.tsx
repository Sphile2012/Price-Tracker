import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import { useRef } from "react";
import { UDSLogo } from "@/components/UDSLogo";
import { ArrowRight, Code2, Users, Cpu, ShoppingBag } from "lucide-react";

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
  return (
    <div className="w-full overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]">
        {/* background glow blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[50vw] h-[50vw] rounded-full bg-[#D4941A]/10 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-[#1E3A78]/15 blur-[100px]" />
        </div>

        <div className="container mx-auto px-6 lg:px-12 z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-24 pb-16">
          {/* left copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            {/* pill badge */}
            <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4941A] animate-pulse" />
              <span className="font-mono text-xs text-white/60 uppercase tracking-widest">Est. 2026 · UNISA</span>
            </div>

            <div className="mb-5">
              <UDSLogo size="lg" showIcon />
            </div>

            <h1 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.95] mb-6 text-white">
              Wear What<br />
              <span style={{ color: "#D4941A" }}>You</span>{" "}
              <span style={{ color: "#B8232A" }}>Build</span>
            </h1>

            <p className="font-sans text-white/60 text-lg leading-relaxed mb-10 max-w-md">
              Official apparel from the Unisa Development Society. Heavyweight cotton. 
              Real C++ code printed on every hoodie. Made for builders, by builders.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop"
                data-testid="link-shop-now"
                className="group inline-flex items-center gap-3 font-display font-bold uppercase tracking-widest px-8 py-4 text-sm"
                style={{ background: "#D4941A", color: "#000" }}
              >
                Shop Drop 1
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                data-testid="link-about"
                className="inline-flex items-center gap-3 font-display font-bold uppercase tracking-widest px-8 py-4 text-sm border border-white/20 text-white hover:border-white/50 transition-colors"
              >
                The Society
              </Link>
            </div>

            {/* social proof strip */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-white/10">
              {[
                { value: "500+", label: "Members" },
                { value: "R499", label: "Per Hoodie" },
                { value: "Drop 1", label: "Limited Run" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display font-black text-2xl text-white">{s.value}</p>
                  <p className="font-mono text-xs text-white/40 uppercase tracking-widest mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* right image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            {/* decorative corner accents */}
            <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2" style={{ borderColor: "#D4941A" }} />
            <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2" style={{ borderColor: "#1E3A78" }} />

            <motion.div
              className="relative overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src="/uds-hoodie.jpeg"
                alt="UDS Signature Hoodie — Front"
                className="w-full h-auto object-cover object-top"
                style={{ maxHeight: "70vh", objectFit: "cover" }}
              />
              {/* overlay tag */}
              <div className="absolute top-5 right-5 bg-black/80 backdrop-blur-sm border border-white/10 px-4 py-2">
                <p className="font-mono text-xs text-white/60 uppercase tracking-widest">Drop 01</p>
                <p className="font-display font-bold text-white text-sm">From R330</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* scrolling marquee */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/40 backdrop-blur-sm py-3 overflow-hidden z-20">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
            className="flex whitespace-nowrap"
          >
            {Array(4).fill(null).map((_, i) => (
              <span key={i} className="flex items-center gap-8 px-8">
                <span className="font-mono text-xs uppercase tracking-widest text-white/40">UNISA Development Society</span>
                <span style={{ color: "#D4941A" }} className="font-mono text-xs">◆</span>
                <span className="font-mono text-xs uppercase tracking-widest text-white/40">Limited Run</span>
                <span style={{ color: "#B8232A" }} className="font-mono text-xs">◆</span>
                <span className="font-mono text-xs uppercase tracking-widest text-white/40">Heavyweight Cotton</span>
                <span style={{ color: "#1E3A78" }} className="font-mono text-xs">◆</span>
                <span className="font-mono text-xs uppercase tracking-widest text-white/40">{"{ code. solve. innovate. repeat. }"}</span>
                <span style={{ color: "#D4941A" }} className="font-mono text-xs">◆</span>
              </span>
            ))}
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

              <p className="font-sans text-white/55 leading-relaxed">
                The chest bears the UDS logo — three letters, three colours, one identity. 
                Flip it around and you'll find a full C++ selection algorithm pulled straight 
                from our students' coursework. Heavyweight cotton blend, unisex oversized cut.
              </p>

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
            <img src="/unisa-logo.png" alt="UNISA" className="h-10 w-auto grayscale opacity-40" />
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
