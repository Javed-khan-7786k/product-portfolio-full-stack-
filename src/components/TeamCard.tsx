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
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card bg-slate-card text-light border-0 shadow-sm rounded p-2" style={{ border: '1px solid rgba(255, 255, 255, 0.15)' }}>
        <Link to={`/Team/${teamId}`} className="text-decoration-none text-light">
          <img
            src={data.img}
            className="card-img-top img-thumbnail border-0 shadow-sm"
            alt={data.name}
            style={{ height: '260px', objectFit: 'cover', borderRadius: '8px' }}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80';
            }}
          />
          <div className="card-body px-2 py-3 text-center">
            <h3 className="text-cyan font-weight-bold h4 mb-1">{data.name}</h3>
            {data.role && <div className="badge badge-outline border border-cyan text-cyan px-2 py-1 font-weight-bold small d-inline-block mb-2">{data.role}</div>}
            <p className="text-light small mb-2" style={{ minHeight: '40px', opacity: 0.9 }}>{data.desc}</p>
          </div>
        </Link>

        {/* Card Footer Actions */}
        <div className="card-footer bg-transparent border-top border-secondary pt-2 px-2 pb-1 d-flex justify-content-between align-items-center">
          <div className="text-left">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook fa-lg text-cyan mx-1"></i>
            </a>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" title="Instagram @javed_khan_7786">
              <i className="fab fa-instagram fa-lg text-danger mx-1"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter fa-lg text-info mx-1"></i>
            </a>
          </div>

          {/* Admin Edit & Delete Actions */}
          {adminToken && (
            <div>
              {onEditTeam && (
                <button
                  onClick={() => onEditTeam(data)}
                  className="btn btn-outline-cyan btn-sm mx-1 font-weight-bold"
                >
                  <i className="fas fa-edit"></i>
                </button>
              )}
              {onDeleteTeam && (
                <button
                  onClick={() => onDeleteTeam(String(teamId))}
                  className="btn btn-outline-danger btn-sm mx-1 font-weight-bold"
                >
                  <i className="fas fa-trash-alt"></i>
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
