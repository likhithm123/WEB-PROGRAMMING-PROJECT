import { useState } from 'react';
import { DEPARTMENTS } from '../data/mockData';
import Billing from './Billing';
import ReportViewer from './ReportViewer';

function PatientDashboard({ user, appointments, doctors, createAppointment, updateAppointment, deleteAppointment, activePage }) {
  const [showBooking, setShowBooking] = useState(false);
  const [editingApt, setEditingApt] = useState(null);
  const [formData, setFormData] = useState({ date: '', dept: '', doctorName: '' });
  const [viewingReport, setViewingReport] = useState(null);

  const myApts = appointments.filter(a => a.patientId === user.id);

  function handleSubmit(e) {
    e.preventDefault();
    if (editingApt) updateAppointment(editingApt.id, formData);
    else createAppointment({ ...formData, patientId: user.id, patientName: user.name, phone: user.phone || 'N/A' });
    setShowBooking(false); setEditingApt(null);
  }

  function handleEdit(apt) {
    setEditingApt(apt); setFormData({ date: apt.date, dept: apt.dept || '', doctorName: apt.doctorName }); setShowBooking(true);
  }

  let content = null;

  if (activePage === 'billing') {
    content = (
      <div className="patient-billing">
        <h2>My Billing & Payments</h2>
        <div className="mt-4">
          <Billing appointments={appointments} patientId={user.id} isAdmin={false} />
        </div>
      </div>
    );
  } else if (activePage === 'overview' || activePage === 'appointments') {
    const isOverview = activePage === 'overview';
    content = (
      <div className="patient-dashboard">
        <div className="flex justify-between items-center mb-4">
          <h2>{isOverview ? 'My Health Overview' : 'My Scheduled Visits'}</h2>
          <button className="btn btn-primary" onClick={() => setShowBooking(true)}>Schedule New Visit</button>
        </div>

        {isOverview && (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#ecfdf5', color: '#059669' }}>📅</div>
              <div><p className="text-muted text-sm">Appointments</p><h3 className="font-bold">{myApts.length}</h3></div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>💳</div>
              <div><p className="text-muted text-sm">Unpaid Dues</p><h3 className="font-bold">₹{myApts.filter(a => a.billStatus === 'Unpaid' || !a.billStatus).reduce((acc, a) => acc + (a.billAmount || 0), 0)}</h3></div>
            </div>
          </div>
        )}

        <div className="card">
          <h3>Upcoming Appointments</h3>
          <div className="table-container mt-4">
            <table>
              <thead><tr><th>Date</th><th>Physician</th><th>Token</th><th>Action</th></tr></thead>
              <tbody>
                {myApts.filter(a => a.status === 'Upcoming').map(a => (
                  <tr key={a.id}>
                    <td>{a.date}</td>
                    <td>{a.doctorName}</td>
                    <td><div className="token-display">{a.token}</div></td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-outline btn-sm" onClick={() => handleEdit(a)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteAppointment(a.id)}>Cancel</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {myApts.filter(a => a.status === 'Upcoming').length === 0 && <tr><td colSpan={4} className="text-center p-4 text-muted">No upcoming appointments.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  } else if (activePage === 'medical') {
    content = (
      <div>
        <h2>Visit Records & Prescriptions</h2>
        <div className="mt-4">
          {myApts.filter(a => a.status === 'Completed').reverse().map(a => (
            <div key={a.id} className="card mb-4 bill-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                <div>
                  <h4 className="mb-1">Visit Date: {a.date}</h4>
                  <p className="text-sm text-muted">Physician: {a.doctorName}</p>
                </div>
                <span className="badge badge-success">Completed</span>
              </div>
              <div className="mt-4" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
                <div>
                  <p className="text-sm font-bold mb-2">Clinical Prescription:</p>
                  <div style={{ padding: '1rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius)', marginTop: '0.5rem' }}>
                    {a.prescription || 'No documentation recorded.'}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold mb-2">Lab Investigation:</p>
                  {a.report ? (
                    <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span className="text-sm font-bold text-primary">{a.report}</span>
                      <button className="btn btn-primary btn-sm" onClick={() => setViewingReport(a.report)}>Clinical Review (PDF)</button>
                    </div>
                  ) : <p className="text-sm text-muted mt-2">No report attached.</p>}
                  <p className="text-sm font-bold mt-4 mb-2">Invoice Status:</p>
                  <span className={`badge ${a.billStatus === 'Paid' ? 'badge-success' : a.billStatus === 'Unpaid' ? 'badge-warning' : 'badge-info'}`}>
                    {a.billStatus || 'Unpaid'} — ₹{a.billAmount || 0}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {myApts.filter(a => a.status === 'Completed').length === 0 && <p className="text-muted">No past visit history recorded.</p>}
        </div>
      </div>
    );
  }

  return (
    <>
      {content}
      
      {showBooking && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>{editingApt ? 'Reschedule Visit' : 'Intake Form'}</h2>
              <form onSubmit={handleSubmit} className="mt-4">
                <div className="form-group"><label className="label">Date</label><input type="date" className="input" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} /></div>
                <div className="form-group"><label className="label">Dept</label><select className="input" value={formData.dept} onChange={e => setFormData({ ...formData, dept: e.target.value, doctorName: '' })}>{DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
                <div className="form-group"><label className="label">Doctor</label><select className="input" value={formData.doctorName} onChange={e => setFormData({ ...formData, doctorName: e.target.value })} disabled={!formData.dept}><option value="">Select Doctor</option>{doctors.filter(d => d.dept === formData.dept).map(d => <option key={d.id} value={d.name}>{d.name}</option>)}</select></div>
                <div className="mt-4" style={{ display: 'flex', gap: '1rem' }}><button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Submit Request</button><button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowBooking(false)}>Cancel</button></div>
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

export default PatientDashboard;
