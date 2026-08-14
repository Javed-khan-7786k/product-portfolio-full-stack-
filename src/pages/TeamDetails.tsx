import React from "react";
import { useParams, Link } from "react-router-dom";
import { TeamData } from "../data/team";

export function TeamDetails() {
  const { id } = useParams<{ id: string }>();
  const member = TeamData.find((t) => String(t.id) === String(id) || String((t as any)._id) === String(id)) || TeamData[0];
  const instagramUrl = (member as any).instagramLink || "https://www.instagram.com/javed_khan_7786/";

  return (
    <div className="container-fluid mt-5 pt-5 mb-5" style={{ minHeight: '80vh' }}>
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
        <div className="card bg-dark text-light border-warning shadow-lg p-4 rounded">
          <div className="row align-items-center">
            {/* Col 1: Photo & Social Links */}
            <div className="col-lg-5 text-center mb-4 mb-lg-0">
              <img
                src={member.img}
                alt={member.name}
                className="img-thumbnail bg-dark border-secondary shadow-sm w-100 mb-3"
                style={{ maxHeight: '380px', objectFit: 'cover', borderRadius: '12px' }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80';
                }}
              />
              <div>
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-warning font-weight-bold mx-1">
                  <i className="fab fa-instagram mr-1"></i> Instagram Profile
                </a>
              </div>
            </div>

            {/* Col 2: Info & Bio */}
            <div className="col-lg-7">
              <div className="mb-2">
                <span className="badge badge-warning text-dark font-weight-bold px-3 py-2">
                  {(member as any).role || 'Core Team Member'}
                </span>
              </div>
              <h1 className="display-4 text-warning font-weight-bold mb-2">{member.name}</h1>
              <p className="lead text-light bg-secondary p-3 rounded mb-4" style={{ lineHeight: 1.6 }}>
                {member.desc}
              </p>

              <div className="d-flex gap-2">
                <Link to="/team" className="btn btn-warning text-dark font-weight-bold px-4 py-2 text-uppercase">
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
