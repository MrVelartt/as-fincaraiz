'use client';

import { motion } from 'framer-motion';
import { STEPS } from '@/lib/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' as const },
  }),
};

export default function HowItWorks() {
  return (
    <section className="bg-night py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-brand text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Proceso simple
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white tracking-wider">
            Cómo funciona
          </h2>
          <p className="text-white/50 text-base sm:text-lg mt-4 max-w-md mx-auto">
            En 4 pasos ya estás generando rentabilidad inmobiliaria desde donde estés.
          </p>
        </motion.div>

        {/* Grid de pasos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Línea conectora — solo escritorio */}
          <div className="hidden lg:block absolute top-10 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-px bg-white/10 z-0" />

          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              custom={i}
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              viewport={{ once: true }}
              className="relative z-10 bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-brand/40 transition-colors duration-300 group"
            >
              {/* Número grande */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-5xl sm:text-6xl text-brand leading-none">
                  {step.number}
                </span>
                {/* Flecha entre pasos */}
                {i < STEPS.length - 1 && (
                  <span className="lg:hidden text-white/20 text-2xl">→</span>
                )}
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-white tracking-wider mb-2 group-hover:text-brand transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {step.description}
              </p>

              {/* Indicador de progreso en la parte inferior */}
              <div className="mt-4 h-0.5 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-brand"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: i * 0.15 + 0.3, ease: 'easeOut' }}
                  viewport={{ once: true }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
