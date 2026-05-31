import { useState } from 'react';
import { districts } from '../data/districts';
import { calculateOverallApproval, approvalColor } from '../utils/scoring';

export default function IntroScreen({ onStart }) {
  const [playerName, setPlayerName] = useState('');
  const [selected, setSelected] = useState(districts[0]);

  function handleStart() {
    const name = playerName.trim() ? `Rep. ${playerName.trim()}` : 'Rep. Player';
    onStart(selected, name);
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f4f3ef', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>

        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#c8c7c0', marginBottom: '14px' }}>
            Congressional App Challenge 2025
          </div>
          <h1 style={{ fontSize: '38px', fontWeight: '600', letterSpacing: '-0.04em', lineHeight: 1, color: '#18171a', marginBottom: '14px' }}>
            PoliSim
          </h1>
          <p style={{ fontSize: '14px', lineHeight: 1.7, color: '#8a8980', maxWidth: '340px' }}>
            Step into the role of a U.S. Representative. Vote on real bills, manage constituent approval across six groups, and win re-election.
          </p>
        </div>

        {/* Name */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontSize: '10px', fontWeight: '600', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#c8c7c0', marginBottom: '8px' }}>
            Your name
          </label>
          <input
            type="text"
            value={playerName}
            onChange={e => setPlayerName(e.target.value)}
            placeholder="e.g. Williams, Chen, Johnson"
            maxLength={30}
            style={{
              width: '100%', padding: '10px 14px', fontSize: '14px', color: '#18171a',
              background: '#fff', border: '1px solid #e8e7e2', borderRadius: '4px',
              outline: 'none', transition: 'border-color 0.1s',
            }}
            onFocus={e => { e.target.style.borderColor = '#a8a7a0'; }}
            onBlur={e => { e.target.style.borderColor = '#e8e7e2'; }}
          />
        </div>

        {/* District */}
        <div style={{ marginBottom: '28px' }}>
          <label style={{ display: 'block', fontSize: '10px', fontWeight: '600', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#c8c7c0', marginBottom: '8px' }}>
            Choose your district
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {districts.map(d => {
              const overall = calculateOverallApproval(d.startingApproval);
              const isSelected = selected.id === d.id;
              const aColor = approvalColor(overall);
              return (
                <button
                  key={d.id}
                  onClick={() => setSelected(d)}
                  style={{
                    width: '100%', textAlign: 'left', padding: '11px 14px',
                    background: isSelected ? '#fff' : 'transparent',
                    border: `1px solid ${isSelected ? '#d8d7d2' : 'transparent'}`,
                    borderRadius: '4px', cursor: 'pointer', transition: 'all 0.1s',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                      <span style={{ fontSize: '13px', fontWeight: isSelected ? '600' : '400', color: isSelected ? '#18171a' : '#4a4a50' }}>
                        {d.name}
                      </span>
                      <span style={{ fontSize: '11px', color: '#c8c7c0' }}>{d.state}</span>
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: aColor, fontVariantNumeric: 'tabular-nums' }}>
                      {overall}%
                    </span>
                  </div>
                  {isSelected && (
                    <p style={{ fontSize: '12px', lineHeight: 1.6, color: '#8a8980', marginTop: '6px' }}>{d.bio}</p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handleStart}
          style={{
            width: '100%', padding: '15px', background: '#18171a', color: '#fff',
            border: 'none', borderRadius: '12px', fontSize: '15px', fontWeight: '700',
            letterSpacing: '0.01em', cursor: 'pointer', transition: 'background 0.1s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#2d2c30'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#18171a'; }}
        >
          Begin Term
        </button>

        <p style={{ fontSize: '11px', color: '#d8d7d2', textAlign: 'center', marginTop: '16px', letterSpacing: '0.04em' }}>
          10 bills · ~8 minutes
        </p>
      </div>
    </div>
  );
}
