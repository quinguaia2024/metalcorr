import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import benefit1 from "@/assets/benefit-1.jpg";
import benefit2 from "@/assets/benefit-2.jpg";
import benefit3 from "@/assets/benefit-3.jpg";
const benefits = [{
  image: benefit1,
  title: "Detecção Avançada de Corrosão",
  description: "Identifique padrões de corrosão em metais com precisão usando inteligência artificial de última geração."
}, {
  image: benefit2,
  title: "Análise em Tempo Real",
  description: "Obtenha resultados instantâneos sobre o estado de corrosividade dos seus materiais metálicos."
}, {
  image: benefit3,
  title: "Prevenção Inteligente",
  description: "Antecipe problemas de corrosão e tome decisões informadas para prolongar a vida útil dos seus metais."
}];
const HomeSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % benefits.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % benefits.length);
  };
  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + benefits.length) % benefits.length);
  };
  return <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Carousel slides */}
      {benefits.map((benefit, index) => <div key={index} className={`absolute inset-0 transition-all duration-1000 ${index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}>
          <div className="absolute inset-0">
            <img src={benefit.image} alt={benefit.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
          </div>
        </div>)}

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <div className="mb-8 animate-fade-in">
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              {benefits[currentSlide].title}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {benefits[currentSlide].description}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 mb-12">
            <a href="/dashboard">
              <Button size="lg" className="bg-gradient-to-r from-[hsl(var(--steel-blue))] to-[hsl(var(--bronze))] hover:shadow-[0_0_40px_hsl(var(--steel-blue)/0.5)] transition-all duration-300 hover:scale-105">
                Comece Agora
              </Button>
            </a>
            <a href="#funcionalidades">
              <Button size="lg" variant="outline" className="border-[hsl(var(--steel-blue))] hover:bg-[hsl(var(--steel-blue))]/10">
                Saiba Mais
              </Button>
            </a>
          </div>

          {/* Carousel navigation */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={prevSlide} className="rounded-full hover:bg-[hsl(var(--steel-blue))]/20">
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <div className="flex gap-2">
              {benefits.map((_, index) => <button key={index} onClick={() => setCurrentSlide(index)} className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? "w-8 bg-gradient-to-r from-[hsl(var(--steel-blue))] to-[hsl(var(--bronze))]" : "w-2 bg-muted"}`} aria-label={`Ir para slide ${index + 1}`} />)}
            </div>
            <Button variant="ghost" size="icon" onClick={nextSlide} className="rounded-full hover:bg-[hsl(var(--steel-blue))]/20">
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        
      </div>
    </section>;
};
export default HomeSection;