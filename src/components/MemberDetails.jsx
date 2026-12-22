import { useEffect } from 'react';
import { Loader2, X } from 'lucide-react';
import { planClassName } from './PlanBadge';

export default function MemberDetails({ member, loading, error, onClose }) {
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-details-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 id="member-details-title">Member details</h2>
            <p>Loaded from the subscriber record.</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close details">
            <X size={16} />
          </button>
        </div>

        {loading && (
          <div className="state-card">
            <Loader2 className="spin" size={26} />
            <p>Loading member...</p>
          </div>
        )}

        {!loading && error && (
          <div className="state-card error">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && member && (
          <dl className="detail-list">
            <div>
              <dt>Subscriber ID</dt>
              <dd>{member.id}</dd>
            </div>
            <div>
              <dt>Name</dt>
              <dd>{member.name || '—'}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{member.email || '—'}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{member.phone || '—'}</dd>
            </div>
            <div>
              <dt>Membership plan</dt>
              <dd>
                <span className={planClassName(member.plan)}>{member.plan || '—'}</span>
              </dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
}
