// Estadísticas del Hero
export const HERO_STATS = [
  { value: 56, prefix: '', suffix: '% E.A.', label: 'Rentabilidad promedio' },
  { value: 1,  prefix: '$', suffix: 'M',     label: 'Inversión mínima' },
  { value: 2,  prefix: '', suffix: '',        label: 'Tipos de inversión' },
  { value: 100, prefix: '', suffix: '%',      label: 'Digital y seguro' },
] as const;

// Pasos del proceso
export const STEPS = [
  {
    number: '01',
    title: 'Regístrate',
    description: 'Crea tu cuenta en minutos con tu cédula y datos básicos. Sin papeleos ni filas.',
  },
  {
    number: '02',
    title: 'Elige proyecto',
    description: 'Explora proyectos verificados con alta rentabilidad en Villavicencio y Colombia.',
  },
  {
    number: '03',
    title: 'Aporta capital',
    description: 'Invierte desde $1.000.000 en el proyecto que más te convenza. Seguro y transparente.',
  },
  {
    number: '04',
    title: 'Recibe ganancias',
    description: 'Recibe tu parte del arriendo mensual y la valorización al momento de vender.',
  },
] as const;

// Proyectos activos
export const PROJECTS = [
  {
    id: 1,
    badge: 'Activo',
    badgeVariant: 'green' as const,
    name: 'Torre Orinoquía',
    location: 'Villavicencio, Meta',
    progress: 67,
    minAmount: '$1.000.000',
    yield: '52% E.A.',
    type: 'Arriendo',
  },
  {
    id: 2,
    badge: 'Financiando',
    badgeVariant: 'yellow' as const,
    name: 'Reserva Llanos',
    location: 'Acacías, Meta',
    progress: 38,
    minAmount: '$2.000.000',
    yield: '56% E.A.',
    type: 'Valorización',
  },
  {
    id: 3,
    badge: 'Próximamente',
    badgeVariant: 'gray' as const,
    name: 'Portal del Sur',
    location: 'Villavicencio, Meta',
    progress: 12,
    minAmount: '$1.500.000',
    yield: '48% E.A.',
    type: 'Arriendo',
  },
] as const;

export type BadgeVariant = 'green' | 'yellow' | 'gray';
