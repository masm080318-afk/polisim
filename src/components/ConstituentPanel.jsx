import { GROUP_NAMES, GROUP_COLORS, approvalColor, clamp } from '../utils/scoring';

function GroupRow({ groupKey, currentValue, hoverDelta, flavorText }) {
  const preview = hoverDelta !== null ? clamp(currentValue + hoverDelta) : currentValue;
  const showPreview = hoverDelta !== null;
  const groupColor = GROUP_COLORS[groupKey] || '#8a8a99';
  const delta = hoverDelta;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 0', borderBottom: '1px solid #f4f3ef' }}>
      {/* Dot */}
      <span style={{
        width: '9px', height: '9px', borderRadius: '50%',
        background: groupColor, flexShrink: 0,
        boxShadow: `0 0 0 2px ${groupColor}22`,
      }} />

      {/* Name + flavor */}
      <div style={{ width: '116px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: '500', color: '#3a3a40' }}>{GROUP_NAMES[groupKey]}</div>
        {showPreview && flavorText && (
          <div style={{ fontSize: '10px', color: '#a8a7a0', marginTop: '2px', lineHeight: 1.4 }}>
            {flavorText}
          </div>
        )}
      </div>

      {/* Bar track */}
      <div style={{ flex: 1, position: 'relative', height: '7px', background: '#f0efe9', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, height: '100%', borderRadius: '4px',
          width: `${currentValue}%`, background: groupColor,
          opacity: showPreview ? 0.25 : 0.85, transition: 'width 0.4s ease',
        }} />
        {showPreview && (
          <div style={{
            position: 'absolute', top: 0, left: 0, height: '100%', borderRadius: '4px',
            width: `${preview}%`, background: delta > 0 ? '#15803d' : delta < 0 ? '#b91c1c' : groupColor,
            transition: 'width 0.3s ease',
          }} />
        )}
      </div>

      {/* Value / delta */}
      <div style={{ width: '56px', textAlign: 'right', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '5px', flexShrink: 0 }}>
        {showPreview ? (
          <>
            <span style={{ fontSize: '11px', color: '#c8c7c0', fontVariantNumeric: 'tabular-nums' }}>{currentValue}</span>
            <span style={{
              fontSize: '12px', fontWeight: '700', fontVariantNumeric: 'tabular-nums',
              padding: '1px 6px', borderRadius: '10px',
              background: delta > 0 ? '#dcfce7' : delta < 0 ? '#fee2e2' : '#f3f4f6',
              color: delta > 0 ? '#15803d' : delta < 0 ? '#b91c1c' : '#64748b',
            }}>
              {delta > 0 ? '+' : ''}{delta}
            </span>
          </>
        ) : (
          <span style={{ fontSize: '12px', fontWeight: '700', color: approvalColor(currentValue), fontVariantNumeric: 'tabular-nums' }}>
            {currentValue}%
          </span>
        )}
      </div>
    </div>
  );
}

export default function ConstituentPanel({ approval, bill, hoverVote }) {
  const groups = approval.groups;
  const impactMap = {};
  if (bill?.constituent_impacts) {
    bill.constituent_impacts.forEach(i => { impactMap[i.group] = i; });
  }

  return (
    <div style={{ background: '#fff', border: '2px solid #e8e7e2', borderRadius: '14px', padding: '18px 20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c8c7c0' }}>
          Constituent Approval
        </span>
        {hoverVote && (
          <span style={{
            fontSize: '10px', fontWeight: '700', letterSpacing: '0.06em', textTransform: 'uppercase',
            padding: '2px 8px', borderRadius: '10px',
            background: hoverVote === 'YES' ? '#dcfce7' : hoverVote === 'NO' ? '#fee2e2' : '#f3f4f6',
            color: hoverVote === 'YES' ? '#15803d' : hoverVote === 'NO' ? '#b91c1c' : '#64748b',
          }}>
            If {hoverVote}
          </span>
        )}
      </div>

      {Object.keys(groups).map(key => {
        const impact = impactMap[key];
        let delta = null, flavor = null;
        if (hoverVote === 'YES' && impact)     { delta = impact.delta_yes; flavor = impact.flavor_yes; }
        else if (hoverVote === 'NO' && impact) { delta = impact.delta_no;  flavor = impact.flavor_no; }
        else if (hoverVote === 'ABSTAIN')      { delta = -2; flavor = 'Abstaining signals indifference.'; }

        return (
          <GroupRow key={key} groupKey={key} currentValue={groups[key]} hoverDelta={delta} flavorText={flavor} />
        );
      })}
    </div>
  );
}
