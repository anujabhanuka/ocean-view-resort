import React from 'react';
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from 'react-router-dom';

import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AddReservation from './components/AddReservation';
import ViewReservation from './components/ViewReservation';
import CalculateBill from './components/CalculateBill';
import Help from './components/Help';
import Exit from './components/Exit';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Ocean View Resort Reservation System</h1>
          {/* Navigation inside header */}
          <nav className="App-nav">
            <ul>
              <li><Link to="/">Login</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/add">Add Reservation</Link></li>
              <li><Link to="/view">View Reservation</Link></li>
              <li><Link to="/bill">Calculate Bill</Link></li>
              <li><Link to="/help">Help</Link></li>
              <li><Link to="/exit">Exit</Link></li>
            </ul>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/add" element={<AddReservation />} />
            <Route path="/view" element={<ViewReservation />} />
            <Route path="/bill" element={<CalculateBill />} />
            <Route path="/help" element={<Help />} />
            <Route path="/exit" element={<Exit />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;