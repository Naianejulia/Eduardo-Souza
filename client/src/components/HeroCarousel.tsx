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
        opts={{ loop: true }}
      >
        <CarouselContent className="h-full">

          {/* ================= SLIDE 1 ================= */}
          <CarouselItem className="relative h-screen w-full">
            <div className="absolute inset-0">
              <img
                src="/foto_principal3.jpeg"
                alt="Atleta em performance"
                className="w-full h-full object-cover object-[65%_14%] md:object-[42%_30%] opacity-60"
              />

              {/* Overlay APENAS no slide 1 */}
              <div
                className="
                  absolute inset-0
                  bg-gradient-to-b
                  from-black/85 via-black/75 to-black/50
                  sm:bg-gradient-to-r
                  sm:from-black/90 sm:via-black/50 sm:to-transparent
                "
              />
            </div>

            <div className="relative z-10 container h-full flex flex-col justify-center pt-28 sm:pt-20">
              <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-10 duration-1000">

                <h1
                  className="
                    font-serif
                    text-[2rem] sm:text-5xl md:text-7xl
                    leading-[1.1] md:leading-[1.08]
                    text-[#d4b36b]
                    font-semibold tracking-tight
                  "
                >
                  Reabilitação <br /> e Performance
                </h1>

                <h2
                  className="
                    mt-3 sm:mt-4
                    text-lg sm:text-4xl
                    text-[#c9a24d]
                    font-light tracking-wide
                  "
                >
                  Emagrecimento e Estética
                </h2>

                <p
                  className="
                    mt-5 sm:mt-8
                    max-w-[90%] sm:max-w-xl
                    text-white/80
                    text-sm sm:text-lg
                    leading-relaxed font-light
                  "
                >
                  Transforme seu corpo com consultoria online personalizada,
                  com acesso à plataforma MFIT para acompanhar seus treinos
                  em tempo real.
                </p>

                <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4">
                  <a href="#planos">
                    <button
                      className="
                        w-full sm:w-auto
                        px-8 py-4
                        bg-[#c9a24d]
                        text-black
                        font-bold uppercase tracking-widest text-sm
                        hover:bg-[#d4b36b]
                        transition-all duration-300
                      "
                    >
                      Começar Agora
                    </button>
                  </a>

                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                    <button
                      className="
                        w-full sm:w-auto
                        px-8 py-4
                        border border-[#c9a24d]
                        text-[#c9a24d]
                        font-bold uppercase tracking-widest text-sm
                        hover:bg-[#c9a24d]/10
                        transition-all duration-300
                      "
                    >
                      Fale Comigo
                    </button>
                  </a>
                </div>

              </div>
            </div>
          </CarouselItem>

          {/* ================= SLIDE 2 ================= */}
          <CarouselItem className="relative h-screen w-full">
            <div className="absolute inset-0">
              <img
                src="/eduardo-logo.png"
                alt="Eduardo Souza Personal Trainer"
                className="w-full h-full object-cover object-[50%_38%] md:object-[50%_8%] opacity-60"
              />
              {/* ❌ Sem overlay aqui */}
            </div>

            <div className="relative z-10 container h-full flex flex-col justify-center pt-28 sm:pt-20">
              <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-10 duration-1000">

                <h2
                  className="
                    font-serif
                    text-[2rem] sm:text-5xl md:text-7xl
                    text-[#d4b36b]
                    font-semibold tracking-tight
                  "
                >
                  Quem sou eu?
                </h2>

                <p
                  className="
                    mt-5 sm:mt-8
                    max-w-[90%] sm:max-w-xl
                    text-white/80
                    text-sm sm:text-lg
                    leading-relaxed font-light
                  "
                >
                  Conheça minha trajetória, metodologia e como ajudo pessoas
                  a recuperarem performance e qualidade de vida.
                </p>

                <a href="#quemsoueu">
                  <button
                    className="
                      mt-8 sm:mt-10
                      w-full sm:w-auto
                      px-10 py-4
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

        {/* Navegação */}
        <div className="absolute bottom-10 right-10 flex gap-2 z-20">
          <CarouselPrevious className="static translate-y-0 bg-transparent border-[#c9a24d]/30 text-[#c9a24d] hover:bg-[#c9a24d] hover:text-black rounded-none h-12 w-12" />
          <CarouselNext className="static translate-y-0 bg-transparent border-[#c9a24d]/30 text-[#c9a24d] hover:bg-[#c9a24d] hover:text-black rounded-none h-12 w-12" />
        </div>

      </Carousel>
    </section>
  );
}
