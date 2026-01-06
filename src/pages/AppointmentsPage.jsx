function AppointmentsPage({ appointments, onCancel }) {
  const hasAppointments = appointments && appointments.length > 0;
  const onlineCount = appointments.filter((a) => a.mode === 'online').length;
  const offlineCount = appointments.filter((a) => a.mode === 'offline').length;
  const totalFee = appointments.reduce((sum, a) => sum + (a.fee || 0), 0);

  return (
    <div className="panel">
      <div className="grid-head">
        <h2>Doctor dashboard</h2>
        <p className="muted">Only doctors can view these appointments.</p>
      </div>

      <div className="filters-row">
        <div className="chip">Total: {appointments.length}</div>
        <div className="chip">Online: {onlineCount}</div>
        <div className="chip">Offline: {offlineCount}</div>
        <div className="chip">Revenue: ₹{totalFee}</div>
      </div>

      {!hasAppointments && <p className="muted">No appointments yet. Book one to see it here.</p>}

      <div className="appointments">
        {appointments.map((appt) => (
          <div key={appt.id} className="appointment-card">
            <div className="appointment-row">
              <div>
                <p className="eyebrow">{appt.specialization}</p>
                <h3>{appt.doctorName}</h3>
                <p className="muted">{appt.location}</p>
              </div>
              <div className="tag">{appt.mode === 'online' ? 'Online' : 'Offline'}</div>
            </div>

            <div className="appointment-row">
              <div>
                <strong>Date</strong>
                <p>{appt.date}</p>
              </div>
              <div>
                <strong>Time</strong>
                <p>{appt.time}</p>
              </div>
              <div>
                <strong>Fee</strong>
                <p>₹{appt.fee || 0}</p>
              </div>
            </div>

            <div className="appointment-row">
              {appt.hospitalName && (
                <div>
                  <strong>Hospital</strong>
                  <p>{appt.hospitalName}</p>
                </div>
              )}
              <div>
                <strong>Patient</strong>
                <p>{appt.patientName}</p>
              </div>
              <div>
                <strong>Email</strong>
                <p>{appt.patientEmail}</p>
              </div>
              <div>
                <strong>Phone</strong>
                <p>{appt.patientPhone || '—'}</p>
              </div>
            </div>

            <div className="actions">
              <button className="ghost" onClick={() => onCancel(appt.id)}>
                Cancel
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AppointmentsPage;
