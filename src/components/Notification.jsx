import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export default function Notification({ message, type, onClose }) {
  const Icon = type === 'error' ? AlertCircle : CheckCircle2;

  return (
    <div className={`toast toast-${type}`} role="status">
      <Icon size={20} />
      <p>{message}</p>
      <button type="button" className="icon-btn" onClick={onClose} aria-label="Dismiss notification">
        <X size={16} />
      </button>
    </div>
  );
}
