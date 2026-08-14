import React from "react";
import { useParams, Link } from "react-router-dom";
import { skill as skillData } from "../data/skills";

export function SkillDetails() {
  const { id } = useParams<{ id: string }>();
  const foundSkill = skillData.find((t) => String(t.id) === String(id) || String((t as any)._id) === String(id)) || skillData[0];

  return (
    <div className="container-fluid mt-5 pt-5 mb-5" style={{ minHeight: '80vh' }}>
      <div className="container">
        {/* Back Link */}
        <div className="row mb-3">
          <div className="col-12">
            <Link to="/skill" className="text-warning text-decoration-none font-weight-bold">
              <i className="fas fa-arrow-left mr-2"></i> Back to Skills
            </Link>
          </div>
        </div>

        {/* Skill Details Card */}
        <div className="card bg-dark text-light border-warning shadow-lg p-4 rounded text-center">
          <div className="py-4">
            <i className={`fas ${foundSkill.icon} fa-6x text-warning mb-4`}></i>
            <h1 className="display-4 text-warning font-weight-bold mb-3">{foundSkill.name}</h1>
            <p className="lead text-light mx-auto" style={{ maxWidth: '650px', lineHeight: 1.6 }}>
              {foundSkill.desc}
            </p>
          </div>

          <div className="mt-4">
            <Link to="/skill" className="btn btn-warning text-dark font-weight-bold px-4 py-2 text-uppercase shadow-sm">
              <i className="fas fa-arrow-left mr-2"></i> Back to All Skills
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillDetails;