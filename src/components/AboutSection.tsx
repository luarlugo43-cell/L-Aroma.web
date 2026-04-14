import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import interiorImg from "@/assets/interior.png";

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nosotros" className="bg-sand py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Nuestra historia
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-primary md:text-5xl">
              Sabor mediterráneo en primera línea de mar
            </h2>
            <p className="mt-5 text-base leading-relaxed text-foreground/80 md:text-lg">
              En <strong>L'Aroma</strong> llevamos años ofreciendo la mejor cocina mediterránea
              en el paseo marítimo de la Playa de Poniente. Somos un restaurante familiar donde
              cada plato se elabora con producto fresco de lonja y recetas tradicionales
              que respetan la esencia del Mediterráneo.
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/80 md:text-lg">
              Participamos activamente en las jornadas gastronómicas de Benidorm, y nuestra
              paella es reconocida como una de las mejores de la Costa Blanca.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-foreground/70">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-gold" />
                Producto fresco de lonja
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-gold" />
                Recetas tradicionales
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-gold" />
                Jornadas gastronómicas
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <img
              src={interiorImg}
              alt="Interior del restaurante L'Aroma Benidorm"
              className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              loading="lazy"
            />
            <div className="absolute -bottom-4 -left-4 rounded-xl bg-primary px-6 py-4 text-primary-foreground shadow-xl md:-bottom-6 md:-left-6">
              <p className="text-2xl font-bold font-heading">+1.000</p>
              <p className="text-xs opacity-80">Reseñas en Google</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
