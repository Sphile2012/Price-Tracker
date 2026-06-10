import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronLeft } from "lucide-react";

export default function Product() {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("L");

  // Hardcoded product data
  const product = {
    id: "uds-signature-hoodie",
    name: "UDS Signature Hoodie",
    price: 499,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Represent the Unisa Development Society. Front features the iconic UDS logo; back is printed with real C++ code — a selection() algorithm challenge from our society's degree programs. Limited run. Heavy cotton blend, oversized fit.",
    image: "/uds-hoodie.jpeg",
  };

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      image: product.image,
    });
  };

  return (
    <div className="w-full min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <Link href="/shop" className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-white uppercase tracking-widest mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="border border-border bg-secondary/20 relative"
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-auto object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2">{product.name}</h1>
            <p className="font-mono text-2xl text-uds-gold mb-8">R{product.price.toFixed(2)}</p>

            <div className="prose prose-invert max-w-none mb-10">
              <p className="font-sans text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono uppercase tracking-widest text-sm">Size</span>
                <span className="font-mono text-xs text-muted-foreground">Oversized fit</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`font-mono py-3 border transition-colors ${
                      selectedSize === size 
                        ? "border-white bg-white text-black" 
                        : "border-border text-muted-foreground hover:border-uds-blue"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-uds-red text-white font-display uppercase tracking-widest font-bold py-5 hover:bg-white hover:text-black transition-colors"
            >
              Add to Cart
            </button>
            
            <div className="mt-8 pt-8 border-t border-border grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">Material</h4>
                <p className="font-sans text-sm">100% Heavyweight Cotton</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">Print</h4>
                <p className="font-sans text-sm">High-density screen print</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
