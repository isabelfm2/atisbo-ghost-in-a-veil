// Celda de imagen de producto con hover-swap: la foto del look se desvanece
// hacia la foto de modelo de su etapa (dos <img> superpuestas + cross-fade).
// El fade sólo se dispara si el elemento padre tiene la clase "group" (grupo
// hover de Tailwind) y el mouse pasa por encima — en mobile no hay :hover real,
// así que ahí queda fija la imagen del look sin más.
export default function ProductImage({ look, modelo, alt }) {
  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden">
      <img
        src={look}
        alt={alt}
        className="absolute inset-0 h-full w-full object-contain object-center opacity-100 transition-opacity duration-[350ms] ease-out group-hover:opacity-0"
      />
      <img
        src={modelo}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-contain object-center opacity-0 transition-opacity duration-[350ms] ease-out group-hover:opacity-100"
      />
    </div>
  )
}
