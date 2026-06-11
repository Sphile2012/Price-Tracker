import { useEffect, useState } from "react";
import { Link } from "wouter";
import { CheckCircle, Copy } from "lucide-react";
import { BANK_DETAILS } from "@/config/bank";
import { toast } from "sonner";

interface OrderData {
  ref: string;
  customer: string;
  email: string;
  items: { name: string; size: string; qty: number; price: number }[];
  total: number;
}

export default function OrderSuccess() {
  const [order, setOrder] = useState<OrderData | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("uds-last-order");
      if (raw) setOrder(JSON.parse(raw));
    } catch {}
  }, []);

  const copyRef = () => {
    if (!order) return;
    navigator.clipboard.writeText(order.ref);
    toast.success("Reference copied!");
  };

  return (
    <div className="w-full min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-3xl">

        {/* header */}
        <div className="text-center mb-12">
          <CheckCircle className="w-14 h-14 mx-auto mb-5" style={{ color: "#D4941A" }} />
          <h1 className="font-display text-5xl font-bold uppercase tracking-tighter mb-3">Order Placed!</h1>
          <p className="font-mono text-white/50 text-sm">
            {order ? `Thanks, ${order.customer.split(" ")[0]}. ` : ""}
            Complete your EFT using the details below.
          </p>
        </div>

        {/* reference */}
        {order && (
          <div className="border border-uds-gold/40 bg-uds-gold/5 px-6 py-5 mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-white/40 mb-1">Your Payment Reference</p>
              <p className="font-display font-black text-2xl text-white tracking-widest">{order.ref}</p>
            </div>
            <button
              onClick={copyRef}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors border border-white/10 px-4 py-2"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy
            </button>
          </div>
        )}

        {/* bank details */}
        <div className="border border-border bg-secondary/10 mb-8">
          <div className="px-6 py-4 border-b border-border">
            <h2 className="font-display font-bold uppercase tracking-wide">Banking Details</h2>
            <p className="font-mono text-xs text-white/40 mt-1">Use your reference number above when making payment</p>
          </div>
          <div className="divide-y divide-white/8">
            {[
              ["Bank",           BANK_DETAILS.bank],
              ["Account Holder", BANK_DETAILS.accountHolder],
              ["Account Number", BANK_DETAILS.accountNumber],
              ["Branch Code",    BANK_DETAILS.branchCode],
              ["Account Type",   BANK_DETAILS.accountType],
              ["Reference",      order?.ref ?? "—"],
              ["Amount",         order ? `R${order.total.toFixed(2)}` : "—"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between items-center px-6 py-3.5">
                <span className="font-mono text-xs uppercase tracking-widest text-white/40">{k}</span>
                <span className={`font-mono text-sm ${k === "Reference" || k === "Amount" ? "text-white font-bold" : "text-white/80"}`}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* order summary */}
        {order && (
          <div className="border border-border bg-secondary/10 mb-10">
            <div className="px-6 py-4 border-b border-border">
              <h2 className="font-display font-bold uppercase tracking-wide">Your Order</h2>
            </div>
            <div className="divide-y divide-white/8">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between items-center px-6 py-3.5">
                  <div>
                    <p className="font-display font-bold text-sm uppercase tracking-wide">{item.name}</p>
                    <p className="font-mono text-xs text-white/40">Size: {item.size} · Qty: {item.qty}</p>
                  </div>
                  <p className="font-mono text-sm" style={{ color: "#D4941A" }}>R{(item.price * item.qty).toFixed(2)}</p>
                </div>
              ))}
              <div className="flex justify-between items-center px-6 py-4">
                <span className="font-mono text-sm font-bold">Total</span>
                <span className="font-mono font-bold text-lg" style={{ color: "#D4941A" }}>R{order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}

        <p className="font-mono text-xs text-white/30 text-center mb-8 leading-relaxed">
          Once we confirm your payment, we'll be in touch via{" "}
          {order?.email ? <span className="text-white/50">{order.email}</span> : "your email"}{" "}
          to arrange delivery.
        </p>

        <div className="flex justify-center">
          <Link href="/" className="font-display font-bold uppercase tracking-widest px-8 py-4 text-sm text-white hover:opacity-90 transition-opacity" style={{ background: "#2563eb" }}>
            Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}
