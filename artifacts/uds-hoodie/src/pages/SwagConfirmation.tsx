import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";

function genRef() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "UDS-";
  for (let i = 0; i < 8; i++) ref += chars[Math.floor(Math.random() * chars.length)];
  return ref;
}

export default function SwagConfirmation() {
  const navigate = useNavigate();
  const [order, setOrder] = useState<Record<string, unknown> | null>(null);
  const [delivery, setDelivery] = useState<Record<string, unknown> | null>(null);
  const [ref] = useState(genRef);

  useEffect(() => {
    const o = localStorage.getItem("uds_order");
    const d = localStorage.getItem("uds_delivery");
    if (!o || !d) { navigate("/swag"); return; }
    setOrder(JSON.parse(o));
    setDelivery(JSON.parse(d));
    localStorage.removeItem("uds_order");
    localStorage.removeItem("uds_delivery");
  }, [navigate]);

  if (!order || !delivery) return null;

  const grandTotal = delivery.grandTotal as number;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#f5a623]/5 blur-[120px]" />
      </div>

      <main className="relative container mx-auto px-4 py-12 md:py-20 max-w-2xl">

        {/* Progress */}
        <div className="mb-10 flex items-center gap-2 text-xs font-semibold">
          <span className="text-white/30">Swag</span>
          <span className="text-white/20">→</span>
          <span className="text-white/30">Details</span>
          <span className="text-white/20">→</span>
          <span className="text-white/30">Delivery</span>
          <span className="text-white/20">→</span>
          <span className="text-[#f5a623]">Confirm</span>
        </div>

        {/* Success banner */}
        <div className="text-center mb-10">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-[#f5a623]/30 bg-[#f5a623]/10 text-4xl mb-6">
            🎉
          </div>
          <h1 className="text-4xl font-black tracking-tighter mb-3">
            Order <span className="text-[#f5a623]">Received!</span>
          </h1>
          <p className="text-white/50 text-lg">
            Thanks, <span className="text-white font-semibold">{order.firstName as string}</span>! We'll be in touch to confirm your order.
          </p>
        </div>

        {/* Reference number */}
        <div className="rounded-2xl border border-[#f5a623]/30 bg-[#f5a623]/5 p-6 text-center mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#f5a623]/60 mb-2">Your Order Reference</p>
          <p className="font-mono text-3xl font-black text-[#f5a623] tracking-widest">{ref}</p>
          <p className="text-white/40 text-xs mt-2">Keep this safe — you'll need it when making your EFT payment.</p>
        </div>

        {/* EFT banking details */}
        <div className="rounded-2xl border border-white/10 bg-[#111] p-6 md:p-8 mb-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#f5a623]">Payment Instructions</span>
            <div className="h-px flex-1 bg-gradient-to-r from-[#f5a623]/30 to-transparent" />
          </div>
          <div className="rounded-xl border border-[#f5a623]/20 bg-[#f5a623]/5 p-4 text-sm text-white/70 leading-relaxed">
            Please make an EFT of <span className="font-black text-[#f5a623]">R{grandTotal.toLocaleString()}</span> to the account below. Use your reference number as the payment reference. We will verify your payment and confirm your order within 1–2 business days.
          </div>
          <div className="space-y-3">
            {[
              { label: "Bank",           value: "First National Bank (FNB)" },
              { label: "Account Name",   value: "UNISA Developer Society" },
              { label: "Account Type",   value: "Cheque / Current" },
              { label: "Account Number", value: "62•••••••••" },
              { label: "Branch Code",    value: "250655 (Universal)" },
              { label: "Reference",      value: ref },
              { label: "Amount",         value: `R${grandTotal.toLocaleString()}` },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center text-sm">
                <span className="text-white/40">{label}</span>
                <span className={`font-bold ${label === "Reference" || label === "Amount" ? "text-[#f5a623]" : "text-white"} font-mono`}>{value}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-white/30 italic">* Full banking details will be sent to {order.email as string} shortly.</p>
        </div>

        {/* Order summary */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 mb-10 space-y-3 text-sm">
          <p className="text-xs font-black uppercase tracking-widest text-[#f5a623]/60">Order Summary</p>
          <div className="space-y-2">
            <div className="flex justify-between text-white/70"><span>UDS Developer Hoodie × {order.quantity as number}</span><span>R{(order.total as number).toLocaleString()}</span></div>
            <div className="flex justify-between text-white/50"><span>Size</span><span className="font-bold text-white">{order.size as string}</span></div>
            <div className="flex justify-between text-white/50">
              <span>Delivery ({delivery.packageSize as string}, {delivery.deliveryType === "s2s" ? "Store-to-Store" : "Store-to-Home"})</span>
              <span>R{(delivery.deliveryCost as number)}</span>
            </div>
            <div className="flex justify-between text-white/50"><span>PAXI Point</span><span className="font-mono text-white/60">{order.paxiCode as string}</span></div>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="flex justify-between font-black text-base">
            <span className="text-white/60">Total Payable</span>
            <span className="text-[#f5a623]">R{grandTotal.toLocaleString()}</span>
          </div>
        </div>

        {/* Next steps */}
        <div className="space-y-3 mb-10">
          <p className="text-xs font-black uppercase tracking-widest text-[#f5a623]">What happens next</p>
          {[
            "Make your EFT using the banking details above with your reference number.",
            "We verify your payment within 1–2 business days and send you a confirmation.",
            "Once the order batch closes, we place the production order.",
            "We notify you when hoodies are ready for collection or dispatch via PAXI.",
          ].map((step, i) => (
            <div key={i} className="flex gap-4 items-start text-sm text-white/50">
              <span className="flex-shrink-0 h-6 w-6 rounded-full border border-[#f5a623]/30 bg-[#f5a623]/10 text-[#f5a623] text-xs font-black flex items-center justify-center">{i + 1}</span>
              <span className="leading-relaxed">{step}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-4 flex-wrap">
          <Link
            to="/"
            className="rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-8 py-3 font-bold text-black transition-opacity hover:opacity-90"
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-white/10 px-8 py-3 font-semibold text-white/60 hover:border-white/20 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </main>
    </div>
  );
}
