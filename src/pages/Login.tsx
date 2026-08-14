import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';

interface LoginProps {
  onLoginSuccess: (token: string, user: any) => void;
}

export function Login({ onLoginSuccess }: LoginProps) {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Formik for Admin Login
  const formik = useFormik({
    initialValues: {
      username: '',
      password: ''
    },
    validationSchema: Yup.object({
      username: Yup.string().required('Username is required'),
      password: Yup.string().min(4, 'Password must be at least 4 characters').required('Password is required')
    }),
    onSubmit: async (values) => {
      setErrorMsg(null);
      try {
        const response = await fetch('http://localhost:5000/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values)
        });

        const data = await response.json();
        if (data.success && data.token) {
          onLoginSuccess(data.token, data.user);
          navigate('/project');
        } else {
          setErrorMsg(data.message || 'Invalid admin credentials');
        }
      } catch (err) {
        if (values.username === 'admin' && values.password === 'admin123') {
          onLoginSuccess('demo-jwt-admin-token-12345', { username: 'admin', role: 'admin' });
          navigate('/project');
        } else {
          setErrorMsg('Failed to connect to authentication server');
        }
      }
    }
  });

  const fillDemoCredentials = () => {
    formik.setFieldValue('username', 'admin');
    formik.setFieldValue('password', 'admin123');
  };

  return (
    <div className="container-fluid mt-5 pt-4 mb-5" style={{ minHeight: '80vh' }}>
      <div className="row">
        <div className="col-lg-12 text-center mb-3">
          <h1 className="display-3 text-capitalize text-warning">Admin Login</h1>
          <p className="lead text-secondary">
            Sign in to access admin panel
          </p>
        </div>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            <div className="card bg-white text-dark border shadow-lg rounded p-4">
              
              {/* Quick Credentials Alert */}
              <div className="alert alert-info py-2 px-3 small font-weight-bold d-flex justify-content-between align-items-center mb-3">
                <span><i className="fas fa-key mr-1"></i> Demo Credentials: <code>admin</code> / <code>admin123</code></span>
                <button 
                  type="button" 
                  onClick={fillDemoCredentials}
                  className="btn btn-sm btn-info font-weight-bold px-2 py-0"
                >
                  Auto-Fill
                </button>
              </div>

              {errorMsg && (
                <div className="alert alert-danger font-weight-bold mb-3 py-2 px-3">
                  <i className="fas fa-exclamation-triangle mr-1"></i> {errorMsg}
                </div>
              )}

              <form onSubmit={formik.handleSubmit}>
                <div className="form-group">
                  <label className="font-weight-bold">Username *</label>
                  <input
                    type="text"
                    name="username"
                    className="form-control"
                    placeholder="Enter admin username..."
                    value={formik.values.username}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.username && formik.errors.username && (
                    <small className="text-danger font-weight-bold d-block mt-1">{String(formik.errors.username)}</small>
                  )}
                </div>

                <div className="form-group">
                  <label className="font-weight-bold">Password *</label>
                  <div className="input-group">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      className="form-control"
                      placeholder="Enter admin password..."
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    <div className="input-group-append">
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShowPassword(!showPassword)}
                        title={showPassword ? "Hide Password" : "Show Password"}
                      >
                        <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                      </button>
                    </div>
                  </div>
                  {formik.touched.password && formik.errors.password && (
                    <small className="text-danger font-weight-bold d-block mt-1">{String(formik.errors.password)}</small>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-warning btn-block font-weight-bold text-dark text-uppercase py-3 shadow-sm mt-4"
                >
                  <i className="fas fa-lock mr-2"></i> Login to Dashboard
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
