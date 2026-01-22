import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  MessageCircle,
  Dumbbell,
  Activity,
  TrendingUp,
  Heart,
  Menu,
  X,
  Instagram,
} from "lucide-react";
import { useEffect, useState } from "react";

const WHATSAPP_URL = "https://wa.me/5581984980632";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"online" | "presencial">("online");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [slide, setSlide] = useState(0);

  const objectives = [
    { icon: TrendingUp, title: "Emagrecimento" },
    { icon: Heart, title: "Ganho de Massa Muscular" },
    { icon: Activity, title: "Reabilitação de Lesões" },
    { icon: TrendingUp, title: "Performance Física" },
  ];

  /* Auto slide */
  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 w-full bg-black/75 backdrop-blur-md border-b border-[#C9A24D]/20 z-50">
        <div className="container mx-auto px-4 py-2 md:py-3 flex items-center justify-between">
          <img
            src="https://res.cloudinary.com/dkzhaw7kw/image/upload/v1769025667/logo_semfundo_nowga3.png"
            alt="Eduardo Souza Personal Trainer"
            className="h-9 md:h-10"
          />

          <div className="hidden md:flex items-center gap-8 text-sm tracking-wide">
            <a href="#como-funciona" className="hover:text-[#C9A24D] transition">COMO FUNCIONA</a>
            <a href="#objetivos" className="hover:text-[#C9A24D] transition">OBJETIVOS</a>
            <a href="#quemsoueu" className="hover:text-[#C9A24D] transition">QUEM SOU EU?</a>
            <a href="#planos" className="hover:text-[#C9A24D] transition">PLANOS</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a href="https://www.instagram.com" target="_blank" className="text-white/70 hover:text-[#C9A24D]">
              <Instagram size={18} />
            </a>
            <a href={WHATSAPP_URL} target="_blank">
              <Button className="bg-[#C9A24D] text-black hover:bg-[#b8933f] h-9 px-4 text-sm">
                <MessageCircle size={16} className="mr-2" />
                WhatsApp
              </Button>
            </a>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
         {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black border-t border-[#C9A24D]/20">
            <div className="flex flex-col px-6 py-6 space-y-4 text-sm">
              <a href="#como-funciona" onClick={() => setMobileMenuOpen(false)}>Como funciona</a>
              <a href="#objetivos" onClick={() => setMobileMenuOpen(false)}>Objetivos</a>
              <a href="#quemsoueu" onClick={() => setMobileMenuOpen(false)}>Quem sou eu?</a>
              <a href="#planos" onClick={() => setMobileMenuOpen(false)}>Planos</a>

              <a href={WHATSAPP_URL} target="_blank">
                <Button className="w-full bg-[#C9A24D] text-black h-11">
                  <MessageCircle size={18} className="mr-2" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ================= HERO CAROUSEL ================= */}
      <section className="relative min-h-screen pt-28 overflow-hidden">

        {/* SLIDE 1 – HERO */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            slide === 0 ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src="/banner.png"
            className="absolute inset-0 w-full h-full object-cover object-[65%_14%] md:object-[42%_12%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/10" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 mt-24 md:ml-20">
          <h1 className="font-title text-[2.3rem] sm:text-5xl md:text-6xl leading-[1.05] md:leading-[1.08] text-[#d4b36b] font-semibold">
             Reabilitação <br /> e Performance
          </h1>
            <h2 className="mt-4 text-3xl sm:text-4xl text-[#c9a24d]">
              Emagrecimento e Estética
            </h2>
            <p className="mt-6 max-w-xl text-white/80">
              Transforme seu corpo com consultoria online personalizada,
              com acesso à plataforma MFIT para acompanhar seus treinos
              em tempo real.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a href="#planos">
                <button className="px-8 py-3 border border-[#c9a24d] text-[#c9a24d] rounded-md">
                  Começar Agora
                </button>
              </a>
              <a href={WHATSAPP_URL} target="_blank">
                <button className="px-8 py-3 border border-[#c9a24d]/60 text-[#c9a24d]/80 rounded-md">
                  Fale Comigo
                </button>
              </a>
            </div>
          </div>
        </div>

{/* SLIDE 2 – QUEM SOU EU */}
<div
  className={`absolute inset-0 transition-opacity duration-700 ${
    slide === 1 ? "opacity-100 z-10" : "opacity-0 z-0"
  }`}
>
  {/* Imagem */}
  <img
    src="/eduardo-logo.png"
    alt="Eduardo Souza Personal Trainer"
    className="
      absolute inset-0 w-full h-full object-cover
      object-[50%_38%]        /* mobile */
      md:object-[50%_8%]    /* desktop */
    "
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/70" />

  {/* Conteúdo */}
  <div
    className="
      relative z-10 h-full
      flex items-end md:items-center
    "
  >
    <div
      className="
        w-full
        px-6 pb-24
        md:pb-0 md:px-20
        md:max-w-3xl
        md:mx-auto
        text-center
      "
    >
      <h2 className="text-4xl md:text-5xl text-[#d4b36b] font-semibold">
        Quem sou eu?
      </h2>

      <p className="mt-6 text-white/80 leading-relaxed">
        Conheça minha trajetória, metodologia e como ajudo pessoas
        a recuperarem performance e qualidade de vida.
      </p>

      <a href="#quemsoueu">
        <button
          className="
            mt-10 px-10 py-3
            border border-[#c9a24d]
            text-[#c9a24d]
            rounded-md
            hover:bg-[#c9a24d]/10
            transition
          "
        >
          Saiba mais
        </button>
      </a>
    </div>
  </div>
</div>

{/* Dots */}
<div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
  {[0, 1].map((i) => (
    <button
      key={i}
      onClick={() => setSlide(i)}
      className={`w-3 h-3 rounded-full ${
        slide === i ? "bg-[#C9A24D]" : "bg-white/30"
      }`}
    />
  ))}
</div>
      </section>

      {/* ================= COMO FUNCIONA ================= */}
      <section id="como-funciona" className="py-24 px-4 bg-black">
        <div className="container mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-16">
            Como Funciona
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: MessageCircle,
                title: "Consultoria Online",
                text: "Treinos personalizados com suporte direto via chat.",
                items: ["Treinos exclusivos", "Suporte contínuo", "Plataforma MFIT"],
              },
              {
                icon: Dumbbell,
                title: "Atendimento Presencial",
                text: "Treinos ao vivo com correção técnica em tempo real.",
                items: ["Sessões individuais", "Correção de movimentos"],
              },
              {
                icon: Activity,
                title: "Plataforma MFIT",
                text: "Controle total da sua evolução.",
                items: ["Vídeos", "Progresso", "Histórico"],
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <Card
                  key={i}
                  className="bg-black/50 border border-white/10 p-8 backdrop-blur hover:border-[#C9A24D]/40 transition"
                >
                  <Icon className="text-[#C9A24D] mb-4" size={28} />
                  <h3 className="text-xl font-semibold mb-4">{card.title}</h3>
                  <p className="text-white/70 mb-6">{card.text}</p>
                  <ul className="space-y-2 text-sm">
                    {card.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-[#C9A24D]">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= OBJETIVOS ================= */}
      <section id="objetivos" className="py-24 bg-black px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-16">
            Para quais objetivos?
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {objectives.map((obj, i) => {
              const Icon = obj.icon;
              return (
                <Card
                  key={i}
                  className="bg-black/40 border border-white/10 p-8 text-center hover:border-[#C9A24D]/40 transition"
                >
                  <Icon className="mx-auto text-[#C9A24D] mb-4" size={32} />
                  <p className="font-medium">{obj.title}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= Quem Sou eu? ================= */}
      <section
        id="quemsoueu"
        className="py-24 px-4 border-t border-border/50 bg-gradient-to-b from-background to-slate-900/5"
      >
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Quem sou eu?</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden border-2 border-slate-500/30 shadow-xl">
              <img
                src="/eduardo-logo.png"
                alt="Antes e Depois"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <Card className="p-8 border-2 border-slate-500/30 bg-card/50 backdrop-blur shadow-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-500 text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-lg mb-6 leading-relaxed">
                  "O método do Pedro me ajudou a voltar a correr em apenas 3 meses,
                  mesmo com uma lesão no menisco. A consultoria online foi essencial
                  nesse processo e, além disso, já eliminei 6kg! Profissional
                  incrível!"
                </p>
                <div>
                  <p className="font-bold">Cliente Satisfeito</p>
                  <p className="text-sm text-muted-foreground">
                    Recuperação de Lesão + Emagrecimento
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PLANOS (mantive como tá) ================= */}
      <section
        id="planos"
        className="py-24 px-4 bg-gradient-to-b from-slate-900/10 via-background to-background border-t border-border/50"
      >
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Planos e Preços</h2>
          <p className="text-center text-muted-foreground mb-16">
            Escolha a modalidade que melhor se adapta ao seu estilo de vida
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Online */}
            <Card
              className={`p-8 border-2 transition cursor-pointer ${
                activeTab === "online"
                  ? "border-slate-600/60 bg-gradient-to-br from-slate-600/10 to-slate-700/10 shadow-lg shadow-slate-600/10"
                  : "border-slate-600/20 hover:border-slate-600/40"
              }`}
              onClick={() => setActiveTab("online")}
            >
              <h3 className="text-2xl font-bold mb-2">Consultoria Online</h3>
              <p className="text-muted-foreground mb-6">
                Treinos personalizados via MFIT
              </p>
              <div className="mb-8">
                <p className="text-4xl font-bold mb-2">Sob Consulta</p>
                <p className="text-sm text-muted-foreground">
                  Valores personalizados conforme seu objetivo
                </p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A24D] mt-1">✓</span>
                  <span>Treinos personalizados</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A24D] mt-1">✓</span>
                  <span>Acesso à plataforma MFIT</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A24D] mt-1">✓</span>
                  <span>Suporte via chat</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A24D] mt-1">✓</span>
                  <span>Avaliação inicial</span>
                </li>
              </ul>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full">
                <Button className="w-full bg-[#C9A24D] hover:bg-[#b8933f] shadow-lg">
                  <MessageCircle size={18} className="mr-2" />
                  Solicitar Informações
                </Button>
              </a>
            </Card>

            {/* Presencial */}
            <Card
              className={`p-8 border-2 transition cursor-pointer ${
                activeTab === "presencial"
                  ? "border-slate-600/60 bg-gradient-to-br from-slate-600/10 to-slate-700/10 shadow-lg shadow-slate-600/10"
                  : "border-slate-600/20 hover:border-slate-600/40"
              }`}
              onClick={() => setActiveTab("presencial")}
            >
              <h3 className="text-2xl font-bold mb-2">Atendimento Presencial</h3>
              <p className="text-muted-foreground mb-6">
                Atendimento em Olinda & Recife
              </p>
              <div className="mb-8">
                <p className="text-4xl font-bold mb-2">Sob Consulta</p>
                <p className="text-sm text-muted-foreground">
                  Valores personalizados conforme frequência
                </p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A24D] mt-1">✓</span>
                  <span>Sessões personalizadas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A24D] mt-1">✓</span>
                  <span>Correção em tempo real</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A24D] mt-1">✓</span>
                  <span>Acompanhamento próximo</span>
                </li>
              </ul>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full">
                <Button className="w-full bg-[#C9A24D] hover:bg-[#b8933f] shadow-lg">
                  <MessageCircle size={18} className="mr-2" />
                  Solicitar Informações
                </Button>
              </a>
            </Card>
          </div>
        </div>
      </section>

      {/* ================= FOOTER (igual, só troca o link) ================= */}
      <footer className="py-12 px-4 border-t border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto text-center">
          <div className="flex justify-center mb-6">
            <img
              src="/logo_naiane.png"
              alt="Naiane Barbosa - Desenvolvedora Web"
              className="h-16 object-contain"
            />
          </div>

          <p className="text-xs text-muted-foreground mb-4">
            Site desenvolvido por{" "}
            <a href="#" className="text-slate-300 hover:text-white transition font-semibold">
              Naiane Barbosa
            </a>{" "}
            - Desenvolvedora Web
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-500 hover:text-green-400 transition"
            >
              WhatsApp
            </a>

            <span className="text-muted-foreground">•</span>

            <a href="#como-funciona" className="text-muted-foreground hover:text-foreground transition">
              Como Funciona
            </a>

            <span className="text-muted-foreground">•</span>

            <a href="#planos" className="text-muted-foreground hover:text-foreground transition">
              Planos
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition z-40"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
