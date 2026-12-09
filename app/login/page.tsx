'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Mail, Lock, Loader2 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { motion, AnimatePresence } from 'framer-motion'
import { supabaseClient } from '@/lib/supabase-client'
import { useTx } from '@/context/LanguageContext'

export default function LoginPage() {
  const tx = useTx()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await login(email, password)
      setSuccess(true)
      setTimeout(() => router.push('/dashboard'), 600)
    } catch (err: any) {
      setError(err.message || tx({ it: "Errore durante il login", en: "Login failed" }))
    } finally {
      setIsLoading(false)
    }
  }

  const googleAuth = async () => {
    setIsLoading(true)
    try {
      const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      })
      if (error) throw error
    } catch (err: any) {
      setError(err.message || tx({ it: "Errore durante il login con Google", en: "Google login failed" }))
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
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink mb-2">{tx({ it: "Bentornato", en: "Welcome back" })}</h1>
          <p className="text-slate">{tx({ it: "Accedi al tuo account Nebrandia", en: "Log in to your Nebrandia account" })}</p>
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
              {tx({ it: "Accesso effettuato! Reindirizzamento...", en: "Logged in. Redirecting…" })}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-4">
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
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-line bg-paper text-ink focus:border-flame focus:ring-2 focus:ring-flame/20 outline-none transition-all text-sm"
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
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-12 py-3 rounded-xl border border-line bg-paper text-ink focus:border-flame focus:ring-2 focus:ring-flame/20 outline-none transition-all text-sm"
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

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-line text-flame focus:ring-flame" />
              <span className="text-sm text-slate">{tx({ it: "Ricordami", en: "Remember me" })}</span>
            </label>
            <Link href="/recupera-password" className="text-sm text-flame hover:underline font-medium">
              {tx({ it: "Password dimenticata?", en: "Forgot password?" })}
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-flame text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            {isLoading ? tx({ it: "Accesso in corso...", en: "Logging in…" }) : tx({ it: "Accedi", en: "Log in" })}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-line" /></div>
          <div className="relative flex justify-center"><span className="bg-mist px-4 text-sm text-slate/75">{tx({ it: "oppure", en: "or" })}</span></div>
        </div>

        <button
          type="button"
          onClick={() => googleAuth()}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-paper border border-line rounded-xl text-ink font-normal hover:bg-mist hover:border-line focus:ring-2 focus:ring-line focus:outline-none transition-all shadow-sm disabled:opacity-50"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            <path d="M1 1h22v22H1z" fill="none" />
          </svg>
          {tx({ it: "Continua con Google", en: "Continue with Google" })}
        </button>

        <p className="text-center mt-6 text-sm text-slate">
          {tx({ it: "Non hai un account?", en: "Don't have an account?" })}{' '}
          <Link href="/register" className="text-flame hover:underline font-normal">{tx({ it: "Registrati", en: "Sign up" })}</Link>
        </p>
      </motion.div>
    </AnimatePresence>
  )
}
