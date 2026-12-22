import { useEffect, useState } from 'react';
import { Layers, Loader2, UserPlus, Users } from 'lucide-react';
import StatCard from '../components/StatCard';
import PlanBadge from '../components/PlanBadge';
import { getErrorMessage, getSubscribers } from '../services/subscriberService';

function initials(name) {
  if (!name) {
    return '?';
  }
  const parts = name.trim().split(/\s+/);
  return `${parts[0][0]}${parts[1]?.[0] || ''}`.toUpperCase();
}

function latestMembers(members) {
  return [...members]
    .sort((a, b) => {
      const aId = Number(a.id);
      const bId = Number(b.id);
      if (Number.isNaN(aId) || Number.isNaN(bId)) {
        return 0;
      }
      return bId - aId;
    })
    .slice(0, 5);
}

function planDistribution(members) {
  const counts = new Map();
  members.forEach((member) => {
    const plan = member.plan || 'Unknown';
    counts.set(plan, (counts.get(plan) || 0) + 1);
  });

  const preferred = ['Basic', 'Standard', 'Premium'];
  const plans = [
    ...preferred.filter((plan) => counts.has(plan)),
    ...[...counts.keys()].filter((plan) => !preferred.includes(plan)),
  ];

  return plans.map((plan) => {
    const count = counts.get(plan);
    return {
      plan,
      count,
      percent: Math.round((count / members.length) * 100),
    };
  });
}

export default function Dashboard({ onNavigate }) {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  useEffect(() => {
    let ignore = false;

    async function loadDashboard() {
      setLoading(true);
      setError('');
      try {
        const data = await getSubscribers();
        if (!Array.isArray(data)) {
          throw new Error('The server response was not a list of subscribers.');
        }
        if (!ignore) {
          setMembers(data);
        }
      } catch (err) {
        if (!ignore) {
          setMembers([]);
          setError(getErrorMessage(err));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadDashboard();
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const planCount = new Set(members.map((member) => member.plan).filter(Boolean)).size;
  const recent = latestMembers(members);
  const distribution = planDistribution(members);

  return (
    <section>
      <div className="hero-card">
        <div>
          <p className="eyebrow">{today}</p>
          <h2>Power Gym</h2>
          <p>Life is Better at the Gym.</p>
        </div>
        <button type="button" className="btn-primary" onClick={() => onNavigate('add')}>
          <UserPlus size={18} />
          Add member
        </button>
      </div>

      {loading && (
        <div className="state-card">
          <Loader2 className="spin" size={28} />
          <p>Loading members...</p>
        </div>
      )}

      {!loading && error && (
        <div className="state-card error">
          <h3>Could not load the dashboard</h3>
          <p>{error}</p>
          <button type="button" className="btn-primary" onClick={() => setReloadKey((value) => value + 1)}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && members.length === 0 && (
        <div className="state-card">
          <Users size={28} />
          <h3>No members yet</h3>
          <p>Register a subscriber to see totals, recent members, and plan distribution.</p>
          <button type="button" className="btn-primary" onClick={() => onNavigate('add')}>
            Add the first member
          </button>
        </div>
      )}

      {!loading && !error && members.length > 0 && (
        <>
          <div className="stats-grid">
            <StatCard icon={Users} label="Total Members" value={members.length} hint="All subscriber records" />
            <StatCard icon={Layers} label="Membership Plans" value={planCount} hint="Unique plans currently in use" />
          </div>

          <div className="panel-grid">
            <section className="panel">
              <div className="panel-heading">
                <h2>Recent Members</h2>
                <span>Latest 5</span>
              </div>
              {recent.length === 0 ? (
                <p className="empty-inline">New registrations will show up here.</p>
              ) : (
                <div className="recent-list">
                  {recent.map((member) => (
                    <article className="recent-row" key={member.id}>
                      <div className="avatar-sm">{initials(member.name)}</div>
                      <div className="recent-copy">
                        <strong>{member.name}</strong>
                        <span>{member.email}</span>
                      </div>
                      <PlanBadge plan={member.plan} />
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="panel">
              <div className="panel-heading">
                <h2>Plan Distribution</h2>
                <span>{members.length} total</span>
              </div>
              <div className="plan-list">
                {distribution.map((item) => (
                  <div className="plan-row" key={item.plan}>
                    <div className="plan-meta">
                      <strong>{item.plan}</strong>
                      <span>
                        {item.count} · {item.percent}%
                      </span>
                    </div>
                    <div className="bar-track" aria-hidden="true">
                      <div className="bar-fill" style={{ width: `${item.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </>
      )}
    </section>
  );
}
