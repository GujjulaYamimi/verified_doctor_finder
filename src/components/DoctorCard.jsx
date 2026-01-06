function DoctorCard({ doctor, onBook }) {
  const offlineFee = Math.max(50, Math.round((doctor.fee || 0) * 0.3));
  const hospital = (doctor.address || '').split(',')[0] || '';
  return (
    <div className="doctor-card">
      <div className="doctor-left">
        <img src={doctor.image} alt={doctor.name} loading="lazy" />
        <div>
          <h3>{doctor.name}</h3>
          <p className="muted">{doctor.specialization}</p>
          <p className="muted">{hospital || doctor.location}</p>
          <p className="meta">
            <span>{doctor.experience}</span>
            <span>⭐ {doctor.rating}</span>
            <span>₹{doctor.fee} online</span>
            <span>₹{offlineFee} offline</span>
          </p>
        </div>
      </div>
      <div className="doctor-actions">
        <button onClick={onBook}>Book</button>
        <p className="muted small">Online or in-clinic</p>
      </div>
    </div>
  );
}

export default DoctorCard;
