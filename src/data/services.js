// ═══════════════════════════════════════════════════════════════
//  SERVICIOS Y PRECIOS
//  Para agregar un servicio, copia un bloque { ... } completo dentro
//  de la lista "services" que corresponda y cambia sus textos.
//
//  Campos de cada servicio:
//   - icon:        icono de https://lucide.dev/icons (importarlo arriba)
//   - title:       nombre del servicio
//   - description: descripción corta
//   - prices:      lista de precios [{ amount: 'S/ 70', unit: 'por sesión' }]
//                  Para mostrar un precio de lanzamiento, agrega oldAmount con el
//                  precio regular (se muestra tachado):
//                  { amount: 'S/ 40', oldAmount: 'S/ 50', unit: 'por sesión' }
//   - extra:       (opcional) línea adicional, por ejemplo un paquete
//   - extras:      (opcional) varias líneas adicionales con precio, por ejemplo
//                  [{ label: 'Paquete de 4 sesiones', amount: 'S/ 160', oldAmount: 'S/ 220' }]
//   - whatsappMessage: mensaje que se escribe al pulsar "Consultar"
// ═══════════════════════════════════════════════════════════════

import {
  Users,
  Smile,
  Brain,
  ClipboardList,
  HeartHandshake,
  Presentation,
  Star,
  FileText,
  PenTool,
  MonitorSmartphone,
} from 'lucide-react'

// ─── SERVICIOS PARA FAMILIAS Y ADOLESCENTES ────────────────────
export const familyServices = {
  eyebrow: 'Servicios para',
  title: 'Familias y adolescentes',
  subtitle: 'Acompañamos el desarrollo y bienestar en cada etapa.',
  services: [
    {
      icon: Users,
      title: 'Orientación psicoeducativa para padres y familias',
      description:
        'Espacio de orientación sobre conducta, emociones, hábitos y acompañamiento en casa.',
      prices: [{ amount: 'S/ 40', oldAmount: 'S/ 50', unit: 'por sesión (45 min)' }],
      whatsappMessage:
        'Hola Fátima, me interesa la Orientación psicoeducativa para padres y familias. ¿Me brindas más información?',
    },
    {
      icon: Smile,
      title: 'Talleres focalizados para adolescentes',
      description:
        'Bienestar emocional, autoestima, habilidades sociales, hábitos y proyecto de vida.',
      prices: [{ amount: 'S/ 30', oldAmount: 'S/ 40', unit: 'por taller grupal (60 min)' }],
      extras: [
        { label: 'Programa grupal de 4 sesiones (1 mes)', amount: 'S/ 110', oldAmount: 'S/ 140' },
        { label: 'Programa grupal de 8 sesiones (1-2 meses)', amount: 'S/ 200', oldAmount: 'S/ 260' },
      ],
      whatsappMessage:
        'Hola Fátima, me interesan los Talleres focalizados para adolescentes. ¿Me brindas más información?',
    },
    {
      icon: Brain,
      title: 'Talleres de estimulación cognitiva',
      description: 'Atención, memoria, organización y funciones ejecutivas.',
      prices: [{ amount: 'S/ 45', oldAmount: 'S/ 60', unit: 'por taller individual (45-50 min)' }],
      whatsappMessage:
        'Hola Fátima, me interesan los Talleres de estimulación cognitiva. ¿Me brindas más información?',
    },
    {
      icon: ClipboardList,
      title: 'Programa de hábitos y acompañamiento personal',
      description: 'Rutinas, motivación, seguimiento y herramientas prácticas.',
      prices: [{ amount: 'S/ 160', oldAmount: 'S/ 220', unit: 'programa individual de 4 sesiones (1 mes)' }],
      extras: [
        { label: 'Programa individual de 8 sesiones (1-2 meses)', amount: 'S/ 320', oldAmount: 'S/ 420' },
      ],
      whatsappMessage:
        'Hola Fátima, me interesa el Programa de hábitos y acompañamiento personal. ¿Me brindas más información?',
    },
  ],
}

// ─── SERVICIOS PARA COLEGIOS, DOCENTES Y MATERIALES ────────────
export const schoolServices = {
  eyebrow: 'Servicios para',
  title: 'Colegios, docentes y materiales',
  subtitle: 'Servicios psicoeducativos para colegios y docentes, en modalidad virtual o presencial.',
  services: [
    {
      icon: HeartHandshake,
      title: 'Charla para padres',
      description: 'Temas de crianza, emociones, límites, hábitos y bienestar.',
      prices: [{ amount: 'S/ 150', oldAmount: 'S/ 200', unit: 'por charla (60 min)' }],
      whatsappMessage:
        'Hola Fátima, escribo de una institución educativa. Nos interesa una Charla para padres. ¿Nos brindas más información?',
    },
    {
      icon: Presentation,
      title: 'Capacitación para docentes',
      description: 'TEA, TDAH, inclusión, manejo conductual y estrategias en aula.',
      prices: [
        { amount: 'S/ 220', unit: 'virtual' },
        { amount: 'S/ 300', unit: 'presencial' },
      ],
      whatsappMessage:
        'Hola Fátima, escribo de una institución educativa. Nos interesa una Capacitación para docentes. ¿Nos brindas más información?',
    },
    {
      icon: Star,
      title: 'Programas o talleres para estudiantes',
      description: 'Convivencia, prevención, emociones, atención y habilidades sociales.',
      prices: [{ amount: 'S/ 200', unit: 'por grupo' }],
      whatsappMessage:
        'Hola Fátima, escribo de una institución educativa. Nos interesan los Programas o talleres para estudiantes. ¿Nos brindas más información?',
    },
    {
      icon: FileText,
      title: 'Elaboración de materiales y recursos psicoeducativos',
      description: 'Fichas, boletines, cartillas, dinámicas y recursos digitales.',
      prices: [{ amount: 'S/ 10 a S/ 45', unit: '' }],
      whatsappMessage:
        'Hola Fátima, me interesa la Elaboración de materiales y recursos psicoeducativos. ¿Me brindas más información?',
    },
  ],
  includesTitle: 'Incluye',
  includes: [
    { icon: FileText, label: 'Material de apoyo' },
    { icon: PenTool, label: 'Diseño personalizado' },
    { icon: MonitorSmartphone, label: 'Modalidad virtual o presencial' },
  ],
  cta: 'Solicitar propuesta para mi institución',
  ctaMessage:
    'Hola Fátima, escribo de una institución educativa y quisiera solicitar una propuesta de charla, capacitación o taller.',
}

// Lista usada en el selector del formulario de contacto.
export const serviceOptions = [
  ...familyServices.services.map((s) => s.title),
  ...schoolServices.services.map((s) => s.title),
  'Otro / aún no lo sé',
]
