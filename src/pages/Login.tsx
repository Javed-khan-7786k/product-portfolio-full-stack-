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

      try {
        const res = await fetch('http://localhost:5000/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values)
        });

        const data = await res.json();
        if (data.success && data.token) {
          setSuccessMsg('Authentication Successful! JWT token received.');
          onLoginSuccess(data.token, data.user);
          setTimeout(() => {
            navigate('/project');
          }, 1000);
        } else {
          setErrorMsg(data.message || 'Invalid Admin Credentials');
        }
      } catch (err) {
        // Fallback offline login test
        if (values.username === 'admin' && values.password === 'admin123') {
          const fakeToken = 'mock_jwt_admin_token_2026';
          onLoginSuccess(fakeToken, { username: 'admin', role: 'admin' });
          setSuccessMsg('Authentication Successful (Offline Fallback)!');
          setTimeout(() => navigate('/project'), 1000);
        } else {
          setErrorMsg('Authentication Server Offline. Try default admin / admin123.');
        }
      }
    }
  });

  return (
    <div className="container mt-5 pt-5 mb-5" style={{ minHeight: '65vh' }}>
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card bg-dark text-white border-warning shadow-lg">
            <div className="card-header text-center border-warning py-3">
              <i className="fas fa-user-shield text-warning fa-3x mb-2"></i>
              <h3 className="text-warning text-uppercase font-weight-bold mb-0">Hidden Admin Login</h3>
              <small className="text-secondary">Role-Based JWT Authentication</small>
            </div>

            <div className="card-body p-4">
              {errorMsg && (
                <div className="alert alert-danger font-weight-bold text-center" role="alert">
                  <i className="fas fa-exclamation-triangle mr-2"></i> {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="alert alert-success font-weight-bold text-center" role="alert">
                  <i className="fas fa-check-circle mr-2"></i> {successMsg}
                </div>
              )}

              <form onSubmit={formik.handleSubmit}>
                <div className="form-group mb-3">
                  <label className="text-warning font-weight-bold">Admin Username</label>
                  <div className="input-group">
                    <div className="input-group-prepend">
                      <span className="input-group-text bg-secondary text-light border-0">
                        <i className="fas fa-user"></i>
                      </span>
                    </div>
                    <input
                      type="text"
                      name="username"
                      className="form-control"
                      placeholder="Enter admin username"
                      value={formik.values.username}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  </div>
                  {formik.touched.username && formik.errors.username && (
                    <small className="text-danger font-weight-bold">{formik.errors.username}</small>
                  )}
                </div>

                <div className="form-group mb-4">
                  <label className="text-warning font-weight-bold">Password</label>
                  <div className="input-group">
                    <div className="input-group-prepend">
                      <span className="input-group-text bg-secondary text-light border-0">
                        <i className="fas fa-key"></i>
                      </span>
                    </div>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Enter password"
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  </div>
                  {formik.touched.password && formik.errors.password && (
                    <small className="text-danger font-weight-bold">{formik.errors.password}</small>
                  )}
                </div>

                <button type="submit" className="btn btn-warning btn-block font-weight-bold py-2 text-uppercase">
                  <i className="fas fa-sign-in-alt mr-2"></i> Login as Admin
                </button>
              </form>

              <div className="text-center mt-3 text-secondary small">
                <i className="fas fa-info-circle mr-1 text-warning"></i>
                Default Admin Credentials: <strong>admin</strong> / <strong>admin123</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
