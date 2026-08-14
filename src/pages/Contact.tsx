import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

interface ContactProps {
  onAddInquiry?: (data: { name: string; email: string; phone?: string; subject?: string; message: string }) => Promise<{ success: boolean; message?: string }>;
  onSendInquiry?: (data: any) => Promise<{ success: boolean; message?: string }>;
}

export function Contact({ onAddInquiry, onSendInquiry }: ContactProps) {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Formik for Contact Inquiry
  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    },
    validationSchema: Yup.object({
      name: Yup.string().min(2, 'Name must be at least 2 characters').required('Full Name is required'),
      email: Yup.string().email('Invalid email address').required('Email address is required'),
      message: Yup.string().min(10, 'Message must be at least 10 characters').required('Message content is required')
    }),
    onSubmit: async (values, { resetForm }) => {
      const handler = onSendInquiry || onAddInquiry;
      if (handler) {
        const res = await handler(values);
        if (res.success) {
          setSuccessMsg('✨ Thank you! Your message has been sent successfully.');
          resetForm();
          setTimeout(() => setSuccessMsg(null), 4000);
        }
      } else {
        setSuccessMsg('✨ Thank you! Message submitted successfully.');
        resetForm();
        setTimeout(() => setSuccessMsg(null), 4000);
      }
    }
  });

  return (
    <div className="container-fluid mt-5 pt-4 mb-5" style={{ minHeight: '80vh' }}>
      <div className="row">
        <div className="col-lg-12 text-center mb-3">
          <h1 className="display-3 text-capitalize text-warning">Contact Us</h1>
          <p className="lead text-secondary">
            Get in touch with Javed Khan (
            <a
              href="https://www.instagram.com/javed_khan_7786/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-warning font-weight-bold"
            >
              @javed_khan_7786
            </a>
            )
          </p>
        </div>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="card bg-white text-dark border shadow-lg rounded p-4">
              {successMsg && (
                <div className="alert alert-success font-weight-bold mb-4">
                  {successMsg}
                </div>
              )}

              <form onSubmit={formik.handleSubmit}>
                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label className="font-weight-bold">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="e.g. Alex Smith"
                      value={formik.values.name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    {formik.touched.name && formik.errors.name && (
                      <small className="text-danger font-weight-bold d-block mt-1">{String(formik.errors.name)}</small>
                    )}
                  </div>

                  <div className="form-group col-md-6">
                    <label className="font-weight-bold">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="alex@example.com"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    {formik.touched.email && formik.errors.email && (
                      <small className="text-danger font-weight-bold d-block mt-1">{String(formik.errors.email)}</small>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label className="font-weight-bold">Phone Number (Optional)</label>
                    <input
                      type="text"
                      name="phone"
                      className="form-control"
                      placeholder="+1 (555) 000-0000"
                      value={formik.values.phone}
                      onChange={formik.handleChange}
                    />
                  </div>

                  <div className="form-group col-md-6">
                    <label className="font-weight-bold">Subject (Optional)</label>
                    <input
                      type="text"
                      name="subject"
                      className="form-control"
                      placeholder="Project Inquiry"
                      value={formik.values.subject}
                      onChange={formik.handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="font-weight-bold">Message *</label>
                  <textarea
                    name="message"
                    rows={4}
                    className="form-control"
                    placeholder="Write your message or inquiry here..."
                    value={formik.values.message}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.message && formik.errors.message && (
                    <small className="text-danger font-weight-bold d-block mt-1">{String(formik.errors.message)}</small>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-warning btn-block font-weight-bold text-dark text-uppercase py-3 shadow-sm mt-3"
                >
                  <i className="fas fa-paper-plane mr-2"></i> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
