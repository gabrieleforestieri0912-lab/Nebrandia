import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Nebrandia, il sistema operativo del tuo personal brand'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F1F1F6',
          color: '#17142B',
          padding: '72px 80px',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <svg width="64" height="64" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="16" fill="#17142B" />
            <path d="M18 46V18l28 28V18" fill="none" stroke="#F1F1F6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 18l28 28" fill="none" stroke="#E4405F" strokeWidth="6" strokeLinecap="round" />
            <circle cx="46" cy="18" r="4.5" fill="#B9AEF2" />
          </svg>
          <div style={{ fontSize: '40px', fontWeight: 800, letterSpacing: '-1.5px' }}>Nebrandia</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '900px' }}>
          <div style={{ fontSize: '84px', fontWeight: 800, lineHeight: 1, letterSpacing: '-3.5px' }}>
            Il tuo nome merita un piano editoriale.
          </div>
          <div style={{ marginTop: '28px', fontSize: '30px', color: '#5F5B76' }}>
            Brand kit, calendario, studio AI e analytics per creator, freelance e founder.
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            right: '-80px',
            top: '-80px',
            width: '420px',
            height: '420px',
            borderRadius: '9999px',
            background: '#B9AEF2',
            opacity: 0.45,
          }}
        />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '14px', background: '#E4405F' }} />
      </div>
    ),
    { ...size }
  )
}
