import React, { useState } from "react";
import AppointmentForm from "../AppointmentForm/AppointmentForm";

const DoctorCard = ({ name, speciality, experience, ratings }) => {
  const [showModal, setShowModal] = useState(false);
  const [appointments, setAppointments] = useState([]);

  const handleFormSubmit = (appointmentData) => {
    const newAppointment = {
      id: Date.now(),
      ...appointmentData,
    };
    const updatedAppointments = [...appointments, newAppointment];
    setAppointments(updatedAppointments);
    setShowModal(false);

    localStorage.setItem("doctorData", JSON.stringify({ name, speciality }));
    localStorage.setItem(name, JSON.stringify(newAppointment));
    window.dispatchEvent(new Event("storage"));
  };

  const handleCancel = (appointmentId) => {
    const updatedAppointments = appointments.filter(
      (appointment) => appointment.id !== appointmentId
    );
    setAppointments(updatedAppointments);

    localStorage.removeItem(name);
    if (updatedAppointments.length === 0) {
      localStorage.removeItem("doctorData");
    }
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <div className="doctor-card-container">
      <div className="doctor-card-details-container">
        <div className="doctor-card-details">
          <div className="doctor-card-detail-name">{name}</div>
          <div className="doctor-card-detail-speciality">{speciality}</div>
          <div className="doctor-card-detail-experience">
            {experience} years experience
          </div>
          <div className="doctor-card-detail-consultationfees">
            Ratings: {ratings}
          </div>
        </div>
      </div>

      <div className="doctor-card-options-container">
        {appointments.length > 0 ? (
          <>
            <h4 style={{ textAlign: "center" }}>Appointment Booked!</h4>
            {appointments.map((appointment) => (
              <div className="bookedInfo" key={appointment.id}>
                <p>Name: {appointment.name}</p>
                <p>Phone Number: {appointment.phoneNumber}</p>
                <p>Date: {appointment.date}</p>
                <p>Time: {appointment.time}</p>
                <button
                  className="cancel-appointment-btn"
                  onClick={() => handleCancel(appointment.id)}
                >
                  Cancel Appointment
                </button>
              </div>
            ))}
          </>
        ) : (
          <button
            className="book-appointment-btn"
            onClick={() => setShowModal(true)}
          >
            <div>Book Appointment</div>
            <div>No Booking Fee</div>
          </button>
        )}

        {showModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <AppointmentForm
                doctorName={name}
                doctorSpeciality={speciality}
                onSubmit={handleFormSubmit}
              />
              <button
                className="btn btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorCard;
