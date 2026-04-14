import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock } from "lucide-react";

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contacto" className="bg-background py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Encuéntranos
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-primary md:text-5xl">
            Contacto y ubicación
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-foreground/70">
            En pleno paseo marítimo de la Playa de Poniente
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sand">
                <MapPin className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-primary">Dirección</h3>
                <p className="text-sm text-foreground/70">
                  Av. de la Armada Española, 10A<br />
                  03502 Benidorm, Alicante, España
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sand">
                <Phone className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-primary">Teléfono</h3>
                <a href="tel:+34865550557" className="text-sm text-foreground/70 hover:text-gold transition-colors">
                  865 55 05 57
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sand">
                <Clock className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-primary">Horario</h3>
                <p className="text-sm text-foreground/70">
                  Lunes a Domingo: 9:00 – 18:30
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Horarios sujetos a cambios según temporada
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href="https://maps.google.com/?q=Restaurante+L'Aroma+Benidorm"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
              >
                Google Maps
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-primary px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Facebook
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="overflow-hidden rounded-2xl shadow-lg"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3127.8!2d-0.1527!3d38.534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDMyJzAyLjQiTiAwwrAwOScwOS43Ilc!5e0!3m2!1ses!2ses!4v1!"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Restaurante L'Aroma Benidorm"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
