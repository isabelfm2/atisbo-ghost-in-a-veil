import { ArrowRight, Instagram } from 'lucide-react'
import logoAtisbo from '../assets/logo-atisbo.svg'
import TikTokIcon from './TikTokIcon'
import { BRAND_NAME } from '../constants'

const COLUMNS = [
  {
    title: 'ATENCIÓN AL CLIENTE',
    links: ['Contacto', 'Envíos', 'Cambios y devoluciones', 'Preguntas frecuentes'],
  },
  {
    title: 'LA MARCA',
    links: ['Sobre Atisbo', 'Colecciones', 'Trabajá con nosotros'],
  },
  {
    title: 'LEGAL',
    links: ['Términos y condiciones', 'Privacidad', 'Cookies'],
  },
]

function FooterLink({ children }) {
  return (
    <a
      href="#"
      className="font-sans text-sm text-bone/80 transition-colors duration-200 hover:text-bordo"
    >
      {children}
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-20 text-bone md:px-[30px] md:py-28">
      <div className="mx-auto max-w-[1400px]">
        {/* Newsletter */}
        <div className="mb-20 flex flex-col gap-6 border-b border-bone/15 pb-20 md:mb-24 md:flex-row md:items-end md:justify-between md:pb-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-bone">
              Sumate a la lista
            </p>
            <p className="mt-3 max-w-sm font-sans text-sm text-bone/60">
              Enterate antes que nadie de nuevas colecciones y lanzamientos.
            </p>
          </div>

          <div className="flex w-full max-w-sm items-center gap-4 border-b border-bone/30 pb-3">
            <input
              type="email"
              placeholder="Tu email"
              className="w-full bg-transparent font-sans text-sm text-bone placeholder:text-bone/40 focus:outline-none"
            />
            <button
              type="button"
              aria-label="Enviar"
              className="text-bone transition-colors duration-200 hover:text-bordo"
            >
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Columnas */}
        <div className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-bone/50">
                {col.title}
              </p>
              <div className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <FooterLink key={link}>{link}</FooterLink>
                ))}
              </div>
            </div>
          ))}

          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-bone/50">
              Contacto
            </p>
            <div className="flex flex-col gap-3">
              <span className="font-sans text-sm text-bone/80">Buenos Aires, Argentina</span>
              <a
                href="mailto:hola@atisbo.com"
                className="font-sans text-sm text-bone/80 transition-colors duration-200 hover:text-bordo"
              >
                hola@atisbo.com
              </a>
            </div>
            <div className="mt-1 flex items-center gap-4 text-bone/80">
              <a href="#" aria-label="Instagram" className="transition-colors duration-200 hover:text-bordo">
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a href="#" aria-label="TikTok" className="transition-colors duration-200 hover:text-bordo">
                <TikTokIcon size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-20 flex flex-col items-center gap-6 border-t border-bone/15 pt-8 md:mt-24 md:flex-row md:justify-between md:gap-0">
          <img src={logoAtisbo} alt={BRAND_NAME} className="h-4 w-auto" />
          <p className="font-mono text-[11px] tracking-[0.1em] text-fog">
            © 2026 Atisbo. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
