import React from 'react';

function ReportViewer({ reportName, onClose }) {
  if (!reportName) return null;

  return (
    <div className="modal-overlay" style={{ zIndex: 1100 }}>
      <div className="modal" style={{ maxWidth: '800px', width: '90%', height: '80vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
          <div>
            <h2 style={{ margin: 0 }}>Laboratory Report Viewer</h2>
            <p className="text-sm text-muted">{reportName}</p>
          </div>
          <button className="btn btn-outline btn-sm" onClick={onClose}>Close Viewer</button>
        </div>

        <div style={{ flex: 1, background: '#f8fafc', borderRadius: 'var(--radius)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Simulation Header */}
          <div style={{ background: '#334155', color: 'white', padding: '0.5rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="text-xs font-bold uppercase tracking-wider">SECURE PDF VIEW: {reportName}</span>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <span className="text-xs">Page 1 of 1</span>
              <span className="text-xs">100%</span>
            </div>
          </div>

          {/* PDF Visual Content */}
          <div style={{ flex: 1, padding: '3rem', overflowY: 'auto', display: 'flex', justifyContent: 'center' }}>
            <div style={{ 
              width: '100%', 
              maxWidth: '600px', 
              aspectRatio: '1/1.4', 
              background: 'white', 
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)', 
              padding: '3rem',
              position: 'relative',
              color: '#1e293b'
            }}>
              {/* Report Header */}
              <div style={{ borderBottom: '2px solid #334155', paddingBottom: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <h1 style={{ fontSize: '1.5rem', fontWeight: '800', margin: 0 }}>Medi<span style={{ color: 'var(--primary)' }}>Track</span> LABS</h1>
                  <p style={{ fontSize: '0.75rem' }}>ISO 9001:2015 Certified Laboratory</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 'bold', margin: 0 }}>Diagnostic Report</p>
                  <p style={{ fontSize: '0.75rem' }}>ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                </div>
              </div>

              {/* Report Content */}
              <div style={{ marginBottom: '2.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.7rem', color: '#64748b', fontWeight: 'bold' }}>PATIENT NAME</label>
                    <p style={{ fontWeight: '600' }}>Patient ID Ref: MT-P-102</p>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.7rem', color: '#64748b', fontWeight: 'bold' }}>COLLECTION DATE</label>
                    <p style={{ fontWeight: '600' }}>{new Date().toLocaleDateString()}</p>
                  </div>
                </div>

                <h3 style={{ fontSize: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Test Results Summary</h3>
                
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                  <thead>
                    <tr style={{ background: '#f1f5f9' }}>
                      <th style={{ textAlign: 'left', padding: '0.5rem' }}>Parameter</th>
                      <th style={{ textAlign: 'left', padding: '0.5rem' }}>Result</th>
                      <th style={{ textAlign: 'left', padding: '0.5rem' }}>Reference Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '0.75rem 0.5rem', borderBottom: '1px solid #f1f5f9' }}>Glucose, Fasting (Serum)</td>
                      <td style={{ padding: '0.75rem 0.5rem', borderBottom: '1px solid #f1f5f9', fontWeight: 'bold' }}>104 mg/dL</td>
                      <td style={{ padding: '0.75rem 0.5rem', borderBottom: '1px solid #f1f5f9', color: '#64748b' }}>70 - 100 mg/dL</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.75rem 0.5rem', borderBottom: '1px solid #f1f5f9' }}>HBA1C</td>
                      <td style={{ padding: '0.75rem 0.5rem', borderBottom: '1px solid #f1f5f9', fontWeight: 'bold', color: '#dc2626' }}>6.8 %</td>
                      <td style={{ padding: '0.75rem 0.5rem', borderBottom: '1px solid #f1f5f9', color: '#64748b' }}>4.0 - 5.6 %</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.75rem 0.5rem', borderBottom: '1px solid #f1f5f9' }}>Estimated Average Glucose (eAG)</td>
                      <td style={{ padding: '0.75rem 0.5rem', borderBottom: '1px solid #f1f5f9', fontWeight: 'bold' }}>148 mg/dL</td>
                      <td style={{ padding: '0.75rem 0.5rem', borderBottom: '1px solid #f1f5f9', color: '#64748b' }}>&lt; 154 mg/dL</td>
                    </tr>
                  </tbody>
                </table>

                <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff7ed', border: '1px border #fdba74', borderRadius: '8px' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#9a3412', margin: 0 }}>CLINICAL INTERPRETATION:</p>
                  <p style={{ fontSize: '0.8rem', color: '#c2410c', marginTop: '0.25rem' }}>Findings are suggestive of Pre-diabetes. Clinical correlation with historical data and physician consultation is recommended.</p>
                </div>
              </div>

              {/* Report Footer */}
              <div style={{ marginTop: 'auto', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div style={{ fontSize: '0.65rem', color: '#64748b' }}>
                  <p style={{ margin: 0 }}>THIS IS A COMPUTER GENERATED REPORT.</p>
                  <p style={{ margin: 0 }}>Verified by: Dr. Suresh Patel, MD (Pathology)</p>
                </div>
                <div style={{ width: '80px', height: '40px', background: '#f1f5f9', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.5rem', color: '#94a3b8' }}>
                  SIGNATURE
                </div>
              </div>
              
              {/* Confirmed Seal */}
              <div style={{ position: 'absolute', top: '150px', right: '50px', transform: 'rotate(25deg)', border: '4px solid #10b981', color: '#10b981', padding: '0.25rem 0.75rem', borderRadius: '4px', fontWeight: '900', fontSize: '1.25rem', opacity: 0.2 }}>
                VERIFIED
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => alert('PDF printing simulation triggered.')}>Print Report</button>
          <button className="btn btn-outline" onClick={() => alert('PDF download simulation initiated.')}>Download Secure PDF</button>
        </div>
      </div>
    </div>
  );
}

export default ReportViewer;
