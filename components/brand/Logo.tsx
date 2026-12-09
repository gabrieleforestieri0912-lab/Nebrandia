import Link from 'next/link'

export function BrandMark({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#17142B" />
      <path d="M18 46V18l28 28V18" fill="none" stroke="#F1F1F6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 18l28 28" fill="none" stroke="#E4405F" strokeWidth="6" strokeLinecap="round" />
      <circle cx="46" cy="18" r="4.5" fill="#B9AEF2" />
    </svg>
  )
}

export default function Logo({
  href = '/',
  tone = 'ink',
  size = 30,
}: {
  href?: string
  tone?: 'ink' | 'light'
  size?: number
}) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2.5" aria-label="Nebrandia, torna alla home">
      <BrandMark size={size} className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
      <span
        className={`font-display text-[1.35rem] font-bold tracking-[-0.04em] ${tone === 'light' ? 'text-mist' : 'text-ink'}`}
      >
        Nebrandia
      </span>
    </Link>
  )
}
