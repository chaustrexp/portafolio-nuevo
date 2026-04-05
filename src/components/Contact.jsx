import { Mail, MapPin, Send, Github, Linkedin, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contacto" className="py-32 bg-[#030712] relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[140px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left: Communication Details */}
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-[1px] bg-white/20 group-hover:w-14 transition-all duration-700"></div>
                <span className="text-[10px] font-black tracking-[0.4em] uppercase text-white/60">Línea de Conexión</span>
              </div>
              <h2 className="text-4xl lg:text-7xl font-light text-white tracking-tighter leading-[0.9]">
                Iniciemos una <br /> <span className="font-black italic text-glow">Conversación</span>
              </h2>
            </div>
            
            <p className="text-lg text-white/80 font-light leading-relaxed max-w-md">
              Disponible para colaborar en proyectos que requieran un enfoque estructural y una ejecución técnica impecable. <span className="text-white font-bold uppercase tracking-widest text-[9px] ml-2 px-4 py-1.5 bg-white/10 rounded-full border border-white/20">Buscando Etapa Productiva</span>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="glass-card p-8 rounded-[32px] group cursor-pointer hover:-translate-y-1 transition-all duration-500">
                <p className="text-[9px] font-black tracking-[0.3em] uppercase text-white/50 mb-4 text-glow">Email Directo</p>
                <div className="flex items-center gap-4 text-white">
                  <Mail size={18} className="text-white/70 group-hover:text-white transition-colors" />
                  <p className="font-bold text-sm tracking-tight">contacto@cristian.dev</p>
                </div>
              </div>
              
              <div className="glass-card p-8 rounded-[32px] group cursor-pointer hover:-translate-y-1 transition-all duration-500">
                <p className="text-[9px] font-black tracking-[0.3em] uppercase text-white/50 mb-4 text-glow">Ubicación</p>
                <div className="flex items-center gap-4 text-white">
                  <MapPin size={18} className="text-white/70 group-hover:text-white transition-colors" />
                  <p className="font-bold text-sm tracking-tight">Colombia · Remoto</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6 pt-6">
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white hover:text-graphite-950 hover:scale-110 transition-all duration-500">
                <Github size={18} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white hover:text-graphite-950 hover:scale-110 transition-all duration-500">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white hover:text-graphite-950 hover:scale-110 transition-all duration-500">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Right: Structural Form */}
          <div className="glass-card p-12 lg:p-16 rounded-[48px] relative overflow-hidden">
            {/* Top light effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-white/60 uppercase tracking-[0.3em] ml-2">Identificación</label>
                <input
                  type="text"
                  placeholder="SU NOMBRE COMPLETO"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/50 outline-none focus:border-white/40 focus:bg-white/10 transition-all duration-500 text-sm font-bold tracking-wider"
                />
              </div>
              
              <div className="space-y-3">
                <label className="text-[10px] font-black text-white/60 uppercase tracking-[0.3em] ml-2">Dirección de Enlace</label>
                <input
                  type="email"
                  placeholder="EMAIL@SITIOWEB.COM"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/50 outline-none focus:border-white/40 focus:bg-white/10 transition-all duration-500 text-sm font-bold tracking-wider"
                />
              </div>
              
              <div className="space-y-3">
                <label className="text-[10px] font-black text-white/60 uppercase tracking-[0.3em] ml-2">Especificaciones</label>
                <textarea
                  rows="4"
                  placeholder="DESCRIPCIÓN DE SU REQUERIMIENTO..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/50 outline-none focus:border-white/40 focus:bg-white/10 transition-all duration-500 text-sm font-bold tracking-wider resize-none"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="group relative w-full bg-white text-[#030712] font-black py-6 rounded-2xl text-[10px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-white/10"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Enviar Requerimiento <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
                </span>
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
