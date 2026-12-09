'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, Link2, Bot, Fingerprint, CalendarDays } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { trackGAEvent } from '@/components/GAProvider'
import { useLanguage } from '@/context/LanguageContext'

const STEPS = {
  it: [
    {
      icon: Bot,
      title: 'Benvenuto su Nebrandia',
      description: 'In quattro passaggi trasformi quello che sai fare in un personal brand riconoscibile: definisci, pianifica, scrivi, misura.',
    },
    {
      icon: Fingerprint,
      title: 'Compila il brand kit',
      description: 'Posizionamento, tono di voce e pilastri di contenuto. Dieci minuti, e tutti gli strumenti sapranno chi sei.',
      action: 'Apri il brand kit',
      href: '/dashboard/brand',
    },
    {
      icon: CalendarDays,
      title: 'Pianifica la prima settimana',
      description: 'Aggiungi tre contenuti al calendario editoriale, uno per pilastro. Le idee senza data vanno nell’archivio.',
      action: 'Apri il calendario',
      href: '/dashboard/calendar',
    },
    {
      icon: Link2,
      title: 'Collega i tuoi profili',
      description: 'Instagram, TikTok e YouTube: così vedi quali pilastri fanno crescere il pubblico e ricevi una strategia ogni settimana.',
      action: 'Collega un profilo',
      href: '/dashboard/connect',
    },
  ],
  en: [
    {
      icon: Bot,
      title: 'Welcome to Nebrandia',
      description: 'Four steps turn what you’re good at into a personal brand people recognise: define, plan, write, measure.',
    },
    {
      icon: Fingerprint,
      title: 'Fill in your brand kit',
      description: 'Positioning, tone of voice and content pillars. Ten minutes, and every tool will know who you are.',
      action: 'Open the brand kit',
      href: '/dashboard/brand',
    },
    {
      icon: CalendarDays,
      title: 'Plan your first week',
      description: 'Add three posts to the editorial calendar, one per pillar. Ideas without a date go to the backlog.',
      action: 'Open the calendar',
      href: '/dashboard/calendar',
    },
    {
      icon: Link2,
      title: 'Connect your profiles',
      description: 'Instagram, TikTok and YouTube: see which pillars grow your audience and get a strategy every week.',
      action: 'Connect a profile',
      href: '/dashboard/connect',
    },
  ],
}

export default function OnboardingWizard() {
  const { user } = useAuth()
  const { language } = useLanguage()
  const en = language === 'en'
  const steps = STEPS[language]
  const [step, setStep] = useState(0)
  const [completed, setCompleted] = useState(false)

  if (!user || user.onboarding_completed || completed) return null

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      complete()
    }
  }

  const complete = async () => {
    trackGAEvent('onboarding_completed')
    try {
      await fetch('/api/auth/onboarding', { method: 'POST' })
    } catch {}
    setCompleted(true)
  }

  const current = steps[step]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-paper rounded-3xl p-8 max-w-md w-full shadow-2xl text-center"
        >
          <div className="w-20 h-20 rounded-2xl bg-flame/10 flex items-center justify-center mx-auto mb-6">
            <current.icon size={36} className="text-flame" />
          </div>

          <h2 className="text-2xl font-normal text-ink mb-3">{current.title}</h2>
          <p className="text-slate mb-8 leading-relaxed">{current.description}</p>

          <div className="flex justify-center gap-2 mb-8">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === step ? 'w-8 bg-flame' : 'w-2 bg-ink/10'
                }`}
              />
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={complete}
              className="flex-1 px-4 py-3 rounded-xl bg-ink/5 text-slate font-normal text-sm hover:bg-ink/10 transition-colors"
            >
              {en ? 'Skip' : 'Salta'}
            </button>
            <button
              onClick={handleNext}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-flame text-white font-medium text-sm hover:bg-flame-deep transition-all"
            >
              {step < steps.length - 1 ? (
                <>{en ? 'Next' : 'Avanti'} <ArrowRight size={16} /></>
              ) : (
                <>{en ? 'Done' : 'Fatto'} <Check size={16} /></>
              )}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
