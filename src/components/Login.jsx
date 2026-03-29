import { useState } from 'react';

function Login({ users, onLogin, onRegister }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [activeRole, setActiveRole] = useState('patient');
  
  // Form fields
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const ROLES = [
    { key: 'patient', label: 'Patient' },
    { key: 'doctor',  label: 'Doctor' },
    { key: 'admin',   label: 'Admin' },
    { key: 'lab',     label: 'Lab Person' },
  ];

  function toggleMode() {
    setIsRegistering(!isRegistering);
    setError('');
    setUsername('');
    setPassword('');
    setName('');
    setPhone('');
  }

  function handleAuth(e) {
    e.preventDefault();
    setError('');

    if (isRegistering) {
      if (!username || !password || !name || !phone) {
        setError('Please fill in all details.');
        return;
      }
      if (users.some(u => u.username === username)) {
        setError('Username already taken.');
        return;
      }

      onRegister({
        id: `P-${Date.now()}`,
        username,
        password,
        name,
        phone,
        role: 'patient'
      });
    } else {
      const user = users.find(
        (u) => 
          u.username === username.trim() && 
          u.password === password && 
          u.role === activeRole
      );

      if (user) {
        onLogin(user);
      } else {
        setError('Invalid username, password, or role selection.');
      }
    }
  }

  return (
    <div className="auth-page" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 className="mb-1" style={{ fontSize: '2rem', fontWeight: '800' }}>Medi<span className="highlight">Track</span></h1>
          <p className="text-sm text-muted">Smart Hospital Management Suite</p>
        </div>

        <div className="auth-role-header">
          <p className="text-sm font-bold uppercase letter-spacing-1">{isRegistering ? 'New Patient Registration' : 'Account Sign In'}</p>
        </div>

        {!isRegistering && (
          <div className="auth-tabs">
            {ROLES.map(role => (
              <button 
                key={role.key} 
                className={`auth-tab ${activeRole === role.key ? 'active' : ''}`}
                onClick={() => setActiveRole(role.key)}
                type="button"
              >
                {role.label}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div className="auth-error-box">
            {error}
          </div>
        )}

        <form onSubmit={handleAuth} className="auth-form">
          {isRegistering && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="label">Full Name</label>
                <input 
                  type="text" 
                  className="input" 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  placeholder="e.g. John Doe" 
                />
              </div>
              <div className="form-group">
                <label className="label">Phone</label>
                <input 
                  type="text" 
                  className="input" 
                  value={phone} 
                  onChange={e => setPhone(e.target.value)} 
                  placeholder="9876543210" 
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="label">Username</label>
            <input 
              type="text" 
              className="input" 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              placeholder="Enter your username" 
            />
          </div>

          <div className="form-group">
            <label className="label">Password</label>
            <input 
              type="password" 
              className="input" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••" 
            />
          </div>

          <button type="submit" className="btn btn-primary w-full" style={{ padding: '1rem', marginTop: '1rem' }}>
            {isRegistering ? 'Create Patient Account' : `Sign In as ${activeRole}`}
          </button>
        </form>

        <div className="auth-footer">
          <p className="text-sm text-muted">
            {isRegistering ? 'Already registered?' : "Need a patient account?"}
            {' '}
            <button className="text-primary font-bold" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }} onClick={toggleMode}>
              {isRegistering ? 'Sign In' : 'Register Now'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
