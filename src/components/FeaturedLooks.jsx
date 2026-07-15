import { Link } from 'react-router-dom'
import { PIEZAS } from '../data/piezas'
import ProductImage from './ProductImage'

const LOOK_IDS = ['look-08', 'look-12', 'look-15', 'look-06', 'look-01']

const LOOKS = LOOK_IDS.map((id) => PIEZAS.find((p) => p.id === id))

export default function FeaturedLooks() {
  return (
    <section className="w-full bg-white">
      <div className="flex overflow-x-auto snap-x snap-mandatory md:overflow-visible md:snap-none">
        {LOOKS.map((look) => {
          const n = look.id.replace('look-', '')
          return (
            <Link
              key={look.id}
              to={`/coleccion/${look.id}`}
              className="group flex w-[70vw] flex-none snap-start flex-col sm:w-[45vw] md:w-full md:flex-1"
            >
              <div className="border border-fog/50 bg-paper p-4 md:p-6">
                <ProductImage
                  look={look.imagen}
                  modelo={look.modelo}
                  alt={`Look ${n} — Ghost in the Veil`}
                />
              </div>
              <div className="flex flex-col gap-0.5 px-4 py-4">
                <span className="font-mono text-xs tracking-[0.15em] text-ink">{n}</span>
                <span className="font-mono text-[10px] tracking-[0.1em] text-fog">
                  Ghost in the Veil
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
