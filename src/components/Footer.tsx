import { Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary py-12 text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-heading text-2xl font-bold">L'Aroma</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">Restaurante</p>
            <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed">
              Cocina mediterránea auténtica en primera línea de la Playa de Poniente, Benidorm.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">Contacto</h4>
            <div className="mt-4 space-y-3 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <a href="tel:+34865550557" className="hover:text-gold transition-colors">865 55 05 57</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>Av. de la Armada Española, 10A, 03502 Benidorm</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">Horario</h4>
            <p className="mt-4 text-sm text-primary-foreground/70">
              Lunes a Domingo<br />
              9:00 – 18:30
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-primary-foreground/10 pt-6 text-center text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} Restaurante L'Aroma. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
