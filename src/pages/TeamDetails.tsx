import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { TeamData } from "../data/team";

export function TeamDetails() {
  const { id } = useParams<{ id: string }>();
  const [teamMember, setTeamMember] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let found = TeamData.find((t) => String(t.id) === String(id) || String((t as any)._id) === String(id));

    if (!found && id) {
      fetch(`http://localhost:5000/api/team/${id}`)
        .then(res => res.json())
        .then(resData => {
          if (resData.success && resData.data) {
            setTeamMember(resData.data);
          } else {
            setTeamMember(TeamData[0]);
          }
          setLoading(false);
        })
        .catch(() => {
          setTeamMember(TeamData[0]);
          setLoading(false);
        });
    } else {
      setTeamMember(found || TeamData[0]);
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container mt-5 pt-5 text-center text-warning" style={{ minHeight: '60vh' }}>
        <i className="fas fa-spinner fa-spin fa-3x mb-3"></i>
        <h3>Loading Team Member Details...</h3>
      </div>
    );
  }

  const member = teamMember || TeamData[0];
  const instagramUrl = (member as any).instagramLink || "https://www.instagram.com/javed_khan_7786/";

  return (
    <div className="container-fluid mt-5 pt-4 mb-5" style={{ minHeight: '80vh' }}>
      <div className="container">
        {/* Back Link */}
        <div className="row mb-3">
          <div className="col-12">
            <Link to="/team" className="text-warning text-decoration-none font-weight-bold">
              <i className="fas fa-arrow-left mr-2"></i> Back to Team
            </Link>
          </div>
        </div>

        {/* 2-Column Grid Layout */}
        <div className="card bg-white text-dark border shadow-lg p-4 rounded">
          <div className="row align-items-center">
            {/* Grid Col 1: Member Photo & Live Preview */}
            <div className="col-lg-6 col-md-12 mb-4 mb-lg-0 text-center">
              <img
                src={member.img}
                alt={member.name}
                className="img-thumbnail border-0 shadow-sm w-100 mb-3"
                style={{ maxHeight: "380px", objectFit: "cover", borderRadius: "10px" }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80';
                }}
              />

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-warning font-weight-bold text-dark btn-block py-2 text-uppercase shadow-sm"
              >
                <i className="fab fa-instagram mr-2"></i> Live Profile on Instagram (@javed_khan_7786)
              </a>
            </div>

            {/* Grid Col 2: Info, Client Rating, Bio, Actions */}
            <div className="col-lg-6 col-md-12">
              <div className="mb-2">
                <span className="badge badge-warning text-dark font-weight-bold px-3 py-2 mr-2" style={{ fontSize: '0.85rem' }}>
                  <i className="fas fa-user-tag mr-1"></i> {(member as any).role || 'Core Team Member'}
                </span>
              </div>

              <h1 className="display-4 text-dark font-weight-bold mb-1" style={{ fontSize: '2.4rem', color: '#111827' }}>
                {member.name}
              </h1>
              <p className="lead text-secondary mb-3">Portfolio Contributor & Developer</p>

              {/* Client Rating */}
              <div className="badge badge-warning text-dark font-weight-bold mb-3 px-3 py-2" style={{ backgroundColor: '#fff3cd', color: '#856404', border: '1px solid #ffeeba', fontSize: '0.95rem' }}>
                <i className="fas fa-star text-warning mr-2"></i> Client Rating: 4.8 / 5.0
              </div>

              <h5 className="text-dark font-weight-bold mt-2 mb-2">
                <i className="fas fa-info-circle mr-2"></i> Bio & Background
              </h5>
              <p className="text-dark p-3 bg-light rounded shadow-sm mb-3" style={{ lineHeight: 1.6, border: '1px solid #e2e8f0' }}>
                {member.desc}
              </p>

              {/* Key Expertise */}
              <div className="mb-4">
                <h6 className="text-dark font-weight-bold mb-2">
                  <i className="fas fa-check-square mr-2"></i> Core Expertise:
                </h6>
                <div className="row">
                  <div className="col-md-6 mb-1">
                    <small className="text-dark font-weight-bold">
                      <i className="fas fa-angle-right text-warning mr-1"></i> Full-Stack Architecture
                    </small>
                  </div>
                  <div className="col-md-6 mb-1">
                    <small className="text-dark font-weight-bold">
                      <i className="fas fa-angle-right text-warning mr-1"></i> Multer Upload Engine
                    </small>
                  </div>
                  <div className="col-md-6 mb-1">
                    <small className="text-dark font-weight-bold">
                      <i className="fas fa-angle-right text-warning mr-1"></i> Formik & Joi Validation
                    </small>
                  </div>
                  <div className="col-md-6 mb-1">
                    <small className="text-dark font-weight-bold">
                      <i className="fas fa-angle-right text-warning mr-1"></i> JWT Authentication
                    </small>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-flex gap-2 mt-3">
                <Link to="/team" className="btn btn-outline-dark font-weight-bold px-4 py-2 text-uppercase">
                  <i className="fas fa-arrow-left mr-2"></i> Back to Team Members
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeamDetails;
