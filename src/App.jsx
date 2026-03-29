import { useState, useEffect } from 'react';
import Login from './components/Login.jsx';
import Sidebar from './components/Sidebar.jsx';
import PatientDashboard from './components/PatientDashboard.jsx';
import DoctorDashboard from './components/DoctorDashboard.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import LabDashboard from './components/LabDashboard.jsx';
import { ToastContainer, useToast } from './components/Toast.jsx';
import { INITIAL_USERS, INITIAL_APPOINTMENTS, INITIAL_DOCTORS, INITIAL_PATIENTS } from './data/mockData.js';
import './index.css';

function App() {
  // Persistence Helper
  const load = (key, initial) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initial;
  };

  const [currentUser, setCurrentUser] = useState(() => load('mt_session', null));
  const [users, setUsers] = useState(() => load('mt_users', INITIAL_USERS));
  const [activePage, setActivePage] = useState('overview');
  const [appointments, setAppointments] = useState(() => load('mt_appointments', INITIAL_APPOINTMENTS));
  const [doctors, setDoctors] = useState(() => load('mt_doctors', INITIAL_DOCTORS));
  const [patients, setPatients] = useState(() => load('mt_patients', INITIAL_PATIENTS));
  const [doctorTokens, setDoctorTokens] = useState(() => {
    const saved = localStorage.getItem('mt_tokens');
    if (saved) return JSON.parse(saved);
    const tokens = {};
    const docs = load('mt_doctors', INITIAL_DOCTORS);
    docs.forEach(d => tokens[d.name] = 1);
    return tokens;
  });

  const { toasts, showToast } = useToast();

  // Unified Auto-Save Logic (LocalStorage Hook)
  useEffect(() => {
    localStorage.setItem('mt_session', JSON.stringify(currentUser));
    localStorage.setItem('mt_users', JSON.stringify(users));
    localStorage.setItem('mt_appointments', JSON.stringify(appointments));
    localStorage.setItem('mt_doctors', JSON.stringify(doctors));
    localStorage.setItem('mt_patients', JSON.stringify(patients));
    localStorage.setItem('mt_tokens', JSON.stringify(doctorTokens));
    // Optional: Log to console to verify auto-save during dev
    console.log("Database Auto-Saved Successfully.");
  }, [currentUser, users, appointments, doctors, patients, doctorTokens]);


  const handleLogin = (user) => { setCurrentUser(user); setActivePage('overview'); showToast(`Logged in: ${user.name}`, 'success'); };
  const handleRegister = (newUser) => { 
    setUsers(prev => [...prev, newUser]);
    setPatients(prev => [...prev, { id: newUser.id, name: newUser.name, phone: newUser.phone, age: '', blood: '', address: '' }]);
    setCurrentUser(newUser); setActivePage('overview'); showToast(`Registered: ${newUser.username}`, 'success'); 
  };
  const handleLogout = () => { setCurrentUser(null); setActivePage('overview'); showToast('Logged out.', 'info'); };

  const getNextToken = (doctorName) => {
    const next = doctorTokens[doctorName] || 1;
    setDoctorTokens(prev => ({ ...prev, [doctorName]: next + 1 }));
    return next;
  };

  const createAppointment = (newApt) => {
    const token = newApt.token !== undefined ? newApt.token : getNextToken(newApt.doctorName);
    const id = newApt.id || `APT-${Date.now()}`;
    const status = newApt.status || 'Upcoming';
    setAppointments(prev => [...prev, { 
        prescription: '', report: '', billAmount: 500, billStatus: 'Unpaid',
        ...newApt, id, token, status 
    }]);
    if (status === 'Upcoming') showToast(`Booked. Token: ${token}`, 'success');
    else showToast('Record added to registry.', 'success');
  };

  const updateAppointment = (id, data) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...data } : a));
    showToast('Record updated.', 'success');
  };

  const deleteAppointment = (id) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
    showToast('Cancelled.', 'info');
  };

  const updatePatient = (id, data) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
    showToast('Profile updated.', 'success');
  };

  const addDoctor = (doc) => {
    setDoctors(prev => [...prev, { ...doc, id: `D-${Date.now()}` }]);
    setDoctorTokens(prev => ({ ...prev, [doc.name]: 1 }));
    showToast(`Added doctor: ${doc.name}`, 'success');
  };

  const updateDoctor = (id, data) => {
    setDoctors(prev => prev.map(d => d.id === id ? { ...d, ...data } : d));
    showToast('Doctor profile updated.', 'success');
  };

  const addPatient = (pat) => {
    const id = `P-${Date.now()}`;
    setPatients(prev => [...prev, { ...pat, id }]);
    // Optionally create a login user for them
    setUsers(prev => [...prev, { id, username: pat.name.toLowerCase().replace(/\s/g, ''), password: 'password123', role: 'patient', name: pat.name, phone: pat.phone }]);
    showToast(`Added patient: ${pat.name}`, 'success');
  };

  const resetTokens = () => {
    const reset = {}; doctors.forEach(d => reset[d.name] = 1);
    setDoctorTokens(reset);
    showToast('Daily tokens reset.', 'success');
  };

  if (!currentUser) return <><Login users={users} onLogin={handleLogin} onRegister={handleRegister} /><ToastContainer toasts={toasts} /></>;

  const commonProps = { user: currentUser, activePage, showToast, appointments, doctors, patients, updateAppointment, createAppointment, deleteAppointment, updatePatient };

  return (
    <div className="app-container">
      <Sidebar user={currentUser} activePage={activePage} onNavigate={setActivePage} onLogout={handleLogout} />
      <main className="main-content">
        {currentUser.role === 'patient' && <PatientDashboard {...commonProps} />}
        {currentUser.role === 'doctor' && <DoctorDashboard {...commonProps} />}
        {currentUser.role === 'admin' && <AdminDashboard {...commonProps} addDoctor={addDoctor} updateDoctor={updateDoctor} addPatient={addPatient} resetTokens={resetTokens} doctorTokens={doctorTokens} />}
        {currentUser.role === 'lab' && <LabDashboard {...commonProps} />}
      </main>
      <ToastContainer toasts={toasts} />
    </div>
  );
}

export default App;
