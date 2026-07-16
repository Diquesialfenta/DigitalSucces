import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    name: 'Razor Barber',
    category: 'Barbería',
    url: 'https://razorbarber-kohl.vercel.app/',
  },
  {
    name: 'Nara Beauty Studio',
    category: 'Salón de Belleza',
    url: 'https://nara-beauty-studio.vercel.app/',
  },
  {
    name: 'Prisma Odontología',
    category: 'Clínica Dental',
    url: 'https://prisma-odontolog-a.vercel.app/',
  },
  {
    name: 'EcoDerma',
    category: 'Centro Dermatológico',
    url: 'https://ecoderma.vercel.app/',
  }
];

export default function Portfolio() {
  return (
    <section className="bg-white w-full flex flex-col items-center">
      <div className="max-w-5xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="text-slate-400 text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] mb-4 block">Nuestro Trabajo</span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tighter text-slate-900 leading-[1.2]">
            Proyectos que inspiran <span className="text-blue-600">confianza</span>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 w-full">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="group bg-slate-50 border border-slate-100 p-8 rounded-sm hover:border-blue-200 transition-colors duration-300 flex items-center justify-between"
            >
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{project.category}</p>
                <h3 className="text-xl font-light text-slate-900 group-hover:text-blue-600 transition-colors">{project.name}</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 transition-colors">
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
