import HeroSection from "@/components/HeroSection";
import SuccessStories from "@/components/SuccessStories";
import HowItWorks from "@/components/HowItWorks";
import PricingSection from "@/components/PricingSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <SuccessStories />
        <HowItWorks />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
