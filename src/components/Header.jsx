import { Bell, Menu } from 'lucide-react';

export default function Header({ title, subtitle, onMenuClick }) {
  return (
    <header className="page-header">
      <div className="header-left">
        <button type="button" className="menu-btn icon-btn" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={18} />
        </button>
        <div className="header-copy">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="header-actions">
        <button type="button" className="icon-btn" aria-label="Notifications" title="Notifications">
          <Bell size={18} />
        </button>
        <div className="avatar" title="Profile">A</div>
      </div>
    </header>
  );
}
