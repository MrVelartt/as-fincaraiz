'use client';

import { motion } from 'framer-motion';
import { PROJECTS, type BadgeVariant } from '@/lib/constants';

const BADGE_STYLES: Record<BadgeVariant, string> = {
  green:  'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  yellow: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  gray:   'bg-white/10 text-white/50 border-white/20',
};

function ProjectCard({ project, index }: { project: typeof PROJECTS[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
      viewport={{ once: true }}
      className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-brand/40 transition-all duration-300 group hover:-translate-y-1"
    >
      {/* Imagen / placeholder con gradiente */}
      <div className="h-40 bg-gradient-to-br from-night via-zinc-900 to-zinc-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,0,0,0.15),transparent_60%)]" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${BADGE_STYLES[project.badgeVariant]}`}>
            {project.badge}
          </span>
          <span className="text-white/40 text-xs font-medium">{project.type}</span>
        </div>
      </div>

      <div className="p-5">
        {/* Nombre y ubicación */}
        <h3 className="font-display text-2xl text-white tracking-wider leading-tight group-hover:text-brand transition-colors duration-300">
          {project.name}
        </h3>
        <p className="text-white/40 text-xs mt-1 flex items-center gap-1">
          <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {project.location}
        </p>

        {/* Barra de progreso */}
        <div className="mt-4">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-white/40">Financiación</span>
            <span className="text-white font-semibold">{project.progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-brand rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: `${project.progress}%` }}
              transition={{ duration: 1, delay: index * 0.15 + 0.3, ease: 'easeOut' }}
              viewport={{ once: true }}
            />
          </div>
        </div>

        {/* Monto mínimo y rentabilidad */}
        <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
          <div>
            <p className="text-white/40 text-xs mb-0.5">Mínimo</p>
            <p className="text-white font-semibold text-sm">{project.minAmount}</p>
          </div>
          <div>
            <p className="text-white/40 text-xs mb-0.5">Rentabilidad</p>
            <p className="text-brand font-bold text-sm">{project.yield}</p>
          </div>
        </div>

        {/* Botón de acción */}
        <a
          href="#simulador"
          className="mt-4 block text-center bg-brand/10 hover:bg-brand text-brand hover:text-white text-xs font-semibold px-4 py-2.5 rounded-full border border-brand/30 hover:border-brand transition-all duration-200"
        >
          Simular inversión
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="proyectos" className="bg-[#0d0d0d] py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4"
        >
          <div>
            <p className="text-brand text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              Portafolio
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white tracking-wider">
              Proyectos activos
            </h2>
          </div>
          <p className="text-white/40 text-sm max-w-xs sm:text-right">
            Todos los proyectos son verificados y auditados antes de publicarse.
          </p>
        </motion.div>

        {/* Grid de proyectos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
