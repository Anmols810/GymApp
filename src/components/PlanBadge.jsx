const KNOWN_PLANS = ['Basic', 'Standard', 'Premium'];

export function planClassName(plan) {
  if (KNOWN_PLANS.includes(plan)) {
    return `plan-badge plan-${plan}`;
  }
  return 'plan-badge plan-Other';
}

export default function PlanBadge({ plan }) {
  return <span className={planClassName(plan)}>{plan || '—'}</span>;
}
