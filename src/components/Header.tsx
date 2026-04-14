import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#especialidades", label: "Especialidades" },
  { href: "#carta", label: "Carta" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#reservas", label: "Reservas" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <a href="#inicio" className="flex flex-col leading-tight">
          <span
            className={`font-heading text-2xl font-bold tracking-wide transition-colors ${
              scrolled ? "text-primary" : "text-primary-foreground"
            }`}
          >
            L'Aroma
          </span>
          <span
            className={`text-[10px] uppercase tracking-[0.25em] transition-colors ${
              scrolled ? "text-gold" : "text-gold"
            }`}
          >
            Restaurante
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-gold ${
                scrolled ? "text-foreground" : "text-primary-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+34865550557"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2 text-sm font-semibold text-gold-foreground transition-transform hover:scale-105"
          >
            <Phone size={14} />
            Llamar
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden transition-colors ${
            scrolled ? "text-primary" : "text-primary-foreground"
          }`}
          aria-label="Menú"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="bg-background/98 backdrop-blur-lg border-t border-border px-6 pb-6 pt-4 lg:hidden">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-base font-medium text-foreground border-b border-border/50"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+34865550557"
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-base font-semibold text-gold-foreground"
          >
            <Phone size={16} />
            865 55 05 57
          </a>
        </nav>
      )}
    </header>
  );
}
