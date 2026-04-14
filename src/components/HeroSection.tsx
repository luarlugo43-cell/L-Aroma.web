import { motion } from "framer-motion";
import { Star, MapPin, Phone } from "lucide-react";
import heroImg from "@/assets/terraza.png";

export default function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Terraza del Restaurante L'Aroma con vistas al mar en Benidorm"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/60 to-primary/30" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 md:px-8 md:py-40">
        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex flex-wrap items-center gap-4 text-sm text-primary-foreground/90"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/15 px-3 py-1 backdrop-blur-sm">
            <Star size={14} className="fill-gold text-gold" />
            4,2 / 5 · +1.000 reseñas
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/15 px-3 py-1 backdrop-blur-sm">
            <MapPin size={14} />
            Playa de Poniente
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/15 px-3 py-1 backdrop-blur-sm">
            <Phone size={14} />
            865 55 05 57
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="max-w-3xl font-heading text-4xl font-bold leading-tight text-primary-foreground md:text-6xl lg:text-7xl"
        >
          Arroces y cocina mediterránea{" "}
          <span className="text-gold">frente al mar</span> en Benidorm
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-5 max-w-xl text-lg text-primary-foreground/85 md:text-xl"
        >
          Disfruta de paellas, pescado fresco y el auténtico sabor del Mediterráneo
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <a
            href="#carta"
            className="rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground transition-transform hover:scale-105 shadow-lg"
          >
            Ver carta
          </a>
          <a
            href="#reservas"
            className="rounded-full bg-primary-foreground px-7 py-3.5 text-sm font-semibold text-primary transition-transform hover:scale-105 shadow-lg"
          >
            Reservar mesa
          </a>
          <a
            href="tel:+34865550557"
            className="rounded-full border-2 border-primary-foreground/40 px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/15 backdrop-blur-sm"
          >
            Pedir paella para llevar
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="h-10 w-6 rounded-full border-2 border-primary-foreground/40 flex items-start justify-center pt-2">
          <div className="h-2 w-1 rounded-full bg-primary-foreground/60" />
        </div>
      </motion.div>
    </section>
  );
}
