'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { HERO_STATS } from '@/lib/constants';

// Contador animado que va de 0 al valor objetivo
function AnimatedCounter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const totalFrames = 60;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (frame >= totalFrames) clearInterval(timer);
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [started, value]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' as const },
  }),
};

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row pt-16">
      {/* Lado izquierdo — fondo negro */}
      <div className="flex-1 bg-night flex items-center px-6 sm:px-10 lg:px-16 py-16 md:py-0">
        <div className="max-w-xl w-full">
          <motion.p
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-brand text-xs font-semibold tracking-[0.2em] uppercase mb-4"
          >
            Plataforma Inmobiliaria Colectiva · Colombia
          </motion.p>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-none tracking-wider text-white mb-6"
          >
            Invierte en<br />
            <span className="text-brand">Finca Raíz</span><br />
            desde $1M
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-white/60 text-base sm:text-lg leading-relaxed mb-8 max-w-md"
          >
            Únete a cientos de colombianos que invierten colectivamente en propiedades de alto rendimiento.
            Sin necesidad de comprar un inmueble completo.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-3"
          >
            <a
              href="#simulador"
              className="inline-flex items-center justify-center bg-brand hover:bg-red-700 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 text-sm"
            >
              Empezar ahora
            </a>
            <a
              href="#proyectos"
              className="inline-flex items-center justify-center border border-white/30 hover:border-white/60 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 text-sm"
            >
              Ver proyectos
            </a>
          </motion.div>
        </div>
      </div>

      {/* Lado derecho — fondo gris claro */}
      <div className="w-full md:w-2/5 bg-pearl flex items-center px-6 sm:px-10 lg:px-12 py-16 md:py-0">
        <div className="w-full grid grid-cols-2 gap-4 sm:gap-6">
          {HERO_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              custom={i + 4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm"
            >
              <p className="font-display text-3xl sm:text-4xl lg:text-5xl text-night leading-none mb-1">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="text-night/50 text-xs sm:text-sm font-medium leading-tight mt-1">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
