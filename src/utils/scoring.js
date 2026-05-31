export const GROUP_NAMES = {
  working_families: 'Working Families',
  seniors:          'Seniors',
  farmers:          'Farmers',
  young_voters:     'Young Voters',
  business_owners:  'Business',
  veterans:         'Veterans',
};

export const GROUP_COLORS = {
  working_families: '#3b7dd8',
  seniors:          '#d4831a',
  farmers:          '#2e9e56',
  young_voters:     '#8b5cf6',
  business_owners:  '#0891b2',
  veterans:         '#dc4a4a',
};

const GROUP_WEIGHTS = {
  working_families: 1, seniors: 1, farmers: 1,
  young_voters: 1, business_owners: 1, veterans: 1,
};

export function calculateOverallApproval(groups) {
  const keys = Object.keys(groups);
  const total = keys.reduce((s, k) => s + (GROUP_WEIGHTS[k] || 1), 0);
  const weighted = keys.reduce((s, k) => s + groups[k] * (GROUP_WEIGHTS[k] || 1), 0);
  return Math.round(weighted / total);
}

export function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

export function applyVote(currentApproval, bill, vote) {
  const newGroups = { ...currentApproval.groups };
  if (vote === 'ABSTAIN') {
    Object.keys(newGroups).forEach(k => { newGroups[k] = clamp(newGroups[k] - 2); });
  } else {
    bill.constituent_impacts.forEach(({ group, delta_yes, delta_no }) => {
      const delta = vote === 'YES' ? delta_yes : delta_no;
      if (newGroups[group] !== undefined) newGroups[group] = clamp(newGroups[group] + delta);
    });
  }
  return { groups: newGroups, overall: calculateOverallApproval(newGroups) };
}

export function approvalColor(v) {
  if (v >= 55) return '#15803d';
  if (v >= 40) return '#b45309';
  return '#b91c1c';
}

export function approvalLabel(v) {
  if (v >= 70) return 'Strong';
  if (v >= 55) return 'Good';
  if (v >= 40) return 'At Risk';
  if (v >= 25) return 'Weak';
  return 'Critical';
}
