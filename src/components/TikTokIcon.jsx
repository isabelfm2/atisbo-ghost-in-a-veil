// lucide-react no incluye el ícono de TikTok — trazo simplificado con el mismo
// estilo (stroke fino, sin relleno) que el resto de los íconos del sitio.
export default function TikTokIcon({ size = 18, strokeWidth = 1.5, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15.5 3.5c.5 2.4 2.1 4 4.5 4.3" />
      <path d="M20 7.9v3.3c-1.8.1-3.5-.4-4.9-1.4v6.1a5.3 5.3 0 1 1-5.3-5.3c.3 0 .6 0 .9.1v3.2a2.1 2.1 0 1 0 1.5 2V3.5h3c.1 1.7.7 3.2 1.8 4.3" />
    </svg>
  )
}
