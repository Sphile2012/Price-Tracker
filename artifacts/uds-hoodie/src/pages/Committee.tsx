import { Navbar } from "@/components/layout/Navbar";
import { Link } from "react-router-dom";

const committee = [
  {
    name: "Lethabo Mokoena",
    role: "President",
    study: "BSc Computer Science",
    bio: "Passionate about open-source and building tech communities for African students.",
    initials: "LM",
    color: "#e8620a",
  },
  {
    name: "Ayanda Dlamini",
    role: "Vice President",
    study: "BSc Honours IT",
    bio: "Full-stack developer focused on mobile apps and developer advocacy.",
    initials: "AD",
    color: "#d42b2b",
  },
  {
    name: "Sipho Nkosi",
    role: "Technical Lead",
    study: "BSc Computer Science",
    bio: "Systems programmer with a love for algorithms, competitive coding, and mentoring.",
    initials: "SN",
    color: "#1a6fd4",
  },
  {
    name: "Kefilwe Sithole",
    role: "Events Coordinator",
    study: "BCom Informatics",
    bio: "Organises hackathons, industry panels, and workshops across the UNISA community.",
    initials: "KS",
    color: "#f5a623",
  },
  {
    name: "Thandeka Zulu",
    role: "Marketing & Design",
    study: "BSc Multimedia",
    bio: "UI/UX designer behind the UDS brand. Believes good design is the first line of communication.",
    initials: "TZ",
    color: "#e8620a",
  },
  {
    name: "Ruan van der Merwe",
    role: "Secretary & Finance",
    study: "BSc Computer Science",
    bio: "Keeps operations running smoothly — from meeting minutes to membership records.",
    initials: "RV",
    color: "#1a6fd4",
  },
];

export default function Committee() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#f5a623]/5 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#c9921a]/5 blur-[120px]" />
      </div>

      <main className="relative container mx-auto px-4 py-14 md:py-24">
        <div className="mb-16 text-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#f5a623]/30 bg-gradient-to-r from-[#f5a623]/10 to-transparent px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#f5a623] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f5a623] animate-pulse" />
            2026 Committee
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            Meet the <span className="text-[#f5a623]">Team</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            The students behind UDS — building community, running events, and keeping the society alive.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {committee.map((member) => (
            <div
              key={member.name}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-[#f5a623]/30 hover:bg-white/8 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="h-14 w-14 rounded-full flex items-center justify-center text-white font-black text-lg flex-shrink-0"
                  style={{ backgroundColor: `${member.color}22`, border: `2px solid ${member.color}55` }}
                >
                  <span style={{ color: member.color }}>{member.initials}</span>
                </div>
                <div>
                  <p className="font-bold text-white">{member.name}</p>
                  <p className="text-[#f5a623] text-sm font-semibold">{member.role}</p>
                </div>
              </div>
              <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-3">{member.study}</p>
              <p className="text-white/60 text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-2xl border border-white/10 bg-white/5 p-8 md:p-12 text-center">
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
