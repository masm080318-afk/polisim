import { useState } from 'react';

const ADVISORS = [
  {
    key: 'maya',
    name: 'Maya',
    role: 'Progressive',
    initials: 'MA',
    color: '#4a7c59',
    borderColor: '#b8d4c4',
    bgColor: '#f2f8f4',
    desc: 'Equity, environment, public investment',
  },
  {
    key: 'rex',
    name: 'Rex',
    role: 'Conservative',
    initials: 'RX',
    color: '#8b5e2a',
    borderColor: '#d4c0a0',
    bgColor: '#faf6ef',
    desc: 'Free markets, fiscal responsibility',
  },
  {
    key: 'patel',
    name: 'Dr. Patel',
    role: 'Nonpartisan',
    initials: 'DP',
    color: '#3a5f8b',
    borderColor: '#a0b8d4',
    bgColor: '#f2f5fa',
    desc: 'Data-driven, no ideology',
  },
];

export default function AdvisorModal({ bill, usesRemaining, onUse, onClose }) {
  const [selected, setSelected] = useState(null);

  function selectAdvisor(adv) {
    if (selected?.key === adv.key) return;
    if (!selected && usesRemaining <= 0) return;
    if (!selected) onUse();
    setSelected(adv);
  }

  const responses = bill?.advisor_responses || {};

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: '16px', background: 'rgba(24,23,26,0.4)', backdropFilter: 'blur(2px)' }}
      className="sm:items-center"
    >
      <div style={{ width: '100%', maxWidth: '480px', background: '#fff', border: '1px solid #e8e7e2', borderRadius: '8px', overflow: 'hidden' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #f0efe9' }}>
          <div>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#18171a' }}>Ask an Advisor</div>
            <div style={{ fontSize: '11px', color: '#c8c7c0', marginTop: '2px' }}>
              {usesRemaining} use{usesRemaining !== 1 ? 's' : ''} remaining
            </div>
          </div>
          <button onClick={onClose} style={{ fontSize: '18px', color: '#c8c7c0', background: 'none', border: 'none', cursor: 'pointer', lineHeight: 1, padding: '4px' }}>×</button>
        </div>

        {/* Advisor tabs */}
        <div style={{ display: 'flex', gap: '8px', padding: '16px 20px', borderBottom: '1px solid #f0efe9' }}>
          {ADVISORS.map(adv => {
            const isSelected = selected?.key === adv.key;
            const canSelect = usesRemaining > 0 || selected;
            return (
              <button
                key={adv.key}
                onClick={() => selectAdvisor(adv)}
                disabled={!canSelect}
                style={{
                  flex: 1, padding: '12px 8px', border: `1px solid ${isSelected ? adv.borderColor : '#e8e7e2'}`,
                  borderRadius: '5px', background: isSelected ? adv.bgColor : '#faf9f6',
                  cursor: canSelect ? 'pointer' : 'not-allowed', opacity: !canSelect ? 0.4 : 1,
                  transition: 'all 0.1s', textAlign: 'center',
                }}
              >
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%', margin: '0 auto 8px',
                  background: isSelected ? adv.borderColor : '#f0efe9',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '10px', fontWeight: '700', color: isSelected ? adv.color : '#a8a7a0',
                  letterSpacing: '0.04em',
                }}>
                  {adv.initials}
                </div>
                <div style={{ fontSize: '12px', fontWeight: '600', color: isSelected ? adv.color : '#6b6a67' }}>{adv.name}</div>
                <div style={{ fontSize: '10px', color: '#c8c7c0', marginTop: '2px' }} className="hidden sm:block">{adv.role}</div>
              </button>
            );
          })}
        </div>

        {/* Response */}
        <div style={{ padding: '20px', minHeight: '100px' }}>
          {selected ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: selected.color }}>{selected.name}</span>
                <span style={{ fontSize: '11px', color: '#c8c7c0' }}>· {selected.desc}</span>
              </div>
              <p style={{
                fontSize: '13px', lineHeight: 1.7, color: '#4a4a50',
                borderLeft: `2px solid ${selected.borderColor}`, paddingLeft: '14px',
              }}>
                {responses[selected.key]}
              </p>
            </div>
          ) : (
            <p style={{ fontSize: '13px', color: '#c8c7c0', textAlign: 'center', paddingTop: '16px' }}>
              {usesRemaining > 0 ? 'Select an advisor above.' : 'No advisor uses remaining this term.'}
            </p>
          )}
        </div>

        <div style={{ padding: '0 20px 16px' }}>
          <p style={{ fontSize: '10px', color: '#d8d7d2', textAlign: 'center', letterSpacing: '0.04em' }}>
            Advisors argue a position — the decision is yours
          </p>
        </div>
      </div>
    </div>
  );
}
