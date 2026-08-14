import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

interface ProjectProps {
  Data: string;
  search_data: (data: any[], searchTerm: string) => any[];
  adminToken?: string | null;
  onAddProduct?: (formData: FormData) => Promise<{ success: boolean; message?: string }>;
  onDeleteProduct?: (id: string) => Promise<void>;
  productsList?: any[];
}

export function Project({ Data, search_data, adminToken, onAddProduct, onDeleteProduct, productsList }: ProjectProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  // Default fallback data if productsList not passed
  const initialProjects = productsList || [
    { id: '1', name: 'Project One', img: 'images/project-1.jpg', desc: 'High-fidelity audio monitoring system designed by Javed Khan.' },
    { id: '2', name: 'Project Two', img: 'images/project-2.jpg', desc: 'Next-gen AMOLED smart tracking device with biometric sensors.' },
    { id: '3', name: 'Project Three', img: 'images/project-3.jpg', desc: 'Glassmorphism dark UI design system for Figma & React.' },
    { id: '4', name: 'Project Four', img: 'images/project-4.jpg', desc: 'Mechanical gasket-mounted mechanical keyboard with RGB backplate.' }
  ];

  // Formik for Admin Product Upload with Multer
  const formik = useFormik({
    initialValues: {
      name: '',
      subtitle: '',
      category: 'Tech',
      price: 199,
      description: ''
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Product name is required'),
      subtitle: Yup.string().required('Subtitle is required'),
      category: Yup.string().required('Category is required'),
      price: Yup.number().min(0, 'Price must be positive').required('Price is required'),
      description: Yup.string().min(5, 'Description is required').required('Description is required')
    }),
    onSubmit: async (values, { resetForm }) => {
      if (!onAddProduct) return;
      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('subtitle', values.subtitle);
      formData.append('category', values.category);
      formData.append('price', String(values.price));
      formData.append('description', values.description);
      if (selectedFile) {
        formData.append('image', selectedFile);
      }

      const res = await onAddProduct(formData);
      if (res.success) {
        setFeedbackMsg('Product created & uploaded with Multer!');
        resetForm();
        setSelectedFile(null);
        setFilePreview(null);
        setTimeout(() => {
          setFeedbackMsg(null);
          setShowAddModal(false);
        }, 1500);
      }
    }
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const filtered = search_data(initialProjects, Data);

  if (Data.length > 0 && filtered.length === 0) {
    return (
      <div className="container pt-5 d-flex align-items-center justify-content-center" style={{ height: "70vh" }}>
        <p>
          <span className="p-auto text-danger display-3">
            <span className="d-flex justify-content-center display-5 fs-3 align-items-center">Oops!</span>
            <span className="d-flex justify-content-center lead h-3 fs-3"> Data Not Found</span>
          </span>
        </p>
      </div>
    );
  }

  return (
    <div className="container-fluid mt-5 pt-4">
      {/* Original Header & Controls */}
      <div className="row">
        <div className="col-lg-12 text-center mb-3">
          <h1 className="display-3 text-capitalize text-warning">project</h1>
          <p className="lead text-secondary">
            Products & UI Portfolio by Javed Khan (
            <a
              href="https://www.instagram.com/javed_khan_7786/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-danger font-weight-bold"
            >
              @javed_khan_7786
            </a>
            )
          </p>

          {/* Admin Action Button when JWT Token is Active */}
          {adminToken && (
            <div className="mb-4">
              <button
                onClick={() => setShowAddModal(true)}
                className="btn btn-warning text-dark font-weight-bold px-4 py-2 text-uppercase shadow-sm"
              >
                <i className="fas fa-plus-circle mr-2"></i> Add Product (Multer & Formik)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Product Cards Grid matching original layout */}
      <div className="row text-center">
        {filtered.map((p, idx) => (
          <div key={p._id || p.id || idx} className="col-lg-3 col-sm-10 mx-auto mb-5">
            <div className="card bg-dark text-light h-100 border-secondary shadow-sm">
              <img
                src={p.imageUrl || p.img || '/images/project-1.jpg'}
                className="card-img-top img-thumbnail bg-dark border-secondary"
                alt={p.name}
                style={{ height: '220px', objectFit: 'cover' }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80';
                }}
              />
              <div className="card-body d-flex flex-column">
                <h2 className="text-warning h4 font-weight-bold">{p.name}</h2>
                <p className="text-muted small flex-grow-1">{p.description || p.desc}</p>
                {p.price && (
                  <div className="text-warning font-weight-bold h5 mb-2">${p.price}</div>
                )}
                
                {/* Admin Delete Action when JWT Token is Active */}
                {adminToken && onDeleteProduct && p._id && (
                  <button
                    onClick={() => onDeleteProduct(p._id)}
                    className="btn btn-outline-danger btn-sm mt-2"
                  >
                    <i className="fas fa-trash-alt mr-1"></i> Delete Product
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Admin Add Product Modal */}
      {showAddModal && (
        <div
          className="modal show d-block"
          tabIndex={-1}
          style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1050 }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-dark text-light border-warning">
              <div className="modal-header border-warning">
                <h5 className="modal-title text-warning font-weight-bold">
                  <i className="fas fa-file-upload mr-2"></i> Add Product (Multer & Formik)
                </h5>
                <button
                  type="button"
                  className="close text-light"
                  onClick={() => setShowAddModal(false)}
                >
                  <span>&times;</span>
                </button>
              </div>

              <div className="modal-body">
                {feedbackMsg && (
                  <div className="alert alert-success font-weight-bold">{feedbackMsg}</div>
                )}

                <form onSubmit={formik.handleSubmit}>
                  <div className="form-group">
                    <label className="text-warning">Product Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control bg-secondary text-light border-0"
                      placeholder="e.g. Wireless Pro Monitors"
                      value={formik.values.name}
                      onChange={formik.handleChange}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <label className="text-warning">Subtitle</label>
                      <input
                        type="text"
                        name="subtitle"
                        className="form-control bg-secondary text-light border-0"
                        placeholder="Tagline"
                        value={formik.values.subtitle}
                        onChange={formik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="text-warning">Price ($)</label>
                      <input
                        type="number"
                        name="price"
                        className="form-control bg-secondary text-light border-0"
                        value={formik.values.price}
                        onChange={formik.handleChange}
                      />
                    </div>
                  </div>

                  {/* Multer Image Input */}
                  <div className="form-group">
                    <label className="text-warning">Product Image File (Multer Disk Storage)</label>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control-file text-secondary"
                      onChange={handleFileChange}
                    />
                    {filePreview && (
                      <div className="mt-2 text-center">
                        <img
                          src={filePreview}
                          alt="Preview"
                          className="img-thumbnail"
                          style={{ maxHeight: '100px' }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="text-warning">Description</label>
                    <textarea
                      name="description"
                      rows={3}
                      className="form-control bg-secondary text-light border-0"
                      placeholder="Product details..."
                      value={formik.values.description}
                      onChange={formik.handleChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-warning btn-block font-weight-bold text-dark text-uppercase">
                    <i className="fas fa-cloud-upload-alt mr-1"></i> Upload via Multer & Formik
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Project;
