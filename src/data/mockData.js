export const INITIAL_USERS = [
  { id: 'P001', username: 'patient1', password: 'pass123', role: 'patient', name: 'Arjun Sharma', phone: '9876543210' },
  { id: 'D001', username: 'doctor1',  password: 'doc123',  role: 'doctor',  name: 'Dr. Rakesh Gupta', dept: 'Endocrinology' },
  { id: 'D002', username: 'doctor2',  password: 'doc123',  role: 'doctor',  name: 'Dr. Anita Verma',  dept: 'Cardiology' },
  { id: 'D003', username: 'doctor3',  password: 'doc123',  role: 'doctor',  name: 'Dr. Suresh Kumar', dept: 'General Medicine' },
  { id: 'D004', username: 'doctor4',  password: 'doc123',  role: 'doctor',  name: 'Dr. Meena Iyer',    dept: 'Orthopedics' },
  { id: 'D005', username: 'doctor5',  password: 'doc123',  role: 'doctor',  name: 'Dr. Vikash Singh',  dept: 'Neurology' },
  { id: 'D006', username: 'doctor6',  password: 'doc123',  role: 'doctor',  name: 'Dr. Priya Das',     dept: 'Radiology' },
  { id: 'D007', username: 'doctor7',  password: 'doc123',  role: 'doctor',  name: 'Dr. Rahul Bose',    dept: 'Pediatrics' },
  { id: 'A001', username: 'admin',    password: 'admin123', role: 'admin',   name: 'Hospital Administrator' },
  { id: 'L001', username: 'lab',      password: 'lab123',   role: 'lab',     name: 'Lab Technician' },
];

export const DEPARTMENTS = [
  'General Medicine', 'Cardiology', 'Endocrinology', 'Orthopedics', 'Neurology', 'Radiology', 'Pediatrics'
];

export const INITIAL_DOCTORS = [
  { id: 'D001', name: 'Dr. Rakesh Gupta', dept: 'Endocrinology', status: 'Available' },
  { id: 'D002', name: 'Dr. Anita Verma',  dept: 'Cardiology',    status: 'Available' },
  { id: 'D003', name: 'Dr. Suresh Kumar', dept: 'General Medicine', status: 'Available' },
  { id: 'D004', name: 'Dr. Meena Iyer',   dept: 'Orthopedics',    status: 'Busy' },
  { id: 'D005', name: 'Dr. Vikash Singh', dept: 'Neurology',       status: 'Available' },
  { id: 'D006', name: 'Dr. Priya Das',    dept: 'Radiology',       status: 'On Break' },
  { id: 'D007', name: 'Dr. Rahul Bose',   dept: 'Pediatrics',      status: 'Available' },
];

// Excel-style Patients Table
export const INITIAL_PATIENTS = [
  { id: 'P001', name: 'Arjun Sharma', phone: '9876543210', age: 34, blood: 'B+', address: 'Bangalore' },
  { id: 'P002', name: 'Priya Mehta',  phone: '9123456780', age: 27, blood: 'O+', address: 'Mumbai' },
  { id: 'P003', name: 'Rahul Khanna', phone: '9988776655', age: 45, blood: 'A-', address: 'Delhi' },
];

