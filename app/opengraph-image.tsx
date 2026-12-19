import { ImageResponse } from 'next/og';

export const alt = 'Kunal Sinha — Software Developer & Team Lead at CarGurus';
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: 'space-between',
          backgroundColor: '#060a13',
          backgroundImage:
            'radial-gradient(ellipse 65% 45% at 50% 95%, rgba(52, 211, 153, 0.24), transparent 70%), radial-gradient(ellipse 60% 45% at 50% 10%, rgba(59, 130, 246, 0.22), transparent 72%)',
          color: '#faf8f4',
          padding: '56px 64px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
            paddingBottom: '20px',
            fontSize: '18px',
            letterSpacing: '0.18em',
            color: '#d8d5ce',
          }}
        >
          <span style={{ color: '#ffffff', fontWeight: 700 }}>KUNAL SINHA</span>
          <span>BOS · 42.36° N</span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '960px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              fontSize: '18px',
              letterSpacing: '0.14em',
              color: '#d8d5ce',
            }}
          >
            <span>INDEX / 01</span>
            <span
              style={{
                width: '40px',
                height: '1px',
                backgroundColor: 'rgba(255, 255, 255, 0.35)',
              }}
            />
            <span>TEAM LEAD · CARGURUS</span>
          </div>

          <div
            style={{
              fontSize: '56px',
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: '#ffffff',
            }}
          >
            Hi, I’m Kunal. I’m a software developer, tech enthusiast, and team lead at CarGurus.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255, 255, 255, 0.2)',
            paddingTop: '20px',
            fontSize: '18px',
            color: '#d8d5ce',
          }}
        >
          <span>International Dealer Growth · Purdue CS</span>
          <span style={{ color: '#ebd39c' }}>kunal.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
