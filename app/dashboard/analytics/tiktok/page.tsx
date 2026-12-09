'use client'

import { useState, useEffect } from 'react'
import { dayLabel } from '@/lib/i18n/days'
import { useRouter } from 'next/navigation'
import { Users, Eye, Heart, Music, TrendingUp, Clock, ArrowUp, Loader2, Activity, Target, BarChart3, Share2, Play, Tag } from 'lucide-react'
import { TiktokIcon } from '@/lib/icons'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useLanguage, useTx } from '@/context/LanguageContext'

interface TikTokDetailed {
  followers: number; following: number; likes: number; videos: number; engagement: number
  avgWatchTime: number; completionRate: number; shareRate: number; commentRate: number; profileViews: number
  trendingVideos: { id: string; plays: number; likes: number; shares: number; comments: number; date: string }[]
  topHashtags: { tag: string; count: number }[]
  bestPostingTime: string; growthRate: number
  followerHistory: { name: string; value: number }[]
  engagementHistory: { name: string; value: number }[]
}

export default function TikTokAnalyticsPage() {
  const tx = useTx()
  const { language } = useLanguage()
  const router = useRouter()
  const [data, setData] = useState<TikTokDetailed | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetch('/api/analytics?platform=tiktok').then(r => r.json()).then(setData).catch(console.error).finally(() => setLoading(false)) }, [])

  if (loading) return (
    <ProtectedRoute><div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-cyan-400" /></div></ProtectedRoute>
  )

  if (!data) return (
    <ProtectedRoute>
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <TiktokIcon className="w-12 h-12 text-slate" />
        <p className="text-slate">{tx({ it: "Connetti TikTok per vedere le analitiche", en: "Connect TikTok to see analytics" })}</p>
        <button onClick={() => router.push('/dashboard/connect')} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-zinc-800 to-black text-white text-sm border border-ink/10">{tx({ it: "Connetti TikTok", en: "Connect TikTok" })}</button>
      </div>
    </ProtectedRoute>
  )

  const statCards = [
    { label: tx({ it: "Follower", en: "Followers" }), value: data.followers.toLocaleString(), icon: Users, color: '#69C9D0', bg: 'rgba(105,201,208,0.1)' },
    { label: tx({ it: "Mi Piace Totali", en: "Total likes" }), value: data.likes.toLocaleString(), icon: Heart, color: '#EE1D52', bg: 'rgba(238,29,82,0.1)' },
    { label: tx({ it: "Video Pubblicati", en: "Videos published" }), value: data.videos.toLocaleString(), icon: Play, color: '#69C9D0', bg: 'rgba(105,201,208,0.1)' },
    { label: tx({ it: "Engagement", en: "Engagement" }), value: `${data.engagement}%`, icon: Activity, color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
    { label: tx({ it: "Watch Time Medio", en: "Average watch time" }), value: `${data.avgWatchTime}s`, icon: Clock, color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
    { label: tx({ it: "Tasso Completamento", en: "Completion rate" }), value: `${data.completionRate}%`, icon: TrendingUp, color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
    { label: tx({ it: "Share Rate", en: "Share rate" }), value: `${data.shareRate}%`, icon: Share2, color: '#f97316', bg: 'rgba(249,115,22,0.1)' },
    { label: tx({ it: "Visite Profilo", en: "Profile visits" }), value: data.profileViews.toLocaleString(), icon: Eye, color: '#EE1D52', bg: 'rgba(238,29,82,0.1)' },
  ]

  return (
    <ProtectedRoute>
      <div className="space-y-6 pb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center shadow-lg shadow-zinc-900/50 border border-ink/10">
              <TiktokIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-normal text-ink tracking-tight">TikTok Analytics</h1>
              <p className="text-sm text-slate">{tx({ it: "Metriche dettagliate e performance del profilo", en: "Detailed metrics and profile performance" })}</p>
            </div>
          </div>
          <button onClick={() => router.push('/dashboard/analytics')} className="px-4 py-2 rounded-xl border border-ink/10 text-ink/75 text-sm hover:bg-ink/5 transition-all">{tx({ it: "← Panoramica", en: "← Overview" })}</button>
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
                <h2 className="text-sm font-normal text-ink">{tx({ it: "Crescita Follower", en: "Follower growth" })}</h2>
                <p className="text-[11px] text-slate mt-0.5">{tx({ it: "Ultimi 7 giorni", en: "Last 7 days" })}</p>
              </div>
              <span className="flex items-center gap-1 text-xs text-green-400 bg-green-500/10 px-2.5 py-1 rounded-full">
                <ArrowUp className="w-3 h-3" /> {data.growthRate}%
              </span>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.followerHistory} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs><linearGradient id="ttFollowerGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#69C9D0" stopOpacity={0.25} /><stop offset="95%" stopColor="#69C9D0" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--nb-line)" />
                  <XAxis dataKey="name" tickFormatter={(n: string) => dayLabel(n, language)} stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--nb-paper)', border: '1px solid rgba(105,201,208,0.3)', borderRadius: '12px', color: 'var(--nb-ink)', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="value" stroke="#69C9D0" strokeWidth={2} fillOpacity={1} fill="url(#ttFollowerGrad)" dot={false} activeDot={{ r: 4, fill: '#69C9D0', strokeWidth: 2, stroke: 'var(--nb-paper)' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-normal text-ink">{tx({ it: "Engagement Rate", en: "Engagement rate" })}</h2>
                <p className="text-[11px] text-slate mt-0.5">{tx({ it: "Ultimi 7 giorni", en: "Last 7 days" })}</p>
              </div>
              <span className="flex items-center gap-1 text-xs text-green-400 bg-green-500/10 px-2.5 py-1 rounded-full">
                <TrendingUp className="w-3 h-3" /> {data.engagement}%
              </span>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.engagementHistory} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs><linearGradient id="ttEngGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#EE1D52" stopOpacity={0.25} /><stop offset="95%" stopColor="#EE1D52" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--nb-line)" />
                  <XAxis dataKey="name" tickFormatter={(n: string) => dayLabel(n, language)} stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} domain={[0, 'auto']} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--nb-paper)', border: '1px solid rgba(238,29,82,0.3)', borderRadius: '12px', color: 'var(--nb-ink)', fontSize: '12px' }} formatter={(v: number) => [`${v}%`, tx({ it: "Engagement", en: "Engagement" })]} />
                  <Area type="monotone" dataKey="value" stroke="#EE1D52" strokeWidth={2} fillOpacity={1} fill="url(#ttEngGrad)" dot={false} activeDot={{ r: 4, fill: '#EE1D52', strokeWidth: 2, stroke: 'var(--nb-paper)' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-normal text-ink">{tx({ it: 'Performance video', en: 'Video performance' })}</h2>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5"><span className="text-slate">{tx({ it: "Watch Time Medio", en: "Average watch time" })}</span><span className="text-ink">{data.avgWatchTime}s</span></div>
                <div className="h-2 bg-ink/5 rounded-full overflow-hidden"><div className="h-full bg-cyan-500 rounded-full" style={{ width: `${Math.min(100, (data.avgWatchTime / 60) * 100)}%` }} /></div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5"><span className="text-slate">{tx({ it: 'Completamento video', en: 'Video completion' })}</span><span className="text-ink">{data.completionRate}%</span></div>
                <div className="h-2 bg-ink/5 rounded-full overflow-hidden"><div className="h-full bg-purple-500 rounded-full" style={{ width: `${data.completionRate}%` }} /></div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5"><span className="text-slate">{tx({ it: "Share Rate", en: "Share rate" })}</span><span className="text-ink">{data.shareRate}%</span></div>
                <div className="h-2 bg-ink/5 rounded-full overflow-hidden"><div className="h-full bg-orange-500 rounded-full" style={{ width: `${Math.min(100, data.shareRate * 10)}%` }} /></div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5"><span className="text-slate">{tx({ it: "Comment Rate", en: "Comment rate" })}</span><span className="text-ink">{data.commentRate}%</span></div>
                <div className="h-2 bg-ink/5 rounded-full overflow-hidden"><div className="h-full bg-pink-500 rounded-full" style={{ width: `${Math.min(100, data.commentRate * 10)}%` }} /></div>
              </div>
            </div>
          </div>

          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Music className="w-4 h-4 text-pink-400" />
              <h2 className="text-sm font-normal text-ink">{tx({ it: "Hashtag Più Usati", en: "Most used hashtags" })}</h2>
            </div>
            <div className="space-y-3">
              {data.topHashtags.map((h, i) => (
                <div key={h.tag} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate w-4">#{i + 1}</span>
                    <span className="text-sm text-ink font-mono">{h.tag}</span>
                  </div>
                  <span className="text-xs text-slate">{h.count} video</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-ink/[0.06]">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-slate">{tx({ it: "Crescita Settimanale", en: "Weekly growth" })}</span>
                <span className="text-green-400">+{data.growthRate}%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate">{tx({ it: "Miglior orario", en: "Best time" })}</span>
                <span className="text-ink">{data.bestPostingTime}</span>
              </div>
            </div>
          </div>

          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-normal text-ink">{tx({ it: "Riepilogo Engagement", en: "Engagement summary" })}</h2>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={[
                    { name: tx({ it: "Like", en: "Likes" }), value: data.likes, color: '#EE1D52' },
                    { name: tx({ it: "Commenti", en: "Comments" }), value: data.trendingVideos.reduce((a, v) => a + v.comments, 0), color: '#69C9D0' },
                    { name: tx({ it: "Share", en: "Shares" }), value: data.trendingVideos.reduce((a, v) => a + v.shares, 0), color: '#f97316' },
                  ]} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={4} dataKey="value">
                    {[
                      { color: '#EE1D52' },
                      { color: '#69C9D0' },
                      { color: '#f97316' },
                    ].map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'var(--nb-paper)', border: '1px solid var(--nb-line)', borderRadius: '12px', color: 'var(--nb-ink)', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-1">
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#EE1D52]" /><span className="text-[11px] text-slate">{tx({ it: "Like", en: "Likes" })}</span></div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#69C9D0]" /><span className="text-[11px] text-slate">{tx({ it: "Commenti", en: "Comments" })}</span></div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#f97316]" /><span className="text-[11px] text-slate">{tx({ it: "Share", en: "Shares" })}</span></div>
            </div>
          </div>
        </div>

        <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-normal text-ink">{tx({ it: "Video Trend", en: "Top videos" })}</h2>
              <p className="text-[11px] text-slate mt-0.5">{tx({ it: "I 5 video con più visualizzazioni", en: "The 5 most-viewed videos" })}</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink/[0.06]">
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">#</th>
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">{tx({ it: "Visualizzazioni", en: "Views" })}</th>
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">{tx({ it: "Like", en: "Likes" })}</th>
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">{tx({ it: "Share", en: "Shares" })}</th>
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">{tx({ it: "Commenti", en: "Comments" })}</th>
                  <th className="text-left text-[11px] text-slate pb-3 font-normal">{tx({ it: "Data", en: "Date" })}</th>
                </tr>
              </thead>
              <tbody>
                {data.trendingVideos.map((video, i) => (
                  <tr key={video.id} className="border-b border-ink/[0.04] hover:bg-ink/[0.02] transition-colors">
                    <td className="py-3 text-ink font-mono text-xs">{i + 1}</td>
                    <td className="py-3 text-ink">{video.plays.toLocaleString()}</td>
                    <td className="py-3 text-ink">{video.likes.toLocaleString()}</td>
                    <td className="py-3 text-ink">{video.shares.toLocaleString()}</td>
                    <td className="py-3 text-ink">{video.comments.toLocaleString()}</td>
                    <td className="py-3 text-slate text-[11px]">{video.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-ink/[0.04] border border-ink/[0.08] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Play className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-normal text-ink">{tx({ it: 'Performance video', en: 'Video performance' })}</h2>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.trendingVideos} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--nb-line)" />
                  <XAxis dataKey="id" stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="transparent" tick={{ fill: 'var(--nb-slate)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--nb-paper)', border: '1px solid var(--nb-line)', borderRadius: '12px', color: 'var(--nb-ink)', fontSize: '12px' }} />
                  <Bar dataKey="plays" fill="#69C9D0" radius={[4, 4, 0, 0]} barSize={20} />
                  <Bar dataKey="likes" fill="#EE1D52" radius={[4, 4, 0, 0]} barSize={20} />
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
                <p className="text-sm text-ink flex items-center gap-2"><Music className="w-4 h-4 text-pink-400 flex-shrink-0" /> Engagement: {data.engagement}%</p>
                <p className="text-xs text-slate mt-1">{data.engagement > 5 ? tx({ it: "Ottimo! I tuoi contenuti risuonano bene col pubblico.", en: "Your videos land well with your audience." }) : tx({ it: "Prova a utilizzare suoni di tendenza per aumentare la portata organica.", en: "Try trending sounds to grow organic reach." })}</p>
              </div>
              <div className="p-3 rounded-xl bg-ink/[0.03] border border-ink/[0.06]">
                <p className="text-sm text-ink flex items-center gap-2"><Clock className="w-4 h-4 text-cyan-400 flex-shrink-0" /> Pubblica verso {data.bestPostingTime}</p>
                <p className="text-xs text-slate mt-1">{tx({ it: "Questo è il momento in cui il tuo pubblico è più attivo su TikTok.", en: "This is when your audience is most active on TikTok." })}</p>
              </div>
              <div className="p-3 rounded-xl bg-ink/[0.03] border border-ink/[0.06]">
                <p className="text-sm text-ink flex items-center gap-2"><BarChart3 className="w-4 h-4 text-blue-400 flex-shrink-0" /> Completamento: {data.completionRate}%</p>
                <p className="text-xs text-slate mt-1">{data.completionRate > 30 ? tx({ it: "I tuoi video tengono l’attenzione. Continua a curare i primi 3 secondi.", en: "Your videos hold attention. Keep the first 3 seconds strong." }) : tx({ it: "Prova video più brevi e un hook più forte nei primi 2 secondi.", en: "Try shorter videos and a stronger hook in the first 2 seconds." })}</p>
              </div>
              <div className="p-3 rounded-xl bg-ink/[0.03] border border-ink/[0.06]">
                <p className="text-sm text-ink flex items-center gap-2"><Tag className="w-4 h-4 text-orange-400 flex-shrink-0" /> {tx({ it: "Usa #fyp e hashtag di nicchia", en: "Use #fyp and niche hashtags" })}</p>
                <p className="text-xs text-slate mt-1">{tx({ it: "Mescola hashtag popolari con hashtag specifici del tuo settore per massimizzare la scopribilità.", en: "Mix popular hashtags with ones specific to your field to be found more easily." })}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
