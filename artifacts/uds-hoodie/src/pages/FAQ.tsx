import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Link } from "react-router-dom";

const faqs = [
  {
    category: "Ordering",
    items: [
      {
        q: "How do I place an order?",
        a: "Head to the Order page, fill in your details, select your size and quantity, and submit your Pexie payment code. We'll confirm your order via email or WhatsApp.",
      },
      {
        q: "What is a Pexie code and where do I get one?",
        a: "Pexie is a peer-to-peer payment platform popular among South African students. You can generate a payment code in the Pexie app after sending R370 per hoodie to the UDS Pexie account. The code confirms your payment.",
      },
      {
        q: "Can I order more than one hoodie?",
        a: "Yes — there is no cap on quantity. Simply adjust the quantity on the order form and your total will update automatically.",
      },
      {
        q: "Is there a deadline to order?",
        a: "Orders close once the batch is full. Watch our WhatsApp group and Instagram for deadline announcements. We recommend ordering early to secure your size.",
      },
    ],
  },
  {
    category: "Sizing & Fit",
    items: [
      {
        q: "What sizes are available?",
        a: "We stock XS, S, M, L, XL, and XXL. Refer to the size guide on the Hoodie page for exact chest and length measurements.",
      },
      {
        q: "Do the hoodies run true to size?",
        a: "The hoodies have an oversized fit. If you prefer a more fitted look, size down. Check the measurement table on the Hoodie page for exact specs.",
      },
      {
        q: "What if my size sells out?",
        a: "We allocate sizes on a first-come, first-served basis. If your size is unavailable we will contact you to offer an alternative or a full refund.",
      },
    ],
  },
  {
    category: "Payment & Delivery",
    items: [
      {
        q: "How much does the hoodie cost?",
        a: "R370 per hoodie, all-inclusive.",
      },
      {
        q: "Do you offer refunds?",
        a: "Refunds are available if we cannot fulfil your order (e.g. size stock issues). We cannot refund personal change-of-mind requests once production has started.",
      },
      {
        q: "When will I receive my hoodie?",
        a: "Hoodies are produced in a single batch after the order window closes. Expect 3–5 weeks from closure to collection. We'll notify all buyers when collection dates are confirmed.",
      },
      {
        q: "Is delivery available?",
        a: "Collection is primarily on the UNISA campus. We may arrange courier delivery for students who cannot collect — details will be shared closer to the time.",
      },
    ],
  },
  {
    category: "About UDS",
    items: [
      {
        q: "What is UDS?",
        a: "UDS (UNISA Developer Society) is a student-led tech community at the University of South Africa. We run coding sessions, hackathons, industry talks, and collaborative projects for CS students.",
      },
      {
        q: "How do I join UDS?",
        a: "Any registered UNISA student studying towards a CS or IT qualification can join. Reach out via the Contact page or our WhatsApp group for onboarding details.",
      },
    ],
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#f5a623]/5 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#c9921a]/5 blur-[120px]" />
      </div>

      <main className="relative container mx-auto px-4 py-14 md:py-24 max-w-3xl">
        <div className="mb-12 text-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#f5a623]/30 bg-gradient-to-r from-[#f5a623]/10 to-transparent px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#f5a623] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f5a623] animate-pulse" />
            FAQ
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            Frequently Asked <span className="text-[#f5a623]">Questions</span>
          </h1>
          <p className="text-white/50 text-lg">Everything you need to know about the UDS hoodie and society.</p>
        </div>

        <div className="space-y-10">
          {faqs.map((section) => (
            <div key={section.category}>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#f5a623] mb-4 border-b border-white/10 pb-2">
                {section.category}
              </h2>
              <div className="space-y-2">
                {section.items.map((item) => {
                  const id = `${section.category}-${item.q}`;
                  const isOpen = open === id;
                  return (
                    <div
                      key={id}
                      className="rounded-xl border border-white/10 bg-white/5 overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => setOpen(isOpen ? null : id)}
                        className="w-full flex items-center justify-between px-5 py-4 text-left"
                      >
                        <span className="font-semibold text-white/90 pr-4">{item.q}</span>
                        <span className={`text-[#f5a623] text-xl flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}>+</span>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-white/60 leading-relaxed text-sm border-t border-white/10 pt-4">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-[#f5a623]/20 bg-gradient-to-br from-[#f5a623]/10 to-transparent p-8 text-center">
          <p className="text-white/70 mb-2">Still have questions?</p>
          <p className="text-white font-semibold mb-6">Reach out to the committee directly.</p>
          <Link
            to="/contact"
            className="inline-block rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-8 py-3 font-bold text-black transition-opacity hover:opacity-90"
          >
            Contact Us →
          </Link>
        </div>
      </main>
    </div>
  );
}
