import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function DoctorLoginPage() {
  const { loginDoctor, isDoctor } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Stronger validation only for doctors
    if (!form.email.trim() || !form.password.trim()) {
      setError('Email and password are required for doctor login.');
      return;
    }

    const ok = loginDoctor(form.email.trim(), form.password.trim());
    if (!ok) {
      setError('Invalid doctor credentials. Try doctor@example.com / doctor123');
      return;
    }

    setError('');
    navigate('/appointments');
  };

  useEffect(() => {
    if (isDoctor) navigate('/appointments');
  }, [isDoctor, navigate]);

  return (
    <div className="auth-page auth-page--gradient">
      <div className="auth-orbit auth-orbit--right" />
      <div className="auth-layout fade-in-up">
        <div className="auth-illustration">
          <p className="eyebrow">Doctor portal</p>
          <h2>Access your appointments securely.</h2>
          <p className="muted">
            Only authenticated doctors can view patient data, manage slots, and track revenue.
          </p>
          <ul className="auth-bullets">
            <li>See all upcoming appointments</li>
            <li>Monitor online vs offline bookings</li>
            <li>Quick view of total consultation fees</li>
          </ul>
        </div>
        <div className="auth-card auth-card--glass">
          <p className="eyebrow">Doctor access</p>
          <h2>Secure doctor login</h2>
          <p className="muted">Use your registered doctor credentials.</p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="doctor@example.com"
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
              />
            </label>
            {error && <p className="error">{error}</p>}
            <button type="submit">Login as doctor</button>
          </form>
          <div className="muted small">Demo: doctor@example.com / doctor123</div>
        </div>
      </div>
    </div>
  );
}

export default DoctorLoginPage;
