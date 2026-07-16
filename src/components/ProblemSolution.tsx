import { motion } from 'motion/react';

const BEFORE_IMG = "https://cdn.builder.io/api/v1/image/assets%2F97b237f675654834b2bcc2fa870b974c%2F20751b88e3454403843d7c62a00f27cf?format=webp&width=800&height=1200";
const AFTER_IMG = "https://cdn.builder.io/api/v1/image/assets%2F97b237f675654834b2bcc2fa870b974c%2F89f17721322b489a864a15b2446cebec?format=webp&width=800&height=1200";

export default function ProblemSolution() {
  return (
    <section className="bg-white w-full flex flex-col items-center">
      <div className="max-w-5xl w-full flex flex-col items-center">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-24 max-w-2xl"
        >
          <span className="text-slate-400 text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 block">La Transformación</span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-slate-900 leading-[1.2]">
            De la invisibilidad al <span className="text-blue-600 relative inline-block">
              alto impacto
              <span className="absolute bottom-1 left-0 w-full h-px bg-blue-600 opacity-30"></span>
            </span>.
          </h2>
        </motion.div>

        {/* Before */}
        <div className="grid md:grid-cols-12 gap-12 items-center mb-32 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1 md:col-span-5"
          >
            <span className="text-red-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-4 block">El Problema</span>
            <h3 className="text-3xl md:text-4xl font-light tracking-tighter text-slate-900 leading-[1.2] mb-10">¿Pierdes clientes por no estar a la altura?</h3>
            <ul className="space-y-8 text-slate-400">
              <li className="flex items-start gap-5">
                <span className="text-slate-300 font-bold text-sm mt-0.5">01</span>
                <div>
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Poca presencia digital</p>
                  <p className="text-sm leading-relaxed">Tu competencia se lleva a los clientes que buscan en internet y no te encuentran.</p>
                </div>
              </li>
              <li className="flex items-start gap-5">
                <span className="text-slate-300 font-bold text-sm mt-0.5">02</span>
                <div>
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Baja confianza</p>
                  <p className="text-sm leading-relaxed">Frustración por no tener a la mano los servicios, costos o especialistas de tu clínica.</p>
                </div>
              </li>
              <li className="flex items-start gap-5">
                <span className="text-slate-300 font-bold text-sm mt-0.5">03</span>
                <div>
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Bajas reseñas</p>
                  <p className="text-sm leading-relaxed">Dificultad para destacar cuando te buscan en Google.</p>
                </div>
              </li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 md:col-span-7"
          >
            <img src={BEFORE_IMG} alt="Negocio sin presencia digital" className="w-full h-auto object-cover" />
          </motion.div>
        </div>

        {/* After */}
        <div className="grid md:grid-cols-12 gap-12 items-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7"
          >
            <img src={AFTER_IMG} alt="Negocio con presencia digital optimizada" className="w-full h-auto object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5"
          >
             <span className="text-blue-500 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-4 block">La Solución</span>
            <h3 className="text-3xl md:text-4xl font-light tracking-tighter text-slate-900 leading-[1.2] mb-10">Un ecosistema que trabaja por ti.</h3>
             <ul className="space-y-8 text-slate-400">
              <li className="flex items-start gap-5">
                <span className="text-blue-600 font-bold text-sm mt-0.5">01</span>
                <div>
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Diseño impecable</p>
                  <p className="text-sm leading-relaxed">Una web que transmite autoridad, mostrando tus servicios y especialistas de forma accesible.</p>
                </div>
              </li>
              <li className="flex items-start gap-5">
                <span className="text-blue-600 font-bold text-sm mt-0.5">02</span>
                <div>
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Reservas automáticas</p>
                  <p className="text-sm leading-relaxed">Los pacientes agendan fácilmente sin que tengas que intervenir manualmente.</p>
                </div>
              </li>
              <li className="flex items-start gap-5">
                <span className="text-blue-600 font-bold text-sm mt-0.5">03</span>
                <div>
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Confianza local</p>
                  <p className="text-sm leading-relaxed">Mayor visibilidad local y una imagen profesional que invita a dejar buenas reseñas.</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
