'use client';

import { motion } from 'framer-motion';

// Mismo componente de logo que el Navbar (para consistencia)
function LogoDots({ size = 24 }: { size?: number }) {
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

const FOOTER_LINKS = [
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Simulador', href: '#simulador' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Términos', href: '#' },
  { label: 'Privacidad', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/[0.06] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8"
        >
          {/* Logo y descripción */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2.5">
              <LogoDots size={28} />
              <span className="font-display text-xl tracking-widest text-white leading-none">
                AS.<span className="text-brand">Finca Raíz</span>
              </span>
            </div>
            <p className="text-white/30 text-xs max-w-xs text-center md:text-left leading-relaxed">
              Plataforma de inversión colectiva inmobiliaria.<br />
              Democratizando el acceso a la finca raíz en Colombia.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2">
            {FOOTER_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-white/30 hover:text-white/70 text-xs transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </nav>
        </motion.div>

        {/* Separador */}
        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} ASFincaraiz.com · Villavicencio, Colombia
          </p>
          <p className="text-white/10 text-xs">
            Vigilado SFC · NIT 900.XXX.XXX-X
          </p>
        </div>
      </div>
    </footer>
  );
}
