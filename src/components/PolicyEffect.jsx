import { useState, useEffect } from 'react';

function EffectItem({ effect, index }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), index * 400);
    return () => clearTimeout(t);
  }, [index]);

  const positive = effect.positive;
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: '12px',
      padding: '14px 16px', borderRadius: '12px',
      background: positive ? '#f0fdf4' : '#fff1f2',
      border: `2px solid ${positive ? '#86efac' : '#fca5a5'}`,
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(6px)',
      transition: 'opacity 0.4s ease, transform 0.4s ease',
    }}>
      <div style={{
        width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0, marginTop: '1px',
        background: positive ? '#15803d' : '#b91c1c',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontSize: '11px', fontWeight: '800',
      }}>
        {positive ? '+' : '–'}
      </div>
      <div>
        <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', color: positive ? '#15803d' : '#b91c1c', marginBottom: '4px' }}>
          Policy Effect
        </div>
        <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#374151' }}>{effect.text}</p>
      </div>
    </div>
  );
}

export default function PolicyEffect({ effects }) {
  if (!effects?.length) return null;
  return (
    <div>
      <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c8c7c0', marginBottom: '8px' }}>
        Delayed Results
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
        {effects.map((item, i) => <EffectItem key={i} effect={item.effect} index={i} />)}
      </div>
    </div>
  );
}
