import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Gallery } from "@/components/site/Gallery";
import { Booking } from "@/components/site/Booking";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dentistree Nepal | Premier Family Dental Clinic in Jawalakhel" },
      {
        name: "description",
        content:
          "Modern, family-first dental care in Jawalakhel, Lalitpur. General dentistry, implants, orthodontics & family care. Book your appointment at Dentistree Nepal.",
      },
      { property: "og:title", content: "Dentistree Nepal | Premier Family Dental Clinic" },
      {
        property: "og:description",
        content:
          "Healthy smiles, rooted in care. Book your visit at Dentistree Nepal in Jawalakhel, Lalitpur.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
