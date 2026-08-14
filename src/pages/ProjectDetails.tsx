import React, { useState, useEffect } from 'react';
import { useParams, Link } from "react-router-dom";
import { Project } from "../data/projectData.json";

export function ProjDetails() {
  const { id } = useParams<{ id: string }>();
  const [productData, setProductData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Search local JSON first
    let found = (Project as any[]).find((t: any) => String(t.id) === String(id) || String(t._id) === String(id));

    if (!found && id) {
      // Try fetching from Express REST API
      fetch(`http://localhost:5000/api/products/${id}`)
        .then(res => res.json())
        .then(resData => {
          if (resData.success && resData.data) {
            setProductData(resData.data);
          } else {
            setProductData(Project[1]); // Default to CyberWatch if not found
          }
          setLoading(false);
        })
        .catch(() => {
          setProductData(Project[1]);
          setLoading(false);
        });
    } else {
      setProductData(found || Project[1]);
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container mt-5 pt-5 text-center text-warning" style={{ minHeight: '60vh' }}>
        <i className="fas fa-spinner fa-spin fa-3x mb-3"></i>
        <h3>Loading Product Details...</h3>
      </div>
    );
  }

  const p = productData || Project[1]; // CyberWatch Ultra Edition fallback
  const imageSrc = p.imageUrl || p.img || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80";
  const descText = p.description || p.desc || "Ultra-durable sapphire glass smart watch featuring bio-metric tracking, built-in GPS, cellular connectivity, and custom watch faces by Javed Khan.";
  const livePreviewUrl = p.instagramLink || "https://www.instagram.com/javed_khan_7786/";

  return (
    <div className="container-fluid mt-5 pt-4 mb-5" style={{ minHeight: '80vh' }}>
      <div className="container">
        {/* Back Link Top Bar */}
        <div className="row mb-3">
          <div className="col-12">
            <Link to="/project" className="text-warning text-decoration-none font-weight-bold">
              <i className="fas fa-arrow-left mr-2"></i> Back to Projects
            </Link>
          </div>
        </div>

        {/* 2-Column Grid Layout for Details Page */}
        <div className="card bg-dark text-light border-warning shadow-lg p-4 rounded">
          <div className="row align-items-center">
            {/* Left Column (Grid Col 1): Image & Live Preview */}
            <div className="col-lg-6 col-md-12 mb-4 mb-lg-0 text-center">
              <img
                src={imageSrc}
                className="img-thumbnail bg-dark border-secondary shadow-sm w-100 mb-3"
                style={{ maxHeight: "420px", objectFit: "cover", borderRadius: "10px" }}
                alt={p.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80';
                }}
              />

              <a
                href={livePreviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-danger font-weight-bold btn-block py-2 text-uppercase shadow-sm"
              >
                <i className="fab fa-instagram mr-2"></i> Live Preview on Instagram (@javed_khan_7786)
              </a>
            </div>

            {/* Right Column (Grid Col 2): Info, Client Rating, Specs, Actions */}
            <div className="col-lg-6 col-md-12">
              <div className="mb-2">
                <span className="badge badge-warning text-dark font-weight-bold px-3 py-2 mr-2" style={{ fontSize: '0.85rem' }}>
                  <i className="fas fa-tag mr-1"></i> {p.category || 'Product'}
                </span>
              </div>

              <h1 className="display-4 text-warning font-weight-bold mb-1" style={{ fontSize: '2.4rem' }}>{p.name}</h1>
              {p.subtitle && <p className="lead text-secondary mb-3">{p.subtitle}</p>}

              {/* Client Rating Badge */}
              <div className="alert alert-dark border-warning text-warning font-weight-bold mb-3 d-inline-block px-3 py-2">
                <i className="fas fa-star text-warning mr-2"></i> Client Rating: ⭐ {p.rating || 4.8} / 5.0
              </div>

              <h5 className="text-warning font-weight-bold mt-2 mb-2">
                <i className="fas fa-info-circle mr-2"></i> Description
              </h5>
              <p className="text-light p-3 bg-secondary rounded mb-3" style={{ lineHeight: 1.6 }}>
                {descText}
              </p>

              {/* Key Specifications */}
              {p.features && p.features.length > 0 && (
                <div className="mb-4">
                  <h6 className="text-warning font-weight-bold mb-2">
                    <i className="fas fa-check-square mr-2"></i> Key Specifications:
                  </h6>
                  <div className="row">
                    {p.features.map((feat: string, idx: number) => (
                      <div key={idx} className="col-md-6 mb-1">
                        <small className="text-light">
                          <i className="fas fa-angle-right text-warning mr-1"></i> {feat}
                        </small>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="d-flex gap-2 mt-3">
                <Link to="/project" className="btn btn-outline-warning font-weight-bold px-4 py-2 text-uppercase">
                  <i className="fas fa-arrow-left mr-2"></i> Back to Projects Catalog
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjDetails;
