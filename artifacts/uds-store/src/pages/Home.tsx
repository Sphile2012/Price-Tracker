import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,95,204,0.15),transparent_50%)]" />
        </div>
        
        <div className="container mx-auto px-4 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-none mb-6">
              Wear <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-uds-red to-uds-gold">Your Code</span>
            </h1>
            <p className="font-mono text-muted-foreground text-lg mb-8 max-w-md">
              The official drop from the Unisa Development Society. Heavyweight cotton, raw algorithms. Strictly for the builders.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/shop" className="bg-white text-black font-display uppercase tracking-widest font-bold px-8 py-4 hover:bg-uds-red hover:text-white transition-colors">
                Shop Drop 1
              </Link>
              <Link href="/about" className="border border-border text-foreground font-display uppercase tracking-widest font-bold px-8 py-4 hover:border-uds-blue transition-colors">
                The Society
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] relative bg-secondary/30 w-full overflow-hidden flex items-center justify-center">
              <motion.img 
                src="/uds-hoodie.jpeg" 
                alt="UDS Signature Hoodie" 
                className="w-[120%] h-auto object-cover transform rotate-2 mix-blend-lighten opacity-80"
                whileHover={{ scale: 1.05, rotate: 0 }}
                transition={{ duration: 0.4 }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-background/50 mix-blend-multiply pointer-events-none" />
            </div>
          </motion.div>
        </div>

        {/* Marquee */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-y border-border py-3 bg-background z-20">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            className="flex whitespace-nowrap font-mono text-sm tracking-widest uppercase text-muted-foreground"
          >
            <span className="px-8">std::cout &lt;&lt; "UNISA DEVELOPMENT SOCIETY" &lt;&lt; std::endl;</span>
            <span className="px-8 text-uds-red">*</span>
            <span className="px-8">LIMITED RUN</span>
            <span className="px-8 text-uds-blue">*</span>
            <span className="px-8">HEAVYWEIGHT BLEND</span>
            <span className="px-8 text-uds-gold">*</span>
            <span className="px-8">std::cout &lt;&lt; "UNISA DEVELOPMENT SOCIETY" &lt;&lt; std::endl;</span>
            <span className="px-8 text-uds-red">*</span>
            <span className="px-8">LIMITED RUN</span>
            <span className="px-8 text-uds-blue">*</span>
            <span className="px-8">HEAVYWEIGHT BLEND</span>
            <span className="px-8 text-uds-gold">*</span>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-border pb-6">
            <div>
              <h2 className="font-display text-4xl font-bold uppercase tracking-tighter">Signature Collection</h2>
              <p className="font-mono text-muted-foreground mt-2">Season 01 / Algorithm Edition</p>
            </div>
            <Link href="/shop" className="font-mono uppercase tracking-widest text-sm text-uds-red hover:text-white transition-colors mt-4 md:mt-0">
              View All [→]
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/product/uds-signature-hoodie" className="group block">
              <div className="relative aspect-[3/4] bg-secondary mb-4 overflow-hidden border border-border group-hover:border-uds-blue transition-colors">
                <img 
                  src="/uds-hoodie.jpeg" 
                  alt="UDS Signature Hoodie" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute top-4 left-4 bg-background px-3 py-1 font-mono text-xs uppercase border border-border">
                  Drop 1
                </div>
              </div>
              <h3 className="font-display text-xl font-bold uppercase tracking-wide">UDS Signature Hoodie</h3>
              <p className="font-mono text-muted-foreground">R499.00</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
