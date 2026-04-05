import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import profileImg from '../img/foto de perfil mientras.jpg';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden bg-[#030712]">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-white/10 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">

          {/* Left: Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left order-2 lg:order-1">
            <div className="flex items-center gap-4 mb-8 group">
              <div className="w-12 h-[1px] bg-white/40 group-hover:w-16 group-hover:bg-white transition-all duration-700"></div>
              <span className="text-[10px] font-black tracking-[0.5em] uppercase text-white/70 group-hover:text-white transition-colors duration-500">
                APRENDIZ ANALISIS Y DESARROLLO DE SOFTWARE
              </span>
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-light text-white leading-[0.9] tracking-tighter mb-10">
              <span className="font-black block text-glow">CRISTIAN</span>
              <span className="opacity-60 italic font-thin">CONTRERAS</span>
            </h1>

            <p className="text-lg text-white/80 leading-relaxed mb-12 max-w-lg font-light">
              Transformando flujos de datos complejos en <span className="text-white font-medium border-b border-white/20">arquitecturas de software</span> intuitivas y escalables. Enfocado en la eficiencia técnica y el diseño de alto impacto.
            </p>

            <div className="flex flex-wrap items-center gap-6 w-full sm:w-auto">
              <a
                href="#proyectos"
                className="w-full sm:w-auto group relative px-10 py-5 bg-white text-[#030712] font-black text-[11px] uppercase tracking-[0.2em] rounded-2xl hover:rounded-3xl hover:scale-105 active:scale-95 transition-all duration-500 shadow-2xl shadow-white/10"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Ver Proyectos
                  <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
                </span>
              </a>

              <a
                href="#contacto"
                className="w-full sm:w-auto px-10 py-5 border border-white/10 text-white/70 font-bold text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-white/5 hover:text-white hover:border-white/30 transition-all duration-500 text-center"
              >
                Contactar
              </a>
            </div>
          </div>

          {/* Right: Modern Image Frame */}
          <div className="w-full lg:w-5/12 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full aspect-square max-w-[450px]">
              {/* Animated rings around image */}
              <div className="absolute -inset-8 border border-white/5 rounded-full animate-[spin_20s_linear_infinite] -z-10"></div>
              <div className="absolute -inset-16 border border-white/5 rounded-full animate-[spin_35s_linear_infinite_reverse] -z-10"></div>

              {/* Main image container */}
              <div className="w-full h-full overflow-hidden rounded-[40px] border border-white/10 shadow-2xl transition-all duration-1000 rotate-3 hover:rotate-0 hover:scale-105 group">
                <div className="absolute inset-0 bg-graphite-950/20 group-hover:bg-transparent transition-all duration-700 z-10"></div>
                <img
                  src={profileImg}
                  alt="Cristian Contreras"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100 transition-all duration-1000"
                />
              </div>

              {/* Status Badge */}
              <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-3xl shadow-2xl">
                <div className="flex flex-col gap-1 items-end">
                  <span className="text-[9px] font-black tracking-[0.3em] text-white/60 uppercase text-right">Status</span>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse shadow-[0_0_10px_white]"></div>
                    <span className="text-xs font-black text-white tracking-widest uppercase">Etapa Productiva</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
