import { motion } from 'motion/react';

export default function Pricing() {
  return (
    <section className="bg-white w-full flex flex-col items-center">
      <div className="max-w-4xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20 text-center flex flex-col items-center"
        >
          <span className="text-blue-500 text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] mb-4 block">Inversión</span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-slate-900 mb-6">Transparente, sin ataduras.</h2>
          <p className="text-xs md:text-sm text-slate-400 max-w-md leading-relaxed mx-auto">Soluciones de alto impacto diseñadas para escalar tu negocio en Perú, con un modelo de pago único.</p>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-8 items-start w-full">
          {/* Base Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="md:col-span-6 bg-slate-50 border border-slate-100 p-10 rounded-sm shadow-sm flex flex-col h-full group"
          >
            <h3 className="text-[11px] font-bold text-slate-900 uppercase tracking-widest mb-6">Página Web</h3>
            <div className="mb-8 border-b border-slate-200 pb-6 flex items-end justify-between">
              <span className="text-4xl font-light tracking-tighter text-slate-900">S/ 399</span>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase">Soles</span>
                <span className="text-[10px] text-slate-400 block italic">Pago único</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 mb-8 leading-relaxed">
              Tu sucursal digital 24/7. Diseño minimalista, rápido y optimizado para generar confianza en tus pacientes. 
              <strong> Sin mensualidades.</strong>
            </p>
            <ul className="text-[11px] text-slate-500 space-y-5 mb-12 flex-grow">
              <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 bg-slate-300 rounded-full shrink-0 group-hover:bg-blue-400 transition-colors"></span> Diseño a medida de alto impacto</li>
              <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 bg-slate-300 rounded-full shrink-0 group-hover:bg-blue-400 transition-colors"></span> Optimización móvil perfecta</li>
              <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 bg-slate-300 rounded-full shrink-0 group-hover:bg-blue-400 transition-colors"></span> Secciones de servicios y especialistas</li>
            </ul>
            <button 
              onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full bg-white border border-slate-200 text-slate-600 p-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-slate-100 hover:text-slate-900 transition-colors rounded-sm"
            >
              Consultar por Web
            </button>
          </motion.div>

          {/* Plus Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="md:col-span-6 bg-white border border-blue-200 p-10 rounded-sm relative flex flex-col h-full shadow-lg shadow-blue-900/5 group"
          >
            <div className="absolute -top-2.5 left-10 bg-blue-600 text-white text-[8px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest shadow-sm">Recomendado</div>
            
            <h3 className="text-[11px] font-bold text-blue-900 uppercase tracking-widest mb-6 mt-1">Automatización PLUS</h3>
            
            <div className="mb-8 border-b border-blue-100 pb-6 flex items-end justify-between">
              <span className="text-4xl font-bold tracking-tighter text-blue-600">+S/ 600</span>
              <div className="text-right">
                <span className="text-[10px] text-blue-400 block uppercase font-bold text-right leading-tight">Adicional<br/>al pago web</span>
              </div>
            </div>
            
            <p className="text-[11px] text-slate-500 mb-8 leading-relaxed">
              El complemento definitivo. Transforma tu web en una máquina de agendamiento y atención automática.
            </p>
            <ul className="text-[11px] text-slate-600 space-y-5 mb-12 flex-grow">
              <li className="flex items-start gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 bg-blue-400 rounded-full shrink-0"></div>
                <span><strong>Formulario inteligente</strong> integrado en tu página web.</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 bg-blue-400 rounded-full shrink-0"></div>
                <span>Sincronización con <strong>Google Sheets</strong> para gestionar pacientes.</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 bg-blue-400 rounded-full shrink-0"></div>
                <span>Agendamiento automático en <strong>Google Calendar</strong>.</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 bg-blue-400 rounded-full shrink-0"></div>
                <span><strong>Chatbot IA en WhatsApp</strong> que contacta y confirma reservas automáticamente.</span>
              </li>
            </ul>
            <button 
              onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full bg-blue-600 text-white p-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-slate-900 transition-colors rounded-sm"
            >
              Paquete Completo
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
