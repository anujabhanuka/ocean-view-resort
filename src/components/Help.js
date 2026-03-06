import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Assets/Help.css';

function Help() {

  const [helpText, setHelpText] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8080/help")
      .then(response => {
        setHelpText(response.data);
      })
      .catch(error => {
        console.error("Error fetching help data:", error);
      });
  }, []);

  return (
    <div className="help-container">
      <h2>System Help & Guidelines</h2>

      <p>{helpText}</p>

      <div className="help-section">
        <h3>System Instructions</h3>
        <ul>
          <li>Login to access the system</li>
          <li>Add new guest reservations</li>
          <li>Search reservations by Reservation ID</li>
          <li>Calculate bills for completed stays</li>
          <li>Exit the system securely</li>
        </ul>
      </div>

    </div>
  );
}

export default Help;