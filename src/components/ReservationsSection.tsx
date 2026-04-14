import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, Send } from "lucide-react";

export default function ReservationsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="reservas" className="bg-primary py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Reservas
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-primary-foreground md:text-5xl">
              Reserva tu mesa frente al mar
            </h2>
            <p className="mt-4 text-primary-foreground/80 text-lg">
              Asegura tu sitio en nuestra terraza con vistas al Mediterráneo.
              También puedes encargar tu paella para llevar.
            </p>

            <a
              href="tel:+34865550557"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-lg font-bold text-gold-foreground transition-transform hover:scale-105 shadow-xl"
            >
              <Phone size={20} />
              865 55 05 57
            </a>

            <p className="mt-4 text-sm text-primary-foreground/60">
              🥘 Encarga tu paella para llevar llamando por teléfono
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {submitted ? (
              <div className="rounded-2xl bg-primary-foreground/10 p-10 text-center backdrop-blur-sm">
                <p className="text-2xl font-heading font-bold text-primary-foreground">¡Gracias!</p>
                <p className="mt-2 text-primary-foreground/80">
                  Hemos recibido tu solicitud. Te confirmaremos lo antes posible.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl bg-primary-foreground/10 p-8 backdrop-blur-sm space-y-4"
              >
                <input
                  type="text"
                  placeholder="Tu nombre"
                  required
                  className="w-full rounded-lg bg-primary-foreground/10 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="number"
                    placeholder="Personas"
                    min={1}
                    max={20}
                    required
                    className="w-full rounded-lg bg-primary-foreground/10 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                  <input
                    type="date"
                    required
                    className="w-full rounded-lg bg-primary-foreground/10 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>
                <input
                  type="time"
                  required
                  className="w-full rounded-lg bg-primary-foreground/10 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-gold px-6 py-3.5 font-semibold text-gold-foreground transition-transform hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  Solicitar reserva
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
