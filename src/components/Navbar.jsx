import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = ({ onOpenResume }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Sobre mí', href: '#sobre-mi' },
    { name: 'Skills', href: '#skills' },
    { name: 'Proyectos', href: '#proyectos' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav 
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl transition-all duration-700 ${
        scrolled 
          ? 'bg-[#111827]/60 backdrop-blur-xl border border-white/10 py-3 px-8 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)]' 
          : 'bg-transparent py-5 px-6'
      }`}
    >
      <div className="flex justify-between items-center">
        <a href="#inicio" className="text-lg font-black tracking-tighter text-white group">
          CRISTIAN<span className="text-white/60 group-hover:text-white transition-colors duration-500">CONTRERAS</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-white/80 hover:text-white text-[10px] font-bold uppercase tracking-[0.3em] transition-all duration-500 relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-white rounded-full transition-all duration-500 group-hover:w-full group-hover:shadow-[0_0_10px_white]"></span>
            </a>
          ))}
          <button
            onClick={onOpenResume}
            className="bg-white text-[#030712] text-[10px] uppercase tracking-[0.2em] font-black px-6 py-2.5 rounded-full hover:scale-105 hover:bg-opacity-90 active:scale-95 transition-all duration-500 shadow-xl shadow-white/10"
          >
            Curriculum
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white/70 hover:text-white transition-colors"
        >
          {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Menu - Modern Slide Down */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full mt-4 bg-graphite-900/90 backdrop-blur-2xl border border-white/5 rounded-3xl transition-all duration-500 ease-in-out overflow-hidden shadow-2xl ${
          isOpen ? 'max-h-[500px] opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-4'
        }`}
      >
        <div className="px-8 py-10 flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xl font-light text-white/80 hover:text-white hover:translate-x-4 transition-all duration-500"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-6 mt-4 border-t border-white/5">
            <button
              onClick={() => {
                onOpenResume();
                setIsOpen(false);
              }}
              className="block w-full text-center bg-white text-[#030712] font-black py-4 rounded-2xl text-[10px] uppercase tracking-[0.3em]"
            >
              Ver Currículum
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
