import { useState } from "react";
import { Zap, Brain, Shield, TrendingUp, Clock, Award } from "lucide-react";

const differentials = [
  {
    icon: Brain,
    title: "Inteligência Artificial Avançada",
    subtitle: "Precisão de 98.5%",
    description: "Algoritmos de deep learning treinados com milhares de imagens de corrosão metálica, garantindo detecção precisa e confiável.",
    color: "from-[#7289A6] to-[#5a6d87]"
  },
  {
    icon: Zap,
    title: "Análise em Tempo Real",
    subtitle: "Resultados em segundos",
    description: "Processamento instantâneo de imagens com feedback imediato sobre o estado de corrosão da superfície metálica.",
    color: "from-[#BF9E75] to-[#a68660]"
  },
  {
    icon: Shield,
    title: "Diagnóstico Preventivo",
    subtitle: "Antecipe problemas",
    description: "Sistema preditivo que identifica sinais precoces de corrosão, permitindo manutenção preventiva e economia de custos.",
    color: "from-[#7289A6] to-[#BF9E75]"
  },
  {
    icon: TrendingUp,
    title: "Histórico Detalhado",
    subtitle: "Acompanhamento completo",
    description: "Registo completo de todas as análises realizadas com gráficos de evolução e tendências de degradação.",
    color: "from-[#5a6d87] to-[#7289A6]"
  },
  {
    icon: Clock,
    title: "Disponibilidade 24/7",
    subtitle: "Acesso permanente",
    description: "Plataforma cloud acessível a qualquer momento, de qualquer dispositivo, garantindo análises quando você precisar.",
    color: "from-[#a68660] to-[#BF9E75]"
  },
  {
    icon: Award,
    title: "Certificação Técnica",
    subtitle: "Conformidade garantida",
    description: "Relatórios técnicos detalhados em conformidade com normas internacionais de análise de corrosão metálica.",
    color: "from-[#7289A6] to-[#5a6d87]"
  },
];

const TeamSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="diferenciais" className="py-20 lg:py-32 bg-gradient-to-b from-background via-[#7289A6]/5 to-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#7289A6] blur-[120px] rounded-full" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#BF9E75] blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Nossos <span className="bg-gradient-to-r from-[#7289A6] to-[#BF9E75] bg-clip-text text-transparent">Diferenciais</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tecnologia avançada que coloca o nosso sistema à frente da concorrência.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {differentials.map((item, index) => (
            <div
              key={index}
              className="perspective-1000 animate-fade-in-scale hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className={`relative preserve-3d transition-all duration-500 h-full ${
                  hoveredIndex === index ? "rotate-y-180" : ""
                }`}
                style={{
                  transformStyle: "preserve-3d",
                  transform: hoveredIndex === index ? "rotateY(180deg)" : "rotateY(0deg)",
                  minHeight: "320px"
                }}
              >
                {/* Front of card */}
                <div
                  className="backface-hidden bg-card/80 backdrop-blur-sm border-2 border-[#7289A6]/20 rounded-xl overflow-hidden group hover:shadow-[0_0_40px_rgba(114,137,166,0.3)] hover:border-[#7289A6]/50 transition-all duration-300 h-full"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <div className={`relative overflow-hidden h-2 bg-gradient-to-r ${item.color}`} />
                  
                  <div className="p-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <h3 className="text-lg font-bold mb-2 text-foreground">{item.title}</h3>
                    <p className="text-[#7289A6] text-xs font-semibold mb-3">
                      {item.subtitle}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Back of card */}
                <div
                  className={`absolute inset-0 backface-hidden bg-gradient-to-br ${item.color} rounded-xl p-6 flex flex-col justify-center items-center text-center shadow-xl`}
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
