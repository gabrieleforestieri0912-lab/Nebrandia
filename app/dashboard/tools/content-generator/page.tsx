'use client'

import { useState } from 'react'
import { FileText, Copy, Check, Loader2, Sparkles } from 'lucide-react'
import { YoutubeIcon, InstagramIcon, TiktokIcon } from '@/lib/icons'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useTx } from '@/context/LanguageContext'

const tools = [
  {
    id: 'script',
    label: { it: 'Script video', en: 'Video script' },
    icon: YoutubeIcon,
    gradient: 'from-red-600 to-red-800',
    placeholder: {
      it: 'Descrivi il video che vuoi creare: argomento, punti principali e tono di voce…',
      en: 'Describe the video you want to make: topic, main points and tone of voice…',
    },
  },
  {
    id: 'captions',
    label: { it: 'Caption', en: 'Captions' },
    icon: InstagramIcon,
    gradient: 'from-pink-500 to-purple-500',
    placeholder: {
      it: 'Descrivi il post: di cosa parla, l’obiettivo e cosa deve includere…',
      en: 'Describe the post: what it’s about, the goal and what it must include…',
    },
  },
  {
    id: 'hashtags',
    label: { it: 'Hashtag', en: 'Hashtags' },
    icon: TiktokIcon,
    gradient: 'from-zinc-800 to-zinc-950',
    placeholder: {
      it: 'Scrivi l’argomento, le parole chiave o la tua nicchia…',
      en: 'Enter the topic, keywords or your niche…',
    },
  },
]

export default function ContentGeneratorPage() {
  const tx = useTx()
  const [activeTool, setActiveTool] = useState('script')
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const currentTool = tools.find(t => t.id === activeTool)

  const generateContent = async () => {
    if (!input.trim()) return
    setLoading(true)
    setResult('')

    const prompts: Record<string, string> = {
      script: tx({
        it: `Genera uno script dettagliato per un video social sul tema: "${input}". Includi intro, sviluppo e CTA. Rispondi in italiano.`,
        en: `Write a detailed script for a social video about: "${input}". Include an intro, the body and a CTA. Reply in English.`,
      }),
      captions: tx({
        it: `Genera 3 caption accattivanti per un post social su: "${input}". Le caption devono essere in italiano, con emoji e hashtag pertinenti.`,
        en: `Write 3 engaging captions for a social post about: "${input}". Write them in English, with relevant emoji and hashtags.`,
      }),
      hashtags: tx({
        it: `Genera una lista di 15 hashtag pertinenti per: "${input}". Dividili per categoria (generali, di nicchia, viral). In italiano.`,
        en: `List 15 relevant hashtags for: "${input}". Group them by category (broad, niche, trending). In English.`,
      }),
    }

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: prompts[activeTool],
          history: [],
        }),
      })
      const data = await res.json()
      setResult(data.response || data.error || tx({ it: "Errore nella generazione", en: "Generation failed" }))
    } catch {
      setResult(tx({ it: "Errore durante la generazione. Riprova più tardi.", en: "Generation failed. Try again later." }))
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <ProtectedRoute>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-normal text-ink tracking-tight">{tx({ it: "AI Content Generator", en: "AI studio" })}</h1>
          <p className="text-slate mt-1 font-normal font-sans">{tx({ it: 'Script, caption e hashtag per i tuoi canali, scritti con l’AI.', en: 'Scripts, captions and hashtags for your channels, written with AI.' })}</p>
        </div>

        {/* Tab Selector */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => { setActiveTool(tool.id); setResult('') }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-normal uppercase tracking-wider transition-all flex-shrink-0 border ${
                activeTool === tool.id
                  ? `bg-flame/15 text-white border-flame/30 shadow-lg shadow-red-500/5`
                  : 'bg-ink/5 text-slate border-ink/5 hover:bg-ink/10 hover:text-ink'
              }`}
            >
              <tool.icon className="w-4 h-4" />
              {tx(tool.label)}
            </button>
          ))}
        </div>

        {/* Editor Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <div className="bg-ink/[0.04] backdrop-blur-[12px] border border-ink/[0.08] rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[420px]">
            <div className="absolute -right-24 -top-24 w-48 h-48 bg-flame/5 blur-[60px] rounded-full pointer-events-none" />
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-flame" />
                <h2 className="font-normal text-ink">{tx({ it: "Generatore AI", en: "Generator" })}</h2>
              </div>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={currentTool ? tx(currentTool.placeholder) : undefined}
                rows={8}
                className="w-full px-4 py-3 rounded-xl bg-ink/5 border border-ink/10 text-ink placeholder-slate focus:border-flame focus:ring-2 focus:ring-flame/20 outline-none transition-all resize-none text-sm leading-relaxed"
              />
            </div>
            <button
              onClick={generateContent}
              disabled={loading || !input.trim()}
              className="w-full py-3.5 mt-4 rounded-xl bg-flame text-white font-medium text-sm hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-red-500/10"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? tx({ it: "Generazione in corso...", en: "Generating…" }) : tx({ it: "Genera Contenuto", en: "Generate" })}
            </button>
          </div>

          {/* Output Panel */}
          <div className="bg-ink/[0.04] backdrop-blur-[12px] border border-ink/[0.08] rounded-2xl p-6 flex flex-col min-h-[420px]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-normal text-ink">{tx({ it: "Risultato", en: "Result" })}</h2>
              {result && (
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ink/5 border border-ink/10 text-xs font-normal text-ink/75 hover:bg-ink/10 hover:text-ink transition-all active:scale-95"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? tx({ it: "Copiato", en: "Copied" }) : tx({ it: "Copia", en: "Copy" })}
                </button>
              )}
            </div>
            <div className="flex-1 rounded-xl bg-ink/[0.01] border border-ink/5 p-5 overflow-y-auto">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full space-y-3">
                  <Loader2 className="w-8 h-8 animate-spin text-flame" />
                  <p className="text-xs text-slate font-medium">{tx({ it: 'L’AI sta scrivendo…', en: 'The AI is writing…' })}</p>
                </div>
              ) : result ? (
                <p className="text-ink/75 text-sm whitespace-pre-wrap leading-relaxed font-sans">{result}</p>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-2 opacity-40">
                  <Sparkles className="w-10 h-10 text-slate" />
                  <p className="text-xs text-slate font-medium">{tx({ it: "Fornisci le istruzioni a sinistra per iniziare.", en: "Write your brief on the left to start." })}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
