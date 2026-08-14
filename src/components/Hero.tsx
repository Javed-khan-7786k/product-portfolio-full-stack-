import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

interface HeroProps {
  Content: string;
  content2: string;
  desc: string;
  btn1: string;
  btn2: string;
  adminToken?: string | null;
  onUpdateHero?: (data: { Content: string; content2: string; desc: string; btn1: string; btn2: string }) => void;
}

export function Hero({ Content, content2, desc, btn1, btn2, adminToken, onUpdateHero }: HeroProps) {
  const [showEditModal, setShowEditModal] = useState(false);

  const formik = useFormik({
    initialValues: {
      Content: Content || 'pure bootstrap',
      content2: content2 || 'website',
      desc: desc || 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      btn1: btn1 || 'press here',
      btn2: btn2 || 'press here'
    },
    validationSchema: Yup.object({
      Content: Yup.string().required('Title is required'),
      content2: Yup.string().required('Subtitle is required'),
      desc: Yup.string().required('Description is required')
    }),
    onSubmit: (values) => {
      if (onUpdateHero) {
        onUpdateHero(values);
      }
      setShowEditModal(false);
    }
  });

  return (
    <>
      <section>
        <div className="container-fluid">
          <div className="row bg-info justify-content-center align-items-center position-relative" style={{ height: "100vh" }}>
            <div className="col-sm-10 text-center">
              <h1 className="display-2 text-capitalize">
                <span className="text-warning">{Content} </span>
                <span className="text-white font-weight-bold">{content2}</span>
              </h1>
              <h2 className="font-weight-light font-italic text-light lead mb-4">
                {desc}
              </h2>
              <div className="mb-3">
                <a href="/project" className="btn btn-warning btn-lg px-4 mx-2 font-weight-bold">{btn1}</a>
                <a href="https://www.instagram.com/javed_khan_7786/" target="_blank" rel="noopener noreferrer" className="btn btn-danger btn-lg px-4 mx-2 font-weight-bold">
                  <i className="fab fa-instagram mr-1"></i> {btn2}
                </a>
              </div>

              {/* Admin Edit Hero Action Button */}
              {adminToken && (
                <div className="mt-4">
                  <button
                    onClick={() => setShowEditModal(true)}
                    className="btn btn-dark text-warning font-weight-bold border-warning px-4 py-2 text-uppercase shadow"
                  >
                    <i className="fas fa-edit mr-2"></i> Admin: Edit Hero Banner
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Admin Edit Hero Modal */}
      {showEditModal && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-dark text-light border-warning">
              <div className="modal-header border-warning">
                <h5 className="modal-title text-warning font-weight-bold">
                  <i className="fas fa-edit mr-2"></i> Edit Hero Content (Formik)
                </h5>
                <button type="button" className="close text-light" onClick={() => setShowEditModal(false)}>
                  <span>&times;</span>
                </button>
              </div>

              <div className="modal-body text-left">
                <form onSubmit={formik.handleSubmit}>
                  <div className="form-group">
                    <label className="text-warning font-weight-bold">Headline (Yellow Text)</label>
                    <input
                      type="text"
                      name="Content"
                      className="form-control bg-secondary text-light border-0"
                      value={formik.values.Content}
                      onChange={formik.handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="text-warning font-weight-bold">Subheadline (White Text)</label>
                    <input
                      type="text"
                      name="content2"
                      className="form-control bg-secondary text-light border-0"
                      value={formik.values.content2}
                      onChange={formik.handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="text-warning font-weight-bold">Description</label>
                    <textarea
                      name="desc"
                      rows={3}
                      className="form-control bg-secondary text-light border-0"
                      value={formik.values.desc}
                      onChange={formik.handleChange}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <label className="text-warning font-weight-bold">Button 1 Label</label>
                      <input
                        type="text"
                        name="btn1"
                        className="form-control bg-secondary text-light border-0"
                        value={formik.values.btn1}
                        onChange={formik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="text-warning font-weight-bold">Button 2 Label</label>
                      <input
                        type="text"
                        name="btn2"
                        className="form-control bg-secondary text-light border-0"
                        value={formik.values.btn2}
                        onChange={formik.handleChange}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-warning btn-block font-weight-bold text-dark text-uppercase">
                    <i className="fas fa-save mr-1"></i> Save Hero Changes
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Hero;
