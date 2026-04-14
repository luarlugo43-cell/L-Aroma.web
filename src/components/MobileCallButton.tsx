import { Phone } from "lucide-react";

export default function MobileCallButton() {
  return (
    <a
      href="tel:+34865550557"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-gold-foreground shadow-2xl transition-transform hover:scale-110 md:hidden"
      aria-label="Llamar al restaurante"
    >
      <Phone size={24} />
    </a>
  );
}
