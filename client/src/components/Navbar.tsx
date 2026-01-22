import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_URL = "https://wa.me/5581984980632";

const NAV_ITEMS = [
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Objetivos", href: "#objetivos" },
  { label: "Quem Sou Eu", href: "#quemsoueu" },
  { label: "Planos", href: "#planos" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-white/10 py-3"
          : "bg-transparent py-6"
      )}
    >
      <div className="container flex items-center justify-between">
        <img
          src="https://res.cloudinary.com/dkzhaw7kw/image/upload/v1769025667/logo_semfundo_nowga3.png"
          alt="Eduardo Souza Personal Trainer"
          className="h-10 md:h-12 object-contain"
        />

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm uppercase tracking-widest text-white/80 hover:text-[#d4b36b] transition-colors font-medium"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="https://www.instagram.com" target="_blank" className="text-white/70 hover:text-[#C9A24D] transition-colors">
            <Instagram size={20} />
          </a>
          <a href={WHATSAPP_URL} target="_blank">
            <Button className="bg-[#C9A24D] text-black hover:bg-[#b8933f] h-9 px-6 text-xs uppercase tracking-widest font-bold rounded-none">
              <MessageCircle size={16} className="mr-2" />
              WhatsApp
            </Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-white/10 p-6 flex flex-col gap-6 animate-in slide-in-from-top-5 shadow-2xl">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-lg font-serif text-white/90 hover:text-[#d4b36b]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="h-px w-full bg-white/10 my-2" />
          <a href={WHATSAPP_URL} target="_blank" className="w-full">
            <Button className="w-full bg-[#C9A24D] text-black hover:bg-[#b8933f] h-12 text-sm uppercase tracking-widest font-bold rounded-none">
              <MessageCircle size={18} className="mr-2" />
              Fale no WhatsApp
            </Button>
          </a>
        </div>
      )}
    </nav>
  );
}
