import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import IntroScreen from './components/IntroScreen';
import LoginPage from './components/LoginPage';
import DoctorLoginPage from './components/DoctorLoginPage';
import AppointmentsPage from './pages/AppointmentsPage';
import HomePage from './pages/HomePage';
import { useAuth } from './context/AuthContext';
import './App.css';

const STORAGE_KEY = 'appointments';
const MIN_OFFLINE_FEE = 50;

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isDoctor, isLoggedIn, logout } = useAuth();

  const [appointments, setAppointments] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (e) {
      console.warn('Could not parse appointments', e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  }, [appointments]);

  const handleBook = (appointment) => {
    const offlineFee = Math.max(MIN_OFFLINE_FEE, Math.round((appointment.fee || 0) * 0.3));
    const onlineFee = appointment.fee || 0;
    const finalFee = appointment.mode === 'online' ? onlineFee : offlineFee;

    setAppointments((prev) => [
      ...prev,
      { id: Date.now(), ...appointment, fee: finalFee, offlineFee, onlineFee },
    ]);
    navigate('/appointments');
  };

  const handleCancel = (id) => {
    setAppointments((prev) => prev.filter((appt) => appt.id !== id));
  };

  const links = useMemo(
    () => [
      { to: '/find', label: 'Find Doctors' },
      { to: '/appointments', label: `Appointments (${appointments.length})`, protected: true },
    ],
    [appointments.length],
  );

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">Doctor Finder</div>
        <nav className="topnav">
          {links.map((link) => {
            if (link.protected && !isDoctor) return null;
            return (
              <Link key={link.to} className={location.pathname === link.to ? 'active' : ''} to={link.to}>
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="auth">
          {isLoggedIn ? (
            <>
              <span className="muted small">
                {user?.role === 'doctor' ? 'Doctor' : 'User'} • {user?.name}
              </span>
              <button className="ghost" onClick={logout}>
                Log out
              </button>
            </>
          ) : (
            <div className="auth-links">
              <Link className="ghost" to="/login">
                User Login
              </Link>
              <Link to="/doctor-login">Doctor Login</Link>
            </div>
          )}
        </div>
      </header>

      <main className="page">
        <Routes>
          <Route path="/" element={<IntroScreen />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/doctor-login" element={<DoctorLoginPage />} />
          <Route path="/find" element={<HomePage onBook={handleBook} isDoctor={isDoctor} />} />
          <Route
            path="/appointments"
            element={
              isDoctor ? (
                <AppointmentsPage appointments={appointments} onCancel={handleCancel} />
              ) : (
                <Navigate to="/doctor-login" replace />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>Book online or offline visits with trusted doctors across specialties.</p>
      </footer>
    </div>
  );
}

export default App;
