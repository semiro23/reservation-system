import React from "react";

export default function Header({ onLogout }){
  return (
    <nav className="navbar">
      <div className="container">
        <div className="flex justify-between items-center">
          <a href="/" className="navbar-brand">🏨 Hotel Reservation</a>
          <div className="navbar-nav">
            <a href="/" className="navbar-link">Home</a>
            <button onClick={onLogout} className="btn btn-secondary">Logout</button>
          </div>
        </div>
      </div>
    </nav>
  );
}



