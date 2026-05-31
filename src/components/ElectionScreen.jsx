import { approvalColor, approvalLabel, GROUP_NAMES, GROUP_COLORS } from '../utils/scoring';
import { downloadShareCard } from '../utils/shareCard';

function GroupRow({ groupKey, value, startValue }) {
  const delta = value - startValue;
  const color = approvalColor(value);
  const groupColor = GROUP_COLORS[groupKey] || '#8a8a99';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '9px 0', borderBottom: '1px solid #f4f3ef' }}>
      <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: groupColor, flexShrink: 0, boxShadow: `0 0 0 2px ${groupColor}33` }} />
      <span style={{ fontSize: '12px', fontWeight: '500', color: '#374151', width: '118px', flexShrink: 0 }}>{GROUP_NAMES[groupKey]}</span>
      <div style={{ flex: 1, height: '7px', background: '#f0efe9', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${value}%`, background: groupColor, opacity: 0.85, borderRadius: '4px', transition: 'width 0.7s ease' }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', width: '54px', justifyContent: 'flex-end' }}>
        <span style={{ fontSize: '11px', fontWeight: '500', color: delta > 0 ? '#4a7c59' : delta < 0 ? '#8b3a3a' : '#c8c7c0', fontVariantNumeric: 'tabular-nums' }}>
          {delta > 0 ? '+' : ''}{delta}
        </span>
        <span style={{ fontSize: '12px', fontWeight: '600', color, fontVariantNumeric: 'tabular-nums' }}>{value}%</span>
      </div>
    </div>
  );
}

const card = { background: '#fff', border: '2px solid #e8e7e2', borderRadius: '14px', padding: '20px 24px', marginBottom: '10px' };

export default function ElectionScreen({ state, onRestart }) {
  const { approval, district, playerName, voteHistory } = state;
  const overall = approval.overall;
  const color = approvalColor(overall);
  const won = overall >= 55;
  const startApproval = district?.startingApproval || {};

  const yesCount = voteHistory.filter(v => v.vote === 'YES').length;
  const noCount  = voteHistory.filter(v => v.vote === 'NO').length;
  const absCount = voteHistory.filter(v => v.vote === 'ABSTAIN').length;

  return (
    <div style={{ minHeight: '100vh', background: '#f4f3ef', padding: '40px 16px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>

        {/* Result */}
        <div style={{ ...card, textAlign: 'center', paddingTop: '32px', paddingBottom: '28px' }}>
          <div style={{ fontSize: '52px', fontWeight: '700', letterSpacing: '-0.04em', color, fontVariantNumeric: 'tabular-nums', lineHeight: 1, marginBottom: '8px' }}>
            {overall}%
          </div>
          <div style={{ fontSize: '10px', fontWeight: '600', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c8c7c0', marginBottom: '14px' }}>
            Final Approval · {approvalLabel(overall)}
          </div>
          <div style={{
            display: 'inline-block', fontSize: '12px', fontWeight: '500', padding: '6px 14px', borderRadius: '20px',
            background: won ? '#f2f8f4' : '#f8f2f2',
            color: won ? '#4a7c59' : '#8b3a3a',
            border: `1px solid ${won ? '#b8d4c4' : '#d4b8b8'}`,
            marginBottom: '12px',
          }}>
            {won ? 'Re-election won' : `Seat lost — needed ${55 - overall} more points`}
          </div>
          <div style={{ fontSize: '12px', color: '#c8c7c0' }}>
            {playerName} · {district?.name}, {district?.state}
          </div>
        </div>

        {/* Groups */}
        <div style={card}>
          <div style={{ fontSize: '10px', fontWeight: '600', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c8c7c0', marginBottom: '4px' }}>
            By Group
          </div>
          {Object.keys(approval.groups).map(k => (
            <GroupRow key={k} groupKey={k} value={approval.groups[k]} startValue={startApproval[k] || 60} />
          ))}
        </div>

        {/* Votes */}
        <div style={card}>
          <div style={{ fontSize: '10px', fontWeight: '600', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c8c7c0', marginBottom: '14px' }}>
            Voting Record
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '16px' }}>
            {[
              { label: 'Yes',     count: yesCount, color: '#4a7c59', bg: '#f2f8f4', border: '#b8d4c4' },
              { label: 'No',      count: noCount,  color: '#8b3a3a', bg: '#f8f2f2', border: '#d4b8b8' },
              { label: 'Abstain', count: absCount,  color: '#8a8980', bg: '#f4f3ef', border: '#d8d7d2' },
            ].map(({ label, count, color: c, bg, border }) => (
              <div key={label} style={{ background: bg, border: `1px solid ${border}`, borderRadius: '4px', padding: '12px 8px', textAlign: 'center' }}>
                <div style={{ fontSize: '22px', fontWeight: '700', color: c, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em' }}>{count}</div>
                <div style={{ fontSize: '10px', color: '#c8c7c0', marginTop: '2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {voteHistory.map(({ billTitle, vote, approvalBefore, approvalAfter }, i) => {
              const delta = approvalAfter - approvalBefore;
              const vColor = vote === 'YES' ? '#4a7c59' : vote === 'NO' ? '#8b3a3a' : '#8a8980';
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
                  <span style={{ flex: 1, color: '#8a8980', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{billTitle}</span>
                  <span style={{ fontWeight: '600', color: vColor, flexShrink: 0 }}>{vote}</span>
                  <span style={{ width: '36px', textAlign: 'right', flexShrink: 0, color: delta > 0 ? '#4a7c59' : delta < 0 ? '#8b3a3a' : '#c8c7c0', fontVariantNumeric: 'tabular-nums' }}>
                    {delta > 0 ? '+' : ''}{delta}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <button
            onClick={() => downloadShareCard(state)}
            style={{ width: '100%', padding: '14px', background: '#18171a', color: '#fff', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: '700', letterSpacing: '0.02em', cursor: 'pointer' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#2d2c30'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#18171a'; }}
          >
            Download Score Card
          </button>
          <button
            onClick={onRestart}
            style={{ width: '100%', padding: '14px', background: 'transparent', color: '#64748b', border: '2px solid #e2e8f0', borderRadius: '12px', fontSize: '14px', fontWeight: '600', letterSpacing: '0.02em', cursor: 'pointer' }}
          >
            Play Again
          </button>
        </div>

        <p style={{ textAlign: 'center', fontSize: '11px', color: '#d8d7d2', marginTop: '24px', letterSpacing: '0.04em' }}>
          PoliSim · 2025 Congressional App Challenge · CA-03
        </p>
      </div>
    </div>
  );
}
