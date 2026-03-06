import React, { useState } from 'react';
import axios from 'axios';
import './Assets/ViewReservation.css';

function ViewReservation() {

  const [reservationNumber, setReservationNumber] = useState('');
  const [reservation, setReservation] = useState(null);
  const [message, setMessage] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();

    axios.get(`http://localhost:8080/reservation/${reservationNumber}`)
      .then(response => {
        setReservation(response.data);
        setMessage('');
      })
      .catch(error => {
        console.error("Error fetching reservation:", error);
        setReservation(null);
        setMessage("Reservation not found.");
      });
  };

  return (
    <div className="view-container">

      <h2>View Reservation</h2>

      <form className="view-form" onSubmit={handleSearch}>
        <label>Reservation Number</label>
        <input
          type="text"
          value={reservationNumber}
          onChange={(e) => setReservationNumber(e.target.value)}
          placeholder="Enter Reservation Number"
          required
        />

        <button type="submit">Search</button>
      </form>

      {message && <p className="error-message">{message}</p>}

      {reservation && (
        <div className="reservation-details">

          <h3>Reservation Details</h3>

          <p><strong>Reservation Number:</strong> {reservation.reservationNumber}</p>
          <p><strong>Guest Name:</strong> {reservation.guestName}</p>
          <p><strong>Address:</strong> {reservation.address}</p>
          <p><strong>Contact Number:</strong> {reservation.contactNumber}</p>
          <p><strong>Room Type:</strong> {reservation.roomType}</p>
          <p><strong>Check-In Date:</strong> {reservation.checkInDate}</p>
          <p><strong>Check-Out Date:</strong> {reservation.checkOutDate}</p>

        </div>
      )}

    </div>
  );
}

export default ViewReservation;