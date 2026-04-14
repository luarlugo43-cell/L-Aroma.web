import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SpecialtiesSection from "@/components/SpecialtiesSection";
import MenuSection from "@/components/MenuSection";
import ExperienceSection from "@/components/ExperienceSection";
import ReviewsSection from "@/components/ReviewsSection";
import ReservationsSection from "@/components/ReservationsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Restaurante L'Aroma Benidorm | Paellas y Arroces frente al Mar" },
      {
        name: "description",
        content:
          "Restaurante L'Aroma en Benidorm. Paellas, arroces y cocina mediterránea en primera línea de la Playa de Poniente. Reserva tu mesa con vistas al mar.",
      },
      { property: "og:title", content: "Restaurante L'Aroma Benidorm | Paellas frente al Mar" },
      {
        property: "og:description",
        content:
          "Disfruta de las mejores paellas y arroces mediterráneos con vistas al mar en Benidorm. Restaurante familiar en Playa de Poniente.",
      },
      { property: "og:type", content: "restaurant" },
      { name: "keywords", content: "paella Benidorm, restaurante playa Poniente, arroces Alicante, restaurante mediterráneo Benidorm" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SpecialtiesSection />
        <MenuSection />
        <ExperienceSection />
        <ReviewsSection />
        <ReservationsSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileCallButton />
    </>
  );
}
