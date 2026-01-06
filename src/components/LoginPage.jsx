import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const { loginUser, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Only light validation for users (required fields)
    if (!form.name || !form.email) {
      setError('Name and email are required.');
      return;
    }
    setError('');
    loginUser(form.name, form.email);
    navigate('/find');
  };

  useEffect(() => {
    if (isLoggedIn) navigate('/find');
  }, [isLoggedIn, navigate]);

  return (
    <div className="auth-page auth-page--gradient">
      <div className="auth-orbit auth-orbit--left" />
      <div className="auth-layout fade-in-up">
        <div className="auth-illustration">
          <p className="eyebrow">Patient space</p>
          <h2>Book trusted doctors in a few taps.</h2>
          <p className="muted">
            Create a lightweight profile so we can pre-fill your details for faster bookings.
          </p>
          <ul className="auth-bullets">
            <li>Save basic info (name + email)</li>
            <li>Reuse details across multiple appointments</li>
            <li>No password or complex signup needed</li>
          </ul>
        </div>
        <div className="auth-card auth-card--glass">
          <p className="eyebrow">Patient login</p>
          <h2>Continue as a user</h2>
          <p className="muted">We only need your basic details.</p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Name</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
              />
            </label>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@email.com"
              />
            </label>
            {error && <p className="error">{error}</p>}
            <button type="submit">Enter app</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
