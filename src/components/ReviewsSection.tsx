import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "María G.",
    text: "Paella espectacular. Hacía mucho que no comía una tan buena. Las vistas al mar son increíbles y el servicio muy atento. ¡Volveremos seguro!",
    rating: 5,
  },
  {
    name: "John S.",
    text: "Best paella in Benidorm! Amazing location right on the beach. The seafood was incredibly fresh. Highly recommended for families.",
    rating: 5,
  },
  {
    name: "Carlos M.",
    text: "Siempre repetimos cuando venimos a Benidorm. El arroz a banda es de los mejores que hemos probado. Servicio de 10 y precios muy razonables.",
    rating: 4,
  },
  {
    name: "Sophie L.",
    text: "Un restaurante con mucho encanto. La terraza es preciosa y la comida deliciosa. Los calamares y el pescado fresco estaban buenísimos.",
    rating: 5,
  },
];

export default function ReviewsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="opiniones" className="bg-sand py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Opiniones
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-primary md:text-5xl">
            Lo que dicen nuestros clientes
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3 text-foreground/70">
            <div className="flex">
              {[1, 2, 3, 4].map((s) => (
                <Star key={s} size={18} className="fill-gold text-gold" />
              ))}
              <Star size={18} className="fill-gold/40 text-gold" />
            </div>
            <span className="text-sm font-semibold">4,2 / 5 en Google · +1.000 opiniones</span>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl bg-background p-6 shadow-md"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">"{r.text}"</p>
              <p className="mt-4 text-sm font-semibold text-primary">{r.name}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.google.com/maps/place/L'Aroma+Restaurante/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-7 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Ver todas las reseñas
          </a>
        </div>
      </div>
    </section>
  );
}
