import React, { useState } from 'react';
import axios from 'axios';
import './Assets/AddReservation.css';

function AddReservation() {

  const [reservationNumber, setReservationNumber] = useState('');
  const [guestName, setGuestName] = useState('');
  const [contact, setContact] = useState('');
  const [roomType, setRoomType] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const reservationData = {
      reservationNumber: reservationNumber,
      guestName: guestName,
      contactNumber: contact,
      roomType: roomType,
      checkInDate: checkInDate,
      checkOutDate: checkOutDate
    };

    axios.post("http://localhost:8080/reservation/add", reservationData)
      .then(response => {
        setMessage(response.data);

        setReservationNumber('');
        setGuestName('');
        setContact('');
        setRoomType('');
        setCheckInDate('');
        setCheckOutDate('');

      })
      .catch(error => {
        console.error("Error adding reservation:", error);
        setMessage("Error adding reservation.");
      });
  };

  return (
    <div className="reservation-container">
      <h2>Add Reservation</h2>

      <form className="reservation-form" onSubmit={handleSubmit}>

        <label>Reservation Number</label>
        <input
          type="text"
          value={reservationNumber}
          onChange={(e) => setReservationNumber(e.target.value)}
          placeholder="Enter reservation number"
          required
        />

        <label>Guest Name</label>
        <input
          type="text"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          placeholder="Enter guest name"
          required
        />

        <label>Contact Number</label>
        <input
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="Enter contact number"
          required
        />

        <label>Room Type</label>
        <select
          value={roomType}
          onChange={(e) => setRoomType(e.target.value)}
          required
        >
          <option value="">Select Room Type</option>
          <option value="Standard">Standard</option>
          <option value="Deluxe">Deluxe</option>
          <option value="Suite">Suite</option>
        </select>

        <label>Check In Date</label>
        <input
          type="date"
          value={checkInDate}
          onChange={(e) => setCheckInDate(e.target.value)}
          required
        />

        <label>Check Out Date</label>
        <input
          type="date"
          value={checkOutDate}
          onChange={(e) => setCheckOutDate(e.target.value)}
          required
        />

        <button type="submit">Add Reservation</button>

        {message && <p className="success-message">{message}</p>}

      </form>
    </div>
  );
}

export default AddReservation;