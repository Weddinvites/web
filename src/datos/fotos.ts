// Fotos de los demos (sets 1 y 2 ya subidos a Blob; no se descargan nuevas). Las usa la versión editorial.
import type { Idioma } from '../i18n'

const BLOB = 'https://qcuhmlba5pjpmmzq.public.blob.vercel-storage.com/demos'

export interface Foto { src: string; ancho: number; alto: number; alt: Record<Idioma, string>; pie: Record<Idioma, string> }

export const FOTOS = {
  salida: {
    src: `${BLOB}/boda-2/recepcion.jpg`, ancho: 2000, alto: 1333,
    alt: { es: 'Los novios salen de la capilla entre confeti y sus invitados', en: 'The couple leaves the chapel through confetti and their guests' },
    pie: { es: 'La salida de los novios, en la invitación de muestra Monograma.', en: 'The couple’s exit, from the Monograma sample invitation.' }
  },
  mesa: {
    src: `${BLOB}/clasica/recepcion.jpg`, ancho: 2000, alto: 1334,
    alt: { es: 'Mesa de recepción montada con flores amarillas y servilletas azules', en: 'Reception table set with yellow flowers and blue napkins' },
    pie: { es: 'Cada mesa la piensa alguien. Muestra de la plantilla Clásica.', en: 'Someone plans every table. From the Clásica sample.' }
  },
  manos: {
    src: `${BLOB}/boda-2/cancion.jpg`, ancho: 2000, alto: 1333,
    alt: { es: 'Las manos de los novios, con el ramo de flores blancas', en: 'The couple’s hands with a bouquet of white flowers' },
    pie: { es: 'Muestra de la plantilla Monograma.', en: 'From the Monograma sample.' }
  },
  altar: {
    src: `${BLOB}/boda-2/ceremonia.jpg`, ancho: 2000, alto: 1301,
    alt: { es: 'Pasillo blanco hacia un arco de flores al aire libre', en: 'White aisle leading to an outdoor flower arch' },
    pie: { es: 'Ceremonia al aire libre, en la invitación de muestra Monograma.', en: 'An outdoor ceremony, from the Monograma sample invitation.' }
  },
  baile: {
    src: `${BLOB}/clasica/collage3.jpg`, ancho: 1325, alto: 2000,
    alt: { es: 'Primer baile de los novios en un salón iluminado', en: 'The couple’s first dance in a lit ballroom' },
    pie: { es: 'Primer baile. Muestra de la plantilla Clásica.', en: 'First dance. From the Clásica sample.' }
  },
  velo: {
    src: `${BLOB}/clasica/portada.jpg`, ancho: 1420, alto: 2000,
    alt: { es: 'Los novios abrazados bajo el velo en un campo de trigo', en: 'The couple embracing under the veil in a wheat field' },
    pie: { es: 'Portada de la invitación de muestra Clásica.', en: 'Cover of the Clásica sample invitation.' }
  },
  burbujas: {
    src: `${BLOB}/boda-2/cuenta_regresiva.jpg`, ancho: 2000, alto: 1337,
    alt: { es: 'Los novios salen de la iglesia entre burbujas y sus invitados', en: 'The couple leaves the church through bubbles and their guests' },
    pie: { es: 'Salida de la iglesia, en la invitación de muestra Monograma.', en: 'Leaving the church, from the Monograma sample invitation.' }
  },
  anillos: {
    src: `${BLOB}/clasica/collage2.jpg`, ancho: 2000, alto: 1335,
    alt: { es: 'Los anillos sobre un cojín de flores blancas', en: 'The rings on a white flower cushion' },
    pie: { es: 'Muestra de la plantilla Clásica.', en: 'From the Clásica sample.' }
  }
} satisfies Record<string, Foto>
