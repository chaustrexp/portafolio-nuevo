import React from 'react';
import { Layout, Server, Database, Wrench } from 'lucide-react';

const Skills = () => {
  const categories = [
    {
      title: "Frontend",
      icon: <Layout size={18} />,
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"]
    },
    {
      title: "Backend",
      icon: <Server size={18} />,
      skills: ["Node.js", "PHP", "Express", "Laravel"]
    },
    {
      title: "Base de Datos",
      icon: <Database size={18} />,
      skills: ["MySQL", "PostgreSQL", "MongoDB"]
    },
    {
      title: "Herramientas",
      icon: <Wrench size={18} />,
      skills: ["Git", "GitHub", "Figma", "VS Code", "Stitch AI", "Antigravity Code Editor"]
    }
  ];

  return (
    <section id="skills" className="py-32 bg-[#030712] relative overflow-hidden">
      {/* Dynamic Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[160px] -z-10 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-28">
          <div className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-black tracking-[0.5em] uppercase text-white/70 mb-8 text-glow">
            Stack Tecnológico
          </div>
          <h2 className="text-4xl lg:text-7xl font-light text-white tracking-tighter leading-[0.9]">
            Instrumentación <br /> & <span className="font-black italic text-glow">Capacidades</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="glass-card p-12 rounded-[40px] hover:scale-[1.03] transition-all duration-700 group relative overflow-hidden"
            >
              {/* Subtle top light effect */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

              <div className="flex flex-col gap-10">
                <div className="flex items-center justify-between">
                  <div className="p-4 bg-white/5 rounded-2xl text-white/40 group-hover:text-white group-hover:bg-white/10 transition-all duration-500 shadow-xl">
                    {cat.icon}
                  </div>
                  <span className="text-[10px] font-black text-white/30 group-hover:text-white/50 tabular-nums">0{idx + 1}</span>
                </div>

                <div>
                  <h3 className="text-xs font-black tracking-[0.3em] uppercase text-white/80 mb-8 pb-4 border-b border-white/5 group-hover:border-white/20 transition-all duration-500">
                    {cat.title}
                  </h3>
                  
                  <div className="flex flex-col gap-5">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center gap-4 group/skill cursor-default"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover/skill:bg-white transition-all duration-500 group-hover/skill:shadow-[0_0_8px_white]"></div>
                        <span className="text-sm font-light text-white/70 group-hover/skill:text-white transition-all duration-300 tracking-wide">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
