import { ArrowRight, Code, Terminal, Cpu, Globe } from 'lucide-react';

const About = () => {
  return (
    <section id="sobre-mi" className="py-32 bg-[#030712] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          {/* Left: Narrative Content */}
          <div className="space-y-10 order-2 lg:order-1">
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-[1px] bg-white/20 group-hover:w-14 group-hover:bg-white transition-all duration-700"></div>
              <span className="text-[10px] font-black tracking-[0.4em] uppercase text-white/60 group-hover:text-white transition-colors">Perfil Profesional</span>
            </div>
            
            <h2 className="text-4xl lg:text-7xl font-light text-white leading-[0.9] tracking-tighter">
              Pasión por la <span className="font-black italic text-glow">Arquitectura</span> <br /> de Sistemas
            </h2>
            
            <div className="space-y-6 text-white/70 font-light leading-relaxed text-lg max-w-xl">
              <p>
                Soy aprendiz del <span className="text-white font-bold">SENA (ADSO)</span> con un enfoque autodidacta y determinista. Mi objetivo es simplificar la complejidad tecnológica a través de soluciones de software robustas.
              </p>
              <p>
                Me especializo en el desarrollo full-stack, siempre buscando el equilibrio perfecto entre la eficiencia del backend y la elegancia del frontend.
              </p>
            </div>

            <div className="pt-6">
              <a href="#contacto" className="inline-flex items-center gap-4 text-white font-bold text-[10px] uppercase tracking-[0.3em] group">
                <span className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-graphite-950 transition-all duration-500">
                  <ArrowRight size={16} />
                </span>
                Hablemos de su proyecto
              </a>
            </div>
          </div>

          {/* Right: Modern Achievement Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 order-1 lg:order-2">
            <div className="glass-card p-10 rounded-[32px] space-y-6 hover:-translate-y-2 transition-all duration-500 group">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-graphite-950 transition-all duration-500">
                <Code size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">Desarrollo ADSO</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed">Análisis y Desarrollo de Software orientado a objetos y estándares de industria.</p>
              </div>
            </div>

            <div className="glass-card p-10 rounded-[32px] space-y-6 lg:translate-y-12 hover:lg:translate-y-10 transition-all duration-500 group">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-graphite-950 transition-all duration-500">
                <Terminal size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">Data Analyst</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed">Capacidad para transformar datos en información accionable y visualizaciones claras.</p>
              </div>
            </div>
            
            <div className="glass-card p-10 rounded-[32px] space-y-6 hover:-translate-y-2 transition-all duration-500 group">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-graphite-950 transition-all duration-500">
                <Cpu size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">Arquitectura</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed">Enfoque estructurado en la creación de servicios y micro-servicios escalables.</p>
              </div>
            </div>

            <div className="glass-card p-10 rounded-[32px] space-y-6 lg:translate-y-12 hover:lg:translate-y-10 transition-all duration-500 group">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-graphite-950 transition-all duration-500">
                <Globe size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">Ecosistema Cloud</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed">Despliegue y gestión de aplicaciones en entornos modernos y distribuidos.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
