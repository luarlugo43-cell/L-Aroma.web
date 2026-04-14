import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Wifi, Baby, UtensilsCrossed, PhoneCall, Accessibility, TreePalm } from "lucide-react";
import terrazaImg from "@/assets/terraza.png";
import vistasImg from "@/assets/vistas.png";
import paellaImg from "@/assets/paella-fideos.png";
import arrozImg from "@/assets/arroz.png";

const gallery = [
  { img: paellaImg, alt: "Paella de fideos con gambas" },
  { img: terrazaImg, alt: "Terraza L'Aroma Benidorm" },
  { img: vistasImg, alt: "Vistas al mar desde L'Aroma" },
  { img: arrozImg, alt: "Arroz meloso mediterráneo" },
];

const services = [
  { icon: TreePalm, label: "Terraza" },
  { icon: Wifi, label: "Wifi" },
  { icon: Baby, label: "Tronas" },
  { icon: UtensilsCrossed, label: "Para llevar" },
  { icon: PhoneCall, label: "Reservas" },
  { icon: Accessibility, label: "Accesible" },
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experiencia" className="bg-background py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Vive la experiencia
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-primary md:text-5xl">
            Un espacio único frente al Mediterráneo
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground/70">
            Un espacio familiar, acogedor y con vistas únicas al Mediterráneo
          </p>
        </div>

        {/* Gallery grid */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((item, i) => (
            <motion.div
              key={item.alt}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group overflow-hidden rounded-xl"
            >
              <img
                src={item.img}
                alt={item.alt}
                className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 flex flex-wrap justify-center gap-6 md:gap-10"
        >
          {services.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2 text-foreground/70">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sand">
                <s.icon size={24} className="text-primary" />
              </div>
              <span className="text-xs font-medium">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
