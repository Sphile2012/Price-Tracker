import { motion } from "framer-motion";
import { UDSLogo } from "@/components/UDSLogo";

export default function About() {
  return (
    <div className="w-full min-h-screen bg-background">
      <section className="py-24 border-b border-border relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,rgba(230,48,48,0.1),transparent_50%)]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-6">
              <UDSLogo className="text-[6rem] md:text-[9rem] leading-none" />
            </div>
            <h1 className="font-display text-xl md:text-2xl font-bold uppercase tracking-[0.3em] mb-8 text-muted-foreground">Developer Society</h1>
            <p className="font-mono text-xl text-muted-foreground leading-relaxed">
              We are the Unisa Development Society. The official computing and tech culture collective at the University of South Africa.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="prose prose-invert max-w-none font-sans text-muted-foreground"
          >
            <h2 className="font-display text-2xl text-white uppercase tracking-wider mb-6">Our Mission</h2>
            <p>
              UDS exists to bridge the gap between academic theory and real-world engineering. We believe that code is more than just assignments—it's a craft, a culture, and a community.
            </p>
            <p>
              We organize hackathons, technical workshops, algorithm challenges, and networking events for students passionate about pushing their skills further. Whether you write Python, C++, or Rust, if you build, you belong here.
            </p>
            
            <h2 className="font-display text-2xl text-white uppercase tracking-wider mb-6 mt-12">The Apparel</h2>
            <p>
              Our signature gear isn't just merch. It's a statement. The C++ algorithm printed on our hoodies represents a core selection challenge faced by our students. It's an inside nod to those who understand the grind of compiling, debugging, and ultimately creating something that works.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square bg-secondary/20 border border-border p-12 flex flex-col justify-center items-center text-center">
              <img src="/unisa-logo.png" alt="UNISA" className="h-24 mb-8 grayscale opacity-70" />
              <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-white mb-4">Official Society</h3>
              <p className="font-mono text-sm text-uds-blue uppercase tracking-widest">Est. 2024</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
