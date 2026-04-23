import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Auth({ onLogin, onNavigateToMain }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (isLogin) {
      try {
        const res = await fetch('http://localhost:5001/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (res.ok) {
          onLogin(data.role);
        } else {
          setError(data.error);
        }
      } catch (err) {
        setError('Failed to connect to server');
      }
    } else {
      try {
        const res = await fetch('http://localhost:5001/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        if (res.ok) {
          setIsLogin(true);
          setError('Registration successful. Please login.');
        }
      } catch (err) {
        setError('Registration failed');
      }
    }
  };

  return (
    <div className="landing-container">
      <motion.div 
        className="auth-container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ padding: '60px 40px', background: '#fff', border: '4px solid var(--skin-tone)', borderRadius: '24px', marginTop: '100px', width: '100%', maxWidth: '400px', boxShadow: 'var(--shadow-main)' }}
      >
        <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p style={{ color: 'var(--text-sub)', marginBottom: '30px' }}>
          {isLogin ? 'Login to access the AI models.' : 'Register for access.'}
        </p>
        
        {error && <div style={{ color: 'var(--accent-red)', marginBottom: '15px', fontWeight: '600' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <input 
            type="text" 
            placeholder="Username" 
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{ padding: '15px', borderRadius: '12px', border: '2px solid var(--border-color)', fontSize: '1rem' }}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ padding: '15px', borderRadius: '12px', border: '2px solid var(--border-color)', fontSize: '1rem' }}
          />
          <button type="submit" className="btn-primary-large" style={{ marginTop: '10px' }}>
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <p style={{ marginTop: '30px', textAlign: 'center' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span 
            onClick={() => setIsLogin(!isLogin)} 
            style={{ color: 'var(--primary-orange)', cursor: 'pointer', fontWeight: 'bold' }}
          >
            {isLogin ? 'Register' : 'Login'}
          </span>
        </p>
      </motion.div>
    </div>
  );
}
