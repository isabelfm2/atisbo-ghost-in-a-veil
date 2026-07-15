import { Link } from 'react-router-dom'
import ghostVeilLogo2 from '../assets/logo-ghost-in-a-veil-2.svg'
import { PIEZAS } from '../data/piezas'
import ProductImage from '../components/ProductImage'

export default function Coleccion() {
  return (
    <div className="bg-white px-6 pb-24 md:px-[30px]">
      <div className="flex flex-col items-start pb-16 pt-32 text-left md:pb-20 md:pt-40">
        <img
          src={ghostVeilLogo2}
          alt="Ghost in a Veil"
          className="h-auto w-full max-w-[380px] sm:max-w-[460px] md:max-w-[560px]"
          style={{ filter: 'invert(1)' }}
        />
        <p className="mt-5 font-mono text-xs uppercase tracking-[0.25em] text-fog">
          Nueva colección — 15/07
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
        {PIEZAS.map((pieza) => (
          <Link key={pieza.id} to={`/coleccion/${pieza.id}`} className="group flex flex-col">
            <div className="border border-fog/50 bg-paper p-4 md:p-6">
              <ProductImage look={pieza.imagen} modelo={pieza.modelo} alt={pieza.nombre} />
            </div>
            <div className="flex flex-col gap-0.5 px-1 pt-4">
              <span className="font-mono text-xs tracking-[0.1em] text-ink">
                {pieza.nombre}
              </span>
              <span className="font-mono text-xs tracking-[0.1em] text-fog">
                {pieza.precio}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
