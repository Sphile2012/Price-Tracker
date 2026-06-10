import { Link } from "wouter";
import { useCart } from "@/hooks/use-cart";
import { useEffect } from "react";
import { CheckCircle } from "lucide-react";

export default function OrderSuccess() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 min-h-[60vh] text-center">
      <CheckCircle className="w-16 h-16 mb-6" style={{ color: "#D4941A" }} />
      <h1 className="font-display text-5xl font-bold uppercase tracking-tighter mb-4">Order Received</h1>
      <p className="font-mono text-muted-foreground mb-2 max-w-md">
        Thank you for supporting the Unisa Development Society. Check your email for confirmation.
      </p>
      <p className="font-mono text-xs text-white/30 uppercase tracking-widest mb-10">Drop 1 · Season 2026</p>
      <Link
        href="/"
        className="font-display font-bold uppercase tracking-widest px-8 py-4 text-sm text-black"
        style={{ background: "#D4941A" }}
      >
        Back to Home
      </Link>
    </div>
  );
}
