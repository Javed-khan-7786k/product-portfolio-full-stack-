import React from 'react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  Search?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  adminToken?: string | null;
  onLogout?: () => void;
}

export function Navbar({ Search, adminToken, onLogout }: NavbarProps) {
  const Text = "transparent";

  return (
    <header className="fixed-top">
      <nav className="navbar navbar-expand-md navbar-dark bg-dark shadow-sm">
        <Link to="/" className="navbar-brand">
          <i className="fas fa-child text-warning fa-2x"></i>
        </Link>

        <button type="button" className="navbar-toggler" data-toggle="collapse" data-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ml-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link text-light text-uppercase font-weight-bold px-3" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light text-uppercase font-weight-bold px-3" to="/skill">Skills</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light text-uppercase font-weight-bold px-3" style={{ backgroundColor: Text }} to="/project">Projects</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light text-uppercase font-weight-bold px-3" to="/team">Team</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light text-uppercase font-weight-bold px-3" to="/contact">Contact</Link>
            </li>

            {/* Admin Login Link or Admin Session Logout */}
            {adminToken ? (
              <li className="nav-item ml-2 d-flex align-items-center">
                <Link to="/admin/inquiries" className="badge badge-warning text-dark px-2 py-1 mr-2 font-weight-bold" title="View Inquiries Console">
                  <i className="fas fa-inbox mr-1"></i> Inquiries
                </Link>
                <button
                  onClick={onLogout}
                  className="btn btn-outline-danger btn-sm text-uppercase font-weight-bold"
                  style={{ fontSize: '0.75rem' }}
                >
                  Logout
                </button>
              </li>
            ) : (
              <li className="nav-item ml-2">
                <Link className="btn btn-outline-warning btn-sm text-uppercase font-weight-bold px-3" to="/login">
                  <i className="fas fa-lock mr-1"></i> Admin Login
                </Link>
              </li>
            )}
          </ul>

          <form className="form-inline ml-3" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <input
                type="text"
                placeholder="Search"
                className="form-control"
                onChange={(e) => Search && Search(e)}
              />
              <div className="input-group-append">
                <button type="button" className="btn btn-warning">
                  <i className="fas fa-search text-dark"></i>
                </button>
              </div>
            </div>
          </form>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;