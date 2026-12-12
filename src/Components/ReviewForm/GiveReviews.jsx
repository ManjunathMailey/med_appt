import React, { useState } from "react";

const GiveReviews = () => {
  const [showForm, setShowForm] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    review: "",
    rating: 0,
  });

  const handleButtonClick = () => {
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRatingChange = (starValue) => {
    if (!isSubmitted) {
      setFormData({ ...formData, rating: starValue });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.review && formData.rating > 0) {
      setShowWarning(false);
      setSubmittedMessage(
        `${formData.name} (${formData.rating}/5): ${formData.review}`
      );
      setIsSubmitted(true);
      setShowForm(false);
    } else {
      setShowWarning(true);
    }
  };

  return (
    <div className="reviews-container" style={{ marginTop: "6%" }}>
      <h2>Reviews</h2>
      <table className="reviews-table">
        <thead>
          <tr>
            <th>Serial Number</th>
            <th>Doctor Name</th>
            <th>Doctor Speciality</th>
            <th>Provide Feedback</th>
            <th>Review Given</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Dr. John Doe</td>
            <td>Cardiology</td>
            <td>
              <button
                className="btn btn-primary"
                onClick={handleButtonClick}
                disabled={isSubmitted}
              >
                {isSubmitted ? "Review Submitted" : "Click Here"}
              </button>
            </td>
            <td>{submittedMessage}</td>
          </tr>
        </tbody>
      </table>

      {showForm && !isSubmitted && (
        <form onSubmit={handleSubmit} className="review-form">
          <h3>Give Your Review</h3>
          {showWarning && (
            <p className="warning" style={{ color: "red" }}>
              Please fill out all fields and select a star rating.
            </p>
          )}

          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={isSubmitted}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="review">Review:</label>
            <textarea
              id="review"
              name="review"
              value={formData.review}
              onChange={handleChange}
              disabled={isSubmitted}
              required
            />
          </div>

          <div className="form-group">
            <label>Rating:</label>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  disabled={isSubmitted}
                  onClick={() => handleRatingChange(star)}
                  style={{
                    color: star <= formData.rating ? "#FFD700" : "#CCC",
                    fontSize: "24px",
                    border: "none",
                    background: "none",
                    cursor: isSubmitted ? "not-allowed" : "pointer",
                  }}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={isSubmitted}>
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default GiveReviews;
