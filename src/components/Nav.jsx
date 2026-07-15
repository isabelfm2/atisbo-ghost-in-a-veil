import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, User, ShoppingBag, Menu } from 'lucide-react'
import logoAtisbo from '../assets/logo-atisbo.svg'
import { BRAND_NAME } from '../constants'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fuera del home no hay hero oscuro detrás del nav, así que siempre va sólido
  // (si no, el logo/íconos blancos quedan invisibles sobre fondo blanco).
  const solid = scrolled || !isHome

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? 'bg-bone/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="flex w-full items-center justify-between px-[30px] py-6">
        <Link to="/" className="flex items-center">
          <img
            src={logoAtisbo}
            alt={BRAND_NAME}
            className="h-5 w-auto transition-[filter] duration-500"
            style={{ filter: solid ? 'invert(1)' : 'none' }}
          />
        </Link>

        <div
          className={`flex items-center gap-5 transition-colors duration-500 ${
            solid ? 'text-ink' : 'text-bone'
          }`}
        >
          <button aria-label="Buscar" className="hover:opacity-60">
            <Search size={18} strokeWidth={1.5} />
          </button>
          <button aria-label="Cuenta" className="hover:opacity-60">
            <User size={18} strokeWidth={1.5} />
          </button>
          <button aria-label="Carrito" className="hover:opacity-60">
            <ShoppingBag size={18} strokeWidth={1.5} />
          </button>
          <button aria-label="Menú" className="hover:opacity-60">
            <Menu size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  )
}
