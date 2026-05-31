const CATEGORY_META = {
  economy:     { label: 'Economy',     color: '#1d4ed8', bg: '#dbeafe' },
  environment: { label: 'Environment', color: '#15803d', bg: '#dcfce7' },
  healthcare:  { label: 'Healthcare',  color: '#be185d', bg: '#fce7f3' },
  education:   { label: 'Education',   color: '#6d28d9', bg: '#ede9fe' },
  immigration: { label: 'Immigration', color: '#b45309', bg: '#fef3c7' },
  defense:     { label: 'Defense',     color: '#374151', bg: '#f3f4f6' },
};

export default function BillCard({ bill, billNumber, totalBills }) {
  if (!bill) return null;
  const meta = CATEGORY_META[bill.category] || CATEGORY_META.economy;

  return (
    <div style={{
      background: '#fff',
      border: '2px solid #e8e7e2',
      borderTop: `4px solid ${meta.color}`,
      borderRadius: '14px',
      padding: '20px 22px 22px',
      overflow: 'hidden',
    }}>
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center',
            background: meta.bg, color: meta.color,
            fontSize: '10px', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase',
            padding: '3px 10px', borderRadius: '20px',
          }}>
            {meta.label}
          </span>
          {bill.real_bill_reference && (
            <span style={{ fontSize: '10px', color: '#c8c7c0' }}>{bill.real_bill_reference}</span>
          )}
        </div>
        <span style={{
          fontSize: '11px', fontWeight: '700', color: meta.color,
          background: meta.bg, padding: '3px 9px', borderRadius: '20px',
          fontVariantNumeric: 'tabular-nums',
        }}>
          {billNumber}/{totalBills}
        </span>
      </div>

      {/* Title */}
      <h2 style={{ fontSize: '19px', fontWeight: '700', lineHeight: 1.25, letterSpacing: '-0.02em', color: '#18171a', marginBottom: '10px' }}>
        {bill.title}
      </h2>

      {/* Summary */}
      <p style={{ fontSize: '13px', lineHeight: 1.75, color: '#8a8980', marginBottom: '16px' }}>
        {bill.summary}
      </p>

      {/* Progress dots */}
      <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
        {Array.from({ length: totalBills }, (_, i) => (
          <span key={i} style={{
            width: i < billNumber ? '14px' : '6px',
            height: '6px',
            borderRadius: '3px',
            background: i < billNumber ? meta.color : '#e8e7e2',
            transition: 'all 0.3s ease',
            flexShrink: 0,
          }} />
        ))}
      </div>
    </div>
  );
}
