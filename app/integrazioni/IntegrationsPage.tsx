'use client'

import { motion } from 'framer-motion'
import { InstagramIcon, TiktokIcon, YoutubeIcon } from '@/lib/icons'
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

const STYLE = {
  Instagram: { icon: InstagramIcon, color: 'from-[#F58529] via-[#DD2A7B] to-[#8134AF]', bgColor: 'from-[#F58529]/10 to-[#8134AF]/10', textColor: 'text-[#DD2A7B]' },
  TikTok: { icon: TiktokIcon, color: 'from-[#25F4EE] to-[#FE2C55]', bgColor: 'from-[#25F4EE]/10 to-[#FE2C55]/10', textColor: 'text-[#FE2C55]' },
  YouTube: { icon: YoutubeIcon, color: 'from-[#FF0000] to-[#CC0000]', bgColor: 'from-[#FF0000]/10 to-[#FF0000]/5', textColor: 'text-[#FF0000]' },
} as const

const CONTENT = {
  it: {
    title: 'Collega i tuoi social',
    lede: 'Instagram, TikTok e YouTube in pochi clic. Nebrandia legge i tuoi numeri e li trasforma in una strategia per ogni piattaforma.',
    native: 'Integrazione nativa',
    connect: 'Collega',
    get: 'Cosa ottieni',
    dashboard: 'Vai alla dashboard',
    platforms: [
      { name: 'Instagram' as const, steps: ['Usa un account Instagram Business o Creator', 'Apri Nebrandia › Connetti', 'Accedi con il login ufficiale di Instagram', 'Ricevi analytics e strategia'], benefits: ['Metriche di engagement', 'Analisi dei follower', 'Orari migliori per pubblicare', 'Contenuti migliori'] },
      { name: 'TikTok' as const, steps: ['Accedi al tuo account TikTok', 'Apri Nebrandia › Connetti', 'Autorizza l’accesso alle statistiche', 'Analizza le performance dei video'], benefits: ['Video con più resa', 'Hashtag e tendenze', 'Crescita dei follower', 'Confronto con la tua media'] },
      { name: 'YouTube' as const, steps: ['Accedi al tuo canale YouTube', 'Apri Nebrandia › Connetti', 'Collega il canale con il login Google', 'Leggi visualizzazioni e pubblico'], benefits: ['Analisi delle visualizzazioni', 'Dati sul pubblico', 'Performance dei video', 'Crescita degli iscritti'] },
    ],
  },
  en: {
    title: 'Connect your socials',
    lede: 'Instagram, TikTok and YouTube in a few clicks. Nebrandia reads your numbers and turns them into a strategy for each platform.',
    native: 'Native integration',
    connect: 'Connect',
    get: 'What you get',
    dashboard: 'Go to dashboard',
    platforms: [
      { name: 'Instagram' as const, steps: ['Use an Instagram Business or Creator account', 'Open Nebrandia › Connect', 'Sign in with the official Instagram login', 'Get analytics and strategy'], benefits: ['Engagement metrics', 'Follower analysis', 'Best times to post', 'Top posts'] },
      { name: 'TikTok' as const, steps: ['Sign in to your TikTok account', 'Open Nebrandia › Connect', 'Authorize access to your stats', 'Analyze video performance'], benefits: ['Best-performing videos', 'Hashtags and trends', 'Follower growth', 'Comparison with your average'] },
      { name: 'YouTube' as const, steps: ['Sign in to your YouTube channel', 'Open Nebrandia › Connect', 'Link the channel with your Google login', 'Read views and audience'], benefits: ['View analysis', 'Audience data', 'Video performance', 'Subscriber growth'] },
    ],
  },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function IntegrationsPage() {
  const { language } = useLanguage()
  const c = CONTENT[language]
  return (
    <div className="nb-page min-h-screen pt-28">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="nb-h2 mb-4">{c.title}</h1>
          <p className="text-slate text-lg max-w-2xl mx-auto leading-relaxed">{c.lede}</p>
        </motion.div>

        {/* Platform Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {c.platforms.map((p) => {
            const platform = { ...p, ...STYLE[p.name] }
            const Icon = platform.icon
            return (
              <motion.div
                key={platform.name}
                variants={itemVariants}
                className="bg-paper border border-line rounded-3xl p-8 shadow-sm"
              >
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  {/* Left: Info */}
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${platform.bgColor} flex items-center justify-center`}>
                        <Icon size={28} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-normal text-ink">{platform.name}</h2>
                        <p className="text-slate text-sm">{c.native}</p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      {platform.steps.map((step, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${platform.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            <span className="text-white text-xs font-normal">{i + 1}</span>
                          </div>
                          <span className="text-ink">{step}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/register"
                      className="nb-btn nb-btn--ink"
                    >
                      {c.connect} {platform.name}
                      <ExternalLink size={16} />
                    </Link>
                  </div>

                  {/* Right: Benefits */}
                  <div className="bg-mist rounded-2xl p-6 border border-line">
                    <h3 className="font-normal text-ink mb-4">{c.get}</h3>
                    <div className="space-y-3">
                      {platform.benefits.map((benefit) => (
                        <div key={benefit} className="flex items-center gap-3">
                          <CheckCircle2 size={18} className={platform.textColor} />
                          <span className="text-ink">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 pt-6 border-t border-line">
                      <Link
                        href="/dashboard/connect"
                        className="inline-flex items-center gap-2 text-sm font-normal text-ink hover:text-flame transition-colors"
                      >
                        {c.dashboard}
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
