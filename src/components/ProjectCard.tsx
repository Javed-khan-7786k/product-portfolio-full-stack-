import React from 'react';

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
  };
  adminToken?: string | null;
  onDeleteProduct?: (id: string) => Promise<void>;
}

export function ProjectComp({ data, adminToken, onDeleteProduct }: ProjectCardProps) {
  const imageSrc = data.imageUrl || data.img || '/images/project-1.jpg';
  const descriptionText = data.description || data.desc || 'Project details and specifications.';
  const productId = data._id || data.id || '1';

  return (
    <div className="col-lg-3 col-sm-10 mx-auto mb-5">
      <a href={`/projectData/${productId}`} style={{ textDecoration: "none" }}>
        <img
          src={imageSrc}
          className="img-thumbnail"
          alt={data.name}
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80';
          }}
        />
        <h2 className="text-warning mt-2 font-weight-bold h4">{data.name}</h2>
        <p className="text-muted small mb-1">{descriptionText}</p>
        {data.price && (
          <div className="text-warning font-weight-bold mb-2">${data.price}</div>
        )}
      </a>

      {/* Admin Delete Action when JWT Token is Active */}
      {adminToken && onDeleteProduct && data._id && (
        <button
          onClick={() => onDeleteProduct(data._id!)}
          className="btn btn-outline-danger btn-sm mt-1"
        >
          <i className="fas fa-trash-alt mr-1"></i> Delete Product
        </button>
      )}
    </div>
  );
}

export default ProjectComp;