import look01 from '../assets/coleccion/look-01.png'
import look02 from '../assets/coleccion/look-02.png'
import look03 from '../assets/coleccion/look-03.png'
import look04 from '../assets/coleccion/look-04.png'
import look05 from '../assets/coleccion/look-05.png'
import look06 from '../assets/coleccion/look-06.png'
import look07 from '../assets/coleccion/look-07.png'
import look08 from '../assets/coleccion/look-08.png'
import look09 from '../assets/coleccion/look-09.png'
import look10 from '../assets/coleccion/look-10.png'
import look11 from '../assets/coleccion/look-11.png'
import look12 from '../assets/coleccion/look-12.png'
import look13 from '../assets/coleccion/look-13.png'
import look14 from '../assets/coleccion/look-14.png'
import look15 from '../assets/coleccion/look-15.png'
import look16 from '../assets/coleccion/look-16.png'
import look17 from '../assets/coleccion/look-17.png'
import look18 from '../assets/coleccion/look-18.png'

import modelo01 from '../assets/coleccion/modelo-01.png'
import modelo02 from '../assets/coleccion/modelo-02.png'
import modelo03 from '../assets/coleccion/modelo-03.png'
import modelo04 from '../assets/coleccion/modelo-04.png'
import modelo05 from '../assets/coleccion/modelo-05.png'
import modelo06 from '../assets/coleccion/modelo-06.png'
import modelo07 from '../assets/coleccion/modelo-07.png'
import modelo08 from '../assets/coleccion/modelo-08.png'

const PRICE = '$444'

// Foto de modelo por etapa — se usa en el hover-swap de las celdas de producto.
const MODELO_POR_ETAPA = {
  Vulnerabilidad: modelo01,
  'Máscara social': modelo02,
  Sensualidad: modelo03,
  Rebeldía: modelo04,
  Espiritualidad: modelo05,
  'Niña interior': modelo06,
  Duelo: modelo07,
  'Atisbo de paz': modelo08,
}

// Detalle de fit/material genérico por tipo de prenda — placeholder corto,
// se puede reemplazar por el texto final por pieza más adelante.
const DETALLE_POR_PIEZA = {
  Vestido: 'Vestido de silueta fluida, con caída larga hasta el piso.',
  Top: 'Top ajustado al cuerpo, con terminación en cuello alto.',
  Botas: 'Bota de cuero con caña alta y taco medio.',
  Cartera: 'Cartera estructurada con correa regulable.',
  Pantalón: 'Pantalón de tiro alto y caída recta.',
  Short: 'Short de cintura alta con cierre lateral oculto.',
  Sombrero: 'Sombrero de ala asimétrica, estructura rígida.',
  Velo: 'Velo de tul liviano, largo hasta la cintura.',
  Pollera: 'Pollera con volados superpuestos, largo midi.',
  Stilettos: 'Stiletto de taco fino y punta afilada.',
}

// Fuente única de datos de las piezas — la usan tanto el grid de <Coleccion />
// como <ProductoDetalle />. Orden fijo (mezclado una única vez, no se recalcula).
export const PIEZAS = [
  { id: 'look-18', imagen: look18, pieza: 'Vestido', etapa: 'Vulnerabilidad', precio: PRICE },
  { id: 'look-05', imagen: look05, pieza: 'Botas', etapa: 'Niña interior', precio: PRICE },
  { id: 'look-02', imagen: look02, pieza: 'Vestido', etapa: 'Atisbo de paz', precio: PRICE },
  { id: 'look-10', imagen: look10, pieza: 'Cartera', etapa: 'Rebeldía', precio: PRICE },
  { id: 'look-04', imagen: look04, pieza: 'Vestido', etapa: 'Duelo', precio: PRICE },
  { id: 'look-11', imagen: look11, pieza: 'Botas', etapa: 'Rebeldía', precio: PRICE },
  { id: 'look-14', imagen: look14, pieza: 'Botas', etapa: 'Sensualidad', precio: PRICE },
  { id: 'look-12', imagen: look12, pieza: 'Short', etapa: 'Rebeldía', precio: PRICE },
  { id: 'look-03', imagen: look03, pieza: 'Sombrero', etapa: 'Duelo', precio: PRICE },
  { id: 'look-13', imagen: look13, pieza: 'Top', etapa: 'Rebeldía', precio: PRICE },
  { id: 'look-16', imagen: look16, pieza: 'Pantalón', etapa: 'Máscara social', precio: PRICE },
  { id: 'look-15', imagen: look15, pieza: 'Vestido', etapa: 'Sensualidad', precio: PRICE },
  { id: 'look-01', imagen: look01, pieza: 'Velo', etapa: 'Atisbo de paz', precio: PRICE },
  { id: 'look-08', imagen: look08, pieza: 'Stilettos', etapa: 'Espiritualidad', precio: PRICE },
  { id: 'look-17', imagen: look17, pieza: 'Top', etapa: 'Máscara social', precio: PRICE },
  { id: 'look-06', imagen: look06, pieza: 'Cartera', etapa: 'Niña interior', precio: PRICE },
  { id: 'look-07', imagen: look07, pieza: 'Pollera', etapa: 'Niña interior', precio: PRICE },
  { id: 'look-09', imagen: look09, pieza: 'Vestido', etapa: 'Espiritualidad', precio: PRICE },
].map((p) => ({
  ...p,
  nombre: `${p.pieza} — ${p.etapa}`,
  detalle: DETALLE_POR_PIEZA[p.pieza],
  modelo: MODELO_POR_ETAPA[p.etapa],
}))
