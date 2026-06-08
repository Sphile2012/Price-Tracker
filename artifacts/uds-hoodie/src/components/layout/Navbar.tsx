import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const links = [
  { href: "/",         label: "Home" },
  { href: "/about",    label: "About" },
  { href: "/events",   label: "Events" },
  { href: "/swag",     label: "Swag" },
  { href: "/faq",      label: "FAQ" },
  { href: "/contact",  label: "Contact" },
];

export function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <img src="/u-icon.png" alt="UDS U logo" className="h-9 w-9 rounded object-contain" />
          <span className="font-black tracking-wider text-white">UDS</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex md:gap-5 lg:gap-7">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`text-sm font-semibold transition-colors hover:text-[#f5a623] ${
                location.pathname === link.href || (link.href !== "/" && location.pathname.startsWith(link.href))
                  ? "text-[#f5a623]"
                  : "text-white/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/join"
            className="hidden sm:inline-flex rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-5 py-2 text-sm font-bold text-black transition-opacity hover:opacity-90"
          >
            Join UDS →
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black/95 backdrop-blur-md">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  location.pathname === link.href || (link.href !== "/" && location.pathname.startsWith(link.href))
                    ? "bg-[#f5a623]/10 text-[#f5a623]"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/join"
              onClick={() => setMenuOpen(false)}
              className="mt-3 rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] px-5 py-3 text-sm font-bold text-black text-center"
            >
              Join UDS →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
