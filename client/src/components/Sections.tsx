import { Check, MessageCircle, Dumbbell, Activity, TrendingUp, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const WHATSAPP_URL = "https://wa.me/5581984980632";

export function HowItWorks() {
  const steps = [
    {
      icon: MessageCircle,
      title: "Consultoria Online",
      description: "Treinos personalizados com suporte direto via chat.",
      items: ["Treinos exclusivos", "Suporte contínuo", "Plataforma MFIT"]
    },
    {
      icon: Dumbbell,
      title: "Atendimento Presencial",
      description: "Treinos ao vivo com correção técnica em tempo real.",
      items: ["Sessões individuais", "Correção de movimentos"]
    },
    {
      icon: Activity,
      title: "Plataforma MFIT",
      description: "Controle total da sua evolução.",
      items: ["Vídeos", "Progresso", "Histórico"]
    }
  ];

  return (
    <section id="como-funciona" className="py-12 md:py-24 bg-background relative overflow-hidden">
      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
          <div className="md:w-1/3 md:sticky md:top-24">
            <h2 className="text-[#d4b36b] font-serif text-5xl mb-6">Como <br/> Funciona</h2>
            <p className="text-white/60 leading-relaxed mb-8">
              Minha metodologia une ciência e prática. Não é apenas sobre "passar treino", é sobre construir um estilo de vida sustentável e de alta performance.
            </p>
            <div className="h-1 w-24 bg-[#d4b36b]" />
          </div>
          
          <div className="md:w-2/3 grid grid-cols-1 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="group p-8 border border-white/5 hover:border-[#d4b36b]/30 transition-all duration-500 bg-white/[0.02]">
                  <Icon className="w-12 h-12 text-[#d4b36b] mb-6" />
                  <h3 className="text-2xl font-serif text-white mb-3">{step.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-6">
                    {step.description}
                  </p>
                  <ul className="space-y-2">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-white/50 text-sm">
                        <Check className="w-4 h-4 text-[#d4b36b]" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Objectives() {
  const objectives = [
    { icon: TrendingUp, title: "Emagrecimento" },
    { icon: Heart, title: "Ganho de Massa Muscular" },
    { icon: Activity, title: "Reabilitação de Lesões" },
    { icon: TrendingUp, title: "Performance Física" },
  ];

  return (
    <section id="objetivos" className="py-24 bg-[#0f0f0f]">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Para quais <span className="text-[#d4b36b]">Objetivos?</span>
          </h2>
          <p className="text-white/60">
            Seja qual for sua meta, o planejamento é desenhado para você chegar lá da forma mais eficiente possível.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {objectives.map((obj, idx) => {
            const Icon = obj.icon;
            return (
              <div key={idx} className="p-8 bg-background border border-white/5 hover:border-[#d4b36b] transition-all duration-300 group text-center flex flex-col items-center justify-center aspect-square">
                <div className="mb-6 inline-flex p-4 rounded-full bg-[#d4b36b]/10 group-hover:bg-[#d4b36b] group-hover:text-black transition-colors">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif text-white">{obj.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutMe() {
  return (
    <section id="quemsoueu" className="py-24 bg-background relative">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#d4b36b]" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#d4b36b]" />
            <img
              src="/eduardo-logo.png"
              alt="Personal Trainer"
              className="w-full h-auto transition-all duration-700 object-cover aspect-[3/4]"
            />
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-5xl font-serif text-white mb-8">
              Quem sou <span className="text-[#d4b36b]">Eu?</span>
            </h2>
            
            <div className="space-y-6 text-white/70 leading-relaxed mb-12">
              <p>
                Conheça minha trajetória, metodologia e como ajudo pessoas a recuperarem performance e qualidade de vida.
              </p>
            </div>

            {/* Depoimento */}
            <div className="bg-[#1a1a1a] p-8 border-l-4 border-[#d4b36b]">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#d4b36b] text-lg">★</span>
                ))}
              </div>
              <p className="text-white/80 italic mb-6 leading-relaxed">
                Sou Eduardo Souza de Oliveira, Bacharel em Educação Física e Personal Trainer on-line e presencial em Recife e Olinda.
Atuo como especialista em reabilitação e performance, atendendo todos os públicos.

Trabalho com emagrecimento, hipertrofia, condicionamento físico e treinamento para idosos, sempre com foco em segurança, disciplina e resultados sustentáveis.

Cada treino é totalmente personalizado, desenvolvido de acordo com o objetivo, a realidade e a condição física do aluno — inclusive para quem tem lesões, pouco tempo ou precisa treinar em casa.

Não prometo milagres. Prometo acompanhamento, técnica e compromisso para alcançar resultados reais.
              </p>
              <div>
                <p className="font-bold text-white font-serif">Eduardo Souza</p>
                <p className="text-sm text-white/40 uppercase tracking-widest">
                  Personal Trainer
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Plans() {
  const [activeTab, setActiveTab] = useState<"online" | "presencial">("online");

  return (
    <section id="planos" className="py-24 bg-[#0f0f0f]">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Planos e <span className="text-[#d4b36b]">Preços</span>
          </h2>
          <p className="text-white/60">Escolha a modalidade que melhor se adapta ao seu estilo de vida</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Online */}
          <Card
            className={`p-8 border transition-all duration-500 cursor-pointer flex flex-col ${
              activeTab === "online"
                ? "bg-[#1a1a1a] border-[#d4b36b] shadow-2xl shadow-[#d4b36b]/5 scale-[1.02]"
                : "bg-background border-white/10 hover:border-white/30"
            }`}
            onClick={() => setActiveTab("online")}
          >
            <CardHeader className="p-0 mb-8">
              <CardTitle className="text-white font-serif text-3xl">Consultoria Online</CardTitle>
              <p className="text-white/50 mt-2">Treinos personalizados via MFIT</p>
            </CardHeader>
            <CardContent className="p-0 flex-1 flex flex-col">
              <div className="mb-8">
                <p className="text-4xl text-[#d4b36b] font-bold font-serif">Sob Consulta</p>
                <p className="text-sm text-white/40 mt-1 uppercase tracking-widest">
                  Valores personalizados conforme seu objetivo
                </p>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                <li className="flex items-center gap-3 text-white/80 text-sm">
                  <Check className="w-4 h-4 text-[#d4b36b]" /> Treinos personalizados
                </li>
                <li className="flex items-center gap-3 text-white/80 text-sm">
                  <Check className="w-4 h-4 text-[#d4b36b]" /> Acesso à plataforma MFIT
                </li>
                <li className="flex items-center gap-3 text-white/80 text-sm">
                  <Check className="w-4 h-4 text-[#d4b36b]" /> Suporte via chat
                </li>
                <li className="flex items-center gap-3 text-white/80 text-sm">
                  <Check className="w-4 h-4 text-[#d4b36b]" /> Avaliação inicial
                </li>
              </ul>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full mt-auto">
                <Button className="w-full py-6 bg-[#d4b36b] text-black hover:bg-[#c9a24d] transition-all uppercase text-xs tracking-widest font-bold rounded-none">
                  <MessageCircle size={18} className="mr-2" />
                  Solicitar Informações
                </Button>
              </a>
            </CardContent>
          </Card>

          {/* Presencial */}
          <Card
            className={`p-8 border transition-all duration-500 cursor-pointer flex flex-col ${
              activeTab === "presencial"
                ? "bg-[#1a1a1a] border-[#d4b36b] shadow-2xl shadow-[#d4b36b]/5 scale-[1.02]"
                : "bg-background border-white/10 hover:border-white/30"
            }`}
            onClick={() => setActiveTab("presencial")}
          >
            <CardHeader className="p-0 mb-8">
              <CardTitle className="text-white font-serif text-3xl">Atendimento Presencial</CardTitle>
              <p className="text-white/50 mt-2">Atendimento em Olinda & Recife</p>
            </CardHeader>
            <CardContent className="p-0 flex-1 flex flex-col">
              <div className="mb-8">
                <p className="text-4xl text-[#d4b36b] font-bold font-serif">Sob Consulta</p>
                <p className="text-sm text-white/40 mt-1 uppercase tracking-widest">
                  Valores personalizados conforme frequência
                </p>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                <li className="flex items-center gap-3 text-white/80 text-sm">
                  <Check className="w-4 h-4 text-[#d4b36b]" /> Sessões personalizadas
                </li>
                <li className="flex items-center gap-3 text-white/80 text-sm">
                  <Check className="w-4 h-4 text-[#d4b36b]" /> Correção em tempo real
                </li>
                <li className="flex items-center gap-3 text-white/80 text-sm">
                  <Check className="w-4 h-4 text-[#d4b36b]" /> Acompanhamento próximo
                </li>
              </ul>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full mt-auto">
                <Button className="w-full py-6 bg-[#d4b36b] text-black hover:bg-[#c9a24d] transition-all uppercase text-xs tracking-widest font-bold rounded-none">
                  <MessageCircle size={18} className="mr-2" />
                  Solicitar Informações
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-white/5 bg-black">
      <div className="container mx-auto text-center">
        <div className="flex justify-center mb-8">
          <img
            src="/logo_naiane.png"
            alt="Naiane Barbosa - Desenvolvedora Web"
            className="h-16 object-contain opacity-80 hover:opacity-100 transition-opacity"
          />
        </div>

        <p className="text-xs text-white/40 mb-6 uppercase tracking-widest">
          Site desenvolvido por{" "}
          <a href="#" className="text-white/60 hover:text-[#d4b36b] transition font-semibold">
            Naiane Barbosa
          </a>{" "}
          - Desenvolvedora Web
        </p>

        <div className="flex justify-center gap-6 flex-wrap text-sm uppercase tracking-widest">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-[#d4b36b] transition"
          >
            WhatsApp
          </a>

          <span className="text-white/20">•</span>

          <a href="#como-funciona" className="text-white/60 hover:text-[#d4b36b] transition">
            Como Funciona
          </a>

          <span className="text-white/20">•</span>

          <a href="#planos" className="text-white/60 hover:text-[#d4b36b] transition">
            Planos
          </a>
        </div>
      </div>
    </footer>
  );
}
