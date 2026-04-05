import React from 'react';
import { Github, Linkedin, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#030712] border-t border-white/5 py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-16">

          <div className="flex flex-col items-center md:items-start gap-4">
            <a href="#inicio" className="text-xl font-black tracking-tighter text-white group">
              CRISTIAN<span className="text-white/60 group-hover:text-white transition-all duration-500">CONTRERAS</span>
            </a>
            <p className="text-[10px] font-black tracking-[0.4em] uppercase text-white/50">
              Aprendiz ANALISIS Y DESARROLLO DE SOFTWARE
            </p>
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/chaustrexp"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white hover:text-graphite-950 hover:scale-110 transition-all duration-500 shadow-xl"
                aria-label="GitHub"
              >
                <Github size={18} strokeWidth={1.5} />
              </a>
              <a
                href="https://www.linkedin.com/in/cristian-contreras-9a4999343"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white hover:text-graphite-950 hover:scale-110 transition-all duration-500 shadow-xl"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} strokeWidth={1.5} />
              </a>
              <a
                href="https://wa.me/qr/Z3ZM26CNMCFOC1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white hover:text-graphite-950 hover:scale-110 transition-all duration-500 shadow-xl"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-white/50 text-[9px] tracking-[0.4em] uppercase font-black">
              &copy; {new Date().getFullYear()} — TODOS LOS DERECHOS RESERVADOS
            </p>
          </div>

        </div>

        {/* Modern architectural line indicator */}
        <div className="mt-24 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      </div>
    </footer>
  );
};

export default Footer;
