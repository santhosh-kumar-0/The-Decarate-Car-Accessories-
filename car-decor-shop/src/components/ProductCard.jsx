import { useState } from 'react'
import { 
  Eye, 
  Heart, 
  Check,
  Clock,
  Shield
} from 'lucide-react'

const ProductCard = ({ product, compact = false }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  return (
    <div 
      className={`product-card ${compact ? 'compact' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image with Badges */}
      <div className="product-image">
        <img 
          src={product.image} 
          alt={product.name}
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="product-badges">
          {product.badge && (
            <span className={`badge ${product.badge.toLowerCase()}`}>
              {product.badge}
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className={`quick-actions ${isHovered ? 'visible' : ''}`}>
          <button className="action-btn quick-view">
            <Eye size={18} />
            <span>Quick View</span>
          </button>
          <button 
            className={`action-btn favorite ${isLiked ? 'liked' : ''}`}
            onClick={() => setIsLiked(!isLiked)}
          >
            <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
            <span>{isLiked ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="product-info">
        <div className="product-meta">
          <span className="product-category">{product.category}</span>
        </div>
        
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-features">
          {product.features.slice(0, 2).map((feature, index) => (
            <div key={index} className="feature">
              <Check size={12} />
              <span>{feature}</span>
            </div>
          ))}
        </div>
        
        {/* Additional Info */}
        <div className="product-extras">
          <div className="extra">
            <Clock size={14} />
            <span>2-3 day install</span>
          </div>
          <div className="extra">
            <Shield size={14} />
            <span>{product.specifications?.warranty || '1 Year'} Warranty</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .product-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 1px solid var(--border-light);
          transition: all 0.3s ease;
          height: 100%;
        }

        .product-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          border-color: var(--primary);
        }

        .product-image {
          position: relative;
          height: 250px;
          overflow: hidden;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .product-card:hover .product-image img {
          transform: scale(1.05);
        }

        .product-badges {
          position: absolute;
          top: 15px;
          left: 15px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          z-index: 2;
        }

        .badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
          color: white;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .badge.premium {
          background: linear-gradient(135deg, #f59e0b, #d97706);
        }

        .badge.new {
          background: linear-gradient(135deg, #10b981, #059669);
        }

        .badge.sale {
          background: linear-gradient(135deg, #ef4444, #dc2626);
        }

        .badge.performance {
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
        }

        .quick-actions {
          position: absolute;
          top: 15px;
          right: 15px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          opacity: 0;
          transform: translateX(10px);
          transition: all 0.3s ease;
        }

        .quick-actions.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 15px;
          background: white;
          border: none;
          border-radius: 25px;
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          white-space: nowrap;
        }

        .action-btn:hover {
          background: var(--primary);
          color: white;
          transform: translateX(-5px);
        }

        .action-btn.favorite.liked {
          color: #ef4444;
        }

        .product-info {
          padding: 25px;
        }

        .product-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .product-category {
          font-size: 12px;
          color: var(--primary);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 4px 10px;
          background: #dbeafe;
          border-radius: 12px;
        }

        .product-name {
          font-size: 18px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0 0 10px 0;
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-description {
          color: var(--text-secondary);
          font-size: 14px;
          line-height: 1.5;
          margin-bottom: 15px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-features {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: var(--text-secondary);
        }

        .feature svg {
          color: #10b981;
          flex-shrink: 0;
        }

        .product-extras {
          display: flex;
          gap: 20px;
          padding-top: 15px;
          border-top: 1px solid var(--border-light);
        }

        .extra {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--text-light);
        }

        .extra svg {
          color: var(--primary);
        }

        /* Compact Mode Styles */
        .product-card.compact {
          .product-image {
            height: 200px;
          }
          
          .product-info {
            padding: 20px;
          }
          
          .product-name {
            font-size: 16px;
            margin-bottom: 8px;
          }
          
          .product-description {
            font-size: 13px;
            margin-bottom: 12px;
          }
          
          .product-features {
            margin-bottom: 15px;
          }
          
          .feature {
            font-size: 12px;
          }
          
          .product-extras {
            padding-top: 12px;
          }
          
          .extra {
            font-size: 11px;
          }
          
          .quick-actions {
            flex-direction: row;
            gap: 5px;
          }
          
          .action-btn {
            padding: 8px 12px;
          }
          
          .action-btn span {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .product-card:not(.compact) {
            .quick-actions {
              flex-direction: row;
              gap: 5px;
            }
            
            .action-btn {
              padding: 8px 12px;
            }
            
            .action-btn span {
              display: none;
            }
          }
        }
      `}</style>
    </div>
  )
}

export default ProductCard