import { GROUP_NAMES, GROUP_COLORS, approvalColor } from './scoring';

export function generateShareCard(state) {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#0a0a0d';
  ctx.fillRect(0, 0, 800, 480);

  // Top accent line
  ctx.fillStyle = '#5b62f6';
  ctx.fillRect(0, 0, 800, 3);

  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 32px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('PoliSim', 40, 52);

  ctx.fillStyle = '#5b62f6';
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillText('CONGRESSIONAL APP CHALLENGE 2025', 40, 72);

  // Player
  ctx.fillStyle = '#e8e8f0';
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.fillText(`${state.playerName || 'Rep.'} — ${state.district?.name || 'District'}`, 40, 108);

  // Overall approval
  const overall = state.approval.overall;
  const color = approvalColor(overall);
  ctx.fillStyle = color;
  ctx.font = 'bold 56px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${overall}%`, 760, 108);

  ctx.fillStyle = '#7070a0';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('OVERALL APPROVAL', 760, 124);

  // Win/lose
  const won = overall >= 55;
  ctx.fillStyle = won ? '#4ade80' : '#f87171';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(won ? 'Re-election won' : 'Seat lost', 40, 140);

  // Divider
  ctx.strokeStyle = '#252530';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(40, 158); ctx.lineTo(760, 158); ctx.stroke();

  // Groups
  const groups = state.approval.groups;
  const groupKeys = Object.keys(groups);
  const startY = 172;
  const rowH = 38;

  groupKeys.forEach((key, i) => {
    const y = startY + i * rowH;
    const val = groups[key];
    const barColor = approvalColor(val);
    const barW = (val / 100) * 460;
    const groupColor = GROUP_COLORS[key] || '#5b62f6';

    ctx.fillStyle = '#111115';
    ctx.fillRect(40, y + 2, 720, rowH - 4);

    ctx.fillStyle = barColor + '30';
    ctx.fillRect(40, y + 2, barW, rowH - 4);

    // Group dot
    ctx.fillStyle = groupColor;
    ctx.beginPath();
    ctx.arc(56, y + rowH / 2, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e8e8f0';
    ctx.font = '13px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(GROUP_NAMES[key], 68, y + rowH / 2 + 5);

    ctx.textAlign = 'right';
    ctx.fillStyle = barColor;
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillText(`${val}%`, 755, y + rowH / 2 + 5);
  });

  const votes = state.voteHistory;
  const footerY = startY + groupKeys.length * rowH + 14;
  ctx.fillStyle = '#505065';
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    `YES ${votes.filter(v => v.vote==='YES').length}  ·  NO ${votes.filter(v => v.vote==='NO').length}  ·  ABSTAIN ${votes.filter(v => v.vote==='ABSTAIN').length}  ·  polisim.vercel.app`,
    40, footerY
  );

  ctx.fillStyle = '#5b62f6';
  ctx.fillRect(0, 477, 800, 3);

  return canvas.toDataURL('image/png');
}

export function downloadShareCard(state) {
  const dataUrl = generateShareCard(state);
  const a = document.createElement('a');
  a.download = 'polisim-results.png';
  a.href = dataUrl;
  a.click();
}
