import React from 'react';

export function Footer() {
  return (
    <footer className="bg-secondary p-3 text-center text-light">
      <div className="container-fluid">
        <div className="row">
          <div className="col font-weight-light">
            <p className="mb-1">
              &copy; {new Date().getFullYear()} Product Portfolio crafted with Bootstrap 4 & Express REST API by{' '}
              <a
                href="https://www.instagram.com/javed_khan_7786/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-warning font-weight-bold text-decoration-none"
              >
                Javed Khan (@javed_khan_7786)
              </a>
            </p>
            <div className="small text-muted">
              Mongoose Schemas | Multer File Engine | Joi Validation | Formik Forms | JWT Auth |{' '}
              <a href="/login" className="text-muted text-decoration-none" title="Hidden Admin Login">
                <i className="fas fa-lock small"></i> Admin Login
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;