import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Notification from './components/Notification';
import Dashboard from './pages/Dashboard';
import Members from './pages/Members';
import AddMember from './pages/AddMember';

const PAGES = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Membership totals and recent activity',
  },
  members: {
    title: 'Members',
    subtitle: 'Search, update, and manage subscribers',
  },
  add: {
    title: 'Add Member',
    subtitle: 'Register a new gym subscriber',
  },
};

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (!notification) {
      return undefined;
    }
    const timer = setTimeout(() => setNotification(null), 3600);
    return () => clearTimeout(timer);
  }, [notification]);

  function notify(type, message) {
    setNotification({ type, message, id: Date.now() });
  }

  function navigate(nextPage) {
    setPage(nextPage);
    setSidebarOpen(false);
  }

  const current = PAGES[page];

  return (
    <div className="app-shell">
      <Sidebar
        currentPage={page}
        open={sidebarOpen}
        onNavigate={navigate}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="main-column">
        <Header
          title={current.title}
          subtitle={current.subtitle}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="content">
          {page === 'dashboard' && <Dashboard onNavigate={navigate} />}
          {page === 'members' && <Members notify={notify} onNavigate={navigate} />}
          {page === 'add' && <AddMember notify={notify} onCreated={() => navigate('members')} />}
        </main>
      </div>
      {notification && (
        <Notification
          key={notification.id}
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
}
