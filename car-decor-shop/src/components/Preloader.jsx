import { useEffect, useState } from 'react'
import { Car } from 'lucide-react'

const Preloader = () => {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => setLoading(false), 500)
          return 100
        }
        return prev + 2
      })
    }, 30)

    return () => clearInterval(timer)
  }, [])

  if (!loading) return null

  return (
    <div className="preloader">
      <div className="preloader-content">
        <div className="logo-animation">
          <Car size={48} className="car-icon" />
          <div className="logo-text">
            <h1>THE DECARATE</h1>
            <span className="subtitle">Premium Decor</span>
          </div>
        </div>
        
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          <span className="progress-text">{progress}%</span>
        </div>
        
        <p className="loading-text">Loading premium experience...</p>
      </div>

      <style jsx>{`
        .preloader {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          transition: opacity 0.5s ease;
        }

        .preloader.fade-out {
          opacity: 0;
          pointer-events: none;
        }

        .preloader-content {
          text-align: center;
          max-width: 400px;
          width: 100%;
          padding: 40px;
        }

        .logo-animation {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          margin-bottom: 40px;
        }

        .car-icon {
          color: var(--primary);
          animation: float 2s ease-in-out infinite;
        }

        .logo-text h1 {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--text-primary);
          margin: 0;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .subtitle {
          display: block;
          font-size: 0.9rem;
          color: var(--primary);
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-top: 5px;
        }

        .progress-container {
          position: relative;
          height: 6px;
          background: var(--bg-tertiary);
          border-radius: 3px;
          overflow: hidden;
          margin: 30px 0;
        }

        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--primary-light));
          border-radius: 3px;
          transition: width 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .progress-bar::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          width: 100px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
          animation: shimmer 2s infinite;
        }

        .progress-text {
          position: absolute;
          top: -25px;
          right: 0;
          font-size: 12px;
          font-weight: 600;
          color: var(--primary);
        }

        .loading-text {
          color: var(--text-secondary);
          font-size: 14px;
          margin-top: 20px;
          animation: pulse 2s infinite;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }

        @media (max-width: 640px) {
          .logo-text h1 {
            font-size: 2rem;
          }
          
          .preloader-content {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  )
}

export default Preloader