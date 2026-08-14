import React from 'react';
import { Link } from 'react-router-dom';

interface SkillCardProps {
  data: {
    _id?: string;
    id?: string | number;
    name: string;
    icon: string;
    desc: string;
  };
  adminToken?: string | null;
  onEditSkill?: (skill: any) => void;
  onDeleteSkill?: (id: string) => Promise<void>;
}

export function Skillcomp({ data, adminToken, onEditSkill, onDeleteSkill }: SkillCardProps) {
  const skillId = data._id || data.id || '1';

  return (
    <div className="col-lg-4 col-sm-10 mx-auto mb-5 text-center">
      <div className="p-3 bg-dark text-light rounded border border-secondary h-100 d-flex flex-column justify-content-between shadow-sm">
        <div>
          <i className={`fas ${data.icon} fa-5x text-warning my-3 d-block`}></i>
          <h2 className="text-warning font-weight-bold h3 mb-2">{data.name}</h2>
          <p className="text-muted my-3 small" style={{ minHeight: '45px' }}>
            {data.desc}
          </p>
        </div>

        <div>
          <Link to={`/skill/${skillId}`} className="btn btn-outline-warning btn-sm font-weight-bold mb-2">
            Learn More
          </Link>

          {/* Admin Edit & Delete Actions */}
          {adminToken && (
            <div className="d-flex justify-content-center gap-2 mt-2 pt-2 border-top border-secondary">
              {onEditSkill && (
                <button
                  onClick={() => onEditSkill(data)}
                  className="btn btn-outline-warning btn-sm mx-1 font-weight-bold"
                >
                  <i className="fas fa-edit mr-1"></i> Edit
                </button>
              )}

              {onDeleteSkill && (
                <button
                  onClick={() => onDeleteSkill(String(skillId))}
                  className="btn btn-outline-danger btn-sm mx-1 font-weight-bold"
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

export default Skillcomp;