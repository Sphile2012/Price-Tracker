import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";

const committee = [
  { name: "Lethabo Mokoena",   role: "President",            study: "BSc Computer Science",  bio: "Passionate about open-source and building tech communities for African students.", initials: "LM", color: "#e8620a" },
  { name: "Ayanda Dlamini",    role: "Vice President",       study: "BSc Honours IT",         bio: "Full-stack developer focused on mobile apps and developer advocacy.", initials: "AD", color: "#d42b2b" },
  { name: "Sipho Nkosi",       role: "Technical Lead",       study: "BSc Computer Science",  bio: "Systems programmer with a love for algorithms, competitive coding, and mentoring.", initials: "SN", color: "#1a6fd4" },
  { name: "Kefilwe Sithole",   role: "Events Coordinator",   study: "BCom Informatics",      bio: "Organises hackathons, industry panels, and workshops across the UNISA community.", initials: "KS", color: "#f5a623" },
  { name: "Thandeka Zulu",     role: "Marketing & Design",   study: "BSc Multimedia",        bio: "UI/UX designer behind the UDS brand. Believes good design is the first line of communication.", initials: "TZ", color: "#e8620a" },
  { name: "Ruan van der Merwe", role: "Secretary & Finance", study: "BSc Computer Science",  bio: "Keeps operations running smoothly — from meeting minutes to membership records.", initials: "RV", color: "#1a6fd4" },
];

const milestones = [
  { year: "2025", event: "UDS concept proposed by a small group of UNISA CS students." },
  { year: "Early 2026", event: "Founding committee assembled. Governance, branding, and tooling put in place." },
  { year: "Mid 2026", event: "Website launched. Membership applications open. First batch of hoodie orders go live." },
  { year: "Late 2026", event: "First official UDS hackathon and industry panel planned." },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#f5a623]/5 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#c9921a]/5 blur-[120px]" />
      </div>

      <main className="relative container mx-auto px-4 py-14 md:py-24">

        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#f5a623]/30 bg-gradient-to-r from-[#f5a623]/10 to-transparent px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#f5a623] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f5a623] animate-pulse" />
            About UDS
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
            Built by students,<br /><span className="text-[#f5a623]">for students.</span>
          </h1>
          <p className="text-xl text-white/50 leading-relaxed">
            UDS (UNISA Developer Society) exists to bridge the gap between self-study and collaborative growth — giving UNISA CS and IT students a community to code, learn, and build in together.
          </p>
        </div>

        {/* Mission & Values */}
        <section className="mb-20 grid gap-6 md:grid-cols-3">
          {[
            { title: "Our Mission", body: "Create a thriving, inclusive developer community at UNISA — where every student, regardless of background or experience level, can find their people and grow.", icon: "🎯" },
            { title: "Our Vision", body: "A UNISA where CS students graduate not just with a degree, but with real projects, real skills, and a real network in the South African tech industry.", icon: "🔭" },
            { title: "Our Values", body: "Openness, collaboration, and quality. We build in public, share knowledge freely, and hold ourselves to a high standard of craft.", icon: "⚡" },
          ].map(({ title, body, icon }) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-7">
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="font-bold text-white text-lg mb-3">{title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </section>

        {/* Story / Timeline */}
        <section className="mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#f5a623] mb-8">Our Story</h2>
          <div className="relative pl-8 border-l border-white/10 space-y-8">
            {milestones.map(({ year, event }) => (
              <div key={year} className="relative">
                <div className="absolute -left-[2.125rem] top-1 h-3 w-3 rounded-full bg-[#f5a623] shadow-[0_0_8px_#f5a623]" />
                <p className="text-xs font-bold text-[#f5a623] uppercase tracking-widest mb-1">{year}</p>
                <p className="text-white/60 leading-relaxed">{event}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Executive Committee */}
        <section className="mb-20">
          <div className="mb-10">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#f5a623] mb-2">Executive Committee</h2>
            <p className="text-3xl font-black tracking-tighter">Meet the <span className="text-[#f5a623]">2026 Team</span></p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {committee.map((member) => (
              <div
                key={member.name}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-[#f5a623]/30 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="h-14 w-14 rounded-full flex items-center justify-center font-black text-lg flex-shrink-0"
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
        </section>

        {/* CTA */}
        <section className="rounded-2xl border border-[#f5a623]/20 bg-gradient-to-br from-[#f5a623]/10 to-transparent p-10 md:p-14 text-center">
          <h2 className="text-3xl font-black mb-3">Want to be part of this?</h2>
          <p className="text-white/50 mb-8 max-w-md mx-auto">Membership is open to all registered UNISA CS and IT students. Join today.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/join"
              className="rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-8 py-3 font-bold text-black transition-opacity hover:opacity-90"
            >
              Apply for Membership →
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-white/10 px-8 py-3 font-semibold text-white/60 hover:border-white/20 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </section>

      </main>
    </div>
  );
}
