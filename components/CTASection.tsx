'use client';

import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section className="bg-brand py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-black/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase mb-4"
        >
          Empieza hoy
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white tracking-wider leading-none mb-6"
        >
          Tu dinero<br />
          trabaja por ti
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-white/70 text-base sm:text-lg mb-10 max-w-xl mx-auto"
        >
          Únete a AS.Finca Raíz y comienza a construir tu patrimonio inmobiliario
          desde $1.000.000. 100% digital, 100% Colombia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-white hover:bg-pearl text-night font-bold px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 text-sm shadow-lg shadow-black/20"
          >
            Crear cuenta gratis
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 text-sm"
          >
            Ver proyectos
          </a>
        </motion.div>

        {/* Social proof */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-white/40 text-xs mt-8"
        >
          Sin costo de registro · Sin comisiones ocultas · Retiro flexible
        </motion.p>
      </div>
    </section>
  );
}
