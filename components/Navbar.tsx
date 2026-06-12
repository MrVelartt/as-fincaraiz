'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// SVG con grilla de 9 puntos (3×3) alternando rojo y blanco
function LogoDots({ size = 28 }: { size?: number }) {
  const colors = ['#d40000', '#ffffff', '#d40000', '#ffffff', '#d40000', '#ffffff', '#d40000', '#ffffff', '#d40000'];
  const gap = size / 4;
  const r = size / 9;
  const positions = [0, 1, 2].flatMap((row) =>
    [0, 1, 2].map((col) => ({ cx: col * (r * 2 + gap) + r, cy: row * (r * 2 + gap) + r, i: row * 3 + col }))
  );
  const totalSize = 2 * r * 3 + gap * 2;

  return (
    <svg width={totalSize} height={totalSize} viewBox={`0 0 ${totalSize} ${totalSize}`} aria-hidden>
      {positions.map(({ cx, cy, i }) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={colors[i]} />
      ))}
    </svg>
  );
}

const NAV_LINKS = [
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#simulador', label: 'Simulador' },
  { href: '#nosotros', label: 'Nosotros' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-night/95 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <LogoDots size={32} />
          <span className="font-display text-2xl tracking-widest text-white leading-none">
            AS.<span className="text-brand">Finca Raíz</span>
          </span>
        </a>

        {/* Nav links — escritorio */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              className="text-sm text-white/70 hover:text-white transition-colors duration-200 tracking-wide"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* CTA button — escritorio */}
        <div className="hidden md:block">
          <a
            href="#simulador"
            className="inline-flex items-center gap-2 bg-brand hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Invertir ahora
          </a>
        </div>

        {/* Botón hamburguesa — móvil */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Abrir menú"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Menú móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-night border-t border-white/10"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {NAV_LINKS.map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="text-white/80 hover:text-white text-base tracking-wide py-1"
                >
                  {label}
                </a>
              ))}
              <a
                href="#simulador"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex justify-center bg-brand text-white text-sm font-semibold px-5 py-3 rounded-full"
              >
                Invertir ahora
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
