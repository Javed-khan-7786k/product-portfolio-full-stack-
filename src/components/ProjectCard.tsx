import React from 'react';
import { Link } from 'react-router-dom';

interface ProjectCardProps {
  data: {
    _id?: string;
    id?: string;
    name: string;
    subtitle?: string;
    desc?: string;
    description?: string;
    img?: string;
    imageUrl?: string;
    rating?: number;
    instagramLink?: string;
    githubLink?: string;
  };
  adminToken?: string | null;
  onEditProduct?: (product: any) => void;
  onDeleteProduct?: (id: string) => Promise<void>;
}

export function ProjectComp({ data, adminToken, onEditProduct, onDeleteProduct }: ProjectCardProps) {
  const imageSrc = data.imageUrl || data.img || '/images/project-1.jpg';
  const descriptionText = data.description || data.desc || 'Project details and specifications by Javed Khan.';
  const productId = data._id || data.id || 'p1';
  const livePreviewUrl = data.instagramLink || 'https://www.instagram.com/javed_khan_7786/';
  const clientRating = data.rating || 4.8;

  return (
    <div className="col-lg-3 col-md-6 col-sm-10 mx-auto mb-4 d-flex align-items-stretch">
      {/* High-Contrast Electric Cyan Slate Card Container */}
      <div
        className="card bg-slate-card text-light border-secondary shadow-sm rounded w-100 d-flex flex-column p-2"
        style={{ border: '1px solid rgba(255, 255, 255, 0.15)' }}
      >
        <Link to={`/projectData/${productId}`} className="text-decoration-none text-light" style={{ textDecoration: 'none' }}>
          <img
            src={imageSrc}
            className="card-img-top img-thumbnail border-0 shadow-sm"
            alt={data.name}
            style={{ width: '100%', height: '190px', objectFit: 'cover', borderRadius: '8px' }}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80';
            }}
          />
          <div className="card-body px-2 py-3 text-center">
            <h2 className="text-cyan font-weight-bold h5 mb-1" style={{ textDecoration: 'none' }}>{data.name}</h2>
            {data.subtitle && (
              <div className="text-light small mb-2" style={{ opacity: 0.9 }}>{data.subtitle}</div>
            )}
            <p className="text-light small mb-2" style={{ minHeight: '38px', lineHeight: '1.4', opacity: 0.85 }}>
              {descriptionText.length > 70 ? `${descriptionText.substring(0, 70)}...` : descriptionText}
            </p>
            
            {/* Client Rating Badge */}
            <div className="badge badge-outline border border-cyan text-cyan px-3 py-1 font-weight-bold small mb-1">
              <i className="fas fa-star text-cyan mr-1"></i> Client Rating: {clientRating} / 5.0
            </div>
          </div>
        </Link>

        {/* Action Buttons Bar */}
        <div className="card-footer bg-transparent border-top border-secondary pt-2 px-2 pb-1 mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <Link
              to={`/projectData/${productId}`}
              className="btn btn-cyan btn-sm font-weight-bold flex-grow-1 mr-1 text-decoration-none"
              style={{ textDecoration: 'none' }}
            >
              <i className="fas fa-eye mr-1"></i> Details
            </Link>

            <a
              href={livePreviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-violet btn-sm font-weight-bold flex-grow-1 ml-1 text-decoration-none"
              style={{ textDecoration: 'none' }}
              title="Live Preview on Instagram @javed_khan_7786"
            >
              <i className="fab fa-instagram mr-1"></i> Live
            </a>
          </div>

          {/* Admin Actions (Edit & Delete) when JWT Token is Active */}
          {adminToken && (
            <div className="d-flex gap-1 justify-content-between">
              {onEditProduct && (
                <button
                  onClick={() => onEditProduct(data)}
                  className="btn btn-outline-cyan btn-sm font-weight-bold flex-grow-1 mr-1"
                >
                  <i className="fas fa-edit mr-1"></i> Edit
                </button>
              )}

              {onDeleteProduct && data._id && (
                <button
                  onClick={() => onDeleteProduct(data._id!)}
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

export default ProjectComp;