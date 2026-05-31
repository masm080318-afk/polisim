import { useReducer, useCallback } from 'react';
import { bills } from '../data/bills';
import { districts } from '../data/districts';
import { applyVote, calculateOverallApproval } from '../utils/scoring';

const BILLS_PER_TERM = 10;
const ADVISOR_USES = 2;
const WIN_THRESHOLD = 55;

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildInitialState(district, playerName) {
  const deck = shuffleArray(bills).slice(0, BILLS_PER_TERM);
  return {
    phase: 'BILL_DRAW',
    term: 1,
    billsPlayed: 0,
    totalBills: BILLS_PER_TERM,
    currentBill: deck[0],
    deck: deck.slice(1),
    district,
    approval: {
      overall: calculateOverallApproval(district.startingApproval),
      groups: { ...district.startingApproval },
    },
    advisorUsesRemaining: ADVISOR_USES,
    pendingEffects: [],   // [{ bill, effect, triggersOnBill }]
    revealedEffects: [],  // effects shown this round
    voteHistory: [],
    playerName: playerName || 'Rep.',
  };
}

function gameReducer(state, action) {
  switch (action.type) {

    case 'START_DELIBERATE':
      return { ...state, phase: 'DELIBERATE', revealedEffects: [] };

    case 'VOTE': {
      const { vote } = action;
      const newApproval = applyVote(state.approval, state.currentBill, vote);
      const billsPlayed = state.billsPlayed + 1;

      // Queue this bill's policy effects
      const newPending = [...state.pendingEffects];
      (state.currentBill.policy_effects || []).forEach((effect) => {
        newPending.push({
          bill: state.currentBill,
          effect,
          triggersOnBill: billsPlayed + effect.rounds_delayed,
        });
      });

      // Collect effects that trigger now
      const revealed = newPending.filter((p) => p.triggersOnBill <= billsPlayed);
      const remaining = newPending.filter((p) => p.triggersOnBill > billsPlayed);

      const voteEntry = {
        billId: state.currentBill.id,
        billTitle: state.currentBill.title,
        vote,
        approvalBefore: state.approval.overall,
        approvalAfter: newApproval.overall,
      };

      const nextPhase = 'FEEDBACK';
      return {
        ...state,
        phase: nextPhase,
        approval: newApproval,
        billsPlayed,
        pendingEffects: remaining,
        revealedEffects: revealed,
        voteHistory: [...state.voteHistory, voteEntry],
      };
    }

    case 'NEXT_BILL': {
      const { deck } = state;
      const billsRemaining = state.totalBills - state.billsPlayed;

      if (billsRemaining <= 0 || deck.length === 0) {
        return { ...state, phase: 'ELECTION' };
      }

      const [nextBill, ...rest] = deck;
      return {
        ...state,
        phase: 'BILL_DRAW',
        currentBill: nextBill,
        deck: rest,
      };
    }

    case 'GO_TO_ELECTION':
      return { ...state, phase: 'ELECTION' };

    case 'FINISH_ELECTION':
      return {
        ...state,
        phase: 'GAME_OVER',
        won: state.approval.overall >= WIN_THRESHOLD,
      };

    case 'USE_ADVISOR':
      return {
        ...state,
        advisorUsesRemaining: Math.max(0, state.advisorUsesRemaining - 1),
      };

    case 'RESTART': {
      const district = districts[Math.floor(Math.random() * districts.length)];
      return buildInitialState(district, state.playerName);
    }

    default:
      return state;
  }
}

export function useGameState(district, playerName) {
  const [state, dispatch] = useReducer(
    gameReducer,
    null,
    () => buildInitialState(district, playerName)
  );

  const startDeliberate = useCallback(() => dispatch({ type: 'START_DELIBERATE' }), []);
  const vote = useCallback((v) => dispatch({ type: 'VOTE', vote: v }), []);
  const nextBill = useCallback(() => dispatch({ type: 'NEXT_BILL' }), []);
  const goToElection = useCallback(() => dispatch({ type: 'GO_TO_ELECTION' }), []);
  const finishElection = useCallback(() => dispatch({ type: 'FINISH_ELECTION' }), []);
  const useAdvisor = useCallback(() => dispatch({ type: 'USE_ADVISOR' }), []);
  const restart = useCallback(() => dispatch({ type: 'RESTART' }), []);

  return {
    state,
    startDeliberate,
    vote,
    nextBill,
    goToElection,
    finishElection,
    useAdvisor,
    restart,
  };
}
