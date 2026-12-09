'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageSquare, Clock, Send, Loader2, CheckCircle } from 'lucide-react'
import { useTx } from '@/context/LanguageContext'

export default function ContactPage() {
  const tx = useTx()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(tx({ it: "Errore invio messaggio", en: "Could not send the message" }))
      setSuccess(true)
      setForm({ name: '', email: '', message: '' })
    } catch (err: any) {
      setError(err.message || tx({ it: 'Errore durante l’invio', en: 'Sending failed' }))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="nb-page min-h-screen pt-28 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="nb-h2 mb-4">{tx({ it: "Contattaci", en: "Contact us" })}</h1>
          <p className="text-slate text-lg">{tx({ it: "Hai domande? Siamo qui per aiutarti.", en: "Questions? We're here to help." })}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-paper border border-line rounded-2xl p-8 text-center"
              >
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-normal text-ink mb-2">{tx({ it: "Messaggio Inviato!", en: "Message sent" })}</h3>
                <p className="text-slate">{tx({ it: "Ti risponderemo al più presto.", en: "We'll get back to you soon." })}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  placeholder={tx({ it: "Il tuo nome", en: "Your name" })}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-line bg-paper text-ink focus:border-flame focus:ring-2 focus:ring-flame/20 outline-none transition-all"
                />
                <input
                  type="email"
                  placeholder={tx({ it: "La tua email", en: "Your email" })}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-line bg-paper text-ink focus:border-flame focus:ring-2 focus:ring-flame/20 outline-none transition-all"
                />
                <textarea
                  placeholder={tx({ it: "Il tuo messaggio", en: "Your message" })}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-line bg-paper text-ink focus:border-flame focus:ring-2 focus:ring-flame/20 outline-none transition-all resize-none"
                />
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-flame text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {isLoading ? tx({ it: "Invio in corso...", en: "Sending…" }) : tx({ it: "Invia Messaggio", en: "Send message" })}
                </button>
              </form>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-paper border border-line rounded-2xl p-6">
              <Mail className="w-6 h-6 text-flame mb-3" />
              <h3 className="font-normal text-ink mb-1">Email</h3>
              <p className="text-slate text-sm">gabriele.forestieri0912@gmail.com</p>
            </div>
            <div className="bg-paper border border-line rounded-2xl p-6">
              <Clock className="w-6 h-6 text-flame mb-3" />
              <h3 className="font-normal text-ink mb-1">{tx({ it: "Tempi di Risposta", en: "Response time" })}</h3>
              <p className="text-slate text-sm">{tx({ it: "Entro 24 ore lavorative", en: "Within 24 business hours" })}</p>
            </div>
            <div className="bg-paper border border-line rounded-2xl p-6">
              <MessageSquare className="w-6 h-6 text-flame mb-3" />
              <h3 className="font-normal text-ink mb-1">{tx({ it: "Assistenza", en: "Support" })}</h3>
              <p className="text-slate text-sm">{tx({ it: "Disponibile dal lunedì al venerdì", en: "Available Monday to Friday" })}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
