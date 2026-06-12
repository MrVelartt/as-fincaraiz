'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Formato de pesos colombianos
function formatCOP(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  onChange,
  displayValue,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  displayValue: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div>
      <div className="flex justify-between items-baseline mb-3">
        <label className="text-white/60 text-sm font-medium">{label}</label>
        <span className="font-display text-2xl text-white tracking-wide">{displayValue}</span>
      </div>
      <div className="relative">
        {/* Track de fondo coloreado dinámicamente */}
        <div
          className="absolute top-1/2 -translate-y-1/2 h-1 rounded-full bg-brand pointer-events-none z-10"
          style={{ width: `${pct}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full relative z-20"
          style={{
            background: `linear-gradient(to right, #d40000 ${pct}%, rgba(255,255,255,0.1) ${pct}%)`,
          }}
        />
      </div>
      <div className="flex justify-between text-white/30 text-xs mt-1.5">
        <span>{min === 1000000 ? '$1M' : `${min}%`}</span>
        <span>{max === 50000000 ? '$50M' : `${max}%`}</span>
      </div>
    </div>
  );
}

function ResultCard({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className={`rounded-xl p-4 sm:p-5 ${
        highlight
          ? 'bg-brand border border-brand/50 col-span-full sm:col-span-1'
          : 'bg-white/5 border border-white/10'
      }`}
    >
      <p className={`text-xs font-medium mb-1 ${highlight ? 'text-white/70' : 'text-white/40'}`}>
        {label}
      </p>
      <AnimatePresence mode="wait">
        <motion.p
          key={value}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className={`font-display text-2xl sm:text-3xl tracking-wide ${highlight ? 'text-white' : 'text-white'}`}
        >
          {value}
        </motion.p>
      </AnimatePresence>
    </motion.div>
  );
}

export default function Simulator() {
  const [monto, setMonto] = useState(5000000);
  const [pct, setPct] = useState(15);

  // Cálculos de rentabilidad
  const arriendoMensual = 650_000 * (pct / 100);
  const valorizacion3años = 40_000_000 * (pct / 100);
  const utilidadTotal = arriendoMensual * 36 + valorizacion3años;

  return (
    <section id="simulador" className="bg-night py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-brand text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Herramienta gratuita
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white tracking-wider">
            Simulador de rentabilidad
          </h2>
          <p className="text-white/50 text-base sm:text-lg mt-4 max-w-md mx-auto">
            Mueve los sliders y descubre cuánto podrías ganar con tu inversión.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
          className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Panel de controles */}
            <div className="flex flex-col gap-8">
              <SliderField
                label="Monto a invertir"
                value={monto}
                min={1_000_000}
                max={50_000_000}
                step={500_000}
                onChange={setMonto}
                displayValue={formatCOP(monto)}
              />
              <SliderField
                label="Participación en el proyecto"
                value={pct}
                min={1}
                max={100}
                step={1}
                onChange={setPct}
                displayValue={`${pct}%`}
              />

              {/* Nota aclaratoria */}
              <p className="text-white/30 text-xs leading-relaxed border-t border-white/10 pt-4">
                * Proyección estimada basada en rendimientos históricos. No constituye garantía de retorno.
                Las inversiones conllevan riesgo de pérdida de capital.
              </p>
            </div>

            {/* Panel de resultados */}
            <div className="flex flex-col justify-center">
              <p className="text-white/40 text-xs font-semibold tracking-[0.15em] uppercase mb-4">
                Proyección a 3 años
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <ResultCard
                  label="Arriendo mensual"
                  value={formatCOP(arriendoMensual)}
                />
                <ResultCard
                  label="Valorización en 3 años"
                  value={formatCOP(valorizacion3años)}
                />
                <ResultCard
                  label="Utilidad total estimada"
                  value={formatCOP(utilidadTotal)}
                  highlight
                />
              </div>

              {/* CTA */}
              <a
                href="#"
                className="mt-6 inline-flex items-center justify-center gap-2 bg-brand hover:bg-red-700 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 text-sm"
              >
                Quiero esta rentabilidad
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
