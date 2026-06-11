import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Banknote, Home, MapPin, ExternalLink } from "lucide-react";
import { BANK_DETAILS } from "@/config/bank";

const INPUT = "bg-background border border-border px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-uds-blue transition-colors w-full";
const LABEL = "font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block";

const PROVINCES = [
  "Eastern Cape", "Free State", "Gauteng", "KwaZulu-Natal",
  "Limpopo", "Mpumalanga", "North West", "Northern Cape", "Western Cape",
];

function generateRef() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `UDS-${date}-${rand}`;
}

type DeliveryMethod = "home" | "paxi";
type PaxiType = "store-to-store" | "store-to-home";
type PackageSize = "standard" | "large";

const DELIVERY_COST: Record<DeliveryMethod, number | Record<PackageSize, Record<PaxiType, number>>> = {
  home: 120,
  paxi: {
    standard: { "store-to-store": 75, "store-to-home": 100 },
    large:    { "store-to-store": 90, "store-to-home": 120 },
  },
};

function calcDeliveryCost(method: DeliveryMethod, paxiType: PaxiType, packageSize: PackageSize): number {
  if (method === "home") return 120;
  return (DELIVERY_COST.paxi as Record<PackageSize, Record<PaxiType, number>>)[packageSize][paxiType];
}

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [, navigate] = useLocation();
  const [delivery, setDelivery] = useState<DeliveryMethod>("home");
  const [paxiType, setPaxiType] = useState<PaxiType>("store-to-store");
  const [packageSize, setPackageSize] = useState<PackageSize>("standard");

  const [form, setForm] = useState({
    name_first: "", name_last: "", email_address: "", cell_number: "",
    street: "", suburb: "", city: "", province: "", postal_code: "",
    paxi_store: "", paxi_town: "", paxi_province: "", paxi_code: "",
  });

  if (items.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 min-h-[60vh]">
        <h1 className="font-display text-4xl font-bold uppercase tracking-tighter mb-4">Nothing to Check Out</h1>
        <p className="font-mono text-muted-foreground mb-8">Add something to your cart first.</p>
        <Link href="/shop" className="text-white font-display uppercase tracking-widest font-bold px-8 py-4 hover:opacity-90 transition-opacity" style={{ background: "#2563eb" }}>
          Go to Shop
        </Link>
      </div>
    );
  }

  const deliveryCost = calcDeliveryCost(delivery, paxiType, packageSize);
  const orderTotal = totalPrice + deliveryCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = generateRef();

    const deliveryInfo = delivery === "home"
      ? `Home delivery: ${form.street}, ${form.suburb}, ${form.city}, ${form.province}, ${form.postal_code}`
      : `Paxi ${paxiType === "store-to-store" ? "Store-to-Store" : "Store-to-Home"} (${packageSize} pkg): ${form.paxi_store}${form.paxi_code ? ` [${form.paxi_code}]` : ""}, ${form.paxi_town}, ${form.paxi_province}`;

    const order = {
      ref,
      customer: `${form.name_first} ${form.name_last}`,
      email: form.email_address,
      cell: form.cell_number,
      deliveryMethod: delivery,
      deliveryInfo,
      items: items.map((i) => ({ name: i.name, size: i.size, qty: i.quantity, price: i.price })),
      subtotal: totalPrice,
      deliveryCost,
      total: orderTotal,
      placedAt: new Date().toISOString(),
      status: "pending",
    };

    localStorage.setItem("uds-last-order", JSON.stringify(order));
    const allOrders = JSON.parse(localStorage.getItem("uds-orders") || "[]");
    allOrders.unshift(order);
    localStorage.setItem("uds-orders", JSON.stringify(allOrders));

    clearCart();
    navigate("/order-success");
  };

  const set = (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div className="w-full min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-5xl">

        <Link href="/cart" className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-white transition-colors mb-10 uppercase tracking-widest">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Cart
        </Link>

        <h1 className="font-display text-5xl font-bold uppercase tracking-tighter mb-12">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* ── LEFT ── */}
            <div className="lg:col-span-2 space-y-8">

              {/* personal details */}
              <div className="border border-border p-8 bg-secondary/10">
                <h2 className="font-display text-xl font-bold uppercase tracking-wide mb-6 border-b border-border pb-4">
                  Your Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={LABEL}>First Name *</label>
                    <input type="text" required value={form.name_first} onChange={set("name_first")} placeholder="Thabo" className={INPUT} />
                  </div>
                  <div>
                    <label className={LABEL}>Last Name *</label>
                    <input type="text" required value={form.name_last} onChange={set("name_last")} placeholder="Nkosi" className={INPUT} />
                  </div>
                  <div>
                    <label className={LABEL}>Email Address *</label>
                    <input type="email" required value={form.email_address} onChange={set("email_address")} placeholder="thabo@email.com" className={INPUT} />
                  </div>
                  <div>
                    <label className={LABEL}>Cell Number *</label>
                    <input type="tel" required value={form.cell_number} onChange={set("cell_number")} placeholder="0821234567" className={INPUT} />
                  </div>
                </div>
              </div>

              {/* delivery method */}
              <div className="border border-border p-8 bg-secondary/10">
                <h2 className="font-display text-xl font-bold uppercase tracking-wide mb-6 border-b border-border pb-4">
                  Delivery
                </h2>

                {/* method toggle */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <button
                    type="button"
                    onClick={() => setDelivery("home")}
                    className={`flex flex-col items-center gap-3 p-5 border-2 transition-all ${delivery === "home" ? "border-uds-blue bg-uds-blue/5" : "border-border hover:border-white/30"}`}
                  >
                    <Home className="w-6 h-6" style={{ color: delivery === "home" ? "#2563eb" : undefined }} />
                    <div className="text-center">
                      <p className="font-display font-bold text-sm uppercase tracking-wide">Home Delivery</p>
                      <p className="font-mono text-xs text-white/40 mt-1">Courier to your door</p>
                      <p className="font-mono text-xs font-bold mt-1.5" style={{ color: "#2563eb" }}>R120</p>
                    </div>
                    {delivery === "home" && (
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 text-white" style={{ background: "#2563eb" }}>Selected</span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setDelivery("paxi")}
                    className={`flex flex-col items-center gap-3 p-5 border-2 transition-all ${delivery === "paxi" ? "border-uds-blue bg-uds-blue/5" : "border-border hover:border-white/30"}`}
                  >
                    <MapPin className="w-6 h-6" style={{ color: delivery === "paxi" ? "#2563eb" : undefined }} />
                    <div className="text-center">
                      <p className="font-display font-bold text-sm uppercase tracking-wide">Paxi / Pep</p>
                      <p className="font-mono text-xs text-white/40 mt-1">Collect at nearest Pep store</p>
                      <p className="font-mono text-xs font-bold mt-1.5" style={{ color: "#2563eb" }}>From R75</p>
                    </div>
                    {delivery === "paxi" && (
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 text-white" style={{ background: "#2563eb" }}>Selected</span>
                    )}
                  </button>
                </div>

                {/* Home delivery fields */}
                {delivery === "home" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="sm:col-span-2">
                      <label className={LABEL}>Street Address *</label>
                      <input type="text" required value={form.street} onChange={set("street")} placeholder="12 Mandela Street, Apt 3" className={INPUT} />
                    </div>
                    <div>
                      <label className={LABEL}>Suburb *</label>
                      <input type="text" required value={form.suburb} onChange={set("suburb")} placeholder="Sunnyside" className={INPUT} />
                    </div>
                    <div>
                      <label className={LABEL}>City *</label>
                      <input type="text" required value={form.city} onChange={set("city")} placeholder="Pretoria" className={INPUT} />
                    </div>
                    <div>
                      <label className={LABEL}>Province *</label>
                      <select required value={form.province} onChange={set("province")} className={INPUT + " appearance-none cursor-pointer"}>
                        <option value="" disabled>Select province…</option>
                        {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={LABEL}>Postal Code *</label>
                      <input type="text" required value={form.postal_code} onChange={set("postal_code")} placeholder="0002" maxLength={4} className={INPUT} />
                    </div>
                  </div>
                )}

                {/* Paxi fields */}
                {delivery === "paxi" && (
                  <div className="space-y-6">
                    {/* Paxi delivery type */}
                    <div>
                      <p className={LABEL}>Delivery Type *</p>
                      <div className="grid grid-cols-2 gap-3">
                        {(["store-to-store", "store-to-home"] as PaxiType[]).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setPaxiType(t)}
                            className={`px-4 py-3 border font-mono text-xs uppercase tracking-widest transition-all text-left ${
                              paxiType === t ? "border-uds-blue text-white" : "border-border text-muted-foreground hover:border-white/30"
                            }`}
                            style={paxiType === t ? { borderColor: "#2563eb" } : {}}
                          >
                            <p className="font-bold">{t === "store-to-store" ? "Store-to-Store" : "Store-to-Home"}</p>
                            <p className="text-white/40 mt-1 normal-case tracking-normal">
                              {t === "store-to-store" ? "Collect at Pep store" : "Delivered to your address"}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Package size */}
                    <div>
                      <p className={LABEL}>Package Size *</p>
                      <div className="grid grid-cols-2 gap-3">
                        {(["standard", "large"] as PackageSize[]).map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setPackageSize(s)}
                            className={`px-4 py-3 border font-mono text-xs uppercase tracking-widest transition-all text-left ${
                              packageSize === s ? "border-uds-blue text-white" : "border-border text-muted-foreground hover:border-white/30"
                            }`}
                            style={packageSize === s ? { borderColor: "#2563eb" } : {}}
                          >
                            <p className="font-bold capitalize">{s}</p>
                            <p className="text-white/40 mt-1 normal-case tracking-normal">
                              {s === "standard" ? "1 hoodie" : "2+ items / bulkier parcel"}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Paxi cost callout */}
                    <div className="flex items-center justify-between bg-uds-blue/5 border border-uds-blue/30 px-4 py-3" style={{ borderColor: "#2563eb33" }}>
                      <p className="font-mono text-xs text-white/60">
                        Paxi {paxiType === "store-to-store" ? "Store-to-Store" : "Store-to-Home"} · {packageSize === "standard" ? "Standard" : "Large"} package
                      </p>
                      <p className="font-mono text-sm font-bold" style={{ color: "#2563eb" }}>R{deliveryCost}</p>
                    </div>

                    <div className="flex items-start gap-3 bg-white/3 border border-white/10 px-4 py-3">
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-white/40" />
                      <p className="font-mono text-xs text-white/50 leading-relaxed">
                        Enter your nearest Pep store. Not sure which one?{" "}
                        <a href="https://www.paxi.co.za" target="_blank" rel="noopener noreferrer" className="text-white underline inline-flex items-center gap-1 hover:text-white/80 transition-colors">
                          Find a Paxi point <ExternalLink className="w-3 h-3" />
                        </a>
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="sm:col-span-2">
                        <label className={LABEL}>Nearest Pep Store Name *</label>
                        <input type="text" required value={form.paxi_store} onChange={set("paxi_store")} placeholder="e.g. Pep Sunnyside" className={INPUT} />
                      </div>
                      <div>
                        <label className={LABEL}>Town / City *</label>
                        <input type="text" required value={form.paxi_town} onChange={set("paxi_town")} placeholder="Pretoria" className={INPUT} />
                      </div>
                      <div>
                        <label className={LABEL}>Province *</label>
                        <select required value={form.paxi_province} onChange={set("paxi_province")} className={INPUT + " appearance-none cursor-pointer"}>
                          <option value="" disabled>Select province…</option>
                          {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className={LABEL}>Paxi Point Code <span className="text-white/30 normal-case tracking-normal">(optional)</span></label>
                        <input type="text" value={form.paxi_code} onChange={set("paxi_code")} placeholder="e.g. PX12345" className={INPUT} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* payment */}
              <div className="border border-border p-8 bg-secondary/10">
                <h2 className="font-display text-xl font-bold uppercase tracking-wide mb-4 border-b border-border pb-4">
                  Payment — Direct Deposit / EFT
                </h2>
                <div className="flex items-start gap-4 mb-6">
                  <Banknote className="w-6 h-6 mt-0.5 shrink-0" style={{ color: "#2563eb" }} />
                  <p className="font-mono text-sm text-white/70 leading-relaxed">
                    After placing your order you'll receive banking details and a unique reference number. Make your EFT using that reference so we can match your payment.
                  </p>
                </div>
                <div className="border border-white/10 divide-y divide-white/8">
                  {[
                    ["Bank",           BANK_DETAILS.bank],
                    ["Account Holder", BANK_DETAILS.accountHolder],
                    ["Account Number", BANK_DETAILS.accountNumber],
                    ["Branch Code",    BANK_DETAILS.branchCode],
                    ["Account Type",   BANK_DETAILS.accountType],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between px-4 py-3">
                      <span className="font-mono text-xs uppercase tracking-widest text-white/40">{k}</span>
                      <span className="font-mono text-xs text-white/80">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── RIGHT — summary ── */}
            <div className="lg:col-span-1">
              <div className="border border-border p-8 bg-secondary/10 sticky top-24">
                <h2 className="font-display text-xl font-bold uppercase tracking-wide mb-6 border-b border-border pb-4">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex justify-between items-start gap-3">
                      <div className="flex gap-3">
                        <img src={item.image} alt={item.name} className="w-12 h-14 object-cover flex-shrink-0" />
                        <div>
                          <p className="font-display font-bold text-sm uppercase tracking-wide leading-tight">{item.name}</p>
                          <p className="font-mono text-xs text-muted-foreground">Size: {item.size}</p>
                          <p className="font-mono text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-mono text-sm shrink-0 text-uds-gold">
                        R{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 font-mono text-sm border-t border-border pt-4 mb-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>R{totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Delivery
                      {delivery === "paxi" && (
                        <span className="block text-[10px] text-white/30 uppercase tracking-widest mt-0.5">
                          Paxi {paxiType === "store-to-store" ? "S2S" : "S2H"} · {packageSize}
                        </span>
                      )}
                      {delivery === "home" && (
                        <span className="block text-[10px] text-white/30 uppercase tracking-widest mt-0.5">Courier</span>
                      )}
                    </span>
                    <span style={{ color: "#2563eb" }}>R{deliveryCost.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between font-mono font-bold text-lg mb-8 border-t border-border pt-4 mt-4">
                  <span>Total</span>
                  <span className="text-uds-gold">R{orderTotal.toFixed(2)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full font-display uppercase tracking-widest font-bold py-4 text-white transition-opacity hover:opacity-90"
                  style={{ background: "#2563eb" }}
                >
                  Place Order →
                </button>

                <p className="font-mono text-[10px] text-white/20 text-center mt-4 uppercase tracking-wider">
                  Banking details shown on next screen
                </p>
              </div>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}
