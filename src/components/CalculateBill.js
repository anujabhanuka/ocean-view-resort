import React, { useState } from "react";
import axios from "axios";
import "./Assets/CalculateBill.css";

function CalculateBill() {

  const [reservationNumber, setReservationNumber] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const calculateBill = async (e) => {
    e.preventDefault();

    if (!reservationNumber) {
      setError("Please enter reservation number");
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:8080/reservation/bill/${reservationNumber}`
      );

      setResult(response.data);
      setError("");

    } catch (err) {
      setError("Reservation not found or invalid dates");
      setResult("");
      console.error(err);
    }
  };

  return (
    <div className="bill-container">

      <h2>Calculate Bill</h2>

      <form onSubmit={calculateBill}>

        <input
          type="text"
          placeholder="Enter Reservation Number"
          value={reservationNumber}
          onChange={(e)=>setReservationNumber(e.target.value)}
        />

        <button type="submit">Calculate</button>

      </form>

      {error && <p className="error">{error}</p>}

      {result && (
        <div className="bill-result">
          {result}
        </div>
      )}

    </div>
  );
}

export default CalculateBill;