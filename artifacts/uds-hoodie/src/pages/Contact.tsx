import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";

const socials = [
  {
    label: "WhatsApp Group",
    handle: "Join our student group",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    handle: "@uds_unisa",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "Email",
    handle: "uds@unisa.ac.za",
    href: "mailto:uds@unisa.ac.za",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    handle: "github.com/uds-unisa",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#f5a623]/5 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#c9921a]/5 blur-[120px]" />
      </div>

      <main className="relative container mx-auto px-4 py-14 md:py-24 max-w-5xl">
        <div className="mb-16 text-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#f5a623]/30 bg-gradient-to-r from-[#f5a623]/10 to-transparent px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#f5a623] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f5a623] animate-pulse" />
            Contact
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            Get in <span className="text-[#f5a623]">Touch</span>
          </h1>
          <p className="text-white/50 text-lg">Questions, membership enquiries, or just want to say hi.</p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="text-5xl mb-4">✓</div>
                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                <p className="text-white/50">We'll get back to you within 1–2 business days.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-6 text-[#f5a623] text-sm underline underline-offset-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 focus:border-[#f5a623]/50 focus:outline-none focus:ring-1 focus:ring-[#f5a623]/30 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 focus:border-[#f5a623]/50 focus:outline-none focus:ring-1 focus:ring-[#f5a623]/30 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="What would you like to know?"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 focus:border-[#f5a623]/50 focus:outline-none focus:ring-1 focus:ring-[#f5a623]/30 transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] py-3 font-bold text-black transition-opacity hover:opacity-90"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>

          {/* Socials + info */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#f5a623] mb-5">Find us on</h2>
              <div className="space-y-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-4 hover:border-[#f5a623]/30 transition-all group"
                  >
                    <span className="text-[#f5a623] group-hover:scale-110 transition-transform">{s.icon}</span>
                    <div>
                      <p className="text-white font-semibold text-sm">{s.label}</p>
                      <p className="text-white/40 text-xs">{s.handle}</p>
                    </div>
                    <span className="ml-auto text-white/20 group-hover:text-[#f5a623] transition-colors">→</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#f5a623] mb-3">Response Times</h2>
              <ul className="space-y-2 text-sm text-white/60">
                <li className="flex justify-between"><span>WhatsApp Group</span><span className="text-white/40">Usually same day</span></li>
                <li className="flex justify-between"><span>Instagram DM</span><span className="text-white/40">1–2 days</span></li>
                <li className="flex justify-between"><span>Email</span><span className="text-white/40">1–3 business days</span></li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#f5a623]/20 bg-gradient-to-br from-[#f5a623]/10 to-transparent p-6">
              <p className="text-sm text-white/60 leading-relaxed">
                <span className="text-white font-semibold">Hoodie order queries?</span> Please include your full name, student number, and order reference in your message so we can assist you faster.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
