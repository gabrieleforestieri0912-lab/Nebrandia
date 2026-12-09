/** Le API restituiscono i giorni in italiano (servono anche da chiave): qui la versione inglese per gli assi dei grafici. */
export const DAY_EN: Record<string, string> = { Lun: 'Mon', Mar: 'Tue', Mer: 'Wed', Gio: 'Thu', Ven: 'Fri', Sab: 'Sat', Dom: 'Sun' }

export const dayLabel = (name: string, lang: 'it' | 'en') => (lang === 'en' ? DAY_EN[name] ?? name : name)
