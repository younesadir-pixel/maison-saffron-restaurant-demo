import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StorySection from "@/components/StorySection";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ReservationSection from "@/components/ReservationSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-obsidian text-cream">
      <Navbar />
      <Hero />
      <StorySection />
      <MenuSection />
      <GallerySection />
      <TestimonialsSection />
      <ReservationSection />
      <Footer />
    </main>
  );
}
