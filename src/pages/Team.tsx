import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Teamcom from "../components/TeamCard";
import { TeamData as initialTeamData } from "../data/team";

interface TeamProps {
  Data: string;
  search_data: (data: any[], searchTerm: string) => any[];
  adminToken?: string | null;
  teamList?: any[];
  onAddTeam?: (formData: FormData) => Promise<{ success: boolean }>;
  onEditTeam?: (id: string, formData: FormData) => Promise<{ success: boolean }>;
  onDeleteTeam?: (id: string) => Promise<void>;
}

export function Team({
  Data,
  search_data,
  adminToken,
  teamList,
  onAddTeam,
  onEditTeam,
  onDeleteTeam
}: TeamProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingMember, setEditingMember] = useState<any | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);

  const teamToDisplay = teamList && teamList.length > 0 ? teamList : initialTeamData;
  const filtered_data = search_data(teamToDisplay, Data);

  // Formik for Add Team Member (with Multer file upload & Validation)
  const addFormik = useFormik({
    initialValues: {
      name: '',
      role: 'Developer',
      desc: '',
      instagramLink: 'https://www.instagram.com/javed_khan_7786/',
      githubLink: 'https://github.com',
      linkedinLink: 'https://linkedin.com'
    },
    validationSchema: Yup.object({
      name: Yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
      role: Yup.string().required('Role is required'),
      desc: Yup.string().min(5, 'Bio description must be at least 5 characters').required('Bio description is required')
    }),
    onSubmit: async (values, { resetForm }) => {
      if (onAddTeam) {
        const formData = new FormData();
        formData.append('name', values.name);
        formData.append('role', values.role);
        formData.append('desc', values.desc);
        formData.append('instagramLink', values.instagramLink);
        formData.append('githubLink', values.githubLink);
        formData.append('linkedinLink', values.linkedinLink);
        if (selectedFile) {
          formData.append('image', selectedFile);
        }

        await onAddTeam(formData);
        resetForm();
        setSelectedFile(null);
        setFilePreview(null);
        setShowAddModal(false);
      }
    }
  });

  // Formik for Edit Team Member
  const editFormik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: editingMember?.name || '',
      role: editingMember?.role || 'Developer',
      desc: editingMember?.desc || '',
      instagramLink: editingMember?.instagramLink || 'https://www.instagram.com/javed_khan_7786/',
      githubLink: editingMember?.githubLink || 'https://github.com',
      linkedinLink: editingMember?.linkedinLink || 'https://linkedin.com'
    },
    validationSchema: Yup.object({
      name: Yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
      role: Yup.string().required('Role is required'),
      desc: Yup.string().min(5, 'Bio description must be at least 5 characters').required('Bio description is required')
    }),
    onSubmit: async (values) => {
      if (onEditTeam && editingMember) {
        const id = editingMember._id || editingMember.id;
        const formData = new FormData();
        formData.append('name', values.name);
        formData.append('role', values.role);
        formData.append('desc', values.desc);
        formData.append('instagramLink', values.instagramLink);
        formData.append('githubLink', values.githubLink);
        formData.append('linkedinLink', values.linkedinLink);
        if (selectedFile) {
          formData.append('image', selectedFile);
        }

        await onEditTeam(String(id), formData);
        setSelectedFile(null);
        setFilePreview(null);
        setEditingMember(null);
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
    <section className="mt-5 p-2 mb-5">
      <div className="row">
        <div className="col-lg-12 text-center mb-3">
          <h1 className="display-3 text-capitalize text-warning">Team</h1>
          <p className="lead text-secondary">
            Creative Engineers & Full-Stack Contributors led by Javed Khan (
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

          {/* Admin Add Team Action Button */}
          {adminToken && (
            <div className="mb-4">
              <button
                onClick={() => setShowAddModal(true)}
                className="btn btn-warning text-dark font-weight-bold px-4 py-2 text-uppercase shadow-sm"
              >
                <i className="fas fa-user-plus mr-2"></i> Admin: Add Team Member (Multer & Social Links)
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="container-fluid">
        <div className="row">
          {filtered_data.map((t, idx) => (
            <Teamcom
              key={t._id || t.id || idx}
              data={t}
              adminToken={adminToken}
              onEditTeam={(member) => setEditingMember(member)}
              onDeleteTeam={onDeleteTeam}
            />
          ))}
        </div>
      </div>

      {/* Admin Add Team Member Modal with Prominent Close Button */}
      {showAddModal && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.65)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content bg-white text-dark shadow-lg">
              <div className="modal-header border-0 py-3 d-flex justify-content-between align-items-center">
                <h5 className="modal-title font-weight-bold mb-0">
                  <i className="fas fa-user-plus mr-2"></i> Add Team Member (Multer, Formik, Joi & Mongoose)
                </h5>
                <button type="button" className="close" aria-label="Close" onClick={() => setShowAddModal(false)} title="Close Modal">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>

              <div className="modal-body text-left p-4">
                <form onSubmit={addFormik.handleSubmit}>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <label className="font-weight-bold">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="e.g. Javed Khan"
                        value={addFormik.values.name}
                        onChange={addFormik.handleChange}
                        onBlur={addFormik.handleBlur}
                      />
                      {addFormik.touched.name && addFormik.errors.name && (
                        <small className="text-danger font-weight-bold d-block mt-1">{String(addFormik.errors.name)}</small>
                      )}
                    </div>
                    <div className="form-group col-md-6">
                      <label className="font-weight-bold">Role / Title *</label>
                      <input
                        type="text"
                        name="role"
                        className="form-control"
                        placeholder="e.g. Lead Full-Stack Engineer"
                        value={addFormik.values.role}
                        onChange={addFormik.handleChange}
                        onBlur={addFormik.handleBlur}
                      />
                      {addFormik.touched.role && addFormik.errors.role && (
                        <small className="text-danger font-weight-bold d-block mt-1">{String(addFormik.errors.role)}</small>
                      )}
                    </div>
                  </div>

                  {/* Social Media Link Fields */}
                  <div className="form-row">
                    <div className="form-group col-md-4">
                      <label className="font-weight-bold">
                        <i className="fab fa-instagram text-danger mr-1"></i> Instagram Link
                      </label>
                      <input
                        type="text"
                        name="instagramLink"
                        className="form-control"
                        placeholder="https://www.instagram.com/javed_khan_7786/"
                        value={addFormik.values.instagramLink}
                        onChange={addFormik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-4">
                      <label className="font-weight-bold">
                        <i className="fab fa-github text-dark mr-1"></i> GitHub Link
                      </label>
                      <input
                        type="text"
                        name="githubLink"
                        className="form-control"
                        placeholder="https://github.com"
                        value={addFormik.values.githubLink}
                        onChange={addFormik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-4">
                      <label className="font-weight-bold">
                        <i className="fab fa-linkedin text-info mr-1"></i> LinkedIn Link
                      </label>
                      <input
                        type="text"
                        name="linkedinLink"
                        className="form-control"
                        placeholder="https://linkedin.com"
                        value={addFormik.values.linkedinLink}
                        onChange={addFormik.handleChange}
                      />
                    </div>
                  </div>

                  {/* Multer Upload */}
                  <div className="form-group">
                    <label className="font-weight-bold">Profile Photo File (Multer Upload)</label>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control-file"
                      onChange={handleFileChange}
                    />
                    {filePreview && (
                      <div className="mt-2 text-center">
                        <img src={filePreview} alt="Preview" className="img-thumbnail" style={{ maxHeight: '120px' }} />
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="font-weight-bold">Bio Description *</label>
                    <textarea
                      name="desc"
                      rows={3}
                      className="form-control"
                      placeholder="Bio details..."
                      value={addFormik.values.desc}
                      onChange={addFormik.handleChange}
                      onBlur={addFormik.handleBlur}
                    />
                    {addFormik.touched.desc && addFormik.errors.desc && (
                      <small className="text-danger font-weight-bold d-block mt-1">{String(addFormik.errors.desc)}</small>
                    )}
                  </div>

                  <button type="submit" className="btn btn-warning btn-block font-weight-bold text-dark text-uppercase py-2.5 mt-3">
                    <i className="fas fa-plus mr-1"></i> Add Team Member (Validated)
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Edit Team Member Modal with Prominent Close Button */}
      {editingMember && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.65)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content bg-white text-dark shadow-lg">
              <div className="modal-header border-0 py-3 d-flex justify-content-between align-items-center">
                <h5 className="modal-title font-weight-bold mb-0">
                  <i className="fas fa-edit mr-2"></i> Edit Team Member & Social Media Links
                </h5>
                <button type="button" className="close" aria-label="Close" onClick={() => setEditingMember(null)} title="Close Modal">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>

              <div className="modal-body text-left p-4">
                <form onSubmit={editFormik.handleSubmit}>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <label className="font-weight-bold">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        value={editFormik.values.name}
                        onChange={editFormik.handleChange}
                        onBlur={editFormik.handleBlur}
                      />
                      {editFormik.touched.name && editFormik.errors.name && (
                        <small className="text-danger font-weight-bold d-block mt-1">{String(editFormik.errors.name)}</small>
                      )}
                    </div>
                    <div className="form-group col-md-6">
                      <label className="font-weight-bold">Role / Title *</label>
                      <input
                        type="text"
                        name="role"
                        className="form-control"
                        value={editFormik.values.role}
                        onChange={editFormik.handleChange}
                        onBlur={editFormik.handleBlur}
                      />
                      {editFormik.touched.role && editFormik.errors.role && (
                        <small className="text-danger font-weight-bold d-block mt-1">{String(editFormik.errors.role)}</small>
                      )}
                    </div>
                  </div>

                  {/* Social Media Link Fields */}
                  <div className="form-row">
                    <div className="form-group col-md-4">
                      <label className="font-weight-bold">
                        <i className="fab fa-instagram text-danger mr-1"></i> Instagram Link
                      </label>
                      <input
                        type="text"
                        name="instagramLink"
                        className="form-control"
                        value={editFormik.values.instagramLink}
                        onChange={editFormik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-4">
                      <label className="font-weight-bold">
                        <i className="fab fa-github text-dark mr-1"></i> GitHub Link
                      </label>
                      <input
                        type="text"
                        name="githubLink"
                        className="form-control"
                        value={editFormik.values.githubLink}
                        onChange={editFormik.handleChange}
                      />
                    </div>
                    <div className="form-group col-md-4">
                      <label className="font-weight-bold">
                        <i className="fab fa-linkedin text-info mr-1"></i> LinkedIn Link
                      </label>
                      <input
                        type="text"
                        name="linkedinLink"
                        className="form-control"
                        value={editFormik.values.linkedinLink}
                        onChange={editFormik.handleChange}
                      />
                    </div>
                  </div>

                  {/* Multer Upload */}
                  <div className="form-group">
                    <label className="font-weight-bold">Change Profile Photo File (Multer Upload)</label>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control-file"
                      onChange={handleFileChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="font-weight-bold">Bio Description *</label>
                    <textarea
                      name="desc"
                      rows={3}
                      className="form-control"
                      value={editFormik.values.desc}
                      onChange={editFormik.handleChange}
                      onBlur={editFormik.handleBlur}
                    />
                    {editFormik.touched.desc && editFormik.errors.desc && (
                      <small className="text-danger font-weight-bold d-block mt-1">{String(editFormik.errors.desc)}</small>
                    )}
                  </div>

                  <button type="submit" className="btn btn-warning btn-block font-weight-bold text-dark text-uppercase py-2.5 mt-3">
                    <i className="fas fa-save mr-1"></i> Save Member & Social Links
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

export default Team;
