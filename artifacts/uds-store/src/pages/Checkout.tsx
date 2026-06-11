import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Banknote, Home, MapPin } from "lucide-react";
import { BANK_DETAILS } from "@/config/bank";

const INPUT = "bg-background border border-border px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-uds-gold transition-colors w-full";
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

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [, navigate] = useLocation();
  const [delivery, setDelivery] = useState<DeliveryMethod>("home");

  const [form, setForm] = useState({
    name_first: "",
    name_last: "",
    email_address: "",
    cell_number: "",
    // home delivery
    street: "",
    suburb: "",
    city: "",
    province: "",
    postal_code: "",
    // paxi
    paxi_store: "",
    paxi_town: "",
    paxi_province: "",
    paxi_code: "",
  });

  if (items.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 min-h-[60vh]">
        <h1 className="font-display text-4xl font-bold uppercase tracking-tighter mb-4">Nothing to Check Out</h1>
        <p className="font-mono text-muted-foreground mb-8">Add something to your cart first.</p>
        <Link href="/shop" className="bg-white text-black font-display uppercase tracking-widest font-bold px-8 py-4 hover:bg-uds-red hover:text-white transition-colors">
          Go to Shop
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = generateRef();

    const deliveryInfo = delivery === "home"
      ? `Home delivery: ${form.street}, ${form.suburb}, ${form.city}, ${form.province}, ${form.postal_code}`
      : `Paxi/Pep pickup: ${form.paxi_store}${form.paxi_code ? ` (Code: ${form.paxi_code})` : ""}, ${form.paxi_town}, ${form.paxi_province}`;

    const order = {
      ref,
      customer: `${form.name_first} ${form.name_last}`,
      email: form.email_address,
      cell: form.cell_number,
      deliveryMethod: delivery,
      deliveryInfo,
      items: items.map((i) => ({ name: i.name, size: i.size, qty: i.quantity, price: i.price })),
      total: totalPrice,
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
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Cart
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

              {/* delivery method toggle */}
              <div className="border border-border p-8 bg-secondary/10">
                <h2 className="font-display text-xl font-bold uppercase tracking-wide mb-6 border-b border-border pb-4">
                  Delivery Method
                </h2>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {/* Home Delivery */}
                  <button
                    type="button"
                    onClick={() => setDelivery("home")}
                    className={`flex flex-col items-center gap-3 p-5 border-2 transition-all ${
                      delivery === "home"
                        ? "border-uds-gold bg-uds-gold/5"
                        : "border-border hover:border-white/30"
                    }`}
                  >
                    <Home className="w-6 h-6" style={{ color: delivery === "home" ? "#D4941A" : undefined }} />
                    <div className="text-center">
                      <p className="font-display font-bold text-sm uppercase tracking-wide">Home Delivery</p>
                      <p className="font-mono text-xs text-white/40 mt-1">Courier to your door</p>
                    </div>
                    {delivery === "home" && (
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5" style={{ background: "#D4941A", color: "#000" }}>Selected</span>
                    )}
                  </button>

                  {/* Paxi / Pep */}
                  <button
                    type="button"
                    onClick={() => setDelivery("paxi")}
                    className={`flex flex-col items-center gap-3 p-5 border-2 transition-all ${
                      delivery === "paxi"
                        ? "border-uds-gold bg-uds-gold/5"
                        : "border-border hover:border-white/30"
                    }`}
                  >
                    <MapPin className="w-6 h-6" style={{ color: delivery === "paxi" ? "#D4941A" : undefined }} />
                    <div className="text-center">
                      <p className="font-display font-bold text-sm uppercase tracking-wide">Paxi / Pep</p>
                      <p className="font-mono text-xs text-white/40 mt-1">Collect at nearest Pep store</p>
                    </div>
                    {delivery === "paxi" && (
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5" style={{ background: "#D4941A", color: "#000" }}>Selected</span>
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

                {/* Paxi / Pep fields */}
                {delivery === "paxi" && (
                  <div className="space-y-6">
                    <div className="flex items-start gap-3 bg-[#D4941A]/10 border border-[#D4941A]/30 px-4 py-3">
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#D4941A" }} />
                      <p className="font-mono text-xs text-white/60 leading-relaxed">
                        Enter your nearest <span className="text-white font-bold">Pep store</span> details. We'll send your parcel via Paxi and notify you via SMS when it's ready for collection.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="sm:col-span-2">
                        <label className={LABEL}>Nearest Pep Store Name *</label>
                        <input type="text" required value={form.paxi_store} onChange={set("paxi_store")} placeholder="e.g. Pep Sunnyside or Pep Mall of Africa" className={INPUT} />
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
                        <label className={LABEL}>Paxi Point Code <span className="text-white/30 normal-case tracking-normal">(optional — find yours at paxi.co.za)</span></label>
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
                  <Banknote className="w-6 h-6 mt-0.5 shrink-0" style={{ color: "#D4941A" }} />
                  <p className="font-mono text-sm text-white/70 leading-relaxed">
                    After placing your order you'll receive banking details and a unique reference number.
                    Make your EFT using that reference so we can match your payment.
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
                      <p className="font-mono text-sm shrink-0" style={{ color: "#D4941A" }}>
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
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="flex items-center gap-1.5">
                      {delivery === "paxi"
                        ? <><MapPin className="w-3 h-3" style={{ color: "#D4941A" }} /><span className="text-xs">Paxi / Pep</span></>
                        : <><Home className="w-3 h-3" style={{ color: "#D4941A" }} /><span className="text-xs">Home</span></>
                      }
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping cost</span>
                    <span className="text-white/50 text-xs">TBD</span>
                  </div>
                </div>

                <div className="flex justify-between font-mono font-bold text-lg mb-8 border-t border-border pt-4 mt-4">
                  <span>Total</span>
                  <span style={{ color: "#D4941A" }}>R{totalPrice.toFixed(2)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full font-display uppercase tracking-widest font-bold py-4 text-black transition-opacity hover:opacity-90"
                  style={{ background: "#D4941A" }}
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
