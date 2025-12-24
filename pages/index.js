import Head from 'next/head';
import { useState, useEffect } from 'react';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <>
      <Head>
        <title>Meet Emma - Character Profile</title>
        <meta name="description" content="Character profile of Emma, an 18-year-old aspiring artist" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={`container ${isLoaded ? 'loaded' : ''}`}>
        <div className="profile-card">
          <div className="avatar-container">
            <svg viewBox="0 0 200 200" className="avatar">
              {/* Background circle */}
              <circle cx="100" cy="100" r="95" fill="url(#bgGradient)" />
              
              {/* Hair back */}
              <path d="M40 90 Q30 150 50 180 L60 160 Q50 130 55 100 Z" fill="#5D4037" />
              <path d="M160 90 Q170 150 150 180 L140 160 Q150 130 145 100 Z" fill="#5D4037" />
              
              {/* Neck */}
              <path d="M85 150 L85 175 Q100 180 115 175 L115 150 Z" fill="#FFDBAC" />
              
              {/* Face */}
              <ellipse cx="100" cy="110" rx="45" ry="50" fill="#FFDBAC" />
              
              {/* Hair */}
              <path d="M55 80 Q55 45 100 40 Q145 45 145 80 Q145 70 130 65 Q115 60 100 62 Q85 60 70 65 Q55 70 55 80" fill="#5D4037" />
              <path d="M55 80 Q50 100 52 120 Q48 90 55 80" fill="#5D4037" />
              <path d="M145 80 Q150 100 148 120 Q152 90 145 80" fill="#5D4037" />
              
              {/* Bangs */}
              <path d="M65 75 Q75 85 85 78 Q90 70 82 68 Q70 65 65 75" fill="#5D4037" />
              <path d="M85 72 Q95 82 105 75 Q108 68 98 66 Q88 65 85 72" fill="#5D4037" />
              <path d="M105 72 Q115 82 125 75 Q128 68 118 66 Q108 65 105 72" fill="#5D4037" />
              
              {/* Eyebrows */}
              <path d="M72 95 Q82 90 92 95" stroke="#3E2723" strokeWidth="2" fill="none" />
              <path d="M108 95 Q118 90 128 95" stroke="#3E2723" strokeWidth="2" fill="none" />
              
              {/* Eyes */}
              <ellipse cx="82" cy="105" rx="10" ry="8" fill="white" />
              <ellipse cx="118" cy="105" rx="10" ry="8" fill="white" />
              <circle cx="82" cy="106" r="5" fill="#4A90A4" />
              <circle cx="118" cy="106" r="5" fill="#4A90A4" />
              <circle cx="82" cy="106" r="2.5" fill="#1A1A1A" />
              <circle cx="118" cy="106" r="2.5" fill="#1A1A1A" />
              <circle cx="80" cy="104" r="1.5" fill="white" />
              <circle cx="116" cy="104" r="1.5" fill="white" />
              
              {/* Eyelashes */}
              <path d="M72 103 Q70 100 68 98" stroke="#3E2723" strokeWidth="1" fill="none" />
              <path d="M92 103 Q94 100 96 98" stroke="#3E2723" strokeWidth="1" fill="none" />
              <path d="M108 103 Q106 100 104 98" stroke="#3E2723" strokeWidth="1" fill="none" />
              <path d="M128 103 Q130 100 132 98" stroke="#3E2723" strokeWidth="1" fill="none" />
              
              {/* Nose */}
              <path d="M100 110 Q102 118 100 125 Q98 123 96 125 Q100 128 104 125 Q102 123 100 125" stroke="#E0B090" strokeWidth="1.5" fill="none" />
              
              {/* Mouth */}
              <path d="M88 138 Q100 148 112 138" stroke="#E57373" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M92 136 Q100 140 108 136" fill="#E57373" />
              
              {/* Blush */}
              <ellipse cx="70" cy="120" rx="8" ry="5" fill="#FFCDD2" opacity="0.5" />
              <ellipse cx="130" cy="120" rx="8" ry="5" fill="#FFCDD2" opacity="0.5" />
              
              {/* Shirt collar */}
              <path d="M70 175 Q85 165 100 175 Q115 165 130 175 L140 200 L60 200 Z" fill="#7E57C2" />
              
              {/* Gradient definitions */}
              <defs>
                <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E8F5E9" />
                  <stop offset="100%" stopColor="#B2DFDB" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          
          <div className="info-section">
            <h1 className="name">Emma Chen</h1>
            <p className="age-badge">18 years old</p>
            
            <div className="details">
              <div className="detail-item">
                <span className="label">🎨 Passion</span>
                <span className="value">Digital Art & Illustration</span>
              </div>
              <div className="detail-item">
                <span className="label">🎓 Status</span>
                <span className="value">Art College Freshman</span>
              </div>
              <div className="detail-item">
                <span className="label">📍 Location</span>
                <span className="value">San Francisco, CA</span>
              </div>
              <div className="detail-item">
                <span className="label">⭐ Dream</span>
                <span className="value">Concept Artist at Pixar</span>
              </div>
            </div>
            
            <div className="bio">
              <h2>About Emma</h2>
              <p>
                Emma is a creative and ambitious young artist who just started her journey 
                at the California College of the Arts. With her tablet always by her side, 
                she spends her free time creating colorful illustrations and character designs. 
                She dreams of one day bringing animated characters to life for major studios.
              </p>
            </div>
            
            <div className="interests">
              <h3>Interests</h3>
              <div className="tags">
                <span className="tag">🎨 Drawing</span>
                <span className="tag">📚 Manga</span>
                <span className="tag">🎮 Gaming</span>
                <span className="tag">☕ Coffee</span>
                <span className="tag">🎵 Lo-fi Music</span>
                <span className="tag">🐱 Cats</span>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          .container {
            min-height: 100vh;
            padding: 2rem;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.6s ease-out;
          }
          
          .container.loaded {
            opacity: 1;
            transform: translateY(0);
          }

          .profile-card {
            background: white;
            border-radius: 24px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            max-width: 450px;
            width: 100%;
            overflow: hidden;
            animation: float 6s ease-in-out infinite;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }

          .avatar-container {
            background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
            padding: 2rem;
            display: flex;
            justify-content: center;
          }

          .avatar {
            width: 180px;
            height: 180px;
            filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
          }

          .info-section {
            padding: 1.5rem 2rem 2rem;
          }

          .name {
            font-size: 2rem;
            font-weight: 700;
            color: #2d3748;
            margin: 0 0 0.5rem 0;
            text-align: center;
          }

          .age-badge {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 0.4rem 1rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 600;
            display: inline-block;
            margin: 0 auto 1.5rem;
            display: block;
            width: fit-content;
            text-align: center;
          }

          .details {
            display: grid;
            gap: 0.8rem;
            margin-bottom: 1.5rem;
          }

          .detail-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.6rem;
            background: #f7fafc;
            border-radius: 10px;
          }

          .label {
            font-weight: 600;
            color: #4a5568;
            font-size: 0.9rem;
          }

          .value {
            color: #718096;
            font-size: 0.9rem;
          }

          .bio {
            margin-bottom: 1.5rem;
          }

          .bio h2 {
            font-size: 1.1rem;
            color: #2d3748;
            margin: 0 0 0.5rem 0;
          }

          .bio p {
            color: #718096;
            font-size: 0.95rem;
            line-height: 1.6;
            margin: 0;
          }

          .interests h3 {
            font-size: 1.1rem;
            color: #2d3748;
            margin: 0 0 0.8rem 0;
          }

          .tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
          }

          .tag {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            padding: 0.4rem 0.8rem;
            border-radius: 15px;
            font-size: 0.85rem;
            font-weight: 500;
            transition: transform 0.2s ease;
          }

          .tag:hover {
            transform: scale(1.05);
          }

          @media (max-width: 480px) {
            .container {
              padding: 1rem;
            }
            
            .name {
              font-size: 1.6rem;
            }
            
            .info-section {
              padding: 1rem 1.5rem 1.5rem;
            }
          }
        `}</style>

        <style jsx global>{`
          * {
            box-sizing: border-box;
          }
          
          html, body {
            margin: 0;
            padding: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
          }
        `}</style>
      </main>
    </>
  );
}
