const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 lg:py-32 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[hsl(var(--neon-cyan))] blur-[150px] rounded-full animate-neon-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[hsl(var(--neon-magenta))] blur-[150px] rounded-full animate-neon-pulse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Análise de Corrosão com <span className="text-gradient">IA</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tecnologia de inteligência artificial para detecção precisa e análise avançada de corrosividade em metais.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-[0_0_60px_hsl(var(--neon-cyan)/0.3)] group animate-fade-in-scale hover-lift transition-all duration-700">
            {/* Video container with floating effect */}
            <div className="relative aspect-video bg-gradient-to-br from-[hsl(var(--neon-cyan))]/20 to-[hsl(var(--neon-magenta))]/20 flex items-center justify-center smooth-float">
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/suOS0u0EKB0?si=WFlQ6q9NlEuJfC2b"
                title="Sistema de Análise de Corrosão"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              {/* Play button overlay (hidden when video plays) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[hsl(var(--neon-cyan))] to-[hsl(var(--neon-magenta))] flex items-center justify-center shadow-[0_0_40px_hsl(var(--neon-cyan)/0.6)] animate-neon-pulse">
                  <svg
                    className="w-10 h-10 text-background ml-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Key points */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                title: "IA Avançada",
                description: "Algoritmos de aprendizado profundo para identificação precisa de padrões de corrosão.",
              },
              {
                title: "Análise Instantânea",
                description: "Resultados em tempo real para tomada de decisões imediatas sobre manutenção.",
              },
              {
                title: "Prevenção Eficaz",
                description: "Previsões precisas para antecipar falhas e prolongar vida útil dos materiais.",
              },
            ].map((point, index) => (
              <div
                key={index}
                className="bg-background/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-[hsl(var(--neon-cyan))] transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--neon-cyan)/0.2)] animate-fade-in-scale"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-semibold mb-2">{point.title}</h3>
                <p className="text-muted-foreground">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
