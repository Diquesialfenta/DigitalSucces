import { motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { Mail, MapPin, ArrowRight } from 'lucide-react';

type ContactForm = {
  name: string;
  phone: string;
  business: string;
  service: string;
};

const cleanValue = (value: string) => value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();

export default function Contact() {
  const [form, setForm] = useState<ContactForm>({ name: '', phone: '', business: '', service: 'Solo Página Web (S/ 399)' });

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = [
      'Hola, quiero solicitar información sobre sus servicios.',
      '',
      `Nombre: ${cleanValue(form.name) || 'No indicado'}`,
      `WhatsApp: ${cleanValue(form.phone) || 'No indicado'}`,
      `Negocio o clínica: ${cleanValue(form.business) || 'No indicado'}`,
      `Servicio de interés: ${cleanValue(form.service)}`,
    ].join('\n');

    window.open(`https://wa.me/51914315249?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="bg-white w-full flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl w-full flex flex-col items-center text-center"
      >
        <span className="text-blue-500 text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] mb-4 block">Contacto</span>
        <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-slate-900 mb-12">¿Listo para dar el <span className="text-blue-600">salto digital</span>?</h2>
        
        <div className="bg-slate-50/50 border border-slate-100 p-12 rounded-sm w-full text-left relative overflow-hidden group hover:border-blue-100 transition-colors duration-500">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-100 via-blue-500 to-blue-100 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="NOMBRE COMPLETO"
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
                className="bg-white border border-slate-200 p-4 text-[10px] tracking-[0.2em] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all uppercase w-full rounded-sm placeholder:text-slate-300"
              />
              <input
                type="tel"
                placeholder="WHATSAPP (+51)"
                value={form.phone}
                onChange={(event) => updateField('phone', event.target.value)}
                className="bg-white border border-slate-200 p-4 text-[10px] tracking-[0.2em] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all uppercase w-full rounded-sm placeholder:text-slate-300"
              />
            </div>
            <input
              type="text"
              placeholder="NEGOCIO / CLÍNICA"
              value={form.business}
              onChange={(event) => updateField('business', event.target.value)}
              className="bg-white border border-slate-200 p-4 text-[10px] tracking-[0.2em] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all uppercase w-full rounded-sm placeholder:text-slate-300"
            />
            <div className="relative">
              <select value={form.service} onChange={(event) => updateField('service', event.target.value)} className="bg-white border border-slate-200 p-4 text-[10px] tracking-[0.2em] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all uppercase w-full appearance-none rounded-sm text-slate-600 font-medium cursor-pointer">
                <option value="web" className="uppercase">Solo Página Web (S/ 399)</option>
                <option value="plus" className="uppercase">Página Web + Automatización PLUS (+ S/ 600)</option>
                <option value="duda" className="uppercase">Tengo dudas, quiero asesoría</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-2 h-2 border-b-2 border-r-2 border-slate-400 transform rotate-45"></div>
              </div>
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group bg-slate-900 text-white p-5 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-blue-600 transition-all mt-4 rounded-sm flex justify-center items-center gap-4"
            >
              <span>Enviar solicitud</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </form>
        </div>
        
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-12 text-[10px] text-slate-400 font-medium tracking-widest uppercase">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <span>digitalsuccesdevice@gmail.com</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <span>Arequipa, Perú</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
