import React from 'react';
import { Link } from 'react-router-dom';

interface TeamCardProps {
  data: {
    _id?: string;
    id?: string | number;
    name: string;
    role?: string;
    img: string;
    desc: string;
    instagramLink?: string;
  };
  adminToken?: string | null;
  onEditTeam?: (member: any) => void;
  onDeleteTeam?: (id: string) => Promise<void>;
}

export function Teamcom({ data, adminToken, onEditTeam, onDeleteTeam }: TeamCardProps) {
  const teamId = data._id || data.id || '1';
  const instagramUrl = data.instagramLink || 'https://www.instagram.com/javed_khan_7786/';

  return (
    <div className="col-lg-3 col-md-6 col-sm-10 mx-auto mb-4 d-flex align-items-stretch">
      {/* Crisp White Card Matching ProductCard Layout */}
      <div className="card bg-white text-dark border shadow-sm rounded w-100 d-flex flex-column p-2">
        <Link to={`/Team/${teamId}`} className="text-decoration-none text-dark" style={{ textDecoration: 'none' }}>
          <img
            src={data.img}
            className="card-img-top img-thumbnail border-0 shadow-sm"
            alt={data.name}
            style={{ width: '100%', height: '190px', objectFit: 'cover', borderRadius: '8px' }}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80';
            }}
          />
          <div className="card-body px-2 py-3 text-center">
            <h2 className="text-dark font-weight-bold h5 mb-1" style={{ color: '#111827', textDecoration: 'none' }}>
              {data.name}
            </h2>

            {data.role && (
              <div className="text-secondary small mb-2" style={{ color: '#4b5563' }}>
                {data.role}
              </div>
            )}

            <p className="small mb-2" style={{ color: '#374151', minHeight: '38px', lineHeight: '1.4' }}>
              {data.desc.length > 70 ? `${data.desc.substring(0, 70)}...` : data.desc}
            </p>
            
            {/* Rating Badge */}
            <div className="badge badge-warning text-dark px-3 py-1 font-weight-bold small mb-1" style={{ backgroundColor: '#fff3cd', color: '#856404', border: '1px solid #ffeeba' }}>
              <i className="fas fa-star text-warning mr-1"></i> Client Rating: 4.8 / 5.0
            </div>
          </div>
        </Link>

        {/* Buttons Bar Matching ProductCard */}
        <div className="card-footer bg-transparent border-top border-secondary pt-2 px-2 pb-1 mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <Link
              to={`/Team/${teamId}`}
              className="btn btn-primary btn-sm font-weight-bold flex-grow-1 mr-1 text-decoration-none"
              style={{ textDecoration: 'none' }}
            >
              <i className="fas fa-eye mr-1"></i> Details
            </Link>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary btn-sm font-weight-bold flex-grow-1 ml-1 text-decoration-none"
              style={{ textDecoration: 'none' }}
              title="Live Preview on Instagram @javed_khan_7786"
            >
              <i className="fab fa-instagram mr-1"></i> Live
            </a>
          </div>

          {/* Admin Actions */}
          {adminToken && (
            <div className="d-flex gap-1 justify-content-between">
              {onEditTeam && (
                <button
                  onClick={() => onEditTeam(data)}
                  className="btn btn-light btn-sm font-weight-bold flex-grow-1 mr-1 border text-dark"
                >
                  <i className="fas fa-edit mr-1"></i> Edit
                </button>
              )}

              {onDeleteTeam && (
                <button
                  onClick={() => onDeleteTeam(String(teamId))}
                  className="btn btn-outline-danger btn-sm font-weight-bold flex-grow-1 ml-1"
                >
                  <i className="fas fa-trash-alt mr-1"></i> Delete
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Teamcom;
