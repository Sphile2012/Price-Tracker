import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { PAYFAST_CONFIG } from "@/config/payfast";

export default function Checkout() {
  const { items, totalPrice } = useCart();
  const [, navigate] = useLocation();
  const [form, setForm] = useState({
    name_first: "",
    name_last: "",
    email_address: "",
    cell_number: "",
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

  const itemDescription = items
    .map((i) => `${i.name} (${i.size}) x${i.quantity}`)
    .join(", ");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const params: Record<string, string> = {
      merchant_id: PAYFAST_CONFIG.merchant_id,
      merchant_key: PAYFAST_CONFIG.merchant_key,
      return_url: PAYFAST_CONFIG.return_url,
      cancel_url: PAYFAST_CONFIG.cancel_url,
      ...(PAYFAST_CONFIG.notify_url ? { notify_url: PAYFAST_CONFIG.notify_url } : {}),
      name_first: form.name_first,
      name_last: form.name_last,
      email_address: form.email_address,
      cell_number: form.cell_number,
      amount: totalPrice.toFixed(2),
      item_name: "UDS Signature Hoodie",
      item_description: itemDescription,
    };

    const formEl = document.createElement("form");
    formEl.method = "POST";
    formEl.action = PAYFAST_CONFIG.url;

    Object.entries(params).forEach(([key, value]) => {
      if (!value) return;
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = value;
      formEl.appendChild(input);
    });

    document.body.appendChild(formEl);
    formEl.submit();
  };

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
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

            {/* ── LEFT — customer details ── */}
            <div className="lg:col-span-2 space-y-8">
              <div className="border border-border p-8 bg-secondary/10">
                <h2 className="font-display text-xl font-bold uppercase tracking-wide mb-6 border-b border-border pb-4">
                  Your Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">First Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name_first}
                      onChange={set("name_first")}
                      placeholder="Thabo"
                      className="bg-background border border-border px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-uds-gold transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Last Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name_last}
                      onChange={set("name_last")}
                      placeholder="Nkosi"
                      className="bg-background border border-border px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-uds-gold transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email_address}
                      onChange={set("email_address")}
                      placeholder="thabo@email.com"
                      className="bg-background border border-border px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-uds-gold transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Cell Number</label>
                    <input
                      type="tel"
                      value={form.cell_number}
                      onChange={set("cell_number")}
                      placeholder="0821234567"
                      className="bg-background border border-border px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-uds-gold transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* payment info */}
              <div className="border border-border p-8 bg-secondary/10">
                <h2 className="font-display text-xl font-bold uppercase tracking-wide mb-4 border-b border-border pb-4">
                  Payment
                </h2>
                <div className="flex items-start gap-4">
                  <ShieldCheck className="w-6 h-6 mt-0.5 shrink-0" style={{ color: "#D4941A" }} />
                  <div>
                    <p className="font-mono text-sm text-white/70 leading-relaxed">
                      You'll be redirected to <span className="text-white font-bold">PayFast</span> — South Africa's leading secure payment gateway — to complete your purchase via card, EFT, or SnapScan.
                    </p>
                    <p className="font-mono text-xs text-white/30 mt-2 uppercase tracking-widest">Your card details are never stored on our servers.</p>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-3 border-t border-white/8 pt-5">
                  <span className="font-mono text-xs text-white/30 uppercase tracking-widest">Powered by</span>
                  <span className="font-display font-black text-white text-sm tracking-widest">PAYFAST</span>
                </div>
              </div>
            </div>

            {/* ── RIGHT — order summary ── */}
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
                  className="w-full font-display uppercase tracking-widest font-bold py-4 text-black transition-colors"
                  style={{ background: "#D4941A" }}
                  onMouseOver={(e) => (e.currentTarget.style.background = "#b8232a")}
                  onMouseOut={(e) => (e.currentTarget.style.background = "#D4941A")}
                >
                  Pay with PayFast →
                </button>

                <p className="font-mono text-[10px] text-white/20 text-center mt-4 uppercase tracking-wider">
                  You'll be redirected to PayFast to complete payment
                </p>
              </div>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}
