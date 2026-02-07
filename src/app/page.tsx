import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Modules from "@/components/sections/Modules";
import Earnings from "@/components/sections/Earnings";
import Offer from "@/components/sections/Offer";
import SocialProof from "@/components/sections/SocialProof";
import FAQ from "@/components/FAQ"; // ✅ faltava o ;

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Modules />
      <Earnings />
      <Offer />
      <SocialProof />
      <FAQ />
      <Footer />
    </main>
  );
}
