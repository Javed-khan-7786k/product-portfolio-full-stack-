import React from 'react';

interface InquiryType {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

interface InquiriesAdminProps {
  inquiries: InquiryType[];
  adminToken?: string | null;
  onUpdateInquiryStatus: (id: string, status: string) => Promise<void>;
}

export function InquiriesAdmin({ inquiries, adminToken, onUpdateInquiryStatus }: InquiriesAdminProps) {
  if (!adminToken) {
    return (
      <div className="container mt-5 pt-5 text-center" style={{ minHeight: '60vh' }}>
        <div className="alert alert-danger d-inline-block px-5 py-4 shadow-sm">
          <i className="fas fa-lock fa-3x text-danger mb-3 d-block"></i>
          <h3 className="font-weight-bold">Admin Access Restricted</h3>
          <p className="lead mb-0">Please login with Admin JWT credentials at <strong>/login</strong> to view client inquiries.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5 pt-4 mb-5" style={{ minHeight: '65vh' }}>
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center bg-dark text-light p-4 rounded border border-warning shadow-sm">
            <div>
              <h2 className="text-warning font-weight-bold text-uppercase mb-1">
                <i className="fas fa-inbox mr-2"></i> Admin Inquiries Console
              </h2>
              <small className="text-secondary">Protected by Express JWT Middleware & Mongoose Inquiry Model</small>
            </div>
            <span className="badge badge-warning text-dark px-3 py-2 h5 mb-0">
              Total Inquiries: {inquiries.length}
            </span>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="table-responsive bg-dark rounded p-3 border border-secondary shadow-sm">
            <table className="table table-dark table-hover mb-0">
              <thead>
                <tr className="text-warning">
                  <th>Sender</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Message</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inq) => (
                  <tr key={inq._id}>
                    <td className="font-weight-bold text-light">{inq.name}</td>
                    <td className="text-info">{inq.email}</td>
                    <td className="text-warning">{inq.subject}</td>
                    <td className="text-secondary" style={{ maxWidth: '300px' }}>{inq.message}</td>
                    <td>
                      <select
                        className="form-control form-control-sm bg-secondary text-light border-0 font-weight-bold"
                        value={inq.status}
                        onChange={(e) => onUpdateInquiryStatus(inq._id, e.target.value)}
                      >
                        <option value="New">Status: New</option>
                        <option value="In Progress">Status: In Progress</option>
                        <option value="Resolved">Status: Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InquiriesAdmin;
