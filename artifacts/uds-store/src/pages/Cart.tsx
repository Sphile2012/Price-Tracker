import { useCart } from "@/hooks/use-cart";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function Cart() {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  const handleCheckout = () => {
    toast.error("Checkout not implemented in this static demo");
  };

  if (items.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 min-h-[60vh]">
        <h1 className="font-display text-4xl font-bold uppercase tracking-tighter mb-4">Your Cart is Empty</h1>
        <p className="font-mono text-muted-foreground mb-8">Ready to rep the code?</p>
        <Link href="/shop" className="bg-white text-black font-display uppercase tracking-widest font-bold px-8 py-4 hover:bg-uds-red hover:text-white transition-colors">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="font-display text-5xl font-bold uppercase tracking-tighter mb-12">Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <motion.div
                key={`${item.id}-${item.size}`}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex gap-6 border border-border p-4 bg-secondary/10"
              >
                <div className="w-24 h-32 bg-secondary flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-display font-bold uppercase tracking-wide text-lg">{item.name}</h3>
                      <p className="font-mono text-sm text-muted-foreground mb-2">Size: {item.size}</p>
                    </div>
                    <p className="font-mono text-uds-gold">R{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center border border-border">
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                        className="p-2 hover:bg-secondary hover:text-white transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-mono w-12 text-center text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className="p-2 hover:bg-secondary hover:text-white transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeItem(item.id, item.size)}
                      className="text-muted-foreground hover:text-uds-red transition-colors p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="border border-border p-8 bg-secondary/10 sticky top-24">
              <h2 className="font-display text-xl font-bold uppercase tracking-wide mb-6 border-b border-border pb-4">Order Summary</h2>
              
              <div className="space-y-4 font-mono text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>R{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>
              
              <div className="flex justify-between font-mono font-bold text-lg mb-8 border-t border-border pt-4">
                <span>Total</span>
                <span className="text-uds-gold">R{totalPrice.toFixed(2)}</span>
              </div>
              
              <button 
                onClick={handleCheckout}
                className="w-full bg-white text-black font-display uppercase tracking-widest font-bold py-4 hover:bg-uds-red hover:text-white transition-colors"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
