import { useState } from "react";
import { Microscope, LineChart, Shield, FileText, Cloud, AlertTriangle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import feature1 from "@/assets/feature-1.jpg";
import feature2 from "@/assets/feature-2.jpg";
import feature3 from "@/assets/feature-3.jpg";
import feature4 from "@/assets/feature-4.jpg";
import feature5 from "@/assets/feature-5.jpg";
import feature6 from "@/assets/feature-6.jpg";

const features = [
  {
    icon: Microscope,
    title: "Análise por IA",
    description: "Detecção automática de padrões de corrosão usando redes neurais profundas.",
    image: feature1,
    details: "Nossa tecnologia de inteligência artificial utiliza algoritmos avançados de aprendizado profundo para identificar e classificar diferentes tipos de corrosão em superfícies metálicas. O sistema analisa texturas, padrões e características visuais com precisão superior à inspeção humana."
  },
  {
    icon: LineChart,
    title: "Análise Microscópica",
    description: "Visualização detalhada de estruturas de corrosão a nível microscópico.",
    image: feature2,
    details: "Tecnologia de análise microscópica que permite visualizar e quantificar a corrosão em nível celular. O sistema identifica tipos específicos de degradação, mede profundidade e extensão, e fornece dados precisos para tomada de decisão técnica."
  },
  {
    icon: Shield,
    title: "Monitoramento Contínuo",
    description: "Dashboard em tempo real com métricas e alertas de corrosão.",
    image: feature3,
    details: "Sistema de monitoramento que acompanha continuamente o estado de corrosão de suas estruturas metálicas. Receba métricas em tempo real, gráficos de tendências e alertas automáticos quando níveis críticos forem detectados."
  },
  {
    icon: AlertTriangle,
    title: "Detecção Automatizada",
    description: "Sistema inteligente que processa múltiplas amostras simultaneamente.",
    image: feature4,
    details: "Capacidade de análise em massa que permite processar múltiplos pontos de inspeção simultaneamente. O sistema prioriza áreas críticas, identifica padrões recorrentes e otimiza fluxos de trabalho de inspeção."
  },
  {
    icon: FileText,
    title: "Relatórios Técnicos",
    description: "Documentação completa com análises detalhadas e recomendações.",
    image: feature5,
    details: "Geração automática de relatórios técnicos profissionais com análises detalhadas, imagens anotadas, gráficos comparativos, histórico de degradação e recomendações específicas de manutenção e prevenção."
  },
  {
    icon: Cloud,
    title: "Plataforma Cloud",
    description: "Acesso multiplataforma com sincronização em tempo real.",
    image: feature6,
    details: "Sistema baseado em nuvem que permite acesso de qualquer dispositivo, sincronização automática de dados, backup seguro de todas as análises e colaboração entre equipes técnicas em diferentes localizações."
  },
];

const FeaturesSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  return (
    <section id="funcionalidades" className="py-20 lg:py-32 bg-card/50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[hsl(var(--steel-blue))] blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[hsl(var(--bronze))] blur-[150px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Funcionalidades <span className="text-gradient">Avançadas</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tecnologia de ponta para análise precisa e eficiente de corrosividade em metais.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-background/50 backdrop-blur-sm border border-border rounded-xl overflow-hidden hover:border-[hsl(var(--steel-blue))] transition-all duration-700 hover:shadow-[0_0_40px_hsl(var(--steel-blue)/0.5)] animate-fade-in-scale cursor-pointer hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setSelectedFeature(index)}
            >
              {/* Image with zoom effect */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    hoveredIndex === index ? "scale-150 brightness-110" : "scale-100"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                
                {/* Icon overlay */}
                <div className="absolute top-4 right-4 w-12 h-12 rounded-lg bg-gradient-to-br from-[hsl(var(--steel-blue))] to-[hsl(var(--bronze))] flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                  <feature.icon className="w-6 h-6 text-background" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-[hsl(var(--steel-blue))] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--steel-blue))]/10 to-transparent" />
              </div>
            </div>
          ))}
        </div>

        {/* Feature Details Dialog */}
        <Dialog open={selectedFeature !== null} onOpenChange={() => setSelectedFeature(null)}>
          <DialogContent className="sm:max-w-[600px]">
            {selectedFeature !== null && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[hsl(var(--steel-blue))] to-[hsl(var(--bronze))] flex items-center justify-center">
                      {(() => {
                        const FeatureIcon = features[selectedFeature].icon;
                        return <FeatureIcon className="w-6 h-6 text-background" />;
                      })()}
                    </div>
                    <DialogTitle className="text-2xl">{features[selectedFeature].title}</DialogTitle>
                  </div>
                  <DialogDescription className="text-base">
                    {features[selectedFeature].description}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4">
                  <img
                    src={features[selectedFeature].image}
                    alt={features[selectedFeature].title}
                    className="w-full h-64 object-cover rounded-lg mb-4"
                  />
                  <p className="text-muted-foreground leading-relaxed">
                    {features[selectedFeature].details}
                  </p>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default FeaturesSection;
