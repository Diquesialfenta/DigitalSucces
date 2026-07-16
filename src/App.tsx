/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-blue-100 overflow-x-hidden flex flex-col p-8 md:p-12 lg:p-16">
      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col scale-[0.98] origin-top transform-gpu">
        {/* Minimal Header */}
        <motion.header 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-between items-center mb-24 w-full"
        >
          <div className="flex items-center gap-3">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F97b237f675654834b2bcc2fa870b974c%2Fadc4138aecd747f3a727db7537468437?format=webp&width=800&height=1200"
              alt="Logo de DigitalSucces"
              className="w-7 h-7 rounded-full object-cover"
            />
            <div className="text-[10px] font-bold tracking-[0.2em] text-slate-900">
              Digital<span className="text-blue-600">Succes</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-[9px] uppercase tracking-widest text-slate-400 font-medium">
            <a href="#solucion" onClick={(e) => { e.preventDefault(); document.getElementById('solucion')?.scrollIntoView({ behavior: 'smooth' })}} className="hover:text-slate-900 transition-colors">Solución</a>
            <a href="#proyectos" onClick={(e) => { e.preventDefault(); document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })}} className="hover:text-slate-900 transition-colors">Proyectos</a>
            <a href="#precios" onClick={(e) => { e.preventDefault(); document.getElementById('precios')?.scrollIntoView({ behavior: 'smooth' })}} className="hover:text-slate-900 transition-colors">Precios</a>
            <a href="#contacto" onClick={(e) => { e.preventDefault(); document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}} className="text-blue-600 hover:text-blue-700 transition-colors">Contacto</a>
          </nav>
        </motion.header>

        <main className="flex-1 flex flex-col gap-32 w-full">
          <Hero />
          <div id="solucion" className="flex flex-col items-center w-full">
            <ProblemSolution />
          </div>
          <div id="proyectos" className="flex flex-col items-center w-full">
            <Portfolio />
          </div>
          <div id="precios" className="flex flex-col items-center w-full">
            <Pricing />
          </div>
          <div id="contacto" className="flex flex-col items-center w-full">
            <Contact />
          </div>
        </main>
        
        <footer className="mt-32 pt-8 border-t border-slate-100 text-center pb-8 w-full">
          <p className="text-[9px] text-slate-300 leading-relaxed uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} DigitalSucces. Soluciones de automatización de alto impacto para emprendedores locales.
          </p>
        </footer>
      </div>
    </div>
  );
}
