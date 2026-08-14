import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Skillcomp from "../components/SkillCard";
import { skill as initialSkillData } from "../data/skills";

interface SkillsProps {
  Data: string;
  search_data: (data: any[], searchTerm: string) => any[];
  adminToken?: string | null;
  skillsList?: any[];
  onAddSkill?: (skillData: { name: string; icon: string; desc: string }) => Promise<{ success: boolean }>;
  onEditSkill?: (id: string, skillData: { name: string; icon: string; desc: string }) => Promise<{ success: boolean }>;
  onDeleteSkill?: (id: string) => Promise<void>;
}

export function Skills({
  Data,
  search_data,
  adminToken,
  skillsList,
  onAddSkill,
  onEditSkill,
  onDeleteSkill
}: SkillsProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSkill, setEditingSkill] = useState<any | null>(null);

  const skillsToDisplay = skillsList && skillsList.length > 0 ? skillsList : initialSkillData;
  const filtered_data = search_data(skillsToDisplay, Data);

  // Formik for Add Skill with validation
  const addFormik = useFormik({
    initialValues: {
      name: '',
      icon: 'fa-desktop',
      desc: ''
    },
    validationSchema: Yup.object({
      name: Yup.string().min(2, 'Skill name must be at least 2 characters').required('Skill name is required'),
      icon: Yup.string().required('Icon class is required'),
      desc: Yup.string().min(5, 'Description must be at least 5 characters').required('Description is required')
    }),
    onSubmit: async (values, { resetForm }) => {
      if (onAddSkill) {
        await onAddSkill(values);
        resetForm();
        setShowAddModal(false);
      }
    }
  });

  // Formik for Edit Skill
  const editFormik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: editingSkill?.name || '',
      icon: editingSkill?.icon || 'fa-desktop',
      desc: editingSkill?.desc || ''
    },
    validationSchema: Yup.object({
      name: Yup.string().min(2, 'Skill name must be at least 2 characters').required('Skill name is required'),
      icon: Yup.string().required('Icon class is required'),
      desc: Yup.string().min(5, 'Description must be at least 5 characters').required('Description is required')
    }),
    onSubmit: async (values) => {
      if (onEditSkill && editingSkill) {
        const id = editingSkill._id || editingSkill.id;
        await onEditSkill(String(id), values);
        setEditingSkill(null);
      }
    }
  });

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
    <section>
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12 mt-5 pt-4 text-center mb-3">
            <h1 className="display-3 text-capitalize text-warning">skills</h1>
            <p className="lead text-secondary">
              Core Technical Capabilities & Skills built by Javed Khan (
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

            {/* Admin Add Skill Action Button */}
            {adminToken && (
              <div className="mb-4">
                <button
                  onClick={() => setShowAddModal(true)}
                  className="btn btn-warning text-dark font-weight-bold px-4 py-2 text-uppercase shadow-sm"
                >
                  <i className="fas fa-plus-circle mr-2"></i> Admin: Add New Skill (Formik & Joi)
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="row text-center justify-content-center align-items-center">
          {filtered_data.map((s, idx) => (
            <Skillcomp
              key={s._id || s.id || idx}
              data={s}
              adminToken={adminToken}
              onEditSkill={(skillToEdit) => setEditingSkill(skillToEdit)}
              onDeleteSkill={onDeleteSkill}
            />
          ))}
        </div>
      </div>

      {/* Admin Add Skill Modal with Prominent Close Button */}
      {showAddModal && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.65)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-white text-dark shadow-lg">
              <div className="modal-header border-0 py-3 d-flex justify-content-between align-items-center">
                <h5 className="modal-title font-weight-bold mb-0">
                  <i className="fas fa-plus-circle mr-2"></i> Add Skill (Formik, Joi & Mongoose)
                </h5>
                <button type="button" className="close" aria-label="Close" onClick={() => setShowAddModal(false)} title="Close Modal">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>

              <div className="modal-body text-left p-4">
                <form onSubmit={addFormik.handleSubmit}>
                  <div className="form-group">
                    <label className="font-weight-bold">Skill Name *</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="e.g. Full-Stack Development"
                      value={addFormik.values.name}
                      onChange={addFormik.handleChange}
                      onBlur={addFormik.handleBlur}
                    />
                    {addFormik.touched.name && addFormik.errors.name && (
                      <small className="text-danger font-weight-bold d-block mt-1">{String(addFormik.errors.name)}</small>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="font-weight-bold">FontAwesome Icon Class *</label>
                    <select
                      name="icon"
                      className="form-control"
                      value={addFormik.values.icon}
                      onChange={addFormik.handleChange}
                    >
                      <option value="fa-desktop">fa-desktop (Screen/Desktop)</option>
                      <option value="fa-edit">fa-edit (Design/UI)</option>
                      <option value="fa-cogs">fa-cogs (Engine/Backend)</option>
                      <option value="fa-database">fa-database (Mongoose DB)</option>
                      <option value="fa-shield-alt">fa-shield-alt (JWT Security)</option>
                      <option value="fa-code">fa-code (Code/Developer)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="font-weight-bold">Description *</label>
                    <textarea
                      name="desc"
                      rows={3}
                      className="form-control"
                      placeholder="Skill description..."
                      value={addFormik.values.desc}
                      onChange={addFormik.handleChange}
                      onBlur={addFormik.handleBlur}
                    />
                    {addFormik.touched.desc && addFormik.errors.desc && (
                      <small className="text-danger font-weight-bold d-block mt-1">{String(addFormik.errors.desc)}</small>
                    )}
                  </div>

                  <button type="submit" className="btn btn-warning btn-block font-weight-bold text-dark text-uppercase py-2 mt-3">
                    <i className="fas fa-plus mr-1"></i> Add Skill (Validated)
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Edit Skill Modal with Prominent Close Button */}
      {editingSkill && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.65)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-white text-dark shadow-lg">
              <div className="modal-header border-0 py-3 d-flex justify-content-between align-items-center">
                <h5 className="modal-title font-weight-bold mb-0">
                  <i className="fas fa-edit mr-2"></i> Edit Skill
                </h5>
                <button type="button" className="close" aria-label="Close" onClick={() => setEditingSkill(null)} title="Close Modal">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>

              <div className="modal-body text-left p-4">
                <form onSubmit={editFormik.handleSubmit}>
                  <div className="form-group">
                    <label className="font-weight-bold">Skill Name *</label>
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

                  <div className="form-group">
                    <label className="font-weight-bold">FontAwesome Icon Class *</label>
                    <select
                      name="icon"
                      className="form-control"
                      value={editFormik.values.icon}
                      onChange={editFormik.handleChange}
                    >
                      <option value="fa-desktop">fa-desktop</option>
                      <option value="fa-edit">fa-edit</option>
                      <option value="fa-cogs">fa-cogs</option>
                      <option value="fa-database">fa-database</option>
                      <option value="fa-shield-alt">fa-shield-alt</option>
                      <option value="fa-code">fa-code</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="font-weight-bold">Description *</label>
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

                  <button type="submit" className="btn btn-warning btn-block font-weight-bold text-dark text-uppercase py-2 mt-3">
                    <i className="fas fa-save mr-1"></i> Save Skill Changes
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

export default Skills;