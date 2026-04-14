import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, UtensilsCrossed } from "lucide-react";

const menuCategories = [
  { icon: "☀️", name: "Desayunos", hours: "9:00 – 12:00", items: ["Tostadas variadas", "Zumos naturales", "Café de especialidad"] },
  { icon: "🥗", name: "Entrantes y Raciones", items: ["Ensaladas frescas", "Tabla de ibéricos", "Croquetas caseras"] },
  { icon: "🥘", name: "Arroces y Paellas", items: ["Paella valenciana", "Arroz a banda", "Arroz negro", "Fideuà"], highlight: true },
  { icon: "🐟", name: "Pescados y Mariscos", items: ["Pescado del día", "Gambas rojas", "Lubina a la sal"] },
  { icon: "🥩", name: "Carnes", items: ["Solomillo ibérico", "Hamburguesa Angus", "Pollo de corral"] },
  { icon: "🍰", name: "Postres", items: ["Tarta casera", "Crema catalana", "Helados artesanos"] },
];

export default function MenuSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="carta" className="bg-sand py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Nuestra carta
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-primary md:text-5xl">
            Descubre nuestros platos
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {menuCategories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`rounded-2xl p-6 transition-shadow hover:shadow-xl ${
                cat.highlight
                  ? "bg-primary text-primary-foreground ring-2 ring-gold"
                  : "bg-background text-foreground"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{cat.icon}</span>
                <div>
                  <h3 className="font-heading text-lg font-bold">{cat.name}</h3>
                  {cat.hours && (
                    <span className={`inline-flex items-center gap-1 text-xs ${cat.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                      <Clock size={11} /> {cat.hours}
                    </span>
                  )}
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {cat.items.map((item) => (
                  <li key={item} className={`flex items-center gap-2 text-sm ${cat.highlight ? "text-primary-foreground/85" : "text-foreground/75"}`}>
                    <UtensilsCrossed size={12} className={cat.highlight ? "text-gold" : "text-gold"} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 shadow-lg"
          >
            👉 Ver carta completa
          </a>
        </div>
      </div>
    </section>
  );
}
