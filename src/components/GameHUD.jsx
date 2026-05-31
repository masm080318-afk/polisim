import { approvalColor, approvalLabel } from '../utils/scoring';

export default function GameHUD({ state }) {
  const { district, billsPlayed, totalBills, approval, advisorUsesRemaining, playerName } = state;
  const overall = approval.overall;
  const color = approvalColor(overall);
  const billsLeft = totalBills - billsPlayed;

  return (
    <div style={{ background: '#fff', borderBottom: '2px solid #e8e7e2', position: 'sticky', top: 0, zIndex: 40 }}
      className="px-5 py-3 flex items-center justify-between gap-4">

      {/* Brand */}
      <span style={{ fontSize: '15px', fontWeight: '800', letterSpacing: '-0.03em', color: '#18171a' }}>
        PoliSim
      </span>

      {/* Center */}
      <span style={{ fontSize: '12px', color: '#a8a7a0' }} className="hidden sm:block">
        {district?.name} · {playerName}
      </span>

      {/* Right stats */}
      <div className="flex items-center gap-4">
        {/* Approval bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <div style={{ width: '72px', height: '8px', background: '#f0efe9', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${overall}%`,
              background: color,
              borderRadius: '4px',
              transition: 'width 0.6s ease',
            }} />
          </div>
          <span style={{ fontSize: '13px', fontWeight: '700', color, fontVariantNumeric: 'tabular-nums' }}>
            {overall}%
          </span>
        </div>

        {/* Bill counter */}
        <div style={{
          fontSize: '11px', fontWeight: '700', color: '#fff',
          background: '#18171a', padding: '3px 9px', borderRadius: '20px',
          fontVariantNumeric: 'tabular-nums', letterSpacing: '0.02em',
        }}>
          {billsLeft} left
        </div>

        {/* Advisor */}
        <span style={{ fontSize: '11px', fontWeight: '600', color: advisorUsesRemaining > 0 ? '#3b7dd8' : '#c8c7c0' }}
          className="hidden sm:block">
          ★ {advisorUsesRemaining}
        </span>
      </div>
    </div>
  );
}
