import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

const WHATSAPP_URL = "https://wa.me/5581984980632";

export function HeroCarousel() {
  const plugin = useRef(
    Autoplay({ delay: 6000, stopOnInteraction: true })
  );

  return (
    <section className="relative w-full h-screen overflow-hidden bg-background">
      <Carousel
        plugins={[plugin.current]}
        className="w-full h-full"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent className="h-full">
          {/* Slide 1: Reabilitação e Performance */}
          <CarouselItem className="relative h-screen w-full">
            <div className="absolute inset-0">
              <img 
                src="/banner.png" 
                alt="Atleta em performance" 
                className="w-full h-full object-cover object-[65%_14%] md:object-[42%_12%] opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
            </div>
            
            <div className="relative z-10 container h-full flex flex-col justify-center pt-20">
              <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-10 duration-1000">
                <h1 className="font-serif text-[2.5rem] sm:text-5xl md:text-7xl leading-[1.05] md:leading-[1.08] text-[#d4b36b] font-semibold tracking-tight">
                   Reabilitação <br /> e Performance
                </h1>
                <h2 className="mt-4 text-2xl sm:text-4xl text-[#c9a24d] font-light tracking-wide">
                  Emagrecimento e Estética
                </h2>
                <p className="mt-8 max-w-xl text-white/80 text-lg leading-relaxed font-light">
                  Transforme seu corpo com consultoria online personalizada,
                  com acesso à plataforma MFIT para acompanhar seus treinos
                  em tempo real.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  <a href="#planos">
                    <button className="px-8 py-4 bg-[#c9a24d] text-black font-bold uppercase tracking-widest text-sm hover:bg-[#d4b36b] transition-all duration-300">
                      Começar Agora
                    </button>
                  </a>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                    <button className="px-8 py-4 border border-[#c9a24d] text-[#c9a24d] font-bold uppercase tracking-widest text-sm hover:bg-[#c9a24d]/10 transition-all duration-300">
                      Fale Comigo
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </CarouselItem>

          {/* Slide 2: Quem sou eu */}
          <CarouselItem className="relative h-screen w-full">
            <div className="absolute inset-0">
              <img 
                src="/eduardo-logo.png" 
                alt="Eduardo Souza Personal Trainer" 
                className="w-full h-full object-cover object-[50%_38%] md:object-[50%_8%] opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
            </div>
            
            <div className="relative z-10 container h-full flex flex-col justify-center pt-20">
              <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-10 duration-1000">
                <h2 className="font-serif text-5xl md:text-7xl text-[#d4b36b] font-semibold tracking-tight">
                  Quem sou eu?
                </h2>

                <p className="mt-8 text-white/80 text-lg leading-relaxed font-light max-w-xl">
                  Conheça minha trajetória, metodologia e como ajudo pessoas
                  a recuperarem performance e qualidade de vida.
                </p>

                <a href="#quemsoueu">
                  <button
                    className="
                      mt-10 px-10 py-4
                      border border-[#c9a24d]
                      text-[#c9a24d]
                      font-bold uppercase tracking-widest text-sm
                      hover:bg-[#c9a24d]/10
                      transition-all duration-300
                    "
                  >
                    Saiba mais
                  </button>
                </a>
              </div>
            </div>
          </CarouselItem>
        </CarouselContent>
        
        <div className="absolute bottom-10 right-10 flex gap-2 z-20">
          <CarouselPrevious className="static translate-y-0 bg-transparent border-[#c9a24d]/30 text-[#c9a24d] hover:bg-[#c9a24d] hover:text-black rounded-none h-12 w-12" />
          <CarouselNext className="static translate-y-0 bg-transparent border-[#c9a24d]/30 text-[#c9a24d] hover:bg-[#c9a24d] hover:text-black rounded-none h-12 w-12" />
        </div>
      </Carousel>
    </section>
  );
}
