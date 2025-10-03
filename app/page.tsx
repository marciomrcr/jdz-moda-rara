import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AboutSection from "@/components/sections/AboutSection";
import Categories from "@/components/sections/Categories";
import ContactSection from "@/components/sections/ContactSection";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Gallery from "@/components/sections/Gallery";
import HeroSection from "@/components/sections/HeroSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturedProducts />
      <Categories />
      <AboutSection />
      <Gallery />
      <ContactSection />
      <Footer />
    </main>
  );
}
