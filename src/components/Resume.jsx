import React from 'react';
import { X, Mail, Phone, MapPin, Linkedin, Github, Download, Award, BookOpen, Briefcase, Zap, Globe, Star, Code2 } from 'lucide-react';
import profileImg from '../img/foto de perfil mientras.jpg';

const Resume = ({ onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="resume-print-container fixed inset-0 z-[100] bg-[#030712] overflow-y-auto animate-in fade-in duration-500 print:absolute print:h-auto print:overflow-visible print:bg-white">
      
      {/* Dynamic Background (Hidden on Print) */}
      <div className="fixed inset-0 -z-10 overflow-hidden print:hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] animate-pulse"></div>
      </div>

      {/* Modern Fixed Header (Hidden on Print) */}
      <div className="sticky top-0 z-[110] bg-[#030712]/80 backdrop-blur-2xl border-b border-white/5 px-6 py-4 flex justify-between items-center print:hidden shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
            <Award size={20} />
          </div>
          <div className="hidden sm:block">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Documento Oficial</p>
            <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest leading-none">Hoja de Vida · 2024</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={handlePrint}
            className="flex items-center gap-3 px-8 py-3 bg-white text-[#030712] font-black text-[10px] uppercase tracking-[0.2em] rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            <Download size={14} />
            Descargar PDF
          </button>
          <button
            onClick={onClose}
            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all"
          >
            <X size={24} />
          </button>
        </div>
      </div>

      {/* Main A4 Simulation Container */}
      <div className="min-h-full py-20 flex justify-center print:p-0 print:py-0">
        
        {/* The "Paper" */}
        <div className="w-[210mm] min-h-[297mm] bg-white shadow-[0_40px_100px_rgba(0,0,0,0.5)] flex flex-col print:shadow-none print:w-full print:min-h-0">
          
          {/* Header Section (Branded) */}
          <div className="p-20 bg-slate-50 border-b border-slate-100 grid grid-cols-12 items-center gap-10">
            <div className="col-span-8 space-y-6">
              <div>
                <h1 className="text-6xl font-black text-slate-900 tracking-tighter leading-none mb-4">
                  CRISTIAN <br />
                  <span className="font-light italic text-slate-400">CONTRERAS</span>
                </h1>
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-slate-900 text-white text-[9px] font-black uppercase tracking-[0.3em] rounded-md">
                  ADSO DEVELOPER
                </div>
              </div>
              
              <div className="flex flex-wrap gap-x-8 gap-y-3 pt-4 border-t border-slate-200/60">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  <Mail size={12} className="text-slate-300" /> cristianchaustre90@gmail.com
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  <Phone size={12} className="text-slate-300" /> +57 3229615724
                </div>
              </div>
            </div>

            <div className="col-span-4 flex justify-end">
               <div className="w-44 h-44 rounded-3xl border-4 border-white shadow-2xl overflow-hidden grayscale contrast-125">
                 <img src={profileImg} alt="Profile" className="w-full h-full object-cover" />
               </div>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-12">
            
            {/* Sidebar Column */}
            <aside className="col-span-4 bg-slate-50 border-r border-slate-100 p-12 space-y-16">
              
              {/* Contact Full */}
              <section className="space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 border-b border-slate-200 pb-3">Localización</h3>
                <div className="flex items-start gap-3">
                  <MapPin size={14} className="text-slate-400 mt-0.5" />
                  <p className="text-xs text-slate-600 leading-relaxed font-medium capitalize">Colombia, N.S. <br /> Cúcuta · Remoto</p>
                </div>
              </section>

              {/* Languages */}
              <section className="space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 border-b border-slate-200 pb-3">Idiomas</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-bold text-slate-700 uppercase mb-1">Español</p>
                    <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest italic">Nativo</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-700 uppercase mb-1">Inglés</p>
                    <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest italic">B1 · Técnico</p>
                  </div>
                </div>
              </section>

              {/* Skills Sidebar */}
              <section className="space-y-8">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 border-b border-slate-200 pb-3">Tecnologías</h3>
                <div className="flex flex-wrap gap-2">
                  {['React.js', 'Next.js', 'Tailwind', 'Node.js', 'MySQL', 'PostgreSQL', 'MongoDB', 'Git', 'PHP', 'Antigravity IDE', 'Stitch AI'].map(s => (
                    <span key={s} className="px-3 py-1.5 bg-white border border-slate-200 rounded-md text-[9px] font-black text-slate-600 uppercase shadow-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </section>

              {/* Digital Identity */}
              <section className="space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 border-b border-slate-200 pb-3">Redes</h3>
                <div className="space-y-4">
                  <a href="https://www.linkedin.com/in/cristian-contreras-9a4999343" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                    <Linkedin size={14} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
                    <span className="text-[10px] font-bold text-slate-600 group-hover:text-slate-900">/in/cristian-contreras</span>
                  </a>
                  <a href="https://github.com/chaustrexp" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                    <Github size={14} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
                    <span className="text-[10px] font-bold text-slate-600 group-hover:text-slate-900">/chaustrexp</span>
                  </a>
                </div>
              </section>

            </aside>

            {/* Main Column */}
            <main className="col-span-8 p-16 space-y-20">
              
              {/* Profile */}
              <section className="space-y-6">
                <div className="flex items-center gap-4">
                   <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-900">Perfil Profesional</h2>
                   <div className="flex-1 h-[1px] bg-slate-100"></div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  Aprendiz <span className="font-bold text-slate-900 underline decoration-slate-200 uppercase tracking-tighter">ADSO en el SENA</span>. Especializado en arquitecturas de software y análisis de datos. Enfocado en optimizar procesos complejos mediante soluciones digitales escalables y de alto rendimiento técnico. Atributos: Autodidacta, determinista y orientado a resultados.
                </p>
              </section>

              {/* Education */}
              <section className="space-y-10">
                <div className="flex items-center gap-4">
                   <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-900">Educación</h2>
                   <div className="flex-1 h-[1px] bg-slate-100"></div>
                </div>
                
                <div className="relative pl-8 border-l-2 border-slate-100 space-y-12">
                  <div className="relative">
                    <div className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-4 border-white shadow-lg"></div>
                    <div className="flex justify-between items-start mb-2">
                       <h4 className="text-lg font-bold text-slate-900 leading-tight">Tecnólogo en Análisis y <br /> Desarrollo de Software</h4>
                       <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded">2023 — 2024</span>
                    </div>
                    <p className="text-[10px] font-black tracking-widest text-slate-300 uppercase mb-4 italic">SENA · Cúcuta, N.S.</p>
                    <p className="text-xs text-slate-500 font-normal leading-relaxed">
                      Desarrollo de competencias en metodologías ágiles (SCRUM), bases de datos robustas y lógica de programación avanzada orientada a la industria 4.0.
                    </p>
                  </div>
                </div>
              </section>

              {/* Projects */}
              <section className="space-y-10">
                <div className="flex items-center gap-4">
                   <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-900">Proyectos Seleccionados</h2>
                   <div className="flex-1 h-[1px] bg-slate-100"></div>
                </div>

                <div className="grid grid-cols-2 gap-6 pb-10">
                  {[
                    { 
                      name: 'HighMed Dashboard', 
                      desc: 'Ecosistema de gestión médica con análisis de datos en tiempo real.',
                      url: 'https://highmed.vercel.app/dashboard'
                    },
                    { 
                      name: 'Sistema Panadería', 
                      desc: 'Solución POS integral para control de inventarios y ventas.',
                      url: 'https://sistema-panaderia.vercel.app/'
                    },
                    { 
                      name: 'Banco Express', 
                      desc: 'Plataforma financiera con arquitectura de transacciones segura.',
                      url: 'https://banco-express.vercel.app/'
                    },
                    { 
                      name: 'Gestión Fármaco', 
                      desc: 'Sistema de control farmacéutico con autenticación avanzada.',
                      url: 'https://gestion-farmaco-xtsf.vercel.app/auth'
                    },
                    { 
                      name: 'Portafolio Moderno', 
                      desc: 'Arquitectura de presentación web con enfoque arquitectónico.',
                      url: 'https://portafolio-nu-seven-82.vercel.app/'
                    }
                  ].map((p, idx) => (
                    <a 
                      key={p.name} 
                      href={p.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`p-6 bg-slate-50 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-300 transition-all group ${idx === 4 ? 'col-span-2' : ''}`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="text-xs font-bold text-slate-900 uppercase tracking-tight group-hover:text-black">{p.name}</h5>
                        <Star size={10} className="text-slate-200 group-hover:text-slate-900 transition-colors" />
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed font-medium group-hover:text-slate-700">{p.desc}</p>
                    </a>
                  ))}
                </div>
              </section>

            </main>
          </div>
          
          {/* Footer Branding */}
          <div className="mt-auto border-t border-slate-100 p-8 flex justify-between items-center text-[8px] font-black text-slate-300 uppercase tracking-[0.5em]">
             <span>Documento Digital Permanente</span>
             <span>C.CONTRERAS · SENA 2024</span>
             <Star size={10} />
          </div>

        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @media print {
          @page {
            size: A4;
            margin: 0 !important;
          }
          html, body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 210mm !important;
            height: 297mm !important;
            overflow: hidden !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body * { visibility: hidden; }
          .resume-print-container, .resume-print-container * { visibility: visible !important; }
          .resume-print-container { 
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 210mm !important;
            height: 297mm !important;
            overflow: hidden !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          /* Enforce exactly 1 page */
          .min-h-full { height: 100% !important; padding: 0 !important; overflow: hidden !important; }
          .w-\\[210mm\\] { 
            width: 210mm !important; 
            height: 297mm !important; 
            max-height: 297mm !important;
            margin: 0 !important; 
            box-shadow: none !important;
            border: none !important;
            overflow: hidden !important;
            page-break-inside: avoid !important;
            page-break-after: avoid !important;
          }
          aside { height: 100% !important; overflow: hidden !important; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          
          /* Force shadow and background preservation for specific elements if browser strips them */
          .bg-slate-50 { background-color: #f8fafc !important; }
          .bg-slate-900 { background-color: #0f172a !important; }
          .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25) !important; }
        }
      ` }} />
    </div>
  );
};

export default Resume;
