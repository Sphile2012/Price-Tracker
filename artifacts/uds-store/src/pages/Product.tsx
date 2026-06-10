import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronLeft } from "lucide-react";

const photos = [
  { src: "/uds-hoodie.jpeg", label: "Front", objectPosition: "top" },
  { src: "/uds-hoodie.jpeg", label: "Back", objectPosition: "bottom" },
];

export default function Product() {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("L");
  const [activePhoto, setActivePhoto] = useState(0);

  const BIG_SIZES = ["XL", "XXL"];
  const BASE_PRICE = 330;
  const BIG_SIZE_SURCHARGE = 20;

  const product = {
    id: "uds-signature-hoodie",
    name: "UDS Signature Hoodie",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description:
      "Represent the Unisa Development Society. Front features the iconic UDS logo; back is printed with real C++ code — a selection() algorithm challenge from our society's degree programs. Limited run. Heavy cotton blend, oversized fit.",
    image: "/uds-hoodie.jpeg",
  };

  const priceForSize = (size: string) =>
    BIG_SIZES.includes(size) ? BASE_PRICE + BIG_SIZE_SURCHARGE : BASE_PRICE;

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
            {/* Thumbnails */}
            <div className="flex flex-col gap-2 w-16 shrink-0">
              {photos.map((photo, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhoto(i)}
                  data-testid={`thumb-${photo.label.toLowerCase()}`}
                  className={`relative aspect-square w-full overflow-hidden border transition-colors ${
                    activePhoto === i
                      ? "border-white"
                      : "border-border hover:border-muted-foreground"
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={`${product.name} — ${photo.label}`}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: photo.objectPosition }}
                  />
                </button>
              ))}
            </div>

            {/* Main Photo */}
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
            <h1 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3 mb-8">
              <p className="font-mono text-2xl text-uds-gold">
                R{currentPrice.toFixed(2)}
              </p>
              {BIG_SIZES.includes(selectedSize) && (
                <p className="font-mono text-sm text-muted-foreground">incl. +R20 for {selectedSize}</p>
              )}
              {!BIG_SIZES.includes(selectedSize) && (
                <p className="font-mono text-sm text-muted-foreground">XL/XXL +R20</p>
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
                <span className="font-mono uppercase tracking-widest text-sm">
                  Select Size
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  Oversized fit
                </span>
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
              className="w-full bg-uds-red text-white font-display uppercase tracking-widest font-bold py-5 hover:bg-white hover:text-black transition-colors"
            >
              Add to Cart — R{currentPrice.toFixed(2)}
            </button>

            <div className="mt-8 pt-8 border-t border-border grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  Material
                </h4>
                <p className="font-sans text-sm">100% Heavyweight Cotton</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  Print
                </h4>
                <p className="font-sans text-sm">High-density screen print</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  Fit
                </h4>
                <p className="font-sans text-sm">Oversized / Unisex</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  Run
                </h4>
                <p className="font-sans text-sm">Limited — Drop 1</p>
              </div>
            </div>

            {/* Photos label */}
            <div className="mt-10 pt-8 border-t border-border">
              <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
                Photos
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {photos.map((photo, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePhoto(i)}
                    data-testid={`photo-${photo.label.toLowerCase()}`}
                    className={`relative aspect-[3/4] overflow-hidden border transition-colors ${
                      activePhoto === i
                        ? "border-white"
                        : "border-border hover:border-muted-foreground"
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={`${product.name} — ${photo.label}`}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: photo.objectPosition }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-background/80 py-1.5 px-2">
                      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        {photo.label}
                      </span>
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
