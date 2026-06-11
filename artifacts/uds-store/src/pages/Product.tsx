import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronLeft, BadgeCheck, UserCircle } from "lucide-react";

const photos = [
  { src: "/uds-hoodie.jpeg", label: "Front", objectPosition: "top" },
  { src: "/uds-hoodie.jpeg", label: "Back", objectPosition: "bottom" },
];

export default function Product() {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("L");
  const [activePhoto, setActivePhoto] = useState(0);
  const [isMember, setIsMember] = useState(false);

  const BIG_SIZES = ["XL", "XXL"];
  const MEMBER_PRICE = 330;
  const NON_MEMBER_PRICE = 360;
  const BIG_SIZE_SURCHARGE = 20;

  const product = {
    id: "uds-signature-hoodie",
    name: "UDS Signature Hoodie",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    image: "/uds-hoodie.jpeg",
  };

  const basePrice = isMember ? MEMBER_PRICE : NON_MEMBER_PRICE;
  const priceForSize = (size: string) =>
    BIG_SIZES.includes(size) ? basePrice + BIG_SIZE_SURCHARGE : basePrice;
  const currentPrice = priceForSize(selectedSize);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: currentPrice,
      size: selectedSize,
      image: product.image,
    });
  };

  return (
    <div className="w-full min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-white uppercase tracking-widest mb-8 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Photo Gallery */}
          <div className="flex gap-3">
            <div className="flex flex-col gap-2 w-16 shrink-0">
              {photos.map((photo, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhoto(i)}
                  data-testid={`thumb-${photo.label.toLowerCase()}`}
                  className={`relative aspect-square w-full overflow-hidden border transition-colors ${
                    activePhoto === i ? "border-white" : "border-border hover:border-muted-foreground"
                  }`}
                >
                  <img src={photo.src} alt={`${product.name} — ${photo.label}`} className="w-full h-full object-cover" style={{ objectPosition: photo.objectPosition }} />
                </button>
              ))}
            </div>
            <motion.div
              key={activePhoto}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex-1 border border-border overflow-hidden bg-[#1a1a1a]"
            >
              <img
                src={photos[activePhoto].src}
                alt={`${product.name} — ${photos[activePhoto].label}`}
                className="w-full h-full object-cover"
                style={{ objectPosition: photos[activePhoto].objectPosition }}
                data-testid="main-product-photo"
              />
            </motion.div>
          </div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
              Unisa Development Society
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">
              {product.name}
            </h1>

            {/* Member / Non-member toggle */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setIsMember(true)}
                className={`flex items-center gap-2 flex-1 px-4 py-3 border-2 font-mono text-sm transition-all ${
                  isMember ? "border-uds-blue bg-uds-blue/10 text-white" : "border-border text-muted-foreground hover:border-white/30"
                }`}
              >
                <BadgeCheck className="w-4 h-4 shrink-0" style={{ color: isMember ? "#2563eb" : undefined }} />
                <span>UDS Member</span>
              </button>
              <button
                onClick={() => setIsMember(false)}
                className={`flex items-center gap-2 flex-1 px-4 py-3 border-2 font-mono text-sm transition-all ${
                  !isMember ? "border-white/40 bg-white/5 text-white" : "border-border text-muted-foreground hover:border-white/30"
                }`}
              >
                <UserCircle className="w-4 h-4 shrink-0" />
                <span>Non-member</span>
              </button>
            </div>

            {!isMember && (
              <p className="font-mono text-xs text-muted-foreground mb-4">
                Members save <span className="text-white font-bold">R30</span> — {" "}
                <Link href="/join" className="underline hover:text-white transition-colors" style={{ color: "#2563eb" }}>
                  Become a member →
                </Link>
              </p>
            )}

            <div className="flex items-baseline gap-3 mb-8">
              <p className="font-mono text-2xl" style={{ color: isMember ? "#2563eb" : undefined, opacity: 1 }}>
                <span className="text-uds-gold">R{currentPrice.toFixed(2)}</span>
              </p>
              {BIG_SIZES.includes(selectedSize)
                ? <p className="font-mono text-sm text-muted-foreground">incl. +R20 for {selectedSize}</p>
                : <p className="font-mono text-sm text-muted-foreground">XL/XXL +R20</p>
              }
              {isMember && (
                <span className="font-mono text-xs px-2 py-0.5 text-white" style={{ background: "#2563eb" }}>Member price</span>
              )}
            </div>

            <div className="mb-10">
              <pre className="font-mono text-sm text-muted-foreground leading-7 whitespace-pre-wrap">{`/**
 * Front: UDS logo — three letters,
 *        three colours, one identity.
 * Back:  C++ selection algorithm pulled
 *        straight from students' coursework.
 */
String fabric = "Heavyweight cotton blend";
String cut    = "Unisex oversized";
boolean limitedRun = true;`}</pre>
            </div>

            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono uppercase tracking-widest text-sm">Select Size</span>
                <span className="font-mono text-xs text-muted-foreground">Oversized fit</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    data-testid={`size-${size}`}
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
              data-testid="button-add-to-cart"
              className="w-full text-white font-display uppercase tracking-widest font-bold py-5 hover:opacity-90 transition-opacity"
              style={{ background: "#2563eb" }}
            >
              Add to Cart — R{currentPrice.toFixed(2)}
            </button>

            <div className="mt-8 pt-8 border-t border-border grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">Material</h4>
                <p className="font-sans text-sm">100% Heavyweight Cotton</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">Print</h4>
                <p className="font-sans text-sm">High-density screen print</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">Fit</h4>
                <p className="font-sans text-sm">Oversized / Unisex</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">Run</h4>
                <p className="font-sans text-sm">Limited — Drop 1</p>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-border">
              <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Photos</h4>
              <div className="grid grid-cols-2 gap-3">
                {photos.map((photo, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePhoto(i)}
                    data-testid={`photo-${photo.label.toLowerCase()}`}
                    className={`relative aspect-[3/4] overflow-hidden border transition-colors ${
                      activePhoto === i ? "border-white" : "border-border hover:border-muted-foreground"
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={`${product.name} — ${photo.label}`}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: photo.objectPosition }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-background/80 py-1.5 px-2">
                      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{photo.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
