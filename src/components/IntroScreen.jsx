import { Link } from 'react-router-dom';

function IntroScreen() {
  return (
    <div className="intro">
      <div className="intro-bg" />
      <div className="intro-aurora intro-aurora--one" />
      <div className="intro-aurora intro-aurora--two" />
      <div className="intro-dots" />

      <div className="intro-content fade-in-up">
        <p className="eyebrow">Welcome</p>
        <h1>
          Smarter care, faster bookings.
          <span className="accent"> Doctor Finder</span>
        </h1>
        <p className="muted">
          Choose your path: patients explore specialists, doctors access appointments and manage
          their schedule securely.
        </p>

        <div className="intro-badges">
          <div className="intro-badge">
            <span className="pulse" />
            <div>
              <strong>Instant booking</strong>
              <p className="muted">Online or in-clinic with upfront fees</p>
            </div>
          </div>
          <div className="intro-badge">
            <span className="pulse" />
            <div>
              <strong>Doctor dashboard</strong>
              <p className="muted">Secure view of appointments & revenue</p>
            </div>
          </div>
        </div>

        <div className="intro-actions">
          <Link className="primary" to="/login">
            I am a patient
          </Link>
          <Link className="ghost" to="/doctor-login">
            I am a doctor
          </Link>
        </div>

        <div className="intro-grid">
          <div className="intro-card">
            <p className="eyebrow">Discover</p>
            <h3>Find the right specialist</h3>
            <p className="muted">Filter by rating, fee, and city.</p>
          </div>
          <div className="intro-card">
            <p className="eyebrow">Trust</p>
            <h3>Verified doctors only</h3>
            <p className="muted">View experience, hospital, and reviews.</p>
          </div>
          <div className="intro-card">
            <p className="eyebrow">Control</p>
            <h3>Doctor-only dashboard</h3>
            <p className="muted">Appointments, online/offline split, revenue.</p>
          </div>
        </div>

        <div className="intro-footer muted">
          Tip: Doctors must log in to view appointments and patient details.
        </div>
      </div>
    </div>
  );
}

export default IntroScreen;
