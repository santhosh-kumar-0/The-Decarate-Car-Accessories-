import { Star, Quote } from 'lucide-react'

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="testimonial-card">
      <div className="testimonial-header">
        <div className="customer-info">
          <img 
            src={testimonial.avatar} 
            alt={testimonial.name}
            className="customer-avatar"
            loading="lazy"
          />
          <div>
            <h4 className="customer-name">{testimonial.name}</h4>
            <p className="customer-car">{testimonial.car}</p>
          </div>
        </div>
        <Quote size={24} className="quote-icon" />
      </div>
      
      <div className="rating">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={18} 
            fill={i < testimonial.rating ? '#fbbf24' : '#e2e8f0'} 
            color={i < testimonial.rating ? '#fbbf24' : '#e2e8f0'}
          />
        ))}
      </div>
      
      <p className="testimonial-text">{testimonial.comment}</p>
      
      <div className="service-info">
        <span className="service-tag">{testimonial.service}</span>
        <span className="date">{testimonial.date}</span>
      </div>

      <style jsx>{`
        .testimonial-card {
          background: white;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          border: 1px solid var(--border-light);
          transition: all 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .testimonial-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
          border-color: var(--primary);
        }

        .testimonial-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .customer-info {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .customer-avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid var(--bg-tertiary);
        }

        .customer-name {
          font-size: 18px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0 0 5px 0;
        }

        .customer-car {
          font-size: 14px;
          color: var(--text-secondary);
          margin: 0;
        }

        .quote-icon {
          color: var(--primary);
          opacity: 0.2;
        }

        .rating {
          display: flex;
          gap: 4px;
          margin-bottom: 20px;
        }

        .testimonial-text {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 25px;
          flex-grow: 1;
          font-style: italic;
          position: relative;
        }

        .testimonial-text::before {
          content: '"';
          font-size: 40px;
          color: var(--primary);
          opacity: 0.2;
          position: absolute;
          top: -20px;
          left: -10px;
          font-family: serif;
        }

        .service-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
          border-top: 1px solid var(--border-light);
        }

        .service-tag {
          background: var(--gradient-primary);
          color: white;
          padding: 6px 15px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        .date {
          font-size: 14px;
          color: var(--text-light);
        }

        @media (max-width: 768px) {
          .testimonial-card {
            padding: 25px;
          }

          .customer-info {
            flex-direction: column;
            text-align: center;
            gap: 10px;
          }

          .customer-avatar {
            width: 50px;
            height: 50px;
          }

          .testimonial-header {
            flex-direction: column;
            gap: 15px;
            align-items: center;
          }

          .quote-icon {
            align-self: center;
          }
        }
      `}</style>
    </div>
  )
}

export default TestimonialCard