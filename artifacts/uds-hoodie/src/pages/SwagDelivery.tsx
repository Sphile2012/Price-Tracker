import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";

type PackageSize = "standard" | "large";
type DeliveryType = "s2s" | "s2h";

const deliveryMatrix: Record<PackageSize, Record<DeliveryType, { price: number; eta: string }>> = {
  standard: {
    s2s: { price: 55,  eta: "2–4 business days" },
    s2h: { price: 95,  eta: "3–5 business days" },
  },
  large: {
    s2s: { price: 75,  eta: "2–4 business days" },
    s2h: { price: 125, eta: "3–5 business days" },
  },
};

export default function SwagDelivery() {
  const navigate = useNavigate();
  const [order, setOrder] = useState<Record<string, unknown> | null>(null);
  const [pkg, setPkg] = useState<PackageSize>("standard");
  const [type, setType] = useState<DeliveryType>("s2s");

  useEffect(() => {
    const stored = localStorage.getItem("uds_order");
    if (!stored) { navigate("/swag/hoodie"); return; }
    setOrder(JSON.parse(stored));
  }, [navigate]);

  if (!order) return null;

  const delivery = deliveryMatrix[pkg][type];
  const subtotal = (order.total as number) || 0;
  const grandTotal = subtotal + delivery.price;

  const handleContinue = () => {
    const deliveryData = { packageSize: pkg, deliveryType: type, deliveryCost: delivery.price, grandTotal };
    localStorage.setItem("uds_delivery", JSON.stringify(deliveryData));
    navigate("/swag/confirmation");
  };

  const optBtn = (active: boolean) =>
    `flex-1 rounded-xl border py-4 px-4 text-sm font-bold transition-all cursor-pointer ${
      active ? "border-[#f5a623] bg-[#f5a623]/15 text-[#f5a623]" : "border-white/10 bg-white/5 text-white/50 hover:border-white/20 hover:text-white/70"
    }`;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-[#f5a623]/5 blur-[100px]" />
      </div>

      <main className="relative container mx-auto px-4 py-12 md:py-20 max-w-3xl">

        {/* Progress */}
        <div className="mb-10 flex items-center gap-2 text-xs font-semibold">
          <Link to="/swag" className="text-white/40 hover:text-white/60 transition-colors">Swag</Link>
          <span className="text-white/20">→</span>
          <Link to="/swag/hoodie" className="text-white/40 hover:text-white/60 transition-colors">Details</Link>
          <span className="text-white/20">→</span>
          <span className="text-[#f5a623]">Delivery</span>
          <span className="text-white/20">→</span>
          <span className="text-white/30">Confirm</span>
        </div>

        <div className="mb-10">
          <span className="font-mono text-xs font-semibold tracking-widest text-[#f5a623]/60">// STEP 2 OF 3</span>
          <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            Choose <span className="text-[#f5a623]">Delivery</span>
          </h1>
          <p className="mt-2 text-white/40 text-sm">Select your package size and delivery method. Delivery is charged separately.</p>
        </div>

        <div className="space-y-6">

          {/* Package size */}
          <div className="rounded-2xl border border-white/10 bg-[#111] p-6 md:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="text-xs font-black uppercase tracking-widest text-[#f5a623]">Package Size</span>
              <div className="h-px flex-1 bg-gradient-to-r from-[#f5a623]/30 to-transparent" />
            </div>
            <p className="text-white/40 text-sm">A single hoodie ships as Standard. Order 2+ hoodies or if your PAXI point requires it, choose Large.</p>
            <div className="flex gap-3">
              <button onClick={() => setPkg("standard")} className={optBtn(pkg === "standard")}>
                <div className="text-left">
                  <div>Standard</div>
                  <div className="text-xs font-normal opacity-60 mt-0.5">1 hoodie · most orders</div>
                </div>
              </button>
              <button onClick={() => setPkg("large")} className={optBtn(pkg === "large")}>
                <div className="text-left">
                  <div>Large</div>
                  <div className="text-xs font-normal opacity-60 mt-0.5">2+ hoodies · bulky</div>
                </div>
              </button>
            </div>
          </div>

          {/* Delivery type */}
          <div className="rounded-2xl border border-white/10 bg-[#111] p-6 md:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="text-xs font-black uppercase tracking-widest text-[#f5a623]">Delivery Method</span>
              <div className="h-px flex-1 bg-gradient-to-r from-[#f5a623]/30 to-transparent" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setType("s2s")} className={optBtn(type === "s2s")}>
                <div className="text-left">
                  <div>Store-to-Store</div>
                  <div className="text-xs font-normal opacity-60 mt-0.5">Collect from your PAXI point</div>
                </div>
              </button>
              <button onClick={() => setType("s2h")} className={optBtn(type === "s2h")}>
                <div className="text-left">
                  <div>Store-to-Home</div>
                  <div className="text-xs font-normal opacity-60 mt-0.5">Delivered to your address</div>
                </div>
              </button>
            </div>
          </div>

          {/* Price matrix reference */}
          <div className="rounded-xl border border-white/5 bg-[#0d0d0d] overflow-hidden">
            <div className="px-5 py-3 bg-[#f5a623]/5 border-b border-white/5">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#f5a623]/80">Delivery Price Reference</span>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5 text-white/30 text-xs uppercase tracking-wider">
                  <th className="px-5 py-3 text-left">Package</th>
                  <th className="px-5 py-3 text-left">Store-to-Store</th>
                  <th className="px-5 py-3 text-left">Store-to-Home</th>
                </tr>
              </thead>
              <tbody>
                {(["standard", "large"] as PackageSize[]).map((p) => (
                  <tr key={p} className={`border-b border-white/5 ${pkg === p ? "bg-[#f5a623]/5" : ""}`}>
                    <td className={`px-5 py-3 font-semibold capitalize ${pkg === p ? "text-[#f5a623]" : "text-white/60"}`}>{p}</td>
                    <td className={`px-5 py-3 ${pkg === p && type === "s2s" ? "text-[#f5a623] font-bold" : "text-white/40"}`}>R{deliveryMatrix[p].s2s.price}</td>
                    <td className={`px-5 py-3 ${pkg === p && type === "s2h" ? "text-[#f5a623] font-bold" : "text-white/40"}`}>R{deliveryMatrix[p].s2h.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Order summary */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f5a623]/50 to-transparent" />
            <div className="p-6 space-y-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#f5a623]/70">Order Summary</span>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-white/70">
                  <span>Hoodie subtotal ({order.quantity as number}×)</span>
                  <span>R{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>Delivery ({pkg}, {type === "s2s" ? "Store-to-Store" : "Store-to-Home"})</span>
                  <span>R{delivery.price}</span>
                </div>
                <div className="flex justify-between text-white/30 text-xs">
                  <span>ETA</span>
                  <span>{delivery.eta}</span>
                </div>
              </div>
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white/60">Total (incl. delivery)</span>
                <span className="text-2xl font-black text-[#f5a623]">R{grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleContinue}
            className="w-full h-14 rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] text-base font-black text-black shadow-lg shadow-[#f5a623]/20 hover:opacity-90 transition-all"
          >
            Review & Confirm →
          </button>
        </div>
      </main>
    </div>
  );
}
