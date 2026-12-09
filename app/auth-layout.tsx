'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef, ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useTx } from '@/context/LanguageContext'

const SLICE_COUNT = 8

const sliceVariants = {
  initial: (i: number) => ({
    x: i % 2 === 0 ? '-100%' : '100%',
    opacity: 0,
  }),
  animate: (i: number) => ({
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
      delay: i * 0.05,
    },
  }),
  exit: (i: number) => ({
    x: i % 2 === 0 ? '100%' : '-100%',
    opacity: 0,
    transition: {
      duration: 0.5,
      ease: [0.55, 0.16, 0.25, 0.86] as const,
      delay: (SLICE_COUNT - 1 - i) * 0.04,
    },
  }),
}

const AuthSliceAnimation = ({ isAnimating }: { isAnimating: boolean }) => (
  isAnimating ? (
    <div className="absolute inset-0 z-20 pointer-events-none">
      {[...Array(SLICE_COUNT)].map((_, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={sliceVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="absolute top-0 h-full bg-flame/10"
          style={{
            left: `${(i * 100) / SLICE_COUNT}%`,
            width: `${100 / SLICE_COUNT}%`,
            zIndex: SLICE_COUNT - i,
          }}
        />
      ))}
    </div>
  ) : null
)

export default function AuthLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const tx = useTx()
  const [isAnimating, setIsAnimating] = useState(false)
  const prevPathname = useRef(pathname)

  useEffect(() => {
    const isAuthPath = pathname === '/login' || pathname === '/register'
    const wasAuthPath = prevPathname.current === '/login' || prevPathname.current === '/register'

    if (isAuthPath && wasAuthPath && pathname !== prevPathname.current) {
      setTimeout(() => setIsAnimating(true), 0)
      const timer = setTimeout(() => setIsAnimating(false), 800)
      return () => clearTimeout(timer)
    }
    prevPathname.current = pathname
  }, [pathname])

  return (
    <div className="h-screen bg-mist flex flex-col lg:flex-row overflow-hidden relative">
      <Link href="/" className="nb-link absolute top-5 left-5 z-30 text-sm text-slate hover:text-ink transition-colors">
        ← {tx({ it: 'Torna alla home', en: 'Back to home' })}
      </Link>
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-4 lg:py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative w-full max-w-md">
            <AuthSliceAnimation isAnimating={isAnimating} />
            <motion.div
              initial={isAnimating ? { opacity: 0, y: 30 } : undefined}
              animate={isAnimating ? { opacity: 1, y: 0 } : undefined}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative z-10"
            >
              {children}
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="hidden lg:flex flex-1 bg-night text-snow items-end p-14 overflow-hidden relative">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-16 h-[460px] w-[460px] rotate-[-12deg]">
          <div className="absolute inset-[20%] rounded-full bg-flame/25 blur-3xl" />
          <div className="absolute inset-[26%] translate-x-[16%] rounded-full bg-tide/20 blur-3xl" />
          <Image src="/nebrandia-mark.webp" alt="" fill sizes="460px" className="relative object-contain opacity-95" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-md"
        >
          <p className="font-display text-4xl font-bold leading-[1.05] tracking-tight">
            {tx({ it: 'Definisci chi sei. Pianifica cosa dici. Misura cosa funziona.', en: 'Define who you are. Plan what you say. Measure what works.' })}
          </p>
          <p className="mt-6 text-snow/60 leading-relaxed">
            {tx({ it: 'Brand kit, calendario editoriale, studio AI e analytics di Instagram, TikTok e YouTube in un solo posto.', en: 'Brand kit, editorial calendar, AI studio and Instagram, TikTok and YouTube analytics in one place.' })}
          </p>
        </motion.div>
      </div>
    </div>
  )
}
