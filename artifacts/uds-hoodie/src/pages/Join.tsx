import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";

const sadcCountries = [
  "Angola", "Botswana", "Comoros", "DR Congo", "Eswatini", "Lesotho",
  "Madagascar", "Malawi", "Mauritius", "Mozambique", "Namibia",
  "Seychelles", "South Africa", "Tanzania", "Zambia", "Zimbabwe", "Other",
];

const saProvinces = [
  "Eastern Cape", "Free State", "Gauteng", "KwaZulu-Natal", "Limpopo",
  "Mpumalanga", "Northern Cape", "North West", "Western Cape", "N/A (outside SA)",
];

const degrees = [
  "BSc Computer Science",
  "BSc Honours Computer Science",
  "BSc Information Technology",
  "BCom Informatics",
  "National Diploma IT",
  "Advanced Diploma IT",
  "BSc Multimedia",
  "Other IT / CS qualification",
];

const years = ["1st year", "2nd year", "3rd year", "4th year / Honours", "Postgraduate"];

type Step = "gate" | "form" | "rejected" | "success";

export default function Join() {
  const [step, setStep] = useState<Step>("gate");
  const [form, setForm] = useState({
    firstName: "", surname: "", studentNumber: "", country: "",
    province: "", degree: "", year: "", popia: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.surname.trim()) e.surname = "Required";
    if (!form.studentNumber.trim()) e.studentNumber = "Required";
    if (!form.country) e.country = "Required";
    if (!form.degree) e.degree = "Required";
    if (!form.year) e.year = "Required";
    if (!form.popia) e.popia = "You must accept the terms to proceed";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setStep("success");
  };

  const inp = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 focus:border-[#f5a623]/50 focus:outline-none focus:ring-1 focus:ring-[#f5a623]/30 transition text-sm";
  const lbl = "block text-xs font-bold uppercase tracking-widest text-white/50 mb-2";
  const err = "mt-1 text-xs text-red-400";

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#f5a623]/5 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#c9921a]/5 blur-[120px]" />
      </div>

      <main className="relative container mx-auto px-4 py-14 md:py-24 max-w-2xl">

        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#f5a623]/30 bg-gradient-to-r from-[#f5a623]/10 to-transparent px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#f5a623] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f5a623] animate-pulse" />
            Membership
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            Join <span className="text-[#f5a623]">UDS</span>
          </h1>
          <p className="text-white/50 text-lg">Open to all registered UNISA CS and IT students.</p>
        </div>

        {/* ── Eligibility gate ── */}
        {step === "gate" && (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
            <div className="text-5xl mb-6">🎓</div>
            <h2 className="text-xl font-bold mb-3">Quick eligibility check</h2>
            <p className="text-white/50 mb-8 leading-relaxed">
              UDS membership is open to currently registered UNISA students studying towards a Computer Science, IT, or related qualification.
            </p>
            <p className="text-white font-semibold mb-6">Are you a registered UNISA student?</p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setStep("form")}
                className="rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-8 py-3 font-bold text-black transition-opacity hover:opacity-90"
              >
                Yes, I am →
              </button>
              <button
                onClick={() => setStep("rejected")}
                className="rounded-full border border-white/10 px-8 py-3 font-semibold text-white/60 hover:border-white/20 transition-colors"
              >
                Not yet
              </button>
            </div>
          </div>
        )}

        {/* ── Not eligible ── */}
        {step === "rejected" && (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
            <div className="text-5xl mb-6">👋</div>
            <h2 className="text-xl font-bold mb-3">Not quite yet</h2>
            <p className="text-white/50 mb-8 leading-relaxed max-w-md mx-auto">
              UDS membership requires current UNISA enrolment. Once you're registered, we'd love to have you.
              In the meantime, follow us on Instagram and join the WhatsApp group to stay in the loop.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a
                href="#"
                className="rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-7 py-3 font-bold text-black text-sm transition-opacity hover:opacity-90"
              >
                Follow on Instagram
              </a>
              <button
                onClick={() => setStep("gate")}
                className="rounded-full border border-white/10 px-7 py-3 font-semibold text-white/60 text-sm hover:border-white/20 transition-colors"
              >
                ← Back
              </button>
            </div>
          </div>
        )}

        {/* ── Application form ── */}
        {step === "form" && (
          <form onSubmit={handleSubmit} noValidate>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 space-y-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#f5a623]">Personal Details</h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={lbl}>First Name *</label>
                  <input className={inp} placeholder="Thabo" value={form.firstName}
                    onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} />
                  {errors.firstName && <p className={err}>{errors.firstName}</p>}
                </div>
                <div>
                  <label className={lbl}>Surname *</label>
                  <input className={inp} placeholder="Mokoena" value={form.surname}
                    onChange={e => setForm(f => ({ ...f, surname: e.target.value }))} />
                  {errors.surname && <p className={err}>{errors.surname}</p>}
                </div>
              </div>

              <div>
                <label className={lbl}>Student Number *</label>
                <input className={`${inp} font-mono`} placeholder="12345678" value={form.studentNumber}
                  onChange={e => setForm(f => ({ ...f, studentNumber: e.target.value }))} />
                {errors.studentNumber && <p className={err}>{errors.studentNumber}</p>}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={lbl}>Country *</label>
                  <select className={inp} value={form.country}
                    onChange={e => setForm(f => ({ ...f, country: e.target.value }))}>
                    <option value="" disabled>Select country</option>
                    {sadcCountries.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.country && <p className={err}>{errors.country}</p>}
                </div>
                <div>
                  <label className={lbl}>Province</label>
                  <select className={inp} value={form.province}
                    onChange={e => setForm(f => ({ ...f, province: e.target.value }))}>
                    <option value="">Select province</option>
                    {saProvinces.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={lbl}>Degree / Qualification *</label>
                  <select className={inp} value={form.degree}
                    onChange={e => setForm(f => ({ ...f, degree: e.target.value }))}>
                    <option value="" disabled>Select qualification</option>
                    {degrees.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  {errors.degree && <p className={err}>{errors.degree}</p>}
                </div>
                <div>
                  <label className={lbl}>Year of Study *</label>
                  <select className={inp} value={form.year}
                    onChange={e => setForm(f => ({ ...f, year: e.target.value }))}>
                    <option value="" disabled>Select year</option>
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                  {errors.year && <p className={err}>{errors.year}</p>}
                </div>
              </div>

              {/* POPIA notice */}
              <div className="rounded-xl border border-white/10 bg-[#0d0d0d] p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#f5a623] mb-3">Membership Terms & Privacy (POPIA)</p>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  Your personal information is collected solely for UDS membership administration. It will not be shared with third parties without your consent and will be handled in accordance with the Protection of Personal Information Act (POPIA), Act 4 of 2013. You may request correction or deletion of your data at any time by contacting the committee.
                </p>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.popia}
                    onChange={e => setForm(f => ({ ...f, popia: e.target.checked }))}
                    className="mt-0.5 h-4 w-4 rounded border-white/20 accent-[#f5a623]"
                  />
                  <span className="text-sm text-white/70">
                    I have read and accept the membership terms and privacy notice.
                  </span>
                </label>
                {errors.popia && <p className={`${err} mt-2`}>{errors.popia}</p>}
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] py-4 font-black text-black text-base transition-opacity hover:opacity-90 shadow-lg shadow-[#f5a623]/20"
              >
                Submit Application →
              </button>
            </div>
          </form>
        )}

        {/* ── Success ── */}
        {step === "success" && (
          <div className="rounded-2xl border border-[#f5a623]/20 bg-gradient-to-br from-[#f5a623]/10 to-transparent p-8 text-center">
            <div className="text-5xl mb-6">🎉</div>
            <h2 className="text-2xl font-black mb-3">Application Submitted!</h2>
            <p className="text-white/50 leading-relaxed max-w-md mx-auto mb-8">
              Welcome to the UDS community, <span className="text-white font-semibold">{form.firstName}</span>! We'll review your application and reach out within 3–5 business days with your membership confirmation.
            </p>
            <div className="rounded-xl border border-white/10 bg-[#0d0d0d] p-5 text-sm text-white/50 mb-8">
              <p className="font-mono">Student: <span className="text-white">{form.firstName} {form.surname}</span></p>
              <p className="font-mono mt-1">Number: <span className="text-white">{form.studentNumber}</span></p>
              <p className="font-mono mt-1">Degree: <span className="text-white">{form.degree}</span></p>
            </div>
            <p className="text-white/40 text-sm">Check our WhatsApp group and Instagram for updates.</p>
          </div>
        )}
      </main>
    </div>
  );
}
