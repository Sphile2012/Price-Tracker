import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Shop() {
  const products = [
    {
      id: "uds-signature-hoodie",
      name: "UDS Signature Hoodie",
      price: 330,
      image: "/uds-hoodie.jpeg",
      tag: "Drop 1"
    }
  ];

  return (
    <div className="w-full min-h-screen bg-background pt-8 pb-24">
      <div className="container mx-auto px-4">
        <header className="mb-16">
          <h1 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4">Shop</h1>
          <pre className="font-mono text-sm text-muted-foreground max-w-xl leading-7 whitespace-pre">{`// Official apparel for the Unisa Development Society.\nstd::string material = "Heavyweight cotton";\nbool realCode        = true;\nstd::string madeFor  = "builders";`}</pre>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={`/product/${product.id}`} className="group block">
                <div className="relative aspect-[3/4] bg-secondary mb-4 overflow-hidden border border-border group-hover:border-uds-red transition-colors">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  {product.tag && (
                    <div className="absolute top-4 left-4 bg-background px-3 py-1 font-mono text-xs uppercase border border-border">
                      {product.tag}
                    </div>
                  )}
                </div>
                <h3 className="font-display text-xl font-bold uppercase tracking-wide group-hover:text-uds-red transition-colors">{product.name}</h3>
                <p className="font-mono text-muted-foreground">From R{product.price.toFixed(2)} <span className="text-xs opacity-60">(XL/XXL +R20)</span></p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
