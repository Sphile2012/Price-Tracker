import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="font-display font-bold text-2xl tracking-tighter uppercase inline-block mb-4">
              <span className="text-white">UDS</span>
              <span className="text-uds-red">.</span>
              <span className="text-uds-blue">DEV</span>
            </Link>
            <p className="text-muted-foreground font-mono text-sm max-w-md">
              Unisa Development Society. The official coding and tech culture collective at the University of South Africa.
            </p>
          </div>
          
          <div>
            <h4 className="font-display uppercase tracking-wider font-semibold mb-4 text-sm">Navigation</h4>
            <ul className="space-y-2 font-mono text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/shop" className="text-muted-foreground hover:text-white transition-colors">Shop</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-white transition-colors">About</Link></li>
              <li><Link href="/cart" className="text-muted-foreground hover:text-white transition-colors">Cart</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display uppercase tracking-wider font-semibold mb-4 text-sm">Socials</h4>
            <ul className="space-y-2 font-mono text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-uds-blue transition-colors">Discord</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-uds-red transition-colors">Instagram</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">GitHub</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/unisa-logo.png" alt="UNISA Logo" className="h-8 w-auto grayscale opacity-50" />
            <span className="text-xs text-muted-foreground font-mono">Parent Institution</span>
          </div>
          <p className="text-xs text-muted-foreground font-mono">
            &copy; {new Date().getFullYear()} Unisa Development Society. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
