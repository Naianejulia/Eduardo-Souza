import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { HowItWorks, Objectives, AboutMe, Plans, Footer } from "@/components/Sections";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5581984980632";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-[#d4b36b] selection:text-black">
      <Navbar />
      
      <main>
        <HeroCarousel />
        <HowItWorks />
        <Objectives />
        <AboutMe />
        <Plans />
      </main>

      <Footer />

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition z-40"
      >
        <MessageCircle size={28} className="text-white" />
      </a>
    </div>
  );
}
