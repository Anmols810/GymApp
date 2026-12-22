import { Dumbbell, LayoutDashboard, UserPlus, Users } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'add', label: 'Add Member', icon: UserPlus },
];

export default function Sidebar({ currentPage, open, onNavigate, onClose }) {
  return (
    <>
      {open && (
        <button className="sidebar-overlay" aria-label="Close menu" onClick={onClose} />
      )}
      <aside className={open ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <span className="brand-mark">
            <Dumbbell size={22} />
          </span>
          <div>
            <strong>GymApp</strong>
            <span>Management</span>
          </div>
        </div>

        <p className="nav-label">MENU</p>
        <nav className="nav-list" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={isActive ? 'nav-item active' : 'nav-item'}
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <p className="sidebar-note">Manage members, plans, and new registrations from one desk.</p>
      </aside>
    </>
  );
}
