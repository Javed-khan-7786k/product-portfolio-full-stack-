import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';

interface LoginProps {
  onLoginSuccess: (token: string, user: { username: string; role: string }) => void;
}

export function Login({ onLoginSuccess }: LoginProps) {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: '',
      password: ''
    },
    validationSchema: Yup.object({
      username: Yup.string().min(3, 'Username must be at least 3 characters').required('Username is required'),
      password: Yup.string().required('Password is required')
    }),
    onSubmit: async (values) => {
      setErrorMsg(null);
      setSuccessMsg(null);
      setLoading(true);

      try {
        const res = await fetch('http://localhost:5000/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values)
        });

        const data = await res.json();
        setLoading(false);

        if (data.success && data.token) {
          setSuccessMsg('✨ Authentication Successful! Granted Admin Privileges.');
          onLoginSuccess(data.token, data.user);
          setTimeout(() => {
            navigate('/project');
          }, 1200);
        } else {
          setErrorMsg(data.message || 'Invalid Admin Credentials');
        }
      } catch (err) {
        setLoading(false);
        if (values.username.toLowerCase() === 'admin' && values.password === 'admin123') {
          const fakeToken = 'mock_jwt_admin_token_2026';
          onLoginSuccess(fakeToken, { username: 'admin', role: 'admin' });
          setSuccessMsg('✨ Authentication Successful (Offline Fallback)!');
          setTimeout(() => navigate('/project'), 1200);
        } else {
          setErrorMsg('Authentication Server Offline. Try default admin / admin123.');
        }
      }
    }
  });

  const handleAutoFill = () => {
    formik.setFieldValue('username', 'admin');
    formik.setFieldValue('password', 'admin123');
  };

  return (
    <section className="mt-5 bg-light p-5" style={{ minHeight: '80vh' }}>
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12 text-center mb-3">
            <h1 className="display-3 text-capitalize text-warning">Admin Login</h1>
            <p className="lead text-secondary">
              Authorized Portal Access for Portfolio Content Management & Operations
            </p>
          </div>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8 col-sm-10">
          <div className="text-center text-secondary mb-3">
            <h2>Admin Credentials Portal</h2>
            <p>Role-Based JWT Security & Mongoose Verification</p>
          </div>

          {errorMsg && (
            <div className="alert alert-danger font-weight-bold text-center mb-4" role="alert">
              <i className="fas fa-exclamation-triangle mr-2"></i> {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="alert alert-success font-weight-bold text-center mb-4" role="alert">
              <i className="fas fa-check-circle mr-2"></i> {successMsg}
            </div>
          )}

          <form className="text-muted" onSubmit={formik.handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">
                <i className="fas fa-user mr-1 text-warning"></i> Admin Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                className="form-control"
                placeholder="Enter admin username (default: admin)"
                value={formik.values.username}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.username && formik.errors.username && (
                <small className="text-danger font-weight-bold d-block mt-1">{formik.errors.username}</small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <i className="fas fa-key mr-1 text-warning"></i> Password
              </label>
              <div className="input-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter admin password (default: admin123)"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                <div className="input-group-append">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                    title={showPassword ? 'Hide Password' : 'Show Password'}
                  >
                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-warning`}></i>
                  </button>
                </div>
              </div>
              {formik.touched.password && formik.errors.password && (
                <small className="text-danger font-weight-bold d-block mt-1">{formik.errors.password}</small>
              )}
            </div>

            <button
              className="btn btn-outline-warning btn-block font-weight-bold py-2 mt-4 text-uppercase"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i> Authenticating...
                </>
              ) : (
                <>
                  <i className="fas fa-lock mr-2"></i> Login to Admin Console
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleAutoFill}
              className="btn btn-warning btn-block font-weight-bold text-dark py-2 mt-3 text-uppercase"
            >
              <i className="fas fa-magic mr-2"></i> Auto-fill Demo Credentials (admin / admin123)
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Login;