// Excel-style Appointment Table (Includes Visit Data)
export const INITIAL_APPOINTMENTS = [
  { 
    id: 'APT-1001', 
    patientId: 'P001', 
    patientName: 'Arjun Sharma',
    doctorName: 'Dr. Rakesh Gupta', 
    date: '2026-03-20', 
    time: '10:00', 
    status: 'Completed', 
    token: 1,
    prescription: 'Metformin 500mg - Twice daily for 30 days. Avoid sugar.',
    report: 'glucose_report_20.pdf',
    billAmount: 850,
    billStatus: 'Paid'
  },
  { 
    id: 'APT-1002', 
    patientId: 'P001', 
    patientName: 'Arjun Sharma',
    doctorName: 'Dr. Anita Verma', 
    date: '2026-03-25', 
    time: '11:00', 
    status: 'Upcoming', 
    token: 3,
    prescription: '',
    report: '',
    billAmount: 0,
    billStatus: 'Unpaid'
  },
  { 
    id: 'APT-1005', 
    patientId: 'P001', 
    patientName: 'Arjun Sharma',
    doctorName: 'Dr. Rakesh Gupta', 
    date: '2026-04-01', 
    time: '09:00', 
    status: 'Upcoming', 
    token: 1,
    prescription: '',
    report: '',
    billAmount: 0,
    billStatus: 'Unpaid'
  },
  { 
    id: 'APT-1006', 
    patientId: 'P002', 
    patientName: 'Priya Mehta',
    doctorName: 'Dr. Rakesh Gupta', 
    date: '2026-04-01', 
    time: '09:30', 
    status: 'Upcoming', 
    token: 2,
    prescription: '',
    report: '',
    billAmount: 0,
    billStatus: 'Unpaid'
  },
  { 
    id: 'APT-1009', 
    patientId: 'P003', 
    patientName: 'Rahul Khanna',
    doctorName: 'Dr. Rakesh Gupta', 
    date: '2026-04-01', 
    time: '10:00', 
    status: 'Upcoming', 
    token: 3,
    prescription: '',
    report: '',
    billAmount: 0,
    billStatus: 'Unpaid'
  },
  { 
    id: 'APT-1010', 
    patientId: 'P001', 
    patientName: 'Arjun Sharma',
    doctorName: 'Dr. Rakesh Gupta', 
    date: '2026-04-01', 
    time: '10:15', 
    status: 'Upcoming', 
    token: 4,
    prescription: '',
    report: '',
    billAmount: 0,
    billStatus: 'Unpaid'
  },
  { 
    id: 'APT-1011', 
    patientId: 'P002', 
    patientName: 'Priya Mehta',
    doctorName: 'Dr. Rakesh Gupta', 
    date: '2026-04-01', 
    time: '10:30', 
    status: 'Upcoming', 
    token: 5,
    prescription: '',
    report: '',
    billAmount: 0,
    billStatus: 'Unpaid'
  },
  { 
    id: 'APT-1012', 
    patientId: 'P003', 
    patientName: 'Rahul Khanna',
    doctorName: 'Dr. Rakesh Gupta', 
    date: '2026-04-01', 
    time: '10:45', 
    status: 'Upcoming', 
    token: 6,
    prescription: '',
    report: '',
    billAmount: 0,
    billStatus: 'Unpaid'
  },
  { 
    id: 'APT-1007', 
    patientId: 'P003', 
    patientName: 'Rahul Khanna',
    doctorName: 'Dr. Anita Verma', 
    date: '2026-04-01', 
    time: '10:00', 
    status: 'Upcoming', 
    token: 1,
    prescription: '',
    report: '',
    billAmount: 0,
    billStatus: 'Unpaid'
  },
  { 
    id: 'APT-1008', 
    patientId: 'P001', 
    patientName: 'Arjun Sharma',
    doctorName: 'Dr. Suresh Kumar', 
    date: '2026-04-01', 
    time: '10:30', 
    status: 'Upcoming', 
    token: 1,
    prescription: '',
    report: '',
    billAmount: 0,
    billStatus: 'Unpaid'
  },
  { 
    id: 'APT-1003', 
    patientId: 'P002', 
    patientName: 'Priya Mehta',
    doctorName: 'Dr. Rahul Bose', 
    date: '2026-03-28', 
    time: '14:30', 
    status: 'Completed', 
    token: 5,
    prescription: 'Vitamin D3 supplements for 3 months.',
    report: 'lab_report_test.pdf',
    billAmount: 1200,
    billStatus: 'Paid'
  },
  { 
    id: 'APT-1004', 
    patientId: 'P002', 
    patientName: 'Priya Mehta',
    doctorName: 'Dr. Suresh Kumar', 
    date: '2026-03-29', 
    time: '09:00', 
    status: 'Completed', 
    token: 2,
    prescription: 'Paracetamol 650mg for fever.',
    report: '',
    billAmount: 500,
    billStatus: 'Unpaid'
  },
];
