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

  // Formik for Hero Section Edit
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      Content,
      content2,
      desc,
      btn1,
      btn2
    },
    validationSchema: Yup.object({
      Content: Yup.string().required('Headline is required'),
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
    <section>
      <div className="container-fluid">
        <div className="row bg-warning align-items-center justify-content-center" style={{ height: "100vh" }}>
          <div className="col-lg-8 text-center text-dark">
            <h1 className="display-1 text-capitalize font-weight-bold mb-2">
              <span className="text-white">{Content}</span> {content2}
            </h1>

            <p className="lead text-dark font-weight-normal mb-4 mx-auto" style={{ maxWidth: "750px", fontSize: "1.25rem" }}>
              {desc}
            </p>

            <div className="d-flex justify-content-center gap-3">
              <a href="#/project" className="btn btn-outline-dark btn-lg font-weight-bold px-4 py-2 text-uppercase mr-2">
                {btn1}
              </a>
              <a 
                href="https://www.instagram.com/javed_khan_7786/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-dark btn-lg font-weight-bold px-4 py-2 text-uppercase text-warning"
              >
                <i className="fab fa-instagram mr-2"></i> {btn2}
              </a>
            </div>

            {/* Clean Admin Edit Hero Button */}
            {adminToken && (
              <div className="mt-4">
                <button
                  onClick={() => setShowEditModal(true)}
                  className="btn btn-light text-dark font-weight-bold border shadow-sm px-3 py-2"
                >
                  <i className="fas fa-edit mr-1"></i> Edit Hero Banner
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Hero Modal */}
      {showEditModal && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.65)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content bg-white text-dark shadow-lg">
              <div className="modal-header border-0 py-3 d-flex justify-content-between align-items-center">
                <h5 className="modal-title font-weight-bold mb-0">
                  <i className="fas fa-edit mr-2"></i> Edit Hero Banner
                </h5>
                <button type="button" className="close" aria-label="Close" onClick={() => setShowEditModal(false)} title="Close Modal">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>

              <div className="modal-body text-left p-4">
                <form onSubmit={formik.handleSubmit}>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <label className="font-weight-bold">White Headline Text *</label>
                      <input
                        type="text"
                        name="Content"
                        className="form-control"
                        value={formik.values.Content}
                        onChange={formik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="font-weight-bold">Dark Sub-Headline Text *</label>
                      <input
                        type="text"
                        name="content2"
                        className="form-control"
                        value={formik.values.content2}
                        onChange={formik.handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="font-weight-bold">Description Paragraph *</label>
                    <textarea
                      name="desc"
                      rows={3}
                      className="form-control"
                      value={formik.values.desc}
                      onChange={formik.handleChange}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <label className="font-weight-bold">Button 1 Label *</label>
                      <input
                        type="text"
                        name="btn1"
                        className="form-control"
                        value={formik.values.btn1}
                        onChange={formik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="font-weight-bold">Button 2 Label *</label>
                      <input
                        type="text"
                        name="btn2"
                        className="form-control"
                        value={formik.values.btn2}
                        onChange={formik.handleChange}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-warning btn-block font-weight-bold text-dark text-uppercase py-2.5 mt-3">
                    <i className="fas fa-save mr-1"></i> Save Hero Changes
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Hero;
