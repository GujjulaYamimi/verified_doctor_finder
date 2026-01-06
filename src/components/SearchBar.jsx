function SearchBar({ filters, onChange, specializations }) {
  return (
    <div className="search">
      <div className="field">
        <label htmlFor="term">Doctor / specialty</label>
        <input
          id="term"
          type="text"
          placeholder="E.g. cardiologist, Dr. Neha"
          value={filters.term}
          onChange={(e) => onChange({ term: e.target.value })}
        />
      </div>

      <div className="field">
        <label htmlFor="location">Location</label>
        <input
          id="location"
          type="text"
          placeholder="City or area"
          value={filters.location}
          onChange={(e) => onChange({ location: e.target.value })}
        />
      </div>

      <div className="field">
        <label htmlFor="specialization">Filter by specialization</label>
        <select
          id="specialization"
          value={filters.specialization}
          onChange={(e) => onChange({ specialization: e.target.value })}
        >
          {specializations.map((spec) => (
            <option key={spec} value={spec}>
              {spec === 'any' ? 'Any specialization' : spec}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default SearchBar;
