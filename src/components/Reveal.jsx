import useReveal from '../hooks/useReveal'

// Fade-up genérico para revelar elementos al entrar en viewport durante el scroll.
export default function Reveal({ children, delay = 0, className = '', style = {}, as: Tag = 'div' }) {
  const [ref, visible] = useReveal()

  return (
    <Tag
      ref={ref}
      className={`transition-all ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
      } ${className}`}
      style={{
        ...style,
        transitionDuration: '850ms',
        transitionDelay: visible ? `${delay}ms` : '0ms',
      }}
    >
      {children}
    </Tag>
  )
}
