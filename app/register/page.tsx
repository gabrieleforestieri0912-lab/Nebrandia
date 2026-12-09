'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Mail, Lock, User, Loader2 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { motion, AnimatePresence } from 'framer-motion'
import { useTx } from '@/context/LanguageContext'

export default function RegisterPage() {
  const tx = useTx()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { register } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await register(name, email, password)
      setSuccess(true)
      setTimeout(() => router.push('/dashboard'), 1000)
    } catch (err: any) {
      setError(err.message || tx({ it: "Errore durante la registrazione", en: "Sign-up failed" }))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex justify-center mb-6">
          <img src="/nebrandia-mark.webp" alt="Nebrandia" className="w-14 h-14 object-contain" />
        </div>
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink mb-2">{tx({ it: "Crea il tuo account", en: "Create your account" })}</h1>
          <p className="text-slate">{tx({ it: "Inizia a far crescere i tuoi social con l&apos;AI", en: "Build your personal brand, one week at a time" })}</p>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm mb-4"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-green-50 text-green-600 px-4 py-3 rounded-xl text-sm mb-4 text-center"
            >
              {tx({ it: "Account creato con successo! Reindirizzamento...", en: "Account created. Redirecting…" })}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-normal text-ink mb-1.5">{tx({ it: "Nome", en: "Name" })}</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate/75" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={tx({ it: "Il tuo nome", en: "Your name" })}
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-line focus:border-flame focus:ring-2 focus:ring-flame/20 outline-none transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-normal text-ink mb-1.5">Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate/75" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tx({ it: "nome@esempio.com", en: "name@example.com" })}
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-line focus:border-flame focus:ring-2 focus:ring-flame/20 outline-none transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-normal text-ink mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate/75" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={tx({ it: "Almeno 6 caratteri", en: "At least 6 characters" })}
                minLength={6}
                required
                className="w-full pl-10 pr-12 py-3 rounded-xl border border-line focus:border-flame focus:ring-2 focus:ring-flame/20 outline-none transition-all text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff className="w-4 h-4 text-slate/75" /> : <Eye className="w-4 h-4 text-slate/75" />}
              </button>
            </div>
          </div>

          <label className="flex items-start gap-2 cursor-pointer">
            <input type="checkbox" required className="w-4 h-4 rounded border-line text-flame focus:ring-flame mt-0.5" />
            <span className="text-sm text-slate">
              ACCEPT_I{' '}
              <Link href="/terms" className="text-flame hover:underline">{tx({ it: "Termini di Servizio", en: "Terms of Service" })}</Link>
              {' '}AND_THE{' '}
              <Link href="/privacy" className="text-flame hover:underline">Privacy Policy</Link>
            </span>
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-flame text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            {isLoading ? tx({ it: "Creazione in corso...", en: "Creating account…" }) : tx({ it: "Crea Account", en: "Create account" })}
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-slate">
          {tx({ it: "Hai già un account?", en: "Already have an account?" })}{' '}
          <Link href="/login" className="text-flame hover:underline font-normal">{tx({ it: "Accedi", en: "Log in" })}</Link>
        </p>
      </motion.div>
    </AnimatePresence>
  )
}
