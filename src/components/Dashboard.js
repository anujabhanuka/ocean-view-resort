import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Assets/Dashboard.css'; // Separate CSS for styling

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <h2>Welcome to Ocean View Resort Management System</h2>
      <p>Manage guest reservations, billing, and system help efficiently.</p>

      <div className="dashboard-menu">
        <button onClick={() => navigate('/add')}>Add Reservation</button>
        <button onClick={() => navigate('/view')}>View Reservations</button>
        <button onClick={() => navigate('/bill')}>Calculate Bill</button>
        <button onClick={() => navigate('/help')}>Help</button>
        <button onClick={() => navigate('/exit')}>Exit</button>
      </div>

      <div className="dashboard-footer">
        <p>Ocean View Resort, Galle — Keeping your reservations organized!</p>
      </div>
    </div>
  );
}

export default Dashboard;