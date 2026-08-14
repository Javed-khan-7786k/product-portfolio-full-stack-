import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-secondary p-4 text-center text-light">
      <div className="container">
        <div className="row">
          <div className="col font-weight-light">
            <p className="mb-1 font-weight-bold">
              &copy; {new Date().getFullYear()} Product Portfolio by{' '}
              <a
                href="https://www.instagram.com/javed_khan_7786/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-warning text-decoration-none"
              >
                Javed Khan (@javed_khan_7786)
              </a>
            </p>
            <div className="small text-muted">
              All Rights Reserved |{' '}
              <Link to="/login" className="text-muted text-decoration-none" title="Admin Portal">
                <i className="fas fa-lock small mr-1"></i> Admin Portal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;