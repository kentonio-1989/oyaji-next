export default function OyajiLogo({ width = 44, height = 44 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="おやじの会">
      <rect width="44" height="44" rx="6" fill="#F4600C"/>
      <circle cx="22" cy="13" r="6" fill="white"/>
      <path d="M10 38 C10 28 34 28 34 38" fill="white"/>
      <circle cx="34" cy="10" r="8" fill="#1A2744"/>
      <text x="34" y="14" textAnchor="middle" fontSize="10" fontWeight="900" fill="#F5C400">★</text>
    </svg>
  )
}
