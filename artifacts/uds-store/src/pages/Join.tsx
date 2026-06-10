import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const INPUT = "bg-background border border-border px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-uds-gold transition-colors w-full";
const LABEL = "font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block";

const DEGREES = [
  "BSc Computer Science",
  "BSc Mathematical Sciences (CS stream)",
  "BSc Applied Mathematics & CS",
  "BSc Informatics",
  "BCom Informatics",
  "Diploma in Information Technology",
  "Other",
];

const YEARS = ["1st Year", "2nd Year", "3rd Year", "Honours / Postgrad", "Other"];

export default function Join() {
  const [form, setForm] = useState({
    full_name: "",
    student_number: "",
    email: "",
    cell: "",
    degree: "",
    year: "",
    how: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = JSON.parse(localStorage.getItem("uds-join-submissions") || "[]");
    existing.push({ ...form, submittedAt: new Date().toISOString() });
    localStorage.setItem("uds-join-submissions", JSON.stringify(existing));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 min-h-[60vh] text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <CheckCircle className="w-14 h-14 mx-auto mb-5" style={{ color: "#D4941A" }} />
          <h1 className="font-display text-4xl font-bold uppercase tracking-tighter mb-3">Application Received</h1>
          <p className="font-mono text-white/50 max-w-sm mx-auto leading-relaxed">
            Welcome to the society, {form.full_name.split(" ")[0]}. We'll be in touch at{" "}
            <span className="text-white/70">{form.email}</span>.
          </p>
          <p className="font-mono text-xs text-white/25 mt-3 uppercase tracking-widest">UDS · Drop 1 · 2026</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-2xl">

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {/* header */}
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: "#D4941A" }}>
              Unisa Development Society
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold uppercase tracking-tighter mb-4">Join UDS</h1>
            <p className="font-mono text-white/50 text-sm leading-relaxed max-w-lg">
              A student-led community for UNISA CS students. Code together, grow together, ship together. Fill in the form and we'll add you to the group.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">

            {/* personal */}
            <div className="border border-border p-8 bg-secondary/10">
              <h2 className="font-display text-lg font-bold uppercase tracking-wide mb-6 border-b border-border pb-4">
                Personal Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                  <label className={LABEL}>Full Name *</label>
                  <input type="text" required value={form.full_name} onChange={set("full_name")} placeholder="Thabo Nkosi" className={INPUT} />
                </div>
                <div>
                  <label className={LABEL}>Student Number *</label>
                  <input type="text" required value={form.student_number} onChange={set("student_number")} placeholder="12345678" className={INPUT} />
                </div>
                <div>
                  <label className={LABEL}>Cell Number</label>
                  <input type="tel" value={form.cell} onChange={set("cell")} placeholder="0821234567" className={INPUT} />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL}>Email Address *</label>
                  <input type="email" required value={form.email} onChange={set("email")} placeholder="thabo@mylife.unisa.ac.za" className={INPUT} />
                </div>
              </div>
            </div>

            {/* academic */}
            <div className="border border-border p-8 bg-secondary/10">
              <h2 className="font-display text-lg font-bold uppercase tracking-wide mb-6 border-b border-border pb-4">
                Academic Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className={LABEL}>Degree / Qualification *</label>
                  <select required value={form.degree} onChange={set("degree")} className={INPUT + " appearance-none cursor-pointer"}>
                    <option value="" disabled>Select degree…</option>
                    {DEGREES.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className={LABEL}>Year of Study *</label>
                  <select required value={form.year} onChange={set("year")} className={INPUT + " appearance-none cursor-pointer"}>
                    <option value="" disabled>Select year…</option>
                    {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* optional */}
            <div className="border border-border p-8 bg-secondary/10">
              <h2 className="font-display text-lg font-bold uppercase tracking-wide mb-6 border-b border-border pb-4">
                One More Thing
              </h2>
              <label className={LABEL}>How did you hear about UDS?</label>
              <textarea
                value={form.how}
                onChange={set("how")}
                placeholder="WhatsApp group, a friend, social media…"
                rows={3}
                className={INPUT + " resize-none"}
              />
            </div>

            <button
              type="submit"
              className="w-full font-display uppercase tracking-widest font-bold py-4 text-black transition-opacity hover:opacity-90"
              style={{ background: "#D4941A" }}
            >
              Submit Application →
            </button>

          </form>
        </motion.div>
      </div>
    </div>
  );
}
