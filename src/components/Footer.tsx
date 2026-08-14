import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer>
      <div className="bg-secondary mt-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <h1 className="text-white font-weight-light text-capitalize p-3">
                Pure Bootstrap Product Portfolio
              </h1>
              <h3 className="text-light font-weight-light font-italic mb-3">
                Full-Stack Application powered by Mongoose, Multer, Joi, Formik & JWT Auth
              </h3>
              <div className="py-2">
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-facebook fa-2x text-primary mx-3"></i>
                </a>
                <a href="https://www.instagram.com/javed_khan_7786/" target="_blank" rel="noopener noreferrer" title="Follow @javed_khan_7786 on Instagram">
                  <i className="fab fa-instagram fa-2x text-danger mx-3"></i>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-twitter fa-2x text-info mx-3"></i>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-youtube fa-2x text-danger mx-3"></i>
                </a>
              </div>

              <p className="text-light py-3 m-0">
                &copy; Copyright 2026 Made by creativeWarriors | Javed Khan (
                <a
                  href="https://www.instagram.com/javed_khan_7786/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warning text-decoration-none ml-1"
                >
                  @javed_khan_7786
                </a>
                )
              </p>

              {/* Hidden Admin Login Access */}
              <div className="pb-3" style={{ opacity: 0.6 }}>
                <Link to="/login" className="text-light small text-decoration-none">
                  <i className="fas fa-lock text-warning mr-1"></i> Hidden Admin Portal Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;