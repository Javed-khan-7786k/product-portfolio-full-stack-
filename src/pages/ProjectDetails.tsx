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
        {/* Title Header */}
        <div className="row justify-content-center text-center mb-4">
          <div className="col-lg-10">
            <h1 className="display-4 text-warning font-weight-bold">{p.name}</h1>
            {p.subtitle && <p className="lead text-secondary">{p.subtitle}</p>}
            <div className="mt-2">
              <span className="badge badge-warning text-dark font-weight-bold px-3 py-2 mr-2" style={{ fontSize: '1rem' }}>
                <i className="fas fa-tag mr-1"></i> {p.category || 'Product'}
              </span>
              <span className="badge badge-success font-weight-bold px-3 py-2 mr-2" style={{ fontSize: '1rem' }}>
                ${p.price || 449}
              </span>
              <span className="badge badge-secondary font-weight-bold px-3 py-2" style={{ fontSize: '1rem' }}>
                ⭐ {p.rating || 4.8} / 5.0
              </span>
            </div>
          </div>
        </div>

        {/* Product Details Card */}
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="card bg-dark text-light border-warning shadow-lg p-3">
              <div className="text-center mb-3">
                <img
                  src={imageSrc}
                  className="img-thumbnail bg-dark border-secondary shadow-sm"
                  style={{ width: "100%", maxHeight: "380px", objectFit: "cover" }}
                  alt={p.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80';
                  }}
                />
              </div>

              <div className="card-body">
                <h4 className="text-warning font-weight-bold mb-3 border-bottom border-secondary pb-2">
                  <i className="fas fa-info-circle mr-2"></i> Product Description
                </h4>
                <p className="text-light lead p-3 bg-secondary rounded mb-4" style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>
                  {descText}
                </p>

                {/* Key Features Bullet List */}
                {p.features && p.features.length > 0 && (
                  <div className="mb-4">
                    <h5 className="text-warning font-weight-bold mb-2">
                      <i className="fas fa-check-square mr-2"></i> Key Specifications & Features:
                    </h5>
                    <ul className="list-group bg-dark border-secondary">
                      {p.features.map((feat: string, idx: number) => (
                        <li key={idx} className="list-group-item bg-dark text-light border-secondary">
                          <i className="fas fa-angle-right text-warning mr-2"></i> {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Creator Credit */}
                <div className="alert alert-dark border-warning text-center my-3">
                  <i className="fab fa-instagram text-danger fa-lg mr-2"></i>
                  Created & Designed by <strong>Javed Khan</strong> (
                  <a
                    href="https://www.instagram.com/javed_khan_7786/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-warning font-weight-bold"
                  >
                    @javed_khan_7786
                  </a>
                  )
                </div>

                {/* Action Buttons */}
                <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">
                  <a
                    href={livePreviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-danger font-weight-bold px-4 py-2 mx-2 mb-2 text-uppercase shadow-sm"
                  >
                    <i className="fab fa-instagram mr-2"></i> Live Preview on Instagram
                  </a>

                  <Link
                    to="/project"
                    className="btn btn-outline-warning font-weight-bold px-4 py-2 mx-2 mb-2 text-uppercase"
                  >
                    <i className="fas fa-arrow-left mr-2"></i> Back to Projects
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjDetails;
