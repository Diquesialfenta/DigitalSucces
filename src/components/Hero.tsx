import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center w-full">
      <div className="max-w-3xl flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <span className="text-blue-500 text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 block">
            Exclusivo para negocios en Perú
          </span>
          <h1 className="text-5xl md:text-6xl font-light tracking-tighter text-slate-900 leading-[1.1] mb-8">
            Elevamos la presencia digital de tu <br />
            <span className="text-blue-600 font-normal underline underline-offset-8 decoration-1">negocio local</span>.
          </h1>
          <p className="text-sm text-slate-400 max-w-md leading-relaxed mb-10">
            Diseño web minimalista y automatizaciones inteligentes para clínicas y emprendedores peruanos que buscan destacar, generar confianza y optimizar su tiempo.
          </p>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-slate-900 text-white p-4 px-8 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-blue-600 transition-colors rounded-sm"
          >
            Descubre cómo
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
