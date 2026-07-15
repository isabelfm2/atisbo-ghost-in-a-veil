import Reveal from './Reveal'
import StarIcon from './StarIcon'
import misc1 from '../assets/manifesto/misc-1.jpg'
import misc2 from '../assets/manifesto/misc-2.jpg'
import misc3 from '../assets/manifesto/misc-3.jpg'

// Ruido sutil en base64/URL-encoded — se superpone a todo el fondo de la sección
// en opacity muy baja para que el bone no se vea plano.
const NOISE_BG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"

// Constelación de estrellas decorativas — mismo isotipo del logo, dispersas
// entre los bloques de texto con tamaño/rotación variados.
const STARS = [
  { size: 14, top: '4%', left: '7%', rotate: -14 },
  { size: 20, top: '2%', left: '92%', rotate: 22 },
  { size: 12, top: '40%', left: '15%', rotate: 48 },
  { size: 18, top: '48%', left: '88%', rotate: -30 },
  { size: 16, top: '94%', left: '5%', rotate: 10 },
]

// Numeración correlativa salteada, tipo archivo/catálogo de diseño, arrancando en 00.
const ITEMS = [
  { n: '00', type: 'empty', span: 'sm:col-span-2' },
  { n: '01', type: 'data', span: 'sm:col-span-2', label: 'LANZAMIENTO', value: '15/07' },
  { n: '03', type: 'image', span: 'sm:col-span-2', ratio: 'aspect-[3/4]', src: misc1 },
  { n: '04', type: 'data', span: 'sm:col-span-3', label: 'COLECCIÓN', value: 'Ghost in the Veil' },
  { n: '06', type: 'empty', span: 'sm:col-span-1' },
  { n: '08', type: 'data', span: 'sm:col-span-2', label: 'CICLOS', value: '08' },
  { n: '10', type: 'image', span: 'sm:col-span-3', ratio: 'aspect-[16/9]', src: misc2 },
  { n: '12', type: 'data', span: 'sm:col-span-3', label: 'SEDE', value: 'Buenos Aires, Argentina' },
  { n: '14', type: 'image', span: 'sm:col-span-2', ratio: 'aspect-square', src: misc3 },
]

function CatalogCell({ item, delay }) {
  return (
    <Reveal delay={delay} className={`${item.span} flex flex-col gap-3`}>
      <span className="font-mono text-[11px] tracking-[0.2em] text-ink/40">
        {item.n}
      </span>

      {item.type === 'empty' && <div className="min-h-6" />}

      {item.type === 'data' && (
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50">
            {item.label}
          </span>
          <span className="font-mono text-sm text-ink md:text-base">{item.value}</span>
        </div>
      )}

      {item.type === 'image' && (
        <div className={`w-full ${item.ratio} max-h-28 overflow-hidden border border-ink/15 md:max-h-40`}>
          <img src={item.src} alt="" className="h-full w-full object-cover" />
        </div>
      )}
    </Reveal>
  )
}

export default function Manifesto() {
  return (
    <section className="relative overflow-hidden bg-white py-8 md:py-10">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: `url("${NOISE_BG}")`, backgroundRepeat: 'repeat' }}
      />

      {STARS.map((star, i) => (
        <Reveal
          key={i}
          delay={i * 120}
          className="absolute text-ink/30"
          style={{ top: star.top, left: star.left }}
        >
          <StarIcon size={star.size} style={{ transform: `rotate(${star.rotate}deg)` }} />
        </Reveal>
      ))}

      <div className="relative z-10 w-full px-6 md:px-[30px]">
        <div className="mb-6 md:mb-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50 md:text-sm">
              Atisbo — estudio de diseño. Buenos Aires.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2
              className="mt-4 font-mono leading-[1.08] text-ink"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Ropa hecha para durar
              <br />
              más de un ciclo.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-6 md:gap-x-10">
          {ITEMS.map((item, i) => (
            <CatalogCell key={item.n} item={item} delay={i * 90} />
          ))}
        </div>
      </div>
    </section>
  )
}
