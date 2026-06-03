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
    <header className="sticky top-0 z-50 w-full border-b border-[#c9921a]/20 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
            <img src="/u-icon.png" alt="UDS U logo" className="h-9 w-9 rounded object-contain" />
            <span className="hidden font-black tracking-wider text-[#1a1a1a] sm:inline-block">
              UDS
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex md:gap-6 lg:gap-8">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-[#c9921a] ${
                location === link.href ? "text-[#c9921a]" : "text-[#444]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center">
          <Link
            href="/order"
            className="rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-5 py-2 text-sm font-bold text-white shadow-md transition-opacity hover:opacity-90"
          >
            Order Now →
          </Link>
        </div>
      </div>
    </header>
  );
}
