import React from 'react';
import { Link } from 'react-router-dom';

interface ProjectCardProps {
  data: {
    _id?: string;
    id?: string;
    name: string;
    desc?: string;
    description?: string;
    img?: string;
    imageUrl?: string;
    price?: number;
    instagramLink?: string;
  };
  adminToken?: string | null;
  onDeleteProduct?: (id: string) => Promise<void>;
}

export function ProjectComp({ data, adminToken, onDeleteProduct }: ProjectCardProps) {
  const imageSrc = data.imageUrl || data.img || '/images/project-1.jpg';
  const descriptionText = data.description || data.desc || 'Project details and specifications.';
  const productId = data._id || data.id || 'p1';
  const livePreviewUrl = data.instagramLink || 'https://www.instagram.com/javed_khan_7786/';

  return (
    <div className="col-lg-3 col-sm-10 mx-auto mb-5">
      <div className="card bg-dark text-light h-100 border-secondary shadow-sm p-2">
        <Link to={`/projectData/${productId}`} style={{ textDecoration: "none" }}>
          <img
            src={imageSrc}
            className="img-thumbnail bg-dark border-secondary"
            alt={data.name}
            style={{ width: '100%', height: '190px', objectFit: 'cover' }}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80';
            }}
          />
          <h2 className="text-warning mt-2 font-weight-bold h5 mb-1">{data.name}</h2>
          <p className="text-muted small mb-2" style={{ minHeight: '38px' }}>
            {descriptionText.length > 70 ? `${descriptionText.substring(0, 70)}...` : descriptionText}
          </p>
          {data.price && (
            <div className="text-warning font-weight-bold h6 mb-2">${data.price}</div>
          )}
        </Link>

        {/* Live Preview & Direct Details Links */}
        <div className="mt-auto pt-2 border-top border-secondary d-flex flex-column gap-2">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <Link
              to={`/projectData/${productId}`}
              className="btn btn-warning btn-sm font-weight-bold text-dark flex-grow-1 mr-1"
            >
              <i className="fas fa-eye mr-1"></i> Details
            </Link>

            <a
              href={livePreviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-danger btn-sm font-weight-bold flex-grow-1 ml-1"
              title="Live Preview on Instagram @javed_khan_7786"
            >
              <i className="fab fa-instagram mr-1"></i> Live Preview
            </a>
          </div>

          {/* Admin Delete Action when JWT Token is Active */}
          {adminToken && onDeleteProduct && data._id && (
            <button
              onClick={() => onDeleteProduct(data._id!)}
              className="btn btn-outline-danger btn-sm w-100"
            >
              <i className="fas fa-trash-alt mr-1"></i> Delete Product
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectComp;