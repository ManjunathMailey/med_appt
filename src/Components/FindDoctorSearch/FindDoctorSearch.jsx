import React, { useState } from "react";

const initSpecialities = [
  "Dentist",
  "Gynecologist/obstetrician",
  "General Physician",
  "Dermatologist",
  "Ear-nose-throat (ent) Specialist",
  "Homeopath",
  "Ayurveda",
];

const FindDoctorSearch = ({ onSearchDoctor }) => {
  const [doctorResultHidden, setDoctorResultHidden] = useState(true);
  const [searchDoctor, setSearchDoctor] = useState("");
  const [specialities] = useState(initSpecialities);

  const handleDoctorSelect = (speciality) => {
    setSearchDoctor(speciality);
    setDoctorResultHidden(true);
    if (onSearchDoctor) {
      onSearchDoctor(speciality);
    }
  };

  return (
    <div className="finddoctor">
      <center>
        <h1>Find a doctor and Consult instantly</h1>
        <div className="home-search-container" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div className="doctor-search-box">
            <input
              type="text"
              className="search-doctor-input-box"
              placeholder="Search doctors by specialty..."
              onFocus={() => setDoctorResultHidden(false)}
              onBlur={() => setTimeout(() => setDoctorResultHidden(true), 200)}
              value={searchDoctor}
              onChange={(e) => {
                setSearchDoctor(e.target.value);
                if (onSearchDoctor) {
                  onSearchDoctor(e.target.value);
                }
              }}
            />

            <div className="search-doctor-input-results" hidden={doctorResultHidden}>
              {specialities
                .filter((speciality) =>
                  speciality.toLowerCase().includes(searchDoctor.toLowerCase())
                )
                .map((speciality) => (
                  <div
                    className="search-doctor-result-item"
                    key={speciality}
                    onMouseDown={() => handleDoctorSelect(speciality)}
                  >
                    <span>{speciality}</span>
                    <span>SPECIALITY</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </center>
    </div>
  );
};

export default FindDoctorSearch;
