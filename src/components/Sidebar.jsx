function Sidebar({ user, activePage, onNavigate, onLogout }) {
  const NAV_ITEMS = {
    patient: [
      { key: 'overview', label: 'Overview' },
      { key: 'appointments', label: 'My Appointments' },
      { key: 'medical', label: 'Medical Records' },
      { key: 'billing', label: 'Billing' },
    ],
    doctor: [
      { key: 'overview', label: 'Dashboard' },
      { key: 'appointments', label: 'Patient Queue' },
      { key: 'patients', label: 'All Patients' },
    ],
    admin: [
      { key: 'overview', label: 'Admin Panel' },
      { key: 'doctors', label: 'Manage Doctors' },
      { key: 'patients', label: 'Patient Records' },
      { key: 'appointments', label: 'Registry' },
      { key: 'billing', label: 'Payments Dashboard' },
    ],
    lab: [
      { key: 'overview', label: 'Lab Hub' },
      { key: 'upload', label: 'Upload Reports' },
    ],
  };

  const menuItems = NAV_ITEMS[user.role] || [];

  return (
    <div className="sidebar">
      <div className="sidebar-logo" style={{ padding: '0 1.5rem', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>MediTrack</h2>
        <p className="text-sm text-muted">Light Admin Suite</p>
      </div>

      <nav style={{ flex: 1 }}>
        {menuItems.map(item => (
          <div
            key={item.key}
            className={`nav-item ${activePage === item.key ? 'active' : ''}`}
            onClick={() => onNavigate(item.key)}
            style={{
              padding: '0.75rem 1.75rem',
              cursor: 'pointer',
              fontWeight: activePage === item.key ? '700' : '500',
              color: activePage === item.key ? 'var(--primary)' : 'var(--text-muted)',
              borderRight: activePage === item.key ? '3px solid var(--primary)' : 'none',
              backgroundColor: activePage === item.key ? 'var(--bg-subtle)' : 'transparent',
              fontSize: '0.875rem'
            }}
          >
            {item.label}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer" style={{ padding: '0 1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
        <div className="user-profile mb-4">
          <p className="text-sm" style={{ fontWeight: '700' }}>{user.name}</p>
          <p className="text-sm text-muted" style={{ textTransform: 'capitalize' }}>{user.role}</p>
        </div>
        <button className="btn btn-outline" style={{ width: '100%' }} onClick={onLogout}>
          Sign Out
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
