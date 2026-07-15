import { useParams, Link } from 'react-router-dom'
import { PIEZAS } from '../data/piezas'
import { STAGE_DESCRIPTIONS } from '../constants'

export default function ProductoDetalle() {
  const { id } = useParams()
  const pieza = PIEZAS.find((p) => p.id === id)

  if (!pieza) {
    return (
      <div className="flex flex-col items-start gap-4 bg-white px-6 pb-24 pt-32 md:px-[30px] md:pt-40">
        <p className="font-mono text-sm text-ink">Pieza no encontrada.</p>
        <Link
          to="/coleccion"
          className="font-mono text-xs uppercase tracking-[0.2em] text-fog transition-colors duration-200 hover:text-bordo"
        >
          Volver a la colección
        </Link>
      </div>
    )
  }

  const descripcionEtapa = STAGE_DESCRIPTIONS[pieza.etapa]

  return (
    <div className="bg-white px-6 pb-24 pt-28 md:px-[30px] md:pt-32">
      <Link
        to="/coleccion"
        aria-label="Volver a la colección"
        className="mb-8 inline-block font-mono text-lg text-ink transition-colors duration-200 hover:text-bordo md:mb-10"
      >
        &lt;
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="border border-fog/50 bg-paper p-4 md:p-8">
          <div className="mx-auto aspect-[3/4] max-h-[75vh] w-full max-w-[85%] overflow-hidden">
            <img
              src={pieza.imagen}
              alt={pieza.nombre}
              className="h-full w-full object-contain object-center"
            />
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:max-w-md lg:pt-6">
          <div className="flex flex-col gap-2">
            <h1 className="font-mono text-lg tracking-[0.05em] text-ink md:text-xl">
              {pieza.nombre}
            </h1>
            <p className="font-mono text-base text-fog">{pieza.precio}</p>
          </div>

          <button
            type="button"
            className="w-fit border border-ink/70 px-8 py-3 font-mono text-[11px] uppercase tracking-[0.3em] text-ink transition-colors duration-300 hover:bg-ink hover:text-white"
          >
            Añadir
          </button>

          <div className="max-w-prose">
            <p className="font-mono text-sm leading-relaxed text-ink/70 md:text-base">
              {descripcionEtapa}
            </p>
            <p className="mt-8 font-mono text-sm leading-relaxed text-ink/70 md:text-base">
              {pieza.detalle}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
