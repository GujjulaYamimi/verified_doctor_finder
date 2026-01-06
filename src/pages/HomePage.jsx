import { useMemo, useState } from 'react';
import BookingModal from '../components/BookingModal';
import DoctorCard from '../components/DoctorCard';
import SearchBar from '../components/SearchBar';
import doctors from '../data/doctors.json';

function HomePage({ onBook, isDoctor }) {
  const [filters, setFilters] = useState({
    term: '',
    location: '',
    specialization: 'any',
    minRating: 0,
    sort: 'name',
  });
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const specializations = useMemo(
    () => ['any', ...new Set(doctors.map((d) => d.specialization))],
    [],
  );

  const filteredDoctors = useMemo(() => {
    const term = filters.term.trim().toLowerCase();
    const location = filters.location.trim().toLowerCase();
    const specialization = filters.specialization.toLowerCase();
    const minRating = Number(filters.minRating || 0);

    let list = doctors.filter((doc) => {
      const matchesTerm =
        !term ||
        doc.name.toLowerCase().includes(term) ||
        doc.specialization.toLowerCase().includes(term);
      const matchesLocation = !location || doc.location.toLowerCase().includes(location);
      const matchesSpecialization =
        specialization === 'any' || doc.specialization.toLowerCase() === specialization;
      const matchesRating = !minRating || doc.rating >= minRating;
      return matchesTerm && matchesLocation && matchesSpecialization && matchesRating;
    });

    if (filters.sort === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else if (filters.sort === 'fee') {
      list = [...list].sort((a, b) => (a.fee || 0) - (b.fee || 0));
    } else {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [filters]);

  const handleBookClick = (doctor) => {
    setSelectedDoctor(doctor);
    setShowModal(true);
  };

  const handleConfirmBooking = (formData) => {
    if (!selectedDoctor) return;
    const hospitalName = (selectedDoctor.address || '').split(',')[0] || '';
    onBook({
      ...formData,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialization: selectedDoctor.specialization,
      location: selectedDoctor.location,
      hospitalName,
      fee: selectedDoctor.fee || 0,
    });
    setShowModal(false);
    setSelectedDoctor(null);
  };

  return (
    <div className="home">
      <section className="hero">
        <div>
          <p className="eyebrow">Digital + In-clinic</p>
          <h1>Find the right doctor & book an appointment instantly</h1>
          <p className="muted">
            Browse specialists, compare experience, and confirm a slot for an online or offline
            visit.
          </p>
        </div>
        <div className="hero-stats">
          <div>
            <strong>2000+</strong>
            <span>Appointments booked</span>
          </div>
          <div>
            <strong>4.7/5</strong>
            <span>Patient satisfaction</span>
          </div>
        </div>
      </section>

      <section className="panel">
        <SearchBar
          filters={filters}
          specializations={specializations}
          onChange={(next) => setFilters((prev) => ({ ...prev, ...next }))}
        />
        <div className="filters-row">
          <label className="field compact">
            <span>Min rating</span>
            <select
              value={filters.minRating}
              onChange={(e) => setFilters((p) => ({ ...p, minRating: e.target.value }))}
            >
              {[0, 4, 4.5].map((r) => (
                <option key={r} value={r}>
                  {r === 0 ? 'Any' : `${r}+`}
                </option>
              ))}
            </select>
          </label>
          <label className="field compact">
            <span>Sort by</span>
            <select value={filters.sort} onChange={(e) => setFilters((p) => ({ ...p, sort: e.target.value }))}>
              <option value="name">Name A-Z</option>
              <option value="rating">Rating</option>
              <option value="fee">Fee (online)</option>
            </select>
          </label>
          <div className="chips-inline">
            {specializations
              .filter((s) => s !== 'any')
              .slice(0, 4)
              .map((spec) => (
                <button
                  key={spec}
                  className={`chip ${filters.specialization === spec ? 'chip--active' : ''}`}
                  onClick={() => setFilters((p) => ({ ...p, specialization: spec }))}
                >
                  {spec}
                </button>
              ))}
            <button className="ghost" onClick={() => setFilters((p) => ({ ...p, specialization: 'any' }))}>
              Clear
            </button>
          </div>
        </div>
      </section>

      <section className="grid-section">
        <div className="grid-head">
          <h2>Available doctors</h2>
          <p className="muted">
            Filter by rating, sort by fee, and book online or offline (offline has a lower fee).
          </p>
        </div>
        <div className="doctor-grid">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} onBook={() => handleBookClick(doctor)} />
          ))}
          {!filteredDoctors.length && <p className="muted">No doctors match the current filters.</p>}
        </div>
      </section>

      <BookingModal
        open={showModal}
        doctor={selectedDoctor}
        isDoctor={isDoctor}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmBooking}
      />
    </div>
  );
}

export default HomePage;
