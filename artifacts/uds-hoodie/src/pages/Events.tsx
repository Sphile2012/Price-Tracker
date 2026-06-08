import { Navbar } from "@/components/layout/Navbar";
import { Link } from "react-router-dom";

const events = [
  {
    date: "2026-07-12",
    display: "12 Jul",
    title: "Intro to Cloud with AWS",
    type: "Workshop",
    division: "AWS Student Builder",
    desc: "A hands-on introduction to core AWS services — EC2, S3, Lambda, and IAM. Bring a laptop and your AWS Free Tier account.",
    format: "Online (Zoom)",
    color: "#e8620a",
    past: false,
  },
  {
    date: "2026-07-26",
    display: "26 Jul",
    title: "CTF Challenge Night",
    type: "Competition",
    division: "Cybersecurity & Cryptography",
    desc: "Team-based Capture the Flag competition. Categories include web exploitation, reverse engineering, and cryptography. Open to all skill levels.",
    format: "Online",
    color: "#d42b2b",
    past: false,
  },
  {
    date: "2026-08-09",
    display: "9 Aug",
    title: "AI/ML Study Session",
    type: "Study Group",
    division: "AI / Machine Learning",
    desc: "Collaborative study session on supervised learning fundamentals. We'll work through a real classification problem together.",
    format: "Online (Google Meet)",
    color: "#f5a623",
    past: false,
  },
  {
    date: "2026-08-23",
    display: "23 Aug",
    title: "GitHub & Open Source Contributions",
    type: "Workshop",
    division: "Software Engineering",
    desc: "Learn to contribute to open-source projects — branching strategy, pull requests, code review etiquette, and finding good first issues.",
    format: "Online (Zoom)",
    color: "#1a6fd4",
    past: false,
  },
  {
    date: "2026-09-06",
    display: "6 Sep",
    title: "Industry Panel: Tech Careers in SA",
    type: "Panel",
    division: "Career Development",
    desc: "Three working SA developers (frontend, backend, data) share their journeys, answer questions, and give honest advice on breaking into the industry.",
    format: "Online (YouTube Live)",
    color: "#d42b2b",
    past: false,
  },
  {
    date: "2026-09-20",
    display: "20 Sep",
    title: "Data Visualisation with Python",
    type: "Workshop",
    division: "Data Science",
    desc: "Hands-on session with pandas, matplotlib, and seaborn. We'll explore a real South African dataset together.",
    format: "Online (Zoom)",
    color: "#1a6fd4",
    past: false,
  },
];

const typeColors: Record<string, string> = {
  "Workshop": "#1a6fd4",
  "Competition": "#d42b2b",
  "Study Group": "#f5a623",
  "Panel": "#e8620a",
};

export default function Events() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#f5a623]/5 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#c9921a]/5 blur-[120px]" />
      </div>

      <main className="relative container mx-auto px-4 py-14 md:py-24">

        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#f5a623]/30 bg-gradient-to-r from-[#f5a623]/10 to-transparent px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#f5a623] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f5a623] animate-pulse" />
            Events
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            What's <span className="text-[#f5a623]">On</span>
          </h1>
          <p className="text-white/50 text-lg">Workshops, hackathons, study sessions, and industry panels — all free for UDS members.</p>
        </div>

        {/* Event list */}
        <div className="space-y-4 mb-16">
          {events.map((ev) => (
            <div
              key={ev.title}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 hover:border-white/20 transition-all flex flex-col md:flex-row gap-6"
            >
              {/* Date block */}
              <div
                className="flex-shrink-0 flex flex-col items-center justify-center w-20 h-20 rounded-2xl text-center"
                style={{ backgroundColor: `${ev.color}15`, border: `1px solid ${ev.color}30` }}
              >
                <span className="font-black text-2xl leading-none" style={{ color: ev.color }}>
                  {ev.display.split(" ")[0]}
                </span>
                <span className="text-white/60 text-xs font-semibold uppercase tracking-wider mt-1">
                  {ev.display.split(" ")[1]}
                </span>
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span
                    className="inline-block rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider"
                    style={{ backgroundColor: `${typeColors[ev.type] ?? "#fff"}20`, color: typeColors[ev.type] ?? "#fff" }}
                  >
                    {ev.type}
                  </span>
                  <span className="inline-block rounded-full px-3 py-0.5 text-xs font-semibold text-white/40 bg-white/5 border border-white/10">
                    {ev.division}
                  </span>
                </div>
                <h3 className="font-black text-xl text-white mb-2">{ev.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-3">{ev.desc}</p>
                <div className="flex items-center gap-2 text-xs text-white/30">
                  <span>📍</span>
                  <span>{ev.format}</span>
                </div>
              </div>

              {/* RSVP */}
              <div className="flex-shrink-0 flex items-start md:items-center">
                <button className="rounded-full border border-[#f5a623]/30 px-6 py-2.5 text-sm font-bold text-[#f5a623] hover:bg-[#f5a623]/10 transition-colors whitespace-nowrap">
                  RSVP →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <div className="rounded-2xl border border-[#f5a623]/20 bg-gradient-to-br from-[#f5a623]/10 to-transparent p-8 md:p-12 text-center">
          <div className="text-4xl mb-4">📣</div>
          <h2 className="text-2xl font-black mb-3">Never miss an event</h2>
          <p className="text-white/50 mb-8 max-w-sm mx-auto">
            Join the UDS WhatsApp group to get notified about upcoming events, session recordings, and community updates.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="#"
              className="rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-8 py-3 font-bold text-black transition-opacity hover:opacity-90"
            >
              Join WhatsApp Group →
            </a>
            <Link
              to="/join"
              className="rounded-full border border-white/10 px-8 py-3 font-semibold text-white/60 hover:border-white/20 transition-colors"
            >
              Become a Member
            </Link>
          </div>
        </div>

      </main>
    </div>
  );
}
