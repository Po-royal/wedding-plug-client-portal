// /src/components/Navbar.tsx
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from '../../assets/17 (1) (1).svg';
import './Navbar.css';
import { useAuth } from '../../hooks/useAuth';

export const Navbar: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const deviceType = window.innerWidth < 768 ? 'mobile' : 'desktop';
  const currentPath = location.pathname;

  const isHome = currentPath === "/";

  const handleSignOut = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* ================= MOBILE NAVBAR ================= */}
      {deviceType === 'mobile' && (
        <nav className="mobile-navbar">
          <div className="mobile-navbar-container">
            <div className='menu'>...</div>
            <Link to="/" className="mobile-navbar-brand">
              <span className="mobile-navbar-title">
                {isHome ? (
                  <>
                    <div className='logocntr'>
                      <img className='logo' src={logo} alt="Wedding Plug Logo" />
                    </div>
                    
                  </>
                ) : (
                  "Find vendors easily"
                )}
              </span>
            </Link>

            <div className="mobile-navbar-links">

              <Link to="/planner" className="mobile-nav-item dashboard-link">
                <i
                  className='far fa-bell'
                  style={{
                    fontSize: '20px',
                    marginRight: '8px',
                    color: '#f43f5e'
                  }}
                ></i>
              </Link>

              {isAuthenticated ? (
                <>
                  <Link to="/planner" className="mobile-nav-item dashboard-link">
                    My Dashboard {user?.name ? `(${user.name})` : ''}
                  </Link>

                  <button
                    onClick={handleSignOut}
                    className="mobile-nav-btn-signout"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link to="/login" className="mobile-nav-btn-signin-wrapper">
                  <button className="btn mobile-nav-btn-signin">
                    Sign In
                  </button>
                </Link>
              )}
            </div>
          </div>
        </nav>
      )}

      {/* ================= DESKTOP NAVBAR ================= */}
      {deviceType === 'desktop' && (
        <nav className="navbar">
          <div className="navbar-container">

            <Link to="/" className="navbar-brand">
              {isHome ? (
                <div className="logo-wrapper">
                  <img src={logo} alt="Wedding Plug Logo" className="logo" />
                </div>
              ) : (
                <span className="navbar-title">
                  Find your perfect wedding vendors
                </span>
              )}
            </Link>

            <div className="navbar-links">

              <Link to="/" className="nav-item">Home</Link>
              <Link to="/vendors" className="nav-item">Find Vendors</Link>
              <Link to="/planner" className="nav-item">My Planner</Link>

              {isAuthenticated ? (
                <>
                  <Link to="/planner" className="nav-item dashboard-link">
                    My Dashboard {user?.name ? `(${user.name})` : ''}
                  </Link>

                  <button
                    onClick={handleSignOut}
                    className="nav-btn-signout"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link to="/login" className="nav-btn-signin-wrapper">
                  <button className="btn nav-btn-signin">
                    Sign In
                  </button>
                </Link>
              )}

            </div>
          </div>
        </nav>
      )}
    </>
  );
};

export default Navbar;