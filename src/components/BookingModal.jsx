import { useEffect, useMemo, useState } from 'react';

const TIME_SLOTS = ['09:00', '09:30', '10:00', '11:00', '14:00', '15:00', '16:00'];

function BookingModal({ open, doctor, isDoctor, onClose, onConfirm }) {
  const [form, setForm] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    date: '',
    time: '',
    mode: 'offline',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (open && doctor) {
      setForm({
        patientName: '',
        patientEmail: '',
        patientPhone: '',
        date: '',
        time: '',
        mode: 'offline',
      });
      setError('');
    }
  }, [open, doctor]);

  const fees = useMemo(() => {
    const online = doctor?.fee || 0;
    const offline = Math.max(50, Math.round(online * 0.3));
    return { online, offline };
  }, [doctor]);

  const hospital = (doctor?.address || '').split(',')[0] || '';

  if (!open || !doctor) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientName || !form.patientEmail || !form.date || !form.time) {
      setError('Name, email, date, and time are required.');
      return;
    }
    onConfirm(form);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal-head">
          <div>
            <p className="eyebrow">{doctor.specialization}</p>
            <h3>Book {doctor.name}</h3>
            <p className="muted">{hospital || doctor.location}</p>
          </div>
          <button className="ghost" onClick={onClose}>
            Close
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="patientName">Patient name</label>
            <input
              id="patientName"
              type="text"
              value={form.patientName}
              onChange={(e) => setForm({ ...form, patientName: e.target.value })}
              placeholder="Full name"
            />
          </div>

          <div className="field">
            <label htmlFor="patientEmail">Email</label>
            <input
              id="patientEmail"
              type="email"
              value={form.patientEmail}
              onChange={(e) => setForm({ ...form, patientEmail: e.target.value })}
              placeholder="name@email.com"
            />
          </div>

          <div className="field">
            <label htmlFor="patientPhone">Phone (optional)</label>
            <input
              id="patientPhone"
              type="tel"
              value={form.patientPhone}
              onChange={(e) => setForm({ ...form, patientPhone: e.target.value })}
              placeholder="Mobile number"
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="date">Date</label>
              <input
                id="date"
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="time">Time</label>
              <select
                id="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
              >
                <option value="">Select a slot</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label>Mode</label>
            <div className="chip-row">
              <label className={`chip ${form.mode === 'offline' ? 'chip--active' : ''}`}>
                <input
                  type="radio"
                  name="mode"
                  value="offline"
                  checked={form.mode === 'offline'}
                  onChange={(e) => setForm({ ...form, mode: e.target.value })}
                />
                Offline (₹{fees.offline})
              </label>
              <label className={`chip ${form.mode === 'online' ? 'chip--active' : ''}`}>
                <input
                  type="radio"
                  name="mode"
                  value="online"
                  checked={form.mode === 'online'}
                  onChange={(e) => setForm({ ...form, mode: e.target.value })}
                />
                Online (₹{fees.online})
              </label>
            </div>
          </div>

          {isDoctor && (
            <div className="callout">
              Doctors can view confirmed appointments in the dashboard. Patients can only view their
              own bookings.
            </div>
          )}

          {error && <p className="error">{error}</p>}

          <div className="actions">
            <button type="button" className="ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">Confirm appointment</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookingModal;
