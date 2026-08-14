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
      {/* White Crisp High-Contrast Card */}
      <div className="card bg-white text-dark border shadow-sm rounded w-100 d-flex flex-column p-2">
        <Link to={`/projectData/${productId}`} className="text-decoration-none text-dark" style={{ textDecoration: 'none' }}>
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
            {/* Dark Crisp Title */}
            <h2 className="text-dark font-weight-bold h5 mb-1" style={{ color: '#111827', textDecoration: 'none' }}>
              {data.name}
            </h2>

            {/* Subtitle */}
            {data.subtitle && (
              <div className="text-secondary small mb-2" style={{ color: '#4b5563' }}>
                {data.subtitle}
              </div>
            )}

            {/* Description */}
            <p className="small mb-2" style={{ color: '#374151', minHeight: '38px', lineHeight: '1.4' }}>
              {descriptionText.length > 70 ? `${descriptionText.substring(0, 70)}...` : descriptionText}
            </p>
            
            {/* Rating Badge */}
            <div className="badge badge-warning text-dark px-3 py-1 font-weight-bold small mb-1" style={{ backgroundColor: '#fff3cd', color: '#856404', border: '1px solid #ffeeba' }}>
              <i className="fas fa-star text-warning mr-1"></i> Client Rating: {clientRating} / 5.0
            </div>
          </div>
        </Link>

        {/* Buttons Bar */}
        <div className="card-footer bg-transparent border-top border-secondary pt-2 px-2 pb-1 mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <Link
              to={`/projectData/${productId}`}
              className="btn btn-primary btn-sm font-weight-bold flex-grow-1 mr-1 text-decoration-none"
              style={{ textDecoration: 'none' }}
            >
              <i className="fas fa-eye mr-1"></i> Details
            </Link>

            <a
              href={livePreviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary btn-sm font-weight-bold flex-grow-1 ml-1 text-decoration-none"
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
                  className="btn btn-light btn-sm font-weight-bold flex-grow-1 mr-1 border text-dark"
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