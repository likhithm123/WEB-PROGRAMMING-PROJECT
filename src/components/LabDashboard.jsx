import { useState } from 'react';
import ReportViewer from './ReportViewer';

function LabDashboard({ user, patients, appointments, updateAppointment, activePage }) {
  const [showUpload, setShowUpload] = useState(false);
  const [selectedApt, setSelectedApt] = useState(null);
  const [reportName, setReportName] = useState('');
  const [viewingReport, setViewingReport] = useState(null);

  const recentApts = appointments.filter(a => a.status === 'Completed' || a.status === 'Upcoming').reverse().slice(0, 10);

  function handleUpload(e) {
    e.preventDefault();
    if (!reportName || !selectedApt) return;
    updateAppointment(selectedApt.id, { report: reportName });
    setShowUpload(false); setSelectedApt(null); setReportName('');
  }

  if (activePage === 'overview' || activePage === 'upload') {
    return (
      <div className="lab-dashboard">
        <h1>Laboratory Dispersal Hub</h1>
        <p className="text-muted mb-4">Attach diagnostic reports to specific patient appointments.</p>

        <div className="card">
          <h3>Recent Appointments (Select to Upload Report)</h3>
          <div className="table-container mt-4">
            <table>
              <thead><tr><th>Date</th><th>Patient</th><th>Doctor</th><th>Attached Report</th><th>Action</th></tr></thead>
              <tbody>
                {recentApts.map(a => (
                  <tr key={a.id}>
                    <td>{a.date}</td>
                    <td><p className="font-bold">{a.patientName}</p></td>
                    <td>{a.doctorName}</td>
                    <td>{a.report ? <span className="badge badge-success">{a.report}</span> : <span className="badge badge-warning">Pending</span>}</td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-primary btn-sm" onClick={() => { setSelectedApt(a); setReportName(a.report || ''); setShowUpload(true); }}>
                          {a.report ? 'Update Report' : 'Upload Report'}
                        </button>
                        {a.report && (
                          <button className="btn btn-outline btn-sm" onClick={() => setViewingReport(a.report)}>View</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {showUpload && selectedApt && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>Upload Report: {selectedApt.patientName}</h2>
              <p className="text-sm text-muted">Visit Date: {selectedApt.date}</p>
              <form onSubmit={handleUpload} className="mt-4">
                <div className="form-group">
                  <label className="label">Report Title (Dummy PDF Name)</label>
                  <input className="input" value={reportName} onChange={e => setReportName(e.target.value)} placeholder="e.g. thyroid_test_result.pdf" />
                </div>
                <div className="form-group">
                  <label className="label">Select File Path</label>
                  <input type="file" className="input" />
                </div>
                <div className="mt-4" style={{ display: 'flex', gap: '1rem' }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Submit to Records</button>
                  <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowUpload(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {viewingReport && (
          <ReportViewer reportName={viewingReport} onClose={() => setViewingReport(null)} />
        )}
      </div>
    );
  }

  return null;
}

export default LabDashboard;
