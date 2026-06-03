import { Link, useLocation } from "wouter";

export function Navbar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home" },
    { href: "/hoodie", label: "Hoodie" },
    { href: "#", label: "Sizes" },
    { href: "/order", label: "Order" },
    { href: "#", label: "FAQ" },
    { href: "#", label: "Committee" },
    { href: "#", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
            <div className="flex h-8 w-8 items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="2" width="6" height="17" rx="2" fill="#c0392b"/>
                <rect x="19" y="2" width="6" height="17" rx="2" fill="#1a4fa0"/>
                <rect x="3" y="16" width="22" height="6" rx="3" fill="#e8620a"/>
              </svg>
            </div>
            <span className="hidden font-bold tracking-wider text-white sm:inline-block">
              UDS
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex md:gap-6 lg:gap-8">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-white ${
                location === link.href ? "text-white" : "text-white/60"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center">
          <Link
            href="/order"
            className="rounded-full bg-[#f5a623] px-5 py-2 text-sm font-bold text-black transition-colors hover:bg-[#e0941a]"
          >
            Order Now →
          </Link>
        </div>
      </div>
    </header>
  );
}
