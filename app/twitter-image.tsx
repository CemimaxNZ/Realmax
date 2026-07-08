import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/content';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F8FBFF',
          color: '#111827',
          padding: '56px'
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#18dbcb', fontWeight: 700 }}>
          Realmax Interior
        </div>
        <div>
          <div style={{ fontSize: 68, lineHeight: 1, fontWeight: 700, maxWidth: 880 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 30, lineHeight: 1.4, maxWidth: 860, marginTop: 18, color: '#4B5563' }}>
            Flooring, waterproofing and tiling specialists for premium New Zealand construction projects.
          </div>
        </div>
      </div>
    ),
    size
  );
}
