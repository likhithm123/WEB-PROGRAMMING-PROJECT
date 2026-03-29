import { useState } from 'react';
import { DEPARTMENTS } from '../data/mockData';
import Billing from './Billing';

function AdminDashboard({ 
  user, doctors, addDoctor, updateDoctor, appointments, createAppointment, updateAppointment, deleteAppointment, patients, updatePatient, addPatient, resetTokens, doctorTokens, activePage 
}) {
  const [showDoctorAdd, setShowDoctorAdd] = useState(false);
  const [showPatientAdd, setShowPatientAdd] = useState(false);
  const [showBillingModal, setShowBillingModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  
  const [selectedApt, setSelectedApt] = useState(null);
  const [billAmount, setBillAmount] = useState('');
  
  const [showPatientEdit, setShowPatientEdit] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [patientFormData, setPatientFormData] = useState({ name: '', phone: '', age: '', blood: '', address: '' });
  
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [doctorFormData, setDoctorFormData] = useState({ name: '', dept: '', status: 'Available' });

  const [invoiceData, setInvoiceData] = useState({ patientId: '', doctorName: '', amount: 0, date: new Date().toISOString().split('T')[0] });
  const [bookingFormData, setBookingFormData] = useState({ patientId: '', doctorName: '', date: new Date().toISOString().split('T')[0], isEmergency: false });

  const exportToCSV = () => {
    const headers = ['ID', 'Patient', 'Doctor', 'Date', 'Amount', 'Status', 'Bill Status'];
    const rows = appointments.map(a => [
      a.id, a.patientName, a.doctorName, a.date, a.billAmount || 0, a.status, a.billStatus || 'Unpaid'
    ]);
    const csvContent = [headers, ...rows].map(e => e.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'hospital_registry.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  function handleBill(e) {
    e.preventDefault();
    updateAppointment(selectedApt.id, { billAmount: Number(billAmount), billStatus: 'Paid' });
    setShowBillingModal(false); setSelectedApt(null); setBillAmount('');
  }

  function handleRaiseBill(apt) {
    setSelectedApt(apt); setBillAmount(apt.billAmount || 500); setShowBillingModal(true);
  }

  function handleManualInvoice(e) {
    e.preventDefault();
    const pat = patients.find(p => p.id === invoiceData.patientId);
    if (!pat) return;
    const newApt = {
        id: `INV-${Date.now()}`,
        patientId: pat.id,
        patientName: pat.name,
        doctorName: invoiceData.doctorName,
        date: invoiceData.date,
        status: 'Completed',
        token: 0,
        billAmount: Number(invoiceData.amount),
        billStatus: 'Paid',
        prescription: 'Administrative Invoice',
        report: ''
    };
    // Direct injection into history via updateAppointment logic (requires App.jsx update for direct add)
    // For now, use createAppointment but override status
    createAppointment(newApt);
    setShowInvoiceModal(false);
  }

  function handleAdminBooking(e) {
    e.preventDefault();
    const pat = patients.find(p => p.id === bookingFormData.patientId);
    if (!pat) return;

    const newApt = {
      patientId: pat.id,
      patientName: pat.name,
      doctorName: bookingFormData.doctorName,
      date: bookingFormData.date,
      status: 'Upcoming',
      token: bookingFormData.isEmergency ? 0 : undefined
    };

    createAppointment(newApt);
    setShowBookingModal(false);
    setBookingFormData({ patientId: '', doctorName: '', date: new Date().toISOString().split('T')[0], isEmergency: false });
  }

  let content = null;

  if (activePage === 'patients') {
    content = (
      <div className="admin-patients">
        <div className="flex justify-between items-center mb-4">
          <h2>Patient Audit Database</h2>
          <button className="btn btn-primary" onClick={() => { setPatientFormData({ name: '', phone: '', age: '', blood: '', address: '' }); setShowPatientAdd(true); }}>Register New Patient</button>
        </div>
        <div className="card">
          <div className="table-container mt-4">
            <table>
              <thead><tr><th>ID</th><th>Name</th><th>Phone</th><th>Total Appointments</th><th>Manage</th></tr></thead>
              <tbody>
                {patients.map(p => {
                  const apts = appointments.filter(a => a.patientId === p.id);
                  const unpaidApt = apts.find(a => (a.billStatus === 'Unpaid' || !a.billStatus) && a.status === 'Completed');
                  return (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td><p className="font-bold">{p.name}</p></td>
                      <td>{p.phone}</td>
                      <td>{apts.length}</td>
                      <td>
                        <div className="flex gap-2">
                          <button className="btn btn-outline btn-sm" onClick={() => { setEditingPatient(p); setShowPatientEdit(true); }}>Edit Profile</button>
                          {unpaidApt && (
                            <button className="btn btn-primary btn-sm" onClick={() => handleRaiseBill(unpaidApt)}>Collect Pay</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  } else if (activePage === 'billing') {
    content = (
      <div className="admin-billing">
        <h2>Financial Overview</h2>
        <div className="mt-4">
          <Billing appointments={appointments} isAdmin={true} />
        </div>
      </div>
    );
  } else if (activePage === 'doctors') {
    content = (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <h2>Physician Management</h2>
          <button className="btn btn-primary" onClick={() => { setDoctorFormData({ name: '', dept: DEPARTMENTS[0], status: 'Available' }); setShowDoctorAdd(true); }}>Add Doctor</button>
        </div>
        <div className="card">
          <div className="table-container">
            <table>
              <thead><tr><th>Name</th><th>Dept</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {doctors.map(d => (
                  <tr key={d.id}>
                    <td><p className="font-bold">{d.name}</p></td>
                    <td>{d.dept}</td>
                    <td>
                        <span className={`badge ${d.status === 'Available' ? 'badge-success' : d.status === 'Busy' ? 'badge-danger' : 'badge-warning'}`}>
                            {d.status}
                        </span>
                    </td>
                    <td><button className="btn btn-outline btn-sm" onClick={() => { setEditingDoctor(d); setDoctorFormData({ name: d.name, dept: d.dept, status: d.status }); }}>Edit Profile</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  } else if (activePage === 'overview' || activePage === 'appointments') {
    content = (
      <div className="admin-dashboard">
        <div className="flex justify-between items-center mb-4">
          <h2>Administrative Ledger</h2>
          <div className="flex gap-2">
            <button className="btn btn-primary" onClick={() => { setBookingFormData({ patientId: patients[0]?.id || '', doctorName: doctors[0]?.name || '', date: new Date().toISOString().split('T')[0], isEmergency: false }); setShowBookingModal(true); }}>Schedule Appointment</button>
            <button className="btn btn-outline" onClick={() => { setInvoiceData({ patientId: patients[0]?.id || '', doctorName: doctors[0]?.name || '', amount: 500, date: new Date().toISOString().split('T')[0] }); setShowInvoiceModal(true); }}>Raise Manual Invoice</button>
            <button className="btn btn-outline" onClick={exportToCSV}>Export CSV</button>
            <button className="btn btn-danger" onClick={resetTokens}>Reset All Tokens</button>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#eff6ff', color: '#1d4ed8' }}>👥</div>
            <div>
              <p className="text-muted text-sm">Total Patients</p>
              <h3 className="font-bold">{patients.length}</h3>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#f0fdf4', color: '#15803d' }}>🩺</div>
            <div>
              <p className="text-muted text-sm">Doctors Active</p>
              <h3 className="font-bold">{doctors.length}</h3>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#fff7ed', color: '#c2410c' }}>💰</div>
            <div>
              <p className="text-muted text-sm">Revenue</p>
              <h3 className="font-bold">₹{appointments.filter(a => a.billStatus === 'Paid').reduce((acc, a) => acc + (a.billAmount || 0), 0)}</h3>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
          <div className="card">
            <h3>Revenue Collection (Unpaid Invoices)</h3>
            <div className="table-container mt-4">
              <table>
                <thead><tr><th>Patient</th><th>Doctor</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                  {appointments.filter(a => (a.billStatus === 'Unpaid' || !a.billStatus) && a.status === 'Completed').map(a => (
                    <tr key={a.id}>
                      <td>{a.patientName}</td>
                      <td>{a.doctorName}</td>
                      <td>{a.date}</td>
                      <td>₹{a.billAmount || 0}</td>
                      <td><button className="btn btn-primary" style={{ padding: '0.375rem 0.75rem', fontSize: '12px' }} onClick={() => handleRaiseBill(a)}>Collect & Raise Bill</button></td>
                    </tr>
                  ))}
                  {appointments.filter(a => (a.billStatus === 'Unpaid' || !a.billStatus) && a.status === 'Completed').length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', padding: '1rem' }}>No pending invoices.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
          <div className="card">
            <h3>Paid Transactions Registry</h3>
            <div className="table-container mt-4">
              <table>
                <thead><tr><th>Date</th><th>Patient</th><th>INR</th></tr></thead>
                <tbody>
                  {appointments.filter(a => a.billStatus === 'Paid').slice(-5).reverse().map(a => (
                    <tr key={a.id}><td>{a.date}</td><td>{a.patientName}</td><td><span className="badge badge-success">₹{a.billAmount}</span></td></tr>
                  ))}
                  {appointments.filter(a => a.billStatus === 'Paid').length === 0 && <tr><td colSpan={3} style={{ textAlign: 'center', padding: '1.5rem' }}>No history.</td></tr>}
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
      
      {/* ── SHARED MODALS ── */}
      {showPatientEdit && editingPatient && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Edit Patient: {editingPatient.name}</h2>
            <form onSubmit={e => { e.preventDefault(); updatePatient(editingPatient.id, editingPatient); setShowPatientEdit(false); }} className="mt-4">
              <div className="form-group"><label className="label">Full Name</label><input type="text" className="input" value={editingPatient.name} onChange={e => setEditingPatient({ ...editingPatient, name: e.target.value })} /></div>
              <div className="form-group"><label className="label">Phone</label><input type="text" className="input" value={editingPatient.phone} onChange={e => setEditingPatient({ ...editingPatient, phone: e.target.value })} /></div>
              <div className="form-group"><label className="label">Address</label><input type="text" className="input" value={editingPatient.address} onChange={e => setEditingPatient({ ...editingPatient, address: e.target.value })} /></div>
              <div className="mt-4" style={{ display: 'flex', gap: '1rem' }}><button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Apply Changes</button><button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowPatientEdit(false)}>Cancel</button></div>
            </form>
          </div>
        </div>
      )}

      {showBillingModal && selectedApt && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '400px' }}>
            <h2>Raise Collection</h2>
            <p className="text-sm text-muted mt-2">Patient: {selectedApt.patientName}</p>
            <form onSubmit={handleBill} className="mt-4">
              <div className="form-group"><label className="label">Billing Amount (INR)</label><input type="number" className="input" value={billAmount} onChange={e => setBillAmount(e.target.value)} placeholder="Enter amount" /></div>
              <div className="mt-4" style={{ display: 'flex', gap: '1rem' }}><button type="submit" className="btn btn-success" style={{ flex: 1 }}>Finalize Payment</button><button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowBillingModal(false)}>Back</button></div>
            </form>
          </div>
        </div>
      )}

      {showDoctorAdd && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Register New Physician</h2>
            <form onSubmit={e => { e.preventDefault(); addDoctor(doctorFormData); setShowDoctorAdd(false); }} className="mt-4">
              <div className="form-group"><label className="label">Doctor Name</label><input type="text" className="input" value={doctorFormData.name} onChange={e => setDoctorFormData({ ...doctorFormData, name: e.target.value })} required /></div>
              <div className="form-group"><label className="label">Department</label><select className="input" value={doctorFormData.dept} onChange={e => setDoctorFormData({ ...doctorFormData, dept: e.target.value })}>{DEPARTMENTS.map(dept => <option key={dept} value={dept}>{dept}</option>)}</select></div>
              <div className="mt-4" style={{ display: 'flex', gap: '1rem' }}><button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Add Doctor</button><button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowDoctorAdd(false)}>Cancel</button></div>
            </form>
          </div>
        </div>
      )}

      {editingDoctor && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Update Physician: {editingDoctor.name}</h2>
            <form onSubmit={e => { e.preventDefault(); updateDoctor(editingDoctor.id, doctorFormData); setEditingDoctor(null); }} className="mt-4">
              <div className="form-group"><label className="label">Full Name</label><input type="text" className="input" value={doctorFormData.name} onChange={e => setDoctorFormData({ ...doctorFormData, name: e.target.value })} /></div>
              <div className="form-group"><label className="label">Department</label><select className="input" value={doctorFormData.dept} onChange={e => setDoctorFormData({ ...doctorFormData, dept: e.target.value })}>{DEPARTMENTS.map(dept => <option key={dept} value={dept}>{dept}</option>)}</select></div>
              <div className="form-group"><label className="label">Availability Status</label><select className="input" value={doctorFormData.status} onChange={e => setDoctorFormData({ ...doctorFormData, status: e.target.value })}><option value="Available">Available</option><option value="Busy">Busy</option><option value="Away">Away</option></select></div>
              <div className="mt-4" style={{ display: 'flex', gap: '1rem' }}><button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Changes</button><button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setEditingDoctor(null)}>Cancel</button></div>
            </form>
          </div>
        </div>
      )}

      {showPatientAdd && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Register New Patient</h2>
            <form onSubmit={e => { e.preventDefault(); addPatient(patientFormData); setShowPatientAdd(false); }} className="mt-4">
              <div className="form-group"><label className="label">Full Name</label><input type="text" className="input" value={patientFormData.name} onChange={e => setPatientFormData({ ...patientFormData, name: e.target.value })} required /></div>
              <div className="form-group"><label className="label">Phone Number</label><input type="text" className="input" value={patientFormData.phone} onChange={e => setPatientFormData({ ...patientFormData, phone: e.target.value })} required /></div>
              <div className="form-group"><label className="label">Age</label><input type="number" className="input" value={patientFormData.age} onChange={e => setPatientFormData({ ...patientFormData, age: e.target.value })} /></div>
              <div className="mt-4" style={{ display: 'flex', gap: '1rem' }}><button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Register</button><button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowPatientAdd(false)}>Cancel</button></div>
            </form>
          </div>
        </div>
      )}

      {showInvoiceModal && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '450px' }}>
            <h2>Generate Billing Invoice</h2>
            <form onSubmit={handleManualInvoice} className="mt-4">
              <div className="form-group">
                  <label className="label">Select Patient</label>
                  <select className="input" value={invoiceData.patientId} onChange={e => setInvoiceData({ ...invoiceData, patientId: e.target.value })}>
                      {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
              </div>
              <div className="form-group">
                  <label className="label">Assigned Consultant</label>
                  <select className="input" value={invoiceData.doctorName} onChange={e => setInvoiceData({ ...invoiceData, doctorName: e.target.value })}>
                      {doctors.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                  </select>
              </div>
              <div className="form-group">
                  <label className="label">Billed Amount (INR)</label>
                  <input type="number" className="input" value={invoiceData.amount} onChange={e => setInvoiceData({ ...invoiceData, amount: e.target.value })} />
              </div>
              <div className="mt-4" style={{ display: 'flex', gap: '1rem' }}><button type="submit" className="btn btn-success" style={{ flex: 1 }}>Finalize & Post Bill</button><button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowInvoiceModal(false)}>Cancel</button></div>
            </form>
          </div>
        </div>
      )}

      {showBookingModal && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '450px' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ color: bookingFormData.isEmergency ? 'var(--danger)' : 'inherit' }}>
                {bookingFormData.isEmergency ? '🚨 Emergency Priority Booking' : 'Schedule New Appointment'}
              </h2>
              <p className="text-sm text-muted">Register a direct visit for a patient.</p>
            </div>
            
            <form onSubmit={handleAdminBooking}>
              <div className="form-group">
                <label className="label">Select Patient</label>
                <select className="input" value={bookingFormData.patientId} onChange={e => setBookingFormData({ ...bookingFormData, patientId: e.target.value })} required>
                  <option value="">Choose Patient...</option>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="label">Select Doctor</label>
                <select className="input" value={bookingFormData.doctorName} onChange={e => setBookingFormData({ ...bookingFormData, doctorName: e.target.value })} required>
                  <option value="">Choose Physician...</option>
                  {doctors.map(d => <option key={d.id} value={d.name}>{d.name} — {d.dept}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="label">Date of Visit</label>
                <input type="date" className="input" value={bookingFormData.date} onChange={e => setBookingFormData({ ...bookingFormData, date: e.target.value })} required />
              </div>

              <div className="form-group" style={{ background: bookingFormData.isEmergency ? '#fee2e2' : 'var(--bg-subtle)', padding: '1rem', borderRadius: '8px', border: bookingFormData.isEmergency ? '1px solid #ef4444' : '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input 
                    type="checkbox" 
                    id="emergency" 
                    checked={bookingFormData.isEmergency} 
                    onChange={e => setBookingFormData({ ...bookingFormData, isEmergency: e.target.checked })}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <label htmlFor="emergency" style={{ cursor: 'pointer', fontWeight: '700', color: bookingFormData.isEmergency ? '#dc2626' : 'var(--text)' }}>
                    Mark as Emergency Case (Priority 0)
                  </label>
                </div>
                {bookingFormData.isEmergency && (
                  <p className="text-xs mt-2" style={{ color: '#b91c1c' }}>* Emergency cases will be moved to the front of the doctor's queue.</p>
                )}
              </div>

              <div className="mt-4" style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className={`btn ${bookingFormData.isEmergency ? 'btn-danger' : 'btn-primary'}`} style={{ flex: 1 }}>
                  {bookingFormData.isEmergency ? 'Post Emergency Record' : 'Create Appointment'}
                </button>
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowBookingModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );

  return null;
}

export default AdminDashboard;
