import { ImageResponse } from 'next/og'

// Shared 1200x630 social preview card, rendered to PNG at build time.

export const OG_SIZE = { width: 1200, height: 630 }

export function ogCard({
  title,
  subtitle,
}: {
  title: string
  subtitle: string
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#ffffff',
          color: '#09090b',
        }}
      >
        <div style={{ fontSize: 30, color: '#71717a' }}>snehil-shah.me</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              fontSize: 68,
              letterSpacing: -2,
              lineHeight: 1.1,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 32, color: '#71717a' }}>{subtitle}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  )
}
