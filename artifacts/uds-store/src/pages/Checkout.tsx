import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Banknote } from "lucide-react";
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

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [, navigate] = useLocation();

  const [form, setForm] = useState({
    name_first: "",
    name_last: "",
    email_address: "",
    cell_number: "",
    street: "",
    suburb: "",
    city: "",
    province: "",
    postal_code: "",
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

    localStorage.setItem("uds-last-order", JSON.stringify({
      ref,
      customer: `${form.name_first} ${form.name_last}`,
      email: form.email_address,
      cell: form.cell_number,
      address: `${form.street}, ${form.suburb}, ${form.city}, ${form.province}, ${form.postal_code}`,
      items: items.map((i) => ({ name: i.name, size: i.size, qty: i.quantity, price: i.price })),
      total: totalPrice,
    }));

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

              {/* shipping address */}
              <div className="border border-border p-8 bg-secondary/10">
                <h2 className="font-display text-xl font-bold uppercase tracking-wide mb-6 border-b border-border pb-4">
                  Delivery Address
                </h2>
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
              </div>

              {/* payment info */}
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

                <div className="space-y-3 font-mono text-sm border-t border-border pt-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>R{totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-white/50 text-xs">TBD</span>
                  </div>
                </div>

                <div className="flex justify-between font-mono font-bold text-lg mb-8 border-t border-border pt-4">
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
