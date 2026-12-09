'use client'

import { useState, useEffect } from 'react'
import { dayLabel } from '@/lib/i18n/days'
import { useRouter } from 'next/navigation'
import { Users, Eye, MessageCircle, ThumbsUp, TrendingUp, Clock, ArrowUp, Loader2, Activity, Target, BarChart3, Share2, Video, Search, RefreshCw, Calendar } from 'lucide-react'
import { YoutubeIcon } from '@/lib/icons'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useLanguage, useTx } from '@/context/LanguageContext'

interface YouTubeDetailed {
  subscribers: number; views: number; videos: number; engagement: number
  avgViewDuration: number; watchTime: number; likes: number; comments: number
  impressions: number; clickThroughRate: number
  trafficSources: { source: string; percentage: number }[]
  topVideos: { id: string; title: string; views: number; likes: number; comments: number; date: string; thumbnail?: string }[]
  uploadFrequency: string; growthRate: number
  subscriberHistory: { name: string; value: number }[]
  viewsHistory: { name: string; value: number }[]
}

export default function YouTubeAnalyticsPage() {
  const tx = useTx()
  const { language } = useLanguage()
  const router = useRouter()
  const [data, setData] = useState<YouTubeDetailed | null>(null)
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)

  useEffect(() => { fetchAnalytics() }, [])

  async function fetchAnalytics() {
    setLoading(true)
    try {
      const res = await fetch('/api/analytics?platform=youtube')
      const json = await res.json()
      setData(json)
    } catch (err) {
      console.error('Failed to fetch YouTube analytics:', err)
    } finally {
      setLoading(false)
    }
  }

  async function syncYouTube() {
    setSyncing(true)
    try {
      const res = await fetch('/api/sync/youtube', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      })
      if (res.ok) {
        await fetchAnalytics()
      } else {
        console.error('YouTube sync failed:', await res.text())
      }
    } catch (err) {
      console.error('YouTube sync error:', err)
    } finally {
      setSyncing(false)
    }
  }

  if (loading) return (
    <ProtectedRoute><div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-red-500" /></div></ProtectedRoute>
  )

  if (!data) return (
    <ProtectedRoute>
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <YoutubeIcon className="w-12 h-12 text-slate" />
        <p className="text-slate">{tx({ it: "Connetti YouTube per vedere le analitiche", en: "Connect YouTube to see analytics" })}</p>
        <button onClick={() => router.push('/dashboard/connect')} className="px-5 py-2.5 rounded-xl bg-red-600 text-white text-sm hover:bg-red-700 transition-all">{tx({ it: "Connetti YouTube", en: "Connect YouTube" })}</button>
      </div>
    </ProtectedRoute>
  )

  const statCards = [
    { label: tx({ it: "Iscritti", en: "Subscribers" }), value: data.subscribers.toLocaleString(), icon: Users, color: '#FF0000', bg: 'rgba(255,0,0,0.1)' },
    { label: tx({ it: "Visualizzazioni", en: "Views" }), value: data.views.toLocaleString(), icon: Eye, color: '#FF0000', bg: 'rgba(255,0,0,0.1)' },
    { label: tx({ it: "Video Pubblicati", en: "Videos published" }), value: data.videos.toLocaleString(), icon: Video, color: '#FF0000', bg: 'rgba(255,0,0,0.1)' },
    { label: tx({ it: "Engagement", en: "Engagement" }), value: `${data.engagement}%`, icon: Activity, color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
    { label: tx({ it: "Watch Time", en: "Watch time" }), value: `${(data.watchTime / 60).toFixed(0)}h`, icon: Clock, color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
    { label: tx({ it: "Durata Media", en: "Average duration" }), value: `${data.avgViewDuration}min`, icon: TrendingUp, color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
    { label: tx({ it: "Like Totali", en: "Total likes" }), value: data.likes.toLocaleString(), icon: ThumbsUp, color: '#2563eb', bg: 'rgba(37,99,235,0.1)' },
    { label: tx({ it: "Commenti", en: "Comments" }), value: data.comments.toLocaleString(), icon: MessageCircle, color: '#f97316', bg: 'rgba(249,115,22,0.1)' },
  ]

  const trafficData = data.trafficSources
  const COLORS = ['#FF0000', '#2563eb', '#22c55e', '#f97316', '#8b5cf6']

  return (
    <ProtectedRoute>
      <div className="space-y-6 pb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-500/30">
              <YoutubeIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-normal text-ink tracking-tight">YouTube Analytics</h1>
              <p className="text-sm text-slate">{tx({ it: "Metriche dettagliate e performance del canale", en: "Detailed metrics and channel performance" })}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={syncYouTube}
              disabled={syncing}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-ink/10 text-ink/75 text-sm hover:bg-ink/5 transition-all disabled:opacity-50"
            >
              {syncing ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
              {syncing ? tx({ it: "Sincronizzazione...", en: "Syncing…" }) : tx({ it: "Sincronizza", en: "Sync" })}
            </button>
            <button onClick={() => router.push('/dashboard/analytics')} className="px-4 py-2 rounded-xl border border-ink/10 text-ink/75 text-sm hover:bg-ink/5 transition-all">{tx({ it: "← Panoramica", en: "← Overview" })}</button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {statCards.map((s, i) => (
            <div key={i} className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-4 hover:border-ink/10 transition-all" style={{ animation: `fadeInUp 0.4s cubic-bezier(0.16,1,0.3,1) both ${i * 0.03}s` }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: s.bg }}><s.icon className="w-4 h-4" style={{ color: s.color }} /></div>
              </div>
              <p className="text-xl font-normal text-ink tracking-tight">{s.value}</p>
              <p className="text-xs text-slate mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-normal text-ink">{tx({ it: "Crescita Iscritti", en: "Subscriber growth" })}</h2>
                <p className="text-[11px] text-slate mt-0.5">{tx({ it: "Ultimi 7 giorni", en: "Last 7 days" })}</p>
              </div>
              <span className="flex items-center gap-1 text-xs text-green-400 bg-green-500/10 px-2.5 py-1 rounded-full">
                <ArrowUp className="w-3 h-3" /> {data.growthRate}%
              </span>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.subscriberHistory} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs><linearGradient id="ytSubGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#FF0000" stopOpacity={0.25} /><stop offset="95%" stopColor="#FF0000" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--nb-line)" />
                  <XAxis dataKey="name" tickFormatter={(n: string) => dayLabel(n, language)} stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--nb-paper)', border: '1px solid rgba(255,0,0,0.3)', borderRadius: '12px', color: 'var(--nb-ink)', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="value" stroke="#FF0000" strokeWidth={2} fillOpacity={1} fill="url(#ytSubGrad)" dot={false} activeDot={{ r: 4, fill: '#FF0000', strokeWidth: 2, stroke: 'var(--nb-paper)' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-normal text-ink">{tx({ it: "Visualizzazioni Giornaliere", en: "Daily views" })}</h2>
                <p className="text-[11px] text-slate mt-0.5">{tx({ it: "Ultimi 7 giorni", en: "Last 7 days" })}</p>
              </div>
              <span className="flex items-center gap-1 text-xs text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full">
                <TrendingUp className="w-3 h-3" /> {(data.views / data.videos / 7).toFixed(0)}/gg
              </span>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.viewsHistory} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs><linearGradient id="ytViewsGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} /><stop offset="95%" stopColor="#2563eb" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--nb-line)" />
                  <XAxis dataKey="name" tickFormatter={(n: string) => dayLabel(n, language)} stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--nb-paper)', border: '1px solid rgba(37,99,235,0.3)', borderRadius: '12px', color: 'var(--nb-ink)', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#ytViewsGrad)" dot={false} activeDot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: 'var(--nb-paper)' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-4 h-4 text-red-400" />
              <h2 className="text-sm font-normal text-ink">{tx({ it: "Performance Canale", en: "Channel performance" })}</h2>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5"><span className="text-slate">{tx({ it: "Watch Time Totale", en: "Total watch time" })}</span><span className="text-ink">{(data.watchTime / 60).toFixed(0)} ore</span></div>
                <div className="h-2 bg-ink/5 rounded-full overflow-hidden"><div className="h-full bg-red-500 rounded-full" style={{ width: `${Math.min(100, (data.watchTime / 60000) * 100)}%` }} /></div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5"><span className="text-slate">{tx({ it: "Durata Media Visione", en: "Average view duration" })}</span><span className="text-ink">{data.avgViewDuration} min</span></div>
                <div className="h-2 bg-ink/5 rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.min(100, (data.avgViewDuration / 15) * 100)}%` }} /></div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5"><span className="text-slate">{tx({ it: "Impressions", en: "Impressions" })}</span><span className="text-ink">{data.impressions.toLocaleString()}</span></div>
                <div className="h-2 bg-ink/5 rounded-full overflow-hidden"><div className="h-full bg-purple-500 rounded-full" style={{ width: '100%' }} /></div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5"><span className="text-slate">{tx({ it: 'CTR impressioni', en: 'Impressions CTR' })}</span><span className="text-ink">{data.clickThroughRate}%</span></div>
                <div className="h-2 bg-ink/5 rounded-full overflow-hidden"><div className="h-full bg-green-500 rounded-full" style={{ width: `${Math.min(100, data.clickThroughRate * 5)}%` }} /></div>
              </div>
            </div>
          </div>

          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Search className="w-4 h-4 text-blue-400" />
              <h2 className="text-sm font-normal text-ink">{tx({ it: "Fonti di Traffico", en: "Traffic sources" })}</h2>
            </div>
            <div className="space-y-3">
              {trafficData.map((source, i) => (
                <div key={source.source}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate">{source.source}</span>
                    <span className="text-ink">{source.percentage}%</span>
                  </div>
                  <div className="h-1.5 bg-ink/5 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${source.percentage}%`, background: COLORS[i % COLORS.length] }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-ink/[0.06]">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-slate">{tx({ it: "Frequenza Caricamento", en: "Upload frequency" })}</span>
                <span className="text-ink">{data.uploadFrequency}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate">{tx({ it: "Like/Video", en: "Likes per video" })}</span>
                <span className="text-ink">{Math.floor(data.likes / data.videos).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-4 h-4 text-red-400" />
              <h2 className="text-sm font-normal text-ink">{tx({ it: "Ripartizione Engagement", en: "Engagement breakdown" })}</h2>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={[
                    { name: tx({ it: "Like", en: "Likes" }), value: data.likes, color: '#2563eb' },
                    { name: tx({ it: "Commenti", en: "Comments" }), value: data.comments, color: '#f97316' },
                    { name: tx({ it: "Visualizzazioni", en: "Views" }), value: Math.floor(data.views * 0.01), color: '#FF0000' },
                  ]} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={4} dataKey="value">
                    {[{ color: '#2563eb' }, { color: '#f97316' }, { color: '#FF0000' }].map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'var(--nb-paper)', border: '1px solid var(--nb-line)', borderRadius: '12px', color: 'var(--nb-ink)', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-1">
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#2563eb]" /><span className="text-[11px] text-slate">{tx({ it: "Like", en: "Likes" })}</span></div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#f97316]" /><span className="text-[11px] text-slate">{tx({ it: "Commenti", en: "Comments" })}</span></div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#FF0000]" /><span className="text-[11px] text-slate">Views (1%)</span></div>
            </div>
          </div>
        </div>

        <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-normal text-ink">{tx({ it: 'Top video', en: 'Top videos' })}</h2>
              <p className="text-[11px] text-slate mt-0.5">{tx({ it: "I 5 video con più visualizzazioni", en: "The 5 most-viewed videos" })}</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink/[0.06]">
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">{tx({ it: "Titolo", en: "Title" })}</th>
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">{tx({ it: "Visualizzazioni", en: "Views" })}</th>
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">{tx({ it: "Like", en: "Likes" })}</th>
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">{tx({ it: "Commenti", en: "Comments" })}</th>
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">{tx({ it: "Rapporto L/V", en: "Like/view ratio" })}</th>
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">{tx({ it: "Data", en: "Date" })}</th>
                </tr>
              </thead>
              <tbody>
                {data.topVideos.map((video) => {
                  const ratio = ((video.likes / video.views) * 100).toFixed(1)
                  return (
                    <tr key={video.id} className="border-b border-ink/[0.04] hover:bg-ink/[0.02] transition-colors">
                      <td className="py-3 text-ink max-w-[250px]">
                        <div className="flex items-center gap-3">
                          {video.thumbnail ? (
                            <img src={video.thumbnail} alt="" className="w-10 h-10 rounded-lg object-cover bg-ink/5" />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-ink/5 flex items-center justify-center">
                              <Video className="w-4 h-4 text-slate" />
                            </div>
                          )}
                          <span className="truncate">{video.title}</span>
                        </div>
                      </td>
                      <td className="py-3 text-ink">{video.views.toLocaleString()}</td>
                      <td className="py-3 text-ink">{video.likes.toLocaleString()}</td>
                      <td className="py-3 text-ink">{video.comments.toLocaleString()}</td>
                      <td className="py-3"><span className="text-green-400">{ratio}%</span></td>
                      <td className="py-3 text-slate text-[11px]">{video.date}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Video className="w-4 h-4 text-red-400" />
              <h2 className="text-sm font-normal text-ink">{tx({ it: 'Confronto video', en: 'Video comparison' })}</h2>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.topVideos} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--nb-line)" />
                  <XAxis dataKey="title" stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 10 }} axisLine={false} tickLine={false} interval={0} angle={-15} textAnchor="end" height={60} />
                  <YAxis stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--nb-paper)', border: '1px solid var(--nb-line)', borderRadius: '12px', color: 'var(--nb-ink)', fontSize: '12px' }} />
                  <Bar dataKey="views" fill="#FF0000" radius={[4, 4, 0, 0]} barSize={16} />
                  <Bar dataKey="likes" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Share2 className="w-4 h-4 text-orange-400" />
              <h2 className="text-sm font-normal text-ink">{tx({ it: "Suggerimenti", en: "Tips" })}</h2>
            </div>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-ink/[0.03] border border-ink/[0.06]">
                <p className="text-sm text-ink flex items-center gap-2"><TrendingUp className="w-4 h-4 text-green-400 flex-shrink-0" /> Il tuo CTR è del {data.clickThroughRate}%</p>
                <p className="text-xs text-slate mt-1">{data.clickThroughRate > 5 ? tx({ it: "Ottimo! I tuoi titoli e thumbnail stanno funzionando bene.", en: "Your titles and thumbnails are working." }) : tx({ it: "Prova a ottimizzare thumbnail e titoli per aumentare il tasso di clic.", en: "Rework thumbnails and titles to raise your click-through rate." })}</p>
              </div>
              <div className="p-3 rounded-xl bg-ink/[0.03] border border-ink/[0.06]">
                <p className="text-sm text-ink flex items-center gap-2"><Clock className="w-4 h-4 text-cyan-400 flex-shrink-0" /> Durata media visione: {data.avgViewDuration} min</p>
                <p className="text-xs text-slate mt-1">{data.avgViewDuration > 6 ? tx({ it: "Ottima fidelizzazione! I tuoi contenuti intrattengono il pubblico.", en: "Strong retention: your videos hold attention." }) : tx({ it: "Prova a rendere i video più coinvolgenti nei primi minuti.", en: "Make the first minutes of your videos more engaging." })}</p>
              </div>
              <div className="p-3 rounded-xl bg-ink/[0.03] border border-ink/[0.06]">
                <p className="text-sm text-ink flex items-center gap-2"><Search className="w-4 h-4 text-blue-400 flex-shrink-0" /> {tx({ it: "La Ricerca YouTube è la tua fonte principale", en: "YouTube search is your main source" })}</p>
                <p className="text-xs text-slate mt-1">{tx({ it: "Ottimizza titoli, descrizioni e tag per la SEO di YouTube per sfruttare al meglio il traffico da ricerca.", en: "Optimise titles, descriptions and tags for YouTube search to make the most of it." })}</p>
              </div>
              <div className="p-3 rounded-xl bg-ink/[0.03] border border-ink/[0.06]">
                <p className="text-sm text-ink flex items-center gap-2"><Calendar className="w-4 h-4 text-orange-400 flex-shrink-0" /> Carichi {data.uploadFrequency}</p>
                <p className="text-xs text-slate mt-1">{tx({ it: "La consistenza è fondamentale. Mantieni un programma di pubblicazione regolare per far crescere il canale.", en: "Consistency matters. Keep a regular upload schedule to grow the channel." })}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
