// Idiomas del sitio: español sin prefijo (/planes) e inglés con /en (/en/plans).
export type Idioma = 'es' | 'en'
export type Pagina = 'inicio' | 'agencias' | 'novios' | 'plantillas' | 'planes' | 'caracteristicas' | 'contacto' | 'privacidad'

const RUTAS: Record<Pagina, Record<Idioma, string>> = {
  inicio: { es: '/', en: '/en' },
  agencias: { es: '/agencias', en: '/en/agencies' },
  novios: { es: '/novios', en: '/en/couples' },
  plantillas: { es: '/plantillas', en: '/en/templates' },
  planes: { es: '/planes', en: '/en/plans' },
  caracteristicas: { es: '/caracteristicas', en: '/en/features' },
  contacto: { es: '/contacto', en: '/en/contact' },
  privacidad: { es: '/aviso-de-privacidad', en: '/en/privacy' }
}

export const ruta = (pagina: Pagina, idioma: Idioma) => RUTAS[pagina][idioma]
export const CAL_URL = import.meta.env.PUBLIC_CAL_URL || 'https://cal.com/weddinvites-xgzygn'
export const CORREO = 'contacto@weddinvites.com'
/** Alta con pago en línea (admin). Los enlaces llevan data-registro para sumarles los UTM de la visita. */
export const REGISTRO_URL = `${(import.meta.env.PUBLIC_ADMIN_URL || 'https://admin.weddinvites.com').replace(/\/$/, '')}/registro`
export const registro = (plan: 'invitacion' | 'invitacion_agente' | 'agencia_silver' | 'agencia', plantilla?: string) =>
  `${REGISTRO_URL}?plan=${plan}${plantilla ? `&plantilla=${encodeURIComponent(plantilla)}` : ''}`

export const comun = {
  es: {
    nav: { agencias: 'Para agencias', novios: 'Para novios', plantillas: 'Plantillas', planes: 'Planes', caracteristicas: 'Características', contacto: 'Contacto' },
    ctaPrueba: 'Empezar 14 días gratis',
    ctaInvitacion: 'Quiero mi invitación',
    demo: 'Agendar una demo',
    menu: 'Menú',
    cerrar: 'Cerrar menú',
    otroIdioma: 'English',
    lema: 'Invitaciones digitales con asistente IA, hechas en Cancún, México.',
    privacidad: 'Aviso de privacidad',
    verDemo: 'Ver demo',
    usar: 'Usar esta plantilla',
    anterior: 'Plantilla anterior',
    siguiente: 'Plantilla siguiente',
    ver: (n: string) => `Ver ${n}`,
    enCelular: (n: string) => `Plantilla ${n} en un celular`
  },
  en: {
    nav: { agencias: 'For planners', novios: 'For couples', plantillas: 'Templates', planes: 'Pricing', caracteristicas: 'Features', contacto: 'Contact' },
    ctaPrueba: 'Start 14 days free',
    ctaInvitacion: 'Get my invitation',
    demo: 'Book a demo',
    menu: 'Menu',
    cerrar: 'Close menu',
    otroIdioma: 'Español',
    lema: 'Digital invitations with an AI assistant, made in Cancún, Mexico.',
    privacidad: 'Privacy notice',
    verDemo: 'View demo',
    usar: 'Use this template',
    anterior: 'Previous template',
    siguiente: 'Next template',
    ver: (n: string) => `Show ${n}`,
    enCelular: (n: string) => `${n} template on a phone`
  }
}
