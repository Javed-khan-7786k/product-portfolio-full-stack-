import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

interface ContactProps {
  onSendInquiry?: (values: { name: string; email: string; subject: string; message: string }) => Promise<{ success: boolean; message?: string }>;
}

export function Contact({ onSendInquiry }: ContactProps) {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      subject: 'Portfolio Inquiry',
      message: ''
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .min(3, 'Please enter name more than 3 characters!')
        .matches(/^[A-Za-z\s]+$/, 'Please enter name in alphabets!')
        .required('Please enter name!'),
      email: Yup.string()
        .email('Invalid email!')
        .required('Invalid email!'),
      message: Yup.string()
        .min(10, 'Please enter message more than 10 characters!')
        .required('Please enter message!')
    }),
    onSubmit: async (values, { resetForm }) => {
      if (onSendInquiry) {
        const res = await onSendInquiry(values);
        if (res.success) {
          setSuccessMsg(`Thank you ${values.name}! Your message was validated via Formik & Joi and submitted successfully.`);
          resetForm();
          setTimeout(() => setSuccessMsg(null), 5000);
          return;
        }
      }

      // Default local alert matching original behavior
      alert(`Name :${values.name}\nGmail :${values.email}\nMessage :${values.message}`);
      setSuccessMsg('Submitted successfully via Formik!');
      resetForm();
      setTimeout(() => setSuccessMsg(null), 5000);
    }
  });

  return (
    <section className="mt-5 bg-light p-5">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12 text-center mb-3">
            <h1 className="display-3 text-capitalize text-warning">contact us</h1>
            <p className="lead text-secondary">
              Connect with Javed Khan (
              <a
                href="https://www.instagram.com/javed_khan_7786/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-warning font-weight-bold"
              >
                @javed_khan_7786
              </a>
              ) for custom product orders and project inquiries.
            </p>
          </div>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8 col-sm-10">
          <div className="text-center text-secondary mb-3">
            <h2>Got question ?</h2>
            <p>Stay connected with Formik & Joi Validation</p>
          </div>

          {successMsg && (
            <div className="alert alert-success font-weight-bold text-center mb-4" role="alert">
              <i className="fas fa-check-circle mr-2"></i> {successMsg}
            </div>
          )}

          <form className="text-muted" onSubmit={formik.handleSubmit}>
            <div className="form-group">
              <label htmlFor="name"> Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                placeholder="Your Name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.name && formik.errors.name && (
                <small className="text-danger font-weight-bold">{formik.errors.name}</small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email"> Email</label>
              <input
                type="text"
                className="form-control"
                id="email"
                name="email"
                placeholder="name@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.email && formik.errors.email && (
                <small className="text-danger font-weight-bold">{formik.errors.email}</small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="message"> Message</label>
              <textarea
                className="form-control"
                rows={4}
                id="msg"
                name="message"
                placeholder="Write your message..."
                value={formik.values.message}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              ></textarea>
              {formik.touched.message && formik.errors.message && (
                <small className="text-danger font-weight-bold">{formik.errors.message}</small>
              )}
            </div>

            <button className="btn btn-outline-warning btn-block font-weight-bold" type="submit" id="submit">
              Submit Inquiry (Formik & Joi)
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
