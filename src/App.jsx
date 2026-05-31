import { useState } from 'react';
import IntroScreen from './components/IntroScreen';
import GameHUD from './components/GameHUD';
import BillCard from './components/BillCard';
import ConstituentPanel from './components/ConstituentPanel';
import VoteButtons from './components/VoteButtons';
import AdvisorModal from './components/AdvisorModal';
import PolicyEffect from './components/PolicyEffect';
import ElectionScreen from './components/ElectionScreen';
import { useGameState } from './hooks/useGameState';

const BTN_PRIMARY = {
  width: '100%', padding: '14px', background: '#18171a', color: '#fff',
  border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: '700',
  letterSpacing: '0.02em', cursor: 'pointer',
};
const BTN_SECONDARY = {
  width: '100%', padding: '14px', background: 'transparent', color: '#64748b',
  border: '2px solid #e2e8f0', borderRadius: '12px', fontSize: '14px', fontWeight: '600',
  letterSpacing: '0.02em', cursor: 'pointer',
};

function GameLoop({ initialDistrict, playerName }) {
  const { state, startDeliberate, vote, nextBill, useAdvisor, restart } = useGameState(initialDistrict, playerName);
  const [hoverVote, setHoverVote] = useState(null);
  const [showAdvisor, setShowAdvisor] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const { phase, currentBill, billsPlayed, totalBills, revealedEffects } = state;

  function handleNextBill() {
    setTransitioning(true);
    setHoverVote(null);
    setTimeout(() => { nextBill(); setTransitioning(false); }, 200);
  }

  function handleRestart() {
    restart();
    setHoverVote(null);
    setShowAdvisor(false);
  }

  if (phase === 'ELECTION' || phase === 'GAME_OVER') {
    return <ElectionScreen state={{ ...state, won: state.approval.overall >= 55 }} onRestart={handleRestart} />;
  }

  const lastVote = state.voteHistory[state.voteHistory.length - 1];
  const isLastBill = state.deck.length === 0 || billsPlayed >= totalBills;

  return (
    <div style={{ minHeight: '100vh', background: '#f4f3ef', display: 'flex', flexDirection: 'column' }}>
      <GameHUD state={state} />

      <div style={{
        flex: 1, padding: '24px 16px 40px', maxWidth: '480px', width: '100%', margin: '0 auto',
        opacity: transitioning ? 0 : 1, transform: transitioning ? 'translateY(3px)' : 'none',
        transition: 'opacity 0.2s, transform 0.2s',
      }}>

        {/* BILL DRAW */}
        {phase === 'BILL_DRAW' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <BillCard bill={currentBill} billNumber={billsPlayed + 1} totalBills={totalBills} />
            <button
              style={BTN_PRIMARY}
              onClick={startDeliberate}
              onMouseEnter={e => { e.currentTarget.style.background = '#2d2c30'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#18171a'; }}
            >
              Read the Bill
            </button>
          </div>
        )}

        {/* DELIBERATE */}
        {phase === 'DELIBERATE' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <BillCard bill={currentBill} billNumber={billsPlayed + 1} totalBills={totalBills} />
            <ConstituentPanel approval={state.approval} bill={currentBill} hoverVote={hoverVote} />

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowAdvisor(true)}
                disabled={state.advisorUsesRemaining === 0}
                style={{
                  fontSize: '11px', fontWeight: '600',
                  color: state.advisorUsesRemaining > 0 ? '#1d4ed8' : '#c8c7c0',
                  background: state.advisorUsesRemaining > 0 ? '#dbeafe' : 'transparent',
                  border: `2px solid ${state.advisorUsesRemaining > 0 ? '#93c5fd' : '#e8e7e2'}`,
                  borderRadius: '20px', padding: '6px 14px',
                  cursor: state.advisorUsesRemaining > 0 ? 'pointer' : 'not-allowed',
                  letterSpacing: '0.02em',
                }}
              >
                Ask Advisor · {state.advisorUsesRemaining} left
              </button>
            </div>

            <VoteButtons onVote={vote} onHoverVote={setHoverVote} disabled={false} />
          </div>
        )}

        {/* FEEDBACK */}
        {phase === 'FEEDBACK' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {lastVote && (() => {
              const delta = lastVote.approvalAfter - lastVote.approvalBefore;
              const isYes = lastVote.vote === 'YES';
              const isNo = lastVote.vote === 'NO';
              const vBg    = isYes ? '#15803d' : isNo ? '#b91c1c' : '#475569';
              const deltaBg = delta > 0 ? '#dcfce7' : delta < 0 ? '#fee2e2' : '#f3f4f6';
              const deltaColor = delta > 0 ? '#15803d' : delta < 0 ? '#b91c1c' : '#64748b';
              return (
                <div style={{ background: vBg, border: 'none', borderRadius: '14px', padding: '22px 24px', textAlign: 'center' }}>
                  <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '8px' }}>
                    You voted
                  </div>
                  <div style={{ fontSize: '28px', fontWeight: '800', letterSpacing: '-0.02em', color: '#fff', marginBottom: '10px' }}>
                    {lastVote.vote}
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.15)', padding: '6px 14px', borderRadius: '20px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: '#fff' }}>
                      {delta > 0 ? '+' : ''}{delta}%
                    </span>
                    <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>→ {lastVote.approvalAfter}% overall</span>
                  </div>
                </div>
              );
            })()}

            <ConstituentPanel approval={state.approval} bill={null} hoverVote={null} />

            {revealedEffects.length > 0 && <PolicyEffect effects={revealedEffects} />}

            <button
              style={BTN_SECONDARY}
              onClick={handleNextBill}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#c8c7c0'; e.currentTarget.style.color = '#18171a'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8e7e2'; e.currentTarget.style.color = '#8a8980'; }}
            >
              {isLastBill ? 'Go to Election' : 'Next Bill'}
            </button>
          </div>
        )}
      </div>

      {showAdvisor && (
        <AdvisorModal
          bill={currentBill}
          usesRemaining={state.advisorUsesRemaining}
          onUse={useAdvisor}
          onClose={() => setShowAdvisor(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState('INTRO');
  const [startData, setStartData] = useState(null);

  function handleStart(district, playerName) {
    setStartData({ district, playerName });
    setScreen('PLAYING');
  }

  if (screen === 'INTRO' || !startData) {
    return <IntroScreen onStart={handleStart} />;
  }

  return <GameLoop initialDistrict={startData.district} playerName={startData.playerName} />;
}
