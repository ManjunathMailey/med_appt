import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedEmail = sessionStorage.getItem("email");
    const storedName = sessionStorage.getItem("name");
    const authToken = sessionStorage.getItem("auth-token");

    if (authToken && (storedName || storedEmail)) {
      setIsLoggedIn(true);
      setUsername(storedName || storedEmail.split("@")[0]);
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("auth-token");
    sessionStorage.removeItem("name");
    sessionStorage.removeItem("phone");
    sessionStorage.removeItem("email");
    localStorage.removeItem("doctorData");

    setIsLoggedIn(false);
    setUsername("");
    setShowDropdown(false);
    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="nav__logo">
        <Link to="/">
          <span>StayHealthy</span>
        </Link>
      </div>

      <ul className="nav__links">
        <li className="link">
          <Link to="/">Home</Link>
        </li>
        <li className="link">
          <Link to="/appointments">Appointments</Link>
        </li>
        <li className="link">
          <Link to="/instant-consultation">Health Blog</Link>
        </li>
        <li className="link">
          <Link to="/reviews">Reviews</Link>
        </li>

        {isLoggedIn ? (
          <>
            <li
              className="link welcome-user"
              onClick={() => setShowDropdown(!showDropdown)}
              style={{ position: "relative", cursor: "pointer" }}
            >
              <span>Welcome, {username}</span>
              {showDropdown && (
                <ul className="dropdown-menu">
                  <li>
                    <Link to="/profile">Your Profile</Link>
                  </li>
                  <li>
                    <Link to="/reports">Your Reports</Link>
                  </li>
                </ul>
              )}
            </li>
            <li className="link">
              <button className="btn2" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li className="link">
              <Link to="/signup">
                <button className="btn1">Sign Up</button>
              </Link>
            </li>
            <li className="link">
              <Link to="/login">
                <button className="btn2">Login</button>
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
