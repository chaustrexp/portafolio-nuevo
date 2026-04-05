import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "HighMed Dashboard",
      category: "Sistema de Salud",
      description: "Ecosistema avanzado de gestión médica con análisis de flujos de pacientes y dashboard de control estratégico.",
      image: "/highmed_dashboard_mockup_1775362938104.png",
      tech: ["React.js", "Node.js", "Tailwind"],
      demoLink: "https://highmed.vercel.app/dashboard",
      githubLink: "#",
      featured: true
    },
    {
      title: "Sistema Panadería",
      category: "Gestión POS",
      description: "Plataforma integral para el control de inventarios, ventas y administración de puntos de venta para panaderías.",
      image: "/bakery_pos_mockup_1775362950242.png",
      tech: ["React", "Express", "PostgreSQL"],
      demoLink: "https://sistema-panaderia.vercel.app/",
      githubLink: "#",
      featured: false
    },
    {
      title: "Banco Express",
      category: "Fintech",
      description: "Simulador financiero seguro con arquitectura de transacciones en tiempo real y gestión de perfiles bancarios.",
      image: "/banking_app_mockup_1775363095320.png",
      tech: ["Next.js", "Clerk", "Prisma"],
      demoLink: "https://banco-express.vercel.app/",
      githubLink: "#",
      featured: false
    },
    {
      title: "Gestión Fármaco",
      category: "Inventario Técnico",
      description: "Sistema robusto de control farmacéutico con autenticación de grado industrial y gestión de inventario crítico.",
      image: "/pharma_inventory_mockup_1775363112072.png",
      tech: ["Node.js", "JWT", "MySQL"],
      demoLink: "https://gestion-farmaco-xtsf.vercel.app/auth",
      githubLink: "#",
      featured: false
    },
    {
      title: "Portafolio Moderno",
      category: "UI/UX Design",
      description: "Arquitectura de presentación personal con enfoque en minimalismo arquitectónico y performance extrema.",
      image: "/portfolio_modern_mockup_1775363126206.png",
      tech: ["React", "Framer Motion"],
      demoLink: "https://portafolio-nu-seven-82.vercel.app/",
      githubLink: "#",
      featured: false
    }
  ];

  return (
    <section id="proyectos" className="py-32 bg-[#030712] relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-28 gap-8">
          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-[1px] bg-white/20 group-hover:w-14 transition-all duration-700"></div>
              <span className="text-[10px] font-black tracking-[0.4em] uppercase text-white/60">Galería de Soluciones</span>
            </div>
            <h2 className="text-4xl lg:text-7xl font-light text-white tracking-tighter leading-[0.9]">
              Proyectos <br /> <span className="font-black italic text-glow">Seleccionados</span>
            </h2>
          </div>
          <p className="text-white/70 text-[10px] font-bold uppercase tracking-[0.3em] max-w-xs leading-loose text-right">
            Una muestra de implementaciones técnicas enfocadas en la usabilidad y la eficiencia estructural.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`group glass-card rounded-[48px] overflow-hidden transition-all duration-700 hover:scale-[1.01] hover:shadow-[0_30px_100px_rgba(0,0,0,0.8)] ${
                project.featured ? 'md:col-span-2' : ''
              }`}
            >
              <div className={`flex flex-col ${project.featured ? 'lg:flex-row' : ''}`}>
                
                {/* Image Section */}
                <div className={`relative overflow-hidden ${project.featured ? 'lg:w-[55%] aspect-video lg:aspect-auto' : 'aspect-[16/11]'}`}>
                  <div className="absolute inset-0 bg-graphite-950/20 group-hover:bg-transparent z-20 transition-all duration-700"></div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-1000"
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-8 left-8 z-30 bg-graphite-950/80 backdrop-blur-md border border-white/10 px-6 py-3 rounded-2xl">
                    <span className="text-[9px] font-black tracking-[0.3em] uppercase text-white">{project.category}</span>
                  </div>

                  {/* Hover Links Overlay */}
                  <div className="absolute inset-0 z-30 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100">
                    <a href={project.githubLink} className="p-5 bg-white text-graphite-950 rounded-2xl hover:scale-110 transition-transform shadow-2xl">
                      <Github size={20} />
                    </a>
                    <a href={project.demoLink} className="p-5 bg-white text-graphite-950 rounded-2xl hover:scale-110 transition-transform shadow-2xl">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                {/* Content Section */}
                <div className={`p-12 lg:p-16 flex flex-col justify-between ${project.featured ? 'lg:w-[45%]' : 'flex-1'}`}>
                  <div>
                    <div className="flex flex-wrap gap-2 mb-10">
                      {project.tech.map((t) => (
                        <span key={t} className="px-4 py-1.5 bg-white/10 border border-white/10 rounded-full text-[11px] font-black uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-3xl lg:text-4xl font-black text-white mb-6 tracking-tight leading-tight">{project.title}</h3>
                    <p className="text-white/80 font-light leading-relaxed mb-10 text-lg">
                      {project.description}
                    </p>
                  </div>

                  <a href={project.demoLink} className="inline-flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/60 group-hover:text-white transition-all duration-500">
                    Ver Estudio de Caso <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
