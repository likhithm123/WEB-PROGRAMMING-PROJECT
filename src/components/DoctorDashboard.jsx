import { useState } from 'react';
import ReportViewer from './ReportViewer';

function DoctorDashboard({ user, appointments, patients, updateAppointment, activePage }) {
  const [showCapture, setShowCapture] = useState(false);
  const [selectedApt, setSelectedApt] = useState(null);
  const [formData, setFormData] = useState({ prescription: '', report: '' });
  const [viewingReport, setViewingReport] = useState(null);

  const myQueue = appointments.filter(a => a.doctorName === user.name && a.status === 'Upcoming').sort((a,b) => a.token - b.token);
  const myCompleted = appointments.filter(a => a.doctorName === user.name && a.status === 'Completed').reverse();

  function handleVisited(apt) {
    setSelectedApt(apt);
    setFormData({ prescription: apt.prescription || '', report: apt.report || '' });
    setShowCapture(true);
  }

  function handleFinalize(e) {
    e.preventDefault();
    updateAppointment(selectedApt.id, { ...formData, status: 'Completed' });
    setShowCapture(false);
    setSelectedApt(null);
  }
  const [showHistory, setShowHistory] = useState(false);
  const [historyPatient, setHistoryPatient] = useState(null);

  let content = null;

  if (activePage === 'patients') {
    content = (
      <div className="doctor-patients">
        <h2>Hospital Patient Registry</h2>
        <div className="card mt-4">
          <div className="table-container">
            <table>
              <thead><tr><th>Patient ID</th><th>Full Name</th><th>Age/Blood</th><th>Visits</th><th>Manage</th></tr></thead>
              <tbody>
                {patients.map(p => {
                  const visits = appointments.filter(a => a.patientId === p.id && a.status === 'Completed');
                  return (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td><p className="font-bold">{p.name}</p></td>
                      <td>{p.age || 'N/A'} / {p.blood || 'N/A'}</td>
                      <td>{visits.length}</td>
                      <td><button className="btn btn-outline btn-sm" onClick={() => { setHistoryPatient({ ...p, history: visits }); setShowHistory(true); }}>Audit History</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  } else if (activePage === 'overview' || activePage === 'appointments') {
    content = (
      <div className="doctor-dashboard">
        <div className="flex justify-between items-center mb-4">
          <h2>Physician Workspace</h2>
          <span className="badge badge-info">{user.dept} Department</span>
        </div>
        <p className="text-muted mb-4">Live Patient Queue for {user.name}</p>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#ecfdf5', color: '#059669' }}>✅</div>
            <div><p className="text-muted text-sm">Interactions</p><h3 className="font-bold">{myCompleted.length}</h3></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#fef3c7', color: '#d97706' }}>⏳</div>
            <div><p className="text-muted text-sm">Queue Length</p><h3 className="font-bold">{myQueue.length}</h3></div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
          <div className="card live-track" style={{ borderLeftColor: 'var(--primary)', borderLeftWidth: '4px' }}>
            <h3>Currently Calling</h3>
            {myQueue[0] ? (
              <div className="mt-4">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div 
                    className="token-display" 
                    style={{ 
                      width: '80px', 
                      height: '80px', 
                      fontSize: '2.5rem', 
                      background: myQueue[0].token === 0 ? 'var(--danger)' : 'var(--primary)', 
                      color: 'white', 
                      border: 'none',
                      animation: myQueue[0].token === 0 ? 'pulse-red 2s infinite' : 'none'
                    }}
                  >
                    {myQueue[0].token === 0 ? 'E' : myQueue[0].token}
                  </div>
                  <div>
                    <h2 style={{ fontSize: '1.5rem', color: myQueue[0].token === 0 ? 'var(--danger)' : 'inherit' }}>
                      {myQueue[0].token === 0 ? '🚨 ' : ''}{myQueue[0].patientName}
                    </h2>
                    <p className="text-sm text-muted">
                      {myQueue[0].token === 0 ? 'CRITICAL EMERGENCY CASE' : 'Awaiting Clinical Documentation'}
                    </p>
                  </div>
                </div>
                <button 
                  className={`btn ${myQueue[0].token === 0 ? 'btn-danger' : 'btn-primary'} w-full`} 
                  style={{ padding: '1rem' }} 
                  onClick={() => handleVisited(myQueue[0])}
                >
                  {myQueue[0].token === 0 ? 'Attend Emergency Immediately' : 'Mark Visited & Add Records'}
                </button>
              </div>
            ) : <p className="text-muted mt-4">Queue is empty.</p>}
          </div>
          <div className="card">
            <h3>Upcoming Queue</h3>
            <div className="table-container mt-4">
              <table>
                <thead><tr><th>Token</th><th>Patient Name</th></tr></thead>
                <tbody>
                  {myQueue.slice(1).map(a => (
                    <tr key={a.id} style={{ background: a.token === 0 ? '#fee2e2' : 'transparent' }}>
                      <td>
                        <span className="font-bold" style={{ color: a.token === 0 ? 'var(--danger)' : 'inherit' }}>
                          {a.token === 0 ? '🚨 E' : a.token}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontWeight: a.token === 0 ? '800' : 'normal' }}>{a.patientName}</span>
                        {a.token === 0 && <span className="badge badge-danger ml-2" style={{ scale: '0.8' }}>EMERGENCY</span>}
                      </td>
                    </tr>
                  ))}
                  {myQueue.length <= 1 && <tr><td colSpan={2} style={{ textAlign: 'center', padding: '1rem' }}>No other patients waiting.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {content}
      
      {showHistory && historyPatient && (
          <div className="modal-overlay">
            <div className="modal" style={{ maxWidth: '600px' }}>
              <h2>Clinical History: {historyPatient.name}</h2>
              <div className="mt-4" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {historyPatient.history.length > 0 ? historyPatient.history.map(h => (
                  <div key={h.id} className="mb-4 p-4" style={{ border: '1px solid var(--border)', borderRadius: '8px' }}>
                    <p className="text-sm font-bold">{h.date} — {h.doctorName}</p>
                    <p className="text-sm text-muted mt-2">Rx: {h.prescription || 'N/A'}</p>
                    {h.report && (
                      <button className="btn btn-outline btn-sm mt-2" onClick={() => setViewingReport(h.report)}>View Lab Report</button>
                    )}
                  </div>
                )) : <p className="text-muted">No prior records found.</p>}
              </div>
              <button className="btn btn-primary w-full mt-4" onClick={() => setShowHistory(false)}>Close Registry</button>
            </div>
          </div>
        )}

      {showCapture && selectedApt && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>Patient Record: {selectedApt.patientName}</h2>
              <form onSubmit={handleFinalize} className="mt-4">
                <div className="form-group">
                  <label className="label">Clinical Prescription</label>
                  <textarea 
                    className="input" 
                    rows={4} 
                    value={formData.prescription} 
                    onChange={e => setFormData({ ...formData, prescription: e.target.value })} 
                    placeholder="Enter medications and instructions..."
                  />
                </div>
                <div className="form-group">
                  <label className="label">Lab Report (Dummy PDF)</label>
                  <input 
                    type="text" 
                    className="input" 
                    value={formData.report} 
                    onChange={e => setFormData({ ...formData, report: e.target.value })} 
                    placeholder="Enter file name (e.g. blood_test.pdf)"
                  />
                  <p className="text-sm text-muted mt-2">System will link dummy PDF file.</p>
                </div>
                <div className="mt-4" style={{ display: 'flex', gap: '1rem' }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Finalize & Call Next</button>
                  <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowCapture(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      {viewingReport && (
        <ReportViewer reportName={viewingReport} onClose={() => setViewingReport(null)} />
      )}
    </>
  );

  return null;
}

export default DoctorDashboard;
