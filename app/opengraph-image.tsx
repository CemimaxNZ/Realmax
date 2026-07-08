import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/content';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          background:
            'radial-gradient(circle at top right, rgba(24,219,203,0.4), transparent 30%), linear-gradient(135deg, #111827 0%, #18dbcb 100%)',
          color: '#fff',
          padding: '64px'
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: '0.24em', textTransform: 'uppercase', opacity: 0.75 }}>
          Auckland, New Zealand
        </div>
        <div style={{ fontSize: 74, lineHeight: 1, fontWeight: 700, marginTop: 18 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 30, lineHeight: 1.35, maxWidth: 920, marginTop: 22, opacity: 0.9 }}>
          Premium flooring, waterproofing and tiling for residential and commercial construction projects.
        </div>
      </div>
    ),
    size
  );
}
