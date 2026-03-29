import React from 'react';

const Billing = ({ appointments, patientId, isAdmin = false }) => {
  const bills = appointments.filter(apt => apt.billAmount > 0 && (isAdmin || apt.patientId === patientId));

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h2>Billing & Payments</h2>
        <span className="badge badge-info">{bills.length} Records</span>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>APT ID</th>
              {isAdmin && <th>Patient</th>}
              <th>Doctor</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Invoice</th>
            </tr>
          </thead>
          <tbody>
            {bills.map((bill) => (
              <tr key={bill.id}>
                <td>{bill.date}</td>
                <td><span className="text-muted font-bold">{bill.id}</span></td>
                {isAdmin && <td>{bill.patientId}</td>}
                <td>{bill.doctorName}</td>
                <td className="font-bold">₹{bill.billAmount}</td>
                <td>
                  <span className={`badge ${bill.billStatus === 'Paid' ? 'badge-success' : 'badge-warning'}`}>
                    {bill.billStatus}
                  </span>
                </td>
                <td>
                  <a href="/bill_invoice.pdf" target="_blank" className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '12px' }}>
                    Download PDF
                  </a>
                </td>
              </tr>
            ))}
            {bills.length === 0 && (
              <tr>
                <td colSpan={isAdmin ? 7 : 6} className="text-center py-4">No billing records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 payment-summary">
        <div>
          <p className="text-muted text-sm">Total Invoiced</p>
          <p className="payment-total">₹{bills.reduce((acc, b) => acc + b.billAmount, 0)}</p>
        </div>
        <div className="text-right">
          <p className="text-muted text-sm">Paid Amount</p>
          <p className="text-success font-bold" style={{ fontSize: '1.25rem' }}>
            ₹{bills.filter(b => b.billStatus === 'Paid').reduce((acc, b) => acc + b.billAmount, 0)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Billing;
