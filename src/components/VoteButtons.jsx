import { useState } from 'react';

const VOTES = [
  {
    vote: 'YES',
    label: 'Yes',
    confirm: 'Confirm Yes',
    idle:   { border: '#86efac', color: '#15803d', bg: '#f0fdf4' },
    active: { border: '#15803d', color: '#fff',    bg: '#15803d' },
  },
  {
    vote: 'NO',
    label: 'No',
    confirm: 'Confirm No',
    idle:   { border: '#fca5a5', color: '#b91c1c', bg: '#fff1f2' },
    active: { border: '#b91c1c', color: '#fff',    bg: '#b91c1c' },
  },
  {
    vote: 'ABSTAIN',
    label: 'Abstain',
    confirm: 'Confirm Abstain',
    idle:   { border: '#cbd5e1', color: '#475569', bg: '#f8fafc' },
    active: { border: '#475569', color: '#fff',    bg: '#475569' },
  },
];

export default function VoteButtons({ onVote, onHoverVote, disabled }) {
  const [pending, setPending] = useState(null);

  function handleClick(v) {
    if (pending === v) {
      setPending(null);
      onHoverVote(null);
      onVote(v);
    } else {
      setPending(v);
      onHoverVote(v);
    }
  }

  function cancel() {
    setPending(null);
    onHoverVote(null);
  }

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
        {VOTES.map(({ vote, label, confirm, idle, active }) => {
          const isActive = pending === vote;
          const s = isActive ? active : idle;
          return (
            <button
              key={vote}
              onClick={() => handleClick(vote)}
              disabled={disabled}
              style={{
                padding: '14px 8px',
                border: `2px solid ${s.border}`,
                borderRadius: '12px',
                background: s.bg,
                color: s.color,
                fontSize: '14px',
                fontWeight: '700',
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.5 : 1,
                transition: 'all 0.15s ease',
                letterSpacing: '0.01em',
              }}
            >
              {isActive ? (
                <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                  <span style={{ fontSize: '9px', opacity: 0.75, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: '600' }}>tap again</span>
                  <span>{confirm}</span>
                </span>
              ) : label}
            </button>
          );
        })}
      </div>

      {pending && (
        <button
          onClick={cancel}
          style={{ display: 'block', width: '100%', marginTop: '8px', fontSize: '11px', color: '#c8c7c0', background: 'none', border: 'none', cursor: 'pointer', padding: '4px', letterSpacing: '0.04em' }}
        >
          Cancel
        </button>
      )}

      <p style={{ fontSize: '11px', color: '#c8c7c0', textAlign: 'center', marginTop: '8px', letterSpacing: '0.03em' }}>
        Tap once to preview · tap again to confirm
      </p>
    </div>
  );
}
