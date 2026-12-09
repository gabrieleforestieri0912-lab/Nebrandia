import Link from 'next/link'
import Image from 'next/image'

/** Il marchio Nebrandia: il nastro arancio-ciano originale. */
export function BrandMark({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <Image
      src="/nebrandia-mark.webp"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`select-none object-contain ${className}`}
      priority
    />
  )
}

export default function Logo({
  href = '/',
  tone = 'ink',
  size = 32,
  label = 'Nebrandia',
}: {
  href?: string
  tone?: 'ink' | 'light'
  size?: number
  label?: string
}) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2" aria-label={label}>
      <BrandMark
        size={size}
        className="transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:rotate-[-14deg] group-hover:scale-110"
      />
      <span
        className={`font-display text-[1.35rem] font-bold tracking-[-0.04em] ${tone === 'light' ? 'text-snow' : 'text-ink'}`}
      >
        Nebrandia
      </span>
    </Link>
  )
}
