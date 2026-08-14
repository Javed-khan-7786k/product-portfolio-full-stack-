import React, { useState, useEffect } from 'react';
import { useParams, Link } from "react-router-dom";
import { Project } from "../data/projectData.json";

export function ProjDetails() {
  const { id } = useParams<{ id: string }>();
  const [productData, setProductData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let found = (Project as any[]).find((t: any) => String(t.id) === String(id) || String(t._id) === String(id));

    if (!found && id) {
      fetch(`http://localhost:5000/api/products/${id}`)
        .then(res => res.json())
        .then(resData => {
          if (resData.success && resData.data) {
            setProductData(resData.data);
          } else {
            setProductData(Project[1]);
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
      <div className="container mt-5 pt-5 text-center text-dark" style={{ minHeight: '60vh' }}>
        <i className="fas fa-spinner fa-spin fa-3x mb-3 text-warning"></i>
        <h3>Loading Product Details...</h3>
      </div>
    );
  }

  const p = productData || Project[1];
  const imageSrc = p.imageUrl || p.img || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80";
  const descText = p.description || p.desc || "Ultra-durable sapphire glass smart watch featuring bio-metric tracking, built-in GPS, cellular connectivity, and custom watch faces by Javed Khan.";
  const livePreviewUrl = p.instagramLink || "https://www.instagram.com/javed_khan_7786/";

  return (
    <div className="container-fluid mt-5 pt-4 mb-5" style={{ minHeight: '80vh' }}>
      <div className="container">
        {/* Back Link */}
        <div className="row mb-3">
          <div className="col-12">
            <Link to="/project" className="text-warning text-decoration-none font-weight-bold">
              <i className="fas fa-arrow-left mr-2"></i> Back to Projects
            </Link>
          </div>
        </div>

        {/* 2-Column Grid Layout in Clean High-Contrast White Theme */}
        <div className="card bg-white text-dark border shadow-lg p-4 rounded">
          <div className="row align-items-center">
            {/* Grid Col 1: Image & Live Preview */}
            <div className="col-lg-6 col-md-12 mb-4 mb-lg-0 text-center">
              <img
                src={imageSrc}
                className="img-thumbnail bg-light border-0 shadow-sm w-100 mb-3"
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
                className="btn btn-warning font-weight-bold text-dark btn-block py-2.5 text-uppercase shadow-sm"
              >
                <i className="fab fa-instagram mr-2"></i> Live Preview on Instagram (@javed_khan_7786)
              </a>
            </div>

            {/* Grid Col 2: Info, Client Rating, Specifications, Actions */}
            <div className="col-lg-6 col-md-12">
              <div className="mb-2">
                <span className="badge badge-warning text-dark font-weight-bold px-3 py-2 mr-2" style={{ fontSize: '0.85rem' }}>
                  <i className="fas fa-tag mr-1"></i> {p.category || 'Product'}
                </span>
              </div>

              {/* Crisp Dark Title */}
              <h1 className="display-4 font-weight-bold mb-1" style={{ fontSize: '2.4rem', color: '#111827' }}>
                {p.name}
              </h1>

              {/* Subtitle */}
              {p.subtitle && (
                <p className="lead mb-3" style={{ color: '#4b5563' }}>
                  {p.subtitle}
                </p>
              )}

              {/* Client Rating */}
              <div className="badge badge-warning text-dark font-weight-bold mb-3 px-3 py-2" style={{ backgroundColor: '#fff3cd', color: '#856404', border: '1px solid #ffeeba', fontSize: '0.95rem' }}>
                <i className="fas fa-star text-warning mr-2"></i> Client Rating: {p.rating || 4.8} / 5.0
              </div>

              {/* Description Header */}
              <h5 className="font-weight-bold mt-2 mb-2" style={{ color: '#111827' }}>
                <i className="fas fa-info-circle mr-2 text-warning"></i> Description
              </h5>

              {/* Description Box */}
              <p className="p-3 bg-light rounded shadow-sm mb-3" style={{ color: '#1f2937', lineHeight: 1.6, border: '1px solid #e2e8f0' }}>
                {descText}
              </p>

              {/* Specifications */}
              {p.features && p.features.length > 0 && (
                <div className="mb-4">
                  <h6 className="font-weight-bold mb-2" style={{ color: '#111827' }}>
                    <i className="fas fa-check-square mr-2 text-warning"></i> Key Specifications:
                  </h6>
                  <div className="row">
                    {p.features.map((feat: string, idx: number) => (
                      <div key={idx} className="col-md-6 mb-1">
                        <small className="font-weight-bold" style={{ color: '#374151' }}>
                          <i className="fas fa-angle-right text-warning mr-1"></i> {feat}
                        </small>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="d-flex gap-2 mt-3">
                <Link to="/project" className="btn btn-outline-dark font-weight-bold px-4 py-2 text-uppercase">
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
