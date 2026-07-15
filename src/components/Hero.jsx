import { Link } from 'react-router-dom'
import heroImage from '../assets/hero-ghost-in-a-veil.png'
import ghostVeilLogo from '../assets/logo-ghost-in-a-veil.svg'

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <img
        src={heroImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/*
        El archivo logo-ghost-in-a-veil.svg trae margen transparente propio
        arriba/abajo del trazo (viewBox 490x400, pero el dibujo real sólo
        ocupa ~490x290 dentro de eso). Este wrapper recorta ese margen para
        poder posicionar el trazo con precisión sobre el torso, sin que el
        padding invisible del archivo empuje todo hacia arriba y tape la cara.
      */}
      <div
        className="absolute overflow-hidden select-none"
        style={{
          top: '59%',
          left: '50%',
          width: 'min(46vw, 570px)',
          aspectRatio: '490 / 290.53',
          transform: 'translate(-50%, -50%) rotate(-10deg)',
        }}
      >
        <img
          src={ghostVeilLogo}
          alt="Ghost in the Veil"
          className="absolute w-full"
          style={{ top: '-15.11%', left: 0 }}
        />
      </div>

      <div className="absolute inset-x-0 bottom-14 z-10 flex justify-center px-6">
        <Link
          to="/coleccion"
          className="border border-bone/60 px-8 py-3 font-mono text-[11px] uppercase tracking-[0.3em] text-bone transition-colors duration-300 hover:bg-bone hover:text-ink"
        >
          Ver colección
        </Link>
      </div>
    </section>
  )
}
