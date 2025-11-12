import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import phoneService from "@/assets/1.png";
import adminDashboard from "@/assets/2.png";

const ServiceSection = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const SLIDE_DURATION = 45000; // 45 seconds

  useEffect(() => {
    setProgress(0);
    
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + (100 / (SLIDE_DURATION / 100));
      });
    }, 100);

    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
      setProgress(0);
    }, SLIDE_DURATION);

    return () => {
      clearInterval(progressInterval);
      clearInterval(slideInterval);
    };
  }, [currentSlide]);

  const slides = [
    {
      title: "Sistema de Análise",
      subtitle: "Sistema que permite fazer análise de corrosão em campo, com captura de imagens, processamento por IA e relatórios instantâneos.",
      features: [
        "Captura e análise de imagens de metais",
        "Identificação automática de padrões de corrosão",
        "Histórico completo de análises realizadas",
        "Relatórios técnicos detalhados em PDF",
        "Modo offline para trabalho em áreas remotas",
      ],
      image: phoneService,
      imageAlt: "App de Análise de Corrosão",
    },
    {
      title: "de apresentação resultados em tempo real",
      subtitle: "Plataforma web completa para gestores técnicos, com dashboards analíticos, monitoramento de múltiplas estruturas e histórico completo de avaliações.",
      features: [
        "Dashboard com métricas de corrosão em tempo real",
        "Gestão centralizada de estruturas e equipamentos",
        "Sistema de alertas para níveis críticos",
        "Relatórios comparativos e tendências de degradação",
        "Integração com sistemas de manutenção e ERP",
      ],
      image: adminDashboard,
      imageAlt: "Painel Administrativo de Análise",
    },
  ];

  const currentData = slides[currentSlide];

  return (
    <section id="servico" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1 transition-opacity duration-700" key={currentSlide}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 animate-fade-in">
              <span className="text-gradient">Sistema </span>
              {currentData.title}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 animate-fade-in">
              {currentData.subtitle}
            </p>

            <div className="space-y-4 mb-8">
              {currentData.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[hsl(var(--steel-blue))] to-[hsl(var(--bronze))] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-4 h-4 text-background"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-in justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => navigate("/dashboard")}
              >
                Experimentar Agora
              </Button>
              {currentSlide === 0 && (
                <>    
                </>
              )}
            </div>

            {/* Progress bar and slide indicators */}
            <div className="mt-8 space-y-4">
              {/* Progress bar */}
              <div className="w-full bg-muted-foreground/20 rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[hsl(var(--steel-blue))] to-[hsl(var(--bronze))] transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
              
              {/* Slide indicators */}
              <div className="flex gap-2 items-center">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentSlide === index 
                        ? "w-8 bg-gradient-to-r from-[hsl(var(--steel-blue))] to-[hsl(var(--bronze))]" 
                        : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Floating image mockup */}
          <div className="order-1 lg:order-2 flex justify-center animate-fade-in-scale">
            <div className="relative animate-float-slow perspective-1000 transition-opacity duration-800 hover-lift">
              <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--steel-blue))] to-[hsl(var(--bronze))] blur-3xl opacity-30 animate-pulse-glow" />
              <img
                src={currentData.image}
                alt={currentData.imageAlt}
                className="relative w-full max-w-sm lg:max-w-md drop-shadow-2xl hover:scale-105 transition-all duration-700 rounded-lg"
                style={{
                  filter: "drop-shadow(0 20px 60px rgba(4, 191, 173, 0.4))",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
