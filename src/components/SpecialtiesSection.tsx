import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import paellaImg from "@/assets/paella.png";
import zamburinasImg from "@/assets/zamburinas.png";
import frituraImg from "@/assets/fritura.png";
import calderoImg from "@/assets/caldero.png";
import arrozImg from "@/assets/arroz.png";

const specialties = [
  {
    title: "Paellas y Arroces",
    desc: "Nuestro plato estrella. Arroces elaborados con caldo casero y producto de primera.",
    img: paellaImg,
    badge: "⭐ Plato estrella",
  },
  {
    title: "Pescados de Lonja",
    desc: "Pescado fresco del día, a la plancha, al horno o a la sal.",
    img: frituraImg,
  },
  {
    title: "Mariscos Frescos",
    desc: "Zamburiñas, gambas rojas, cigalas y las mejores piezas del Mediterráneo.",
    img: zamburinasImg,
  },
  {
    title: "Calderos y Guisos",
    desc: "Recetas marineras de toda la vida con todo el sabor del mar.",
    img: calderoImg,
  },
  {
    title: "Arroces Melosos",
    desc: "Arroz a banda, arroz negro y variedad de arroces caldosos.",
    img: arrozImg,
  },
];

export default function SpecialtiesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="especialidades" className="bg-background py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Lo mejor de nuestra cocina
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-primary md:text-5xl">
            Nuestras especialidades
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
            >
              <img
                src={s.img}
                alt={s.title}
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                {s.badge && (
                  <span className="mb-2 inline-block rounded-full bg-gold/90 px-3 py-1 text-xs font-bold text-gold-foreground">
                    {s.badge}
                  </span>
                )}
                <h3 className="font-heading text-xl font-bold text-primary-foreground md:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-primary-foreground/80">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
