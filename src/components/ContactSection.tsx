import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const ContactSection = () => {
  const currentYear = new Date().getFullYear();

  const social = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
  ];

  const contactInfo = [
    { icon: Mail, text: "contato@metalcorr.ai" },
    { icon: Phone, text: "+244 932 232 239" },
    { icon: MapPin, text: "Luanda, Angola" },
  ];

  return (
    <footer id="contacto" className="relative bg-background border-t border-border/50 overflow-hidden">
      {/* Elegant background effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[hsl(var(--neon-cyan))] blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[hsl(var(--neon-magenta))] blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 relative z-10">
        {/* Main content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[hsl(var(--neon-cyan))] to-[hsl(var(--neon-magenta))] flex items-center justify-center">
              </div>
              <span className="text-3xl font-bold text-gradient">MetalCorr AI</span>
            </div>
            <p className="text-muted-foreground mb-8 max-w-md leading-relaxed text-base">
              Análise avançada de corrosividade em metais usando inteligência artificial.
              Proteja seus ativos com tecnologia de ponta em detecção e prevenção.
            </p>
            
            {/* Social media */}
            <div className="flex gap-4">
              {social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="w-12 h-12 rounded-xl bg-card/50 backdrop-blur-sm border border-border hover:border-[hsl(var(--neon-cyan))] hover:bg-[hsl(var(--neon-cyan))]/10 transition-all duration-300 flex items-center justify-center group hover:scale-110 hover:shadow-lg"
                  aria-label={item.name}
                >
                  <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-[hsl(var(--neon-cyan))] transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h3 className="font-bold text-xl mb-6 text-gradient">Contacto</h3>
            <ul className="space-y-4">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-lg bg-card/50 border border-border flex items-center justify-center flex-shrink-0 group-hover:border-[hsl(var(--neon-cyan))] group-hover:bg-[hsl(var(--neon-cyan))]/10 transition-all duration-300">
                    <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-[hsl(var(--neon-cyan))] transition-colors" />
                  </div>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors pt-2">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-bold text-xl mb-6 text-gradient">Links Rápidos</h3>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "#home" },
                { name: "Sobre", href: "#sobre" },
                { name: "Serviço", href: "#servico" },
                { name: "Funcionalidades", href: "#funcionalidades" },
                { name: "Equipa", href: "#equipa" },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-muted-foreground hover:text-[hsl(var(--neon-cyan))] transition-all duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-[hsl(var(--neon-cyan))] group-hover:w-4 transition-all duration-300" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider with gradient */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border/50"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="w-32 h-0.5 bg-gradient-to-r from-[hsl(var(--neon-cyan))] to-[hsl(var(--neon-magenta))]"></div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground">
            © {currentYear} MetalCorr AI. Todos os direitos reservados.
          </p>
        </div>
        <p className="text-sm text-muted-foreground text-center mt-6 flex items-center justify-center gap-2">
          Inovação em <span className="text-[hsl(var(--neon-cyan))] animate-pulse">análise metalúrgica</span> com IA
        </p>
      </div>
    </footer>
  );
};

export default ContactSection;
