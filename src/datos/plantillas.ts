// Plantillas con demo publicado (demo-<clave>.weddinvites.com). Las capturas están en public/capturas/<clave>.webp.
export interface Plantilla { clave: string; nombre: string; tipo: 'boda' | 'bautizo'; nota: { es: string; en: string }; descripcion: { es: string; en: string } }

export const PLANTILLAS: Plantilla[] = [
  { clave: 'floral', nombre: 'Floral', tipo: 'boda', nota: { es: 'Fresca y serena', en: 'Fresh and serene' }, descripcion: { es: 'Azul empolvado, ramos en acuarela y un carrusel de fotos en la portada.', en: 'Powder blue, watercolor bouquets and a photo carousel on the cover.' } },
  { clave: 'monograma', nombre: 'Monograma', tipo: 'boda', nota: { es: 'Clásica y elegante', en: 'Classic and elegant' }, descripcion: { es: 'Las iniciales de los novios como protagonistas, en un estilo sobrio y editorial.', en: "The couple's initials take center stage in a refined, editorial style." } },
  { clave: 'acuarela', nombre: 'Acuarela', tipo: 'boda', nota: { es: 'Romántica y suave', en: 'Romantic and soft' }, descripcion: { es: 'Manchas de acuarela, tonos crema y caligrafía para una boda romántica.', en: 'Watercolor washes, cream tones and calligraphy for a romantic wedding.' } },
  { clave: 'parallax', nombre: 'Parallax', tipo: 'boda', nota: { es: 'Luminosa, con movimiento', en: 'Bright, with motion' }, descripcion: { es: 'Fotos a pantalla completa que se mueven al deslizar, sobre un fondo floral.', en: 'Full-screen photos that move as you scroll, over a floral background.' } },
  { clave: 'clasica', nombre: 'Clásica', tipo: 'boda', nota: { es: 'Atemporal', en: 'Timeless' }, descripcion: { es: 'Un sobre que se abre, música y todas las secciones de una gran boda.', en: 'An opening envelope, music and every section of a big wedding.' } },
  { clave: 'bautizo', nombre: 'Bautizo', tipo: 'bautizo', nota: { es: 'Para bautizos', en: 'For baptisms' }, descripcion: { es: 'Tierna y luminosa, con eucalipto y espacio para padres y padrinos.', en: 'Sweet and bright, with eucalyptus and room for parents and godparents.' } }
]

export const demoUrl = (clave: string) => `https://demo-${clave}.weddinvites.com`
