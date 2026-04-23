import UploadAudio from "./UploadAudio";
import ResultCard from "./ResultCard";
import UploadImage from "./UploadImage";
import Auth from "./Auth";
import Admin from "./Admin";
import FoodRecommendations from "./FoodRecommendations";
import { useState } from "react";
import { motion } from "framer-motion";

// Recommended Products Assets
import dogMeatImg from './assets/dog_meat_chunks.png';
import catSalmonImg from './assets/cat_salmon.png';
import wildBitesImg from './assets/wild_savanna_bites.png';

function App() {
  const [currentView, setCurrentView] = useState('auth'); // auth, admin, main
  const [audioResult, setAudioResult] = useState(null);
  const [faceResult, setFaceResult] = useState(null);

  const handleLogin = (role) => {
    if (role === 'admin') {
      setCurrentView('admin');
    } else {
      setCurrentView('main');
    }
  };

  const handleLogout = () => {
    setCurrentView('auth');
    setAudioResult(null);
    setFaceResult(null);
  };

  if (currentView === 'auth') {
    return <Auth onLogin={handleLogin} />;
  }

  if (currentView === 'admin') {
    return <Admin onLogout={handleLogout} />;
  }

  return (
    <div className="landing-container">
      <motion.nav 
        className="navbar"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="logo-area">🐾 Emofauna</div>
        <div className="nav-links">
          <a href="#how">How it Works</a>
          <a href="#products">Recommended Products</a>
          <button onClick={handleLogout} className="btn-primary-small" style={{ background: 'var(--accent-red)' }}>Logout</button>
        </div>
      </motion.nav>

      <motion.div 
        className="hero-section"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="hero-title">
          Decode the Voice & Face of Nature
        </h1>
        <p className="hero-subtitle">
          Using advanced multimodal AI, upload a sound or an image to identify the species and approximate their state.
        </p>
        <a href="#analyze" className="btn-primary-large">Get Started</a>
      </motion.div>

      <div id="how" className="info-section">
        <motion.h2 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        >
          How It Works
        </motion.h2>
        <div className="steps-container">
          {[
            { step: '1', title: 'Upload Audio/Image', desc: 'Securely upload a media file.' },
            { step: '2', title: 'AI Analysis', desc: 'Our heuristic engine evaluates properties.' },
            { step: '3', title: 'Get Insights', desc: 'View predicted category, emotion and face bounding box.' },
            { step: '4', title: 'Smart Recommendations', desc: 'Discover premium tailored food products.' },
          ].map((item, i) => (
            <motion.div 
              key={i} className="step-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="step-circle">{item.step}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div id="analyze" className="app-container split-section" style={{ maxWidth: '1000px' }}>
        <h2>Analyze Media Now</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', width: '100%' }}>
          <motion.div 
            className="upload-wrapper"
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 style={{ fontSize: '1.8rem', marginBottom: '20px', color: 'var(--text-main)' }}>🎵 Audio Analysis</h3>
            <UploadAudio setResult={setAudioResult} />
            {audioResult && <ResultCard data={audioResult} />}
          </motion.div>

          <motion.div 
            className="upload-wrapper"
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 style={{ fontSize: '1.8rem', marginBottom: '20px', color: 'var(--text-main)' }}>📷 Face Detection</h3>
            <UploadImage setFaceResult={setFaceResult} />
            {faceResult && (
              <div className="result-card" style={{ marginTop: '20px', padding: '30px' }}>
                <h4 style={{ fontSize: '1.5rem', color: 'var(--primary-orange)', marginBottom: '10px' }}>
                  {faceResult.animal ? `Detected Animal: ${faceResult.animal}` : (faceResult.detection || 'Analysis Complete')}
                </h4>
                
                {faceResult.raw_label && (
                  <p style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '10px' }}>
                    Prediction Detail: <span style={{ color: 'var(--secondary-green)', textTransform: 'capitalize' }}>{faceResult.raw_label}</span>
                  </p>
                )}

                {faceResult.confidence && (
                  <p style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '10px' }}>
                    Confidence: <span style={{ color: 'var(--secondary-green)' }}>{faceResult.confidence}</span>
                  </p>
                )}
                
                {faceResult.bounding_box && faceResult.bounding_box.length >= 4 && (
                  <div style={{ background: 'var(--skin-tone)', padding: '15px', borderRadius: '12px', width: '100%' }}>
                    <p style={{ fontWeight: 'bold', marginBottom: '5px' }}>Bounding Box Coordinates:</p>
                    <p style={{ color: 'var(--text-sub)' }}>[x: {faceResult.bounding_box[0]}, y: {faceResult.bounding_box[1]}, w: {faceResult.bounding_box[2]}, h: {faceResult.bounding_box[3]}]</p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
        
      </div>

      {/* Dynamic Recommendation showing products specifically for the uploaded media */}
      {(audioResult && audioResult.animal) && (
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '0 24px' }}>
          <FoodRecommendations animal={audioResult.animal} />
        </div>
      )}
      
      {/* Recommended Products Section */}
      <div id="products" className="info-section">
        <motion.h2 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        >
          Recommended Products For Animals
        </motion.h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-sub)', marginBottom: '50px', textAlign: 'center', marginTop: '-40px' }}>
          Discover our curated selection of premium nutrition and products tailored specifically to different animal types.
        </p>
        <div className="food-grid">
          {[
            { id: 1, name: "Premium Fresh Meat Chunks", animal: "For Dogs", price: "$45.99", img: dogMeatImg, link: "https://www.amazon.com/s?k=premium+organic+dog+food" },
            { id: 2, name: "Wild Salmon Delight", animal: "For Cats", price: "$35.00", img: catSalmonImg, link: "https://www.amazon.com/s?k=salmon+cat+food" },
            { id: 3, name: "Wild Savanna Bites", animal: "For Wild Animals", price: "$55.50", img: wildBitesImg, link: "https://www.amazon.com/s?k=wild+animal+feed" },
          ].map((product, i) => (
            <motion.div 
              className="food-card" 
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(255, 122, 69, 0.2)" }}
              style={{ textAlign: 'left' }}
            >
              <div className="food-image-wrapper">
                <img src={product.img} alt={product.name} className="food-image" />
              </div>
              <div className="food-details">
                <span style={{ color: 'var(--secondary-green)', fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{product.animal}</span>
                <h4 style={{ marginTop: '8px', fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '12px' }}>{product.name}</h4>
                <span className="food-price">{product.price}</span>
                <a href={product.link} target="_blank" rel="noopener noreferrer" className="buy-btn" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>
                  View Recommendation
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <footer className="footer">
        <p>&copy; 2026 Animal Emotion Analyzer. Professional Grade Multimodal AI.</p>
      </footer>
    </div>
  );
}

export default App;