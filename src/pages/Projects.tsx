import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import ProjectComp from '../components/ProjectCard';

interface ProjectProps {
  Data: string;
  search_data: (data: any[], searchTerm: string) => any[];
  adminToken?: string | null;
  onAddProduct?: (formData: FormData) => Promise<{ success: boolean; message?: string }>;
  onEditProduct?: (id: string, formData: FormData) => Promise<{ success: boolean; message?: string }>;
  onDeleteProduct?: (id: string) => Promise<void>;
  productsList?: any[];
}

export function Project({ Data, search_data, adminToken, onAddProduct, onEditProduct, onDeleteProduct, productsList }: ProjectProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  // Fallback product list
  const initialProjects = productsList && productsList.length > 0 ? productsList : [
    { id: 'p1', _id: 'p1', name: 'Aura Studio Pro Headphones', category: 'Tech', price: 299, desc: 'High-fidelity wireless studio monitors designed by Javed Khan.', instagramLink: 'https://www.instagram.com/javed_khan_7786/', githubLink: 'https://github.com' },
    { id: 'p2', _id: 'p2', name: 'CyberWatch Ultra Edition', category: 'Smart Devices', price: 449, desc: 'Next-gen AMOLED smart tracking device with biometric sensors.', instagramLink: 'https://www.instagram.com/javed_khan_7786/', githubLink: 'https://github.com' }
  ];

  // Formik for Add Product
  const addFormik = useFormik({
    initialValues: {
      name: '',
      subtitle: '',
      category: 'Tech',
      description: '',
      instagramLink: 'https://www.instagram.com/javed_khan_7786/',
      githubLink: 'https://github.com'
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Product name is required'),
      subtitle: Yup.string().required('Subtitle is required'),
      category: Yup.string().required('Category is required'),
      description: Yup.string().min(5, 'Description is required').required('Description is required')
    }),
    onSubmit: async (values, { resetForm }) => {
      if (!onAddProduct) return;
      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('subtitle', values.subtitle);
      formData.append('category', values.category);
      formData.append('description', values.description);
      formData.append('instagramLink', values.instagramLink);
      formData.append('githubLink', values.githubLink);
      if (selectedFile) formData.append('image', selectedFile);

      const res = await onAddProduct(formData);
      if (res.success) {
        setFeedbackMsg('✨ Product created & uploaded with Multer!');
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

  // Formik for Edit Product
  const editFormik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: editingProduct?.name || '',
      subtitle: editingProduct?.subtitle || '',
      category: editingProduct?.category || 'Tech',
      description: editingProduct?.description || editingProduct?.desc || '',
      instagramLink: editingProduct?.instagramLink || 'https://www.instagram.com/javed_khan_7786/',
      githubLink: editingProduct?.githubLink || 'https://github.com'
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Product name is required'),
      subtitle: Yup.string().required('Subtitle is required'),
      description: Yup.string().min(5, 'Description is required').required('Description is required')
    }),
    onSubmit: async (values) => {
      if (!onEditProduct || !editingProduct) return;
      const id = editingProduct._id || editingProduct.id;
      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('subtitle', values.subtitle);
      formData.append('category', values.category);
      formData.append('description', values.description);
      formData.append('instagramLink', values.instagramLink);
      formData.append('githubLink', values.githubLink);
      if (selectedFile) formData.append('image', selectedFile);

      await onEditProduct(String(id), formData);
      setSelectedFile(null);
      setFilePreview(null);
      setEditingProduct(null);
    }
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const filtered_data = search_data(initialProjects, Data);

  if (Data.length > 0 && filtered_data.length === 0) {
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

          {/* Admin Add Product Action Button */}
          {adminToken && (
            <div className="mb-4">
              <button
                onClick={() => setShowAddModal(true)}
                className="btn btn-warning text-dark font-weight-bold px-4 py-2 text-uppercase shadow-sm"
              >
                <i className="fas fa-plus-circle mr-2"></i> Admin: Add New Product (Multer & Formik)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Render mapped ProjectComp cards */}
      <div className="row text-center">
        {filtered_data.map((p, idx) => (
          <ProjectComp
            key={p._id || p.id || idx}
            data={p}
            adminToken={adminToken}
            onEditProduct={(product) => setEditingProduct(product)}
            onDeleteProduct={onDeleteProduct}
          />
        ))}
      </div>

      {/* Admin Add Product Modal */}
      {showAddModal && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content bg-dark text-light border-warning shadow-lg">
              <div className="modal-header border-warning py-3">
                <h5 className="modal-title text-warning font-weight-bold">
                  <i className="fas fa-file-upload mr-2"></i> Add Product (Multer Upload & Social Links)
                </h5>
                <button type="button" className="close text-light" onClick={() => setShowAddModal(false)}>
                  <span>&times;</span>
                </button>
              </div>

              <div className="modal-body text-left p-4">
                {feedbackMsg && <div className="alert alert-success font-weight-bold mb-3">{feedbackMsg}</div>}

                <form onSubmit={addFormik.handleSubmit}>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <label className="text-warning font-weight-bold">Product Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control bg-secondary text-light border-0"
                        placeholder="e.g. Aura Studio Pro"
                        value={addFormik.values.name}
                        onChange={addFormik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="text-warning font-weight-bold">Category</label>
                      <select
                        name="category"
                        className="form-control bg-secondary text-light border-0"
                        value={addFormik.values.category}
                        onChange={addFormik.handleChange}
                      >
                        <option value="Tech">Tech</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="Smart Devices">Smart Devices</option>
                        <option value="Accessories">Accessories</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="text-warning font-weight-bold">Subtitle / Tagline</label>
                    <input
                      type="text"
                      name="subtitle"
                      className="form-control bg-secondary text-light border-0"
                      placeholder="Short tagline..."
                      value={addFormik.values.subtitle}
                      onChange={addFormik.handleChange}
                    />
                  </div>

                  {/* Social Media Link Inputs */}
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <label className="text-warning font-weight-bold">
                        <i className="fab fa-instagram text-danger mr-1"></i> Instagram Social Link
                      </label>
                      <input
                        type="text"
                        name="instagramLink"
                        className="form-control bg-secondary text-light border-0"
                        placeholder="https://www.instagram.com/javed_khan_7786/"
                        value={addFormik.values.instagramLink}
                        onChange={addFormik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="text-warning font-weight-bold">
                        <i className="fab fa-github text-light mr-1"></i> GitHub Project Link
                      </label>
                      <input
                        type="text"
                        name="githubLink"
                        className="form-control bg-secondary text-light border-0"
                        placeholder="https://github.com"
                        value={addFormik.values.githubLink}
                        onChange={addFormik.handleChange}
                      />
                    </div>
                  </div>

                  {/* Multer Image File Upload */}
                  <div className="form-group">
                    <label className="text-warning font-weight-bold">Product Image File (Multer Upload)</label>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control-file text-secondary"
                      onChange={handleFileChange}
                    />
                    {filePreview && (
                      <div className="mt-2 text-center">
                        <img src={filePreview} alt="Preview" className="img-thumbnail" style={{ maxHeight: '120px' }} />
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="text-warning font-weight-bold">Description</label>
                    <textarea
                      name="description"
                      rows={3}
                      className="form-control bg-secondary text-light border-0"
                      placeholder="Detailed description..."
                      value={addFormik.values.description}
                      onChange={addFormik.handleChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-warning btn-block font-weight-bold text-dark text-uppercase py-2">
                    <i className="fas fa-cloud-upload-alt mr-1"></i> Save Product via Multer & Formik
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Edit Product Modal */}
      {editingProduct && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content bg-dark text-light border-warning shadow-lg">
              <div className="modal-header border-warning py-3">
                <h5 className="modal-title text-warning font-weight-bold">
                  <i className="fas fa-edit mr-2"></i> Edit Product & Social Links
                </h5>
                <button type="button" className="close text-light" onClick={() => setEditingProduct(null)}>
                  <span>&times;</span>
                </button>
              </div>

              <div className="modal-body text-left p-4">
                <form onSubmit={editFormik.handleSubmit}>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <label className="text-warning font-weight-bold">Product Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control bg-secondary text-light border-0"
                        value={editFormik.values.name}
                        onChange={editFormik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="text-warning font-weight-bold">Category</label>
                      <select
                        name="category"
                        className="form-control bg-secondary text-light border-0"
                        value={editFormik.values.category}
                        onChange={editFormik.handleChange}
                      >
                        <option value="Tech">Tech</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="Smart Devices">Smart Devices</option>
                        <option value="Accessories">Accessories</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="text-warning font-weight-bold">Subtitle</label>
                    <input
                      type="text"
                      name="subtitle"
                      className="form-control bg-secondary text-light border-0"
                      value={editFormik.values.subtitle}
                      onChange={editFormik.handleChange}
                    />
                  </div>

                  {/* Social Media Link Inputs */}
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <label className="text-warning font-weight-bold">
                        <i className="fab fa-instagram text-danger mr-1"></i> Instagram Social Link
                      </label>
                      <input
                        type="text"
                        name="instagramLink"
                        className="form-control bg-secondary text-light border-0"
                        value={editFormik.values.instagramLink}
                        onChange={editFormik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="text-warning font-weight-bold">
                        <i className="fab fa-github text-light mr-1"></i> GitHub Link
                      </label>
                      <input
                        type="text"
                        name="githubLink"
                        className="form-control bg-secondary text-light border-0"
                        value={editFormik.values.githubLink}
                        onChange={editFormik.handleChange}
                      />
                    </div>
                  </div>

                  {/* Multer Upload */}
                  <div className="form-group">
                    <label className="text-warning font-weight-bold">Change Image File (Multer Upload)</label>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control-file text-secondary"
                      onChange={handleFileChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="text-warning font-weight-bold">Description</label>
                    <textarea
                      name="description"
                      rows={3}
                      className="form-control bg-secondary text-light border-0"
                      value={editFormik.values.description}
                      onChange={editFormik.handleChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-warning btn-block font-weight-bold text-dark text-uppercase py-2">
                    <i className="fas fa-save mr-1"></i> Save Product & Social Link Changes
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
