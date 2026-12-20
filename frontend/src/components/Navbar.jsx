
import React from "react";
import { Clock, UserRound, LogOut } from "lucide-react";
import "./Navbar.css";

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="chrono-navbar">
      <div className="navbar-brand">
        <Clock size={27} />
        <span>CHRONOVERSE</span>
      </div>

      <div className="timeline-status">
        <span className="status-dot"></span>
        TIMELINE SYSTEM ACTIVE
      </div>

      <div className="navbar-actions">
        {user && (
          <>
            <div className="user-info">
              <UserRound size={17} />
              <span>
                {user.displayName || user.email?.split("@")[0] || "Agent"}
              </span>
            </div>

            <button className="logout-btn" onClick={onLogout}>
              <LogOut size={17} />
              LOGOUT
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
