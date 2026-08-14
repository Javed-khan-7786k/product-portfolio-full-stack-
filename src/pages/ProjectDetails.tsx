import React, { useState, useEffect } from 'react';
import { useParams, Link } from "react-router-dom";
import { Project } from "../data/projectData.json";

export function ProjDetails() {
  const { id } = useParams<{ id: string }>();
  const [productData, setProductData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // 1. Check local json project data first
    let found = (Project as any[]).find((t: any) => String(t.id) === String(id) || String(t._id) === String(id));
    
    if (!found && id) {
      // 2. Try fetching from Express API backend
      fetch(`http://localhost:5000/api/products/${id}`)
        .then(res => res.json())
        .then(resData => {
          if (resData.success && resData.data) {
            setProductData(resData.data);
          } else {
            // Fallback match by index or ID pattern
            setProductData(Project[0]);
          }
          setLoading(false);
        })
        .catch(() => {
          // Fallback to first item if API unavailable
          setProductData(Project[0]);
          setLoading(false);
        });
    } else {
      setProductData(found || Project[0]);
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container mt-5 pt-5 text-center text-warning" style={{ minHeight: '60vh' }}>
        <h3>Loading Product Details...</h3>
      </div>
    );
  }

  const p = productData || {
    name: "Aura Studio Pro Headphones",
    subtitle: "High-Fidelity Wireless Studio Monitors",
    category: "Tech",
    price: 299,
    desc: "Designed by Javed Khan (@javed_khan_7786). Active Noise Cancelling headphones crafted with brushed aluminum and custom titanium drivers.",
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    instagramLink: "https://www.instagram.com/javed_khan_7786/"
  };

  const imageSrc = p.imageUrl || p.img || "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80";
  const descText = p.description || p.desc || "Full project details and specifications.";

  return (
    <div className="container-fluid mt-4 pt-5 mb-5" style={{ minHeight: '75vh' }}>
      <div className="container">
        <div className="row justify-content-center align-items-center mb-3">
          <div className="col-lg-12 text-center">
            <h1 className="display-4 text-capitalize text-warning font-weight-bold">{p.name}</h1>
            {p.subtitle && <p className="lead text-secondary">{p.subtitle}</p>}
          </div>
        </div>

        <div className="row text-center align-items-center justify-content-center">
          <div className="col-lg-8 col-sm-12">
            <div className="card bg-dark text-light border-warning shadow-lg p-3">
              <img
                src={imageSrc}
                className="img-thumbnail bg-dark border-secondary"
                style={{ width: "100%", maxHeight: "420px", objectFit: "cover" }}
                alt={p.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80';
                }}
              />
              <div className="card-body">
                {p.price && (
                  <div className="h3 text-warning font-weight-bold mb-3">${p.price}</div>
                )}
                <p className="text-light lead pt-1">{descText}</p>

                {/* Live Preview & Instagram Links */}
                <div className="d-flex justify-content-center gap-3 my-4 flex-wrap">
                  <a
                    href="https://www.instagram.com/javed_khan_7786/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-danger font-weight-bold px-4 py-2 mx-2"
                  >
                    <i className="fab fa-instagram mr-2"></i> Live Preview on Instagram (@javed_khan_7786)
                  </a>

                  <a
                    href={imageSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-warning font-weight-bold text-dark px-4 py-2 mx-2"
                  >
                    <i className="fas fa-external-link-alt mr-2"></i> View Full Image
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-center mt-4">
          <Link to="/Project">
            <button className="btn btn-warning font-weight-bold text-dark px-4 py-2" type="button">
              <i className="fas fa-arrow-left mr-2"></i> Back to Projects
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProjDetails;
