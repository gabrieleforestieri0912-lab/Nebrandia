'use client'

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useLanguage } from '@/context/LanguageContext'
import { dayLabel } from '@/lib/i18n/days'

interface ChartDataPoint {
  name: string
  followers: number
  views: number
}

interface AnalyticsChartProps {
  data: ChartDataPoint[]
  mode: 'followers' | 'views'
}

const modeConfig = {
  followers: { color: '#FF5A1F', label: { it: 'Follower', en: 'Followers' } },
  views: { color: '#0FA9C6', label: { it: 'Visualizzazioni', en: 'Views' } },
}

export default function AnalyticsChart({ data, mode }: AnalyticsChartProps) {
  const { language } = useLanguage()
  const { color } = modeConfig[mode]
  const label = modeConfig[mode].label[language]

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.25} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--nb-line)" />
        <XAxis
          dataKey="name" tickFormatter={(n: string) => dayLabel(n, language)}
          stroke="transparent"
          tick={{ fill: 'var(--nb-slate)', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          stroke="transparent"
          tick={{ fill: 'var(--nb-slate)', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => value >= 1000 ? `${(value / 1000).toFixed(0)}k` : value}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--nb-paper)',
            border: `1px solid ${color}40`,
            borderRadius: '12px',
            color: 'var(--nb-ink)',
            fontSize: '12px',
            padding: '10px 14px',
          }}
          formatter={(value: number) => [
            value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value,
            label,
          ]}
          labelStyle={{ color: 'var(--nb-slate)', marginBottom: '4px', fontSize: '11px' }}
          cursor={{ stroke: `${color}30`, strokeWidth: 1 }}
        />
        <Area
          type="monotone"
          dataKey={mode}
          stroke={color}
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#chartGrad)"
          dot={false}
          activeDot={{ r: 4, fill: color, strokeWidth: 2, stroke: 'var(--nb-paper)' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
