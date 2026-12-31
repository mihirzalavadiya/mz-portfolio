import { ImageResponse } from 'next/og';

export const alt = 'Mihir Zalavadiya — Full-Stack Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#08080a',
          backgroundImage:
            'radial-gradient(circle at 75% 20%, rgba(124,116,255,0.35), transparent 55%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: 28,
            color: '#a78bfa',
            fontWeight: 600,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '9999px',
              background: '#22c55e',
            }}
          />
          Available for Work
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 92,
            fontWeight: 800,
            marginTop: 28,
            lineHeight: 1.05,
          }}
        >
          Mihir Zalavadiya
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 46,
            fontWeight: 700,
            marginTop: 8,
            color: '#8b5cf6',
          }}
        >
          Full-Stack Engineer
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 30,
            marginTop: 24,
            color: '#a1a1aa',
            maxWidth: 820,
          }}
        >
          Building pixel-perfect, engaging & accessible digital experiences with
          React and Next.js.
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 'auto',
            fontSize: 26,
            color: '#71717a',
          }}
        >
          mihirzalavadiya.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}
