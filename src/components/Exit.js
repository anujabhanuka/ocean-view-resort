import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Assets/Exit.css'; // Separate CSS for styling

function Exit() {
  const navigate = useNavigate();

  const handleExit = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to log out?"
    );
    if (confirmLogout) {
      alert("You have successfully logged out. Thank you for using Ocean View Resort System!");
      navigate("/"); // Redirect to login page
    }
  };

  return (
    <div className="exit-container">
      <h2>Exit System</h2>
      <p>Click the button below to safely log out of the system.</p>
      <button className="logout-btn" onClick={handleExit}>Logout</button>
    </div>
  );
}

export default Exit;