import React from 'react';
import { motion } from 'framer-motion';

export default function Admin({ onLogout }) {
  const users = [
    { id: 1, username: 'johndoe', role: 'user', access: 'Granted', models: 'Audio, Face' },
    { id: 2, username: 'janedoe', role: 'user', access: 'Granted', models: 'Audio' },
    { id: 3, username: 'mike99', role: 'user', access: 'Revoked', models: 'None' },
  ];

  return (
    <div className="landing-container" style={{ padding: '40px' }}>
      <motion.nav className="navbar">
        <div className="logo-area">🐾 Admin Panel</div>
        <div className="nav-links">
          <button onClick={onLogout} className="btn-primary-small">Logout</button>
        </div>
      </motion.nav>

      <div style={{ width: '100%', maxWidth: '1000px', marginTop: '60px' }}>
        <h2 style={{ textAlign: 'left', marginBottom: '40px' }}>User Model Access</h2>
        
        <div style={{ background: '#fff', border: '4px solid var(--skin-tone)', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-main)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'var(--skin-tone)' }}>
                <th style={{ padding: '20px', color: 'var(--primary-orange)' }}>User ID</th>
                <th style={{ padding: '20px', color: 'var(--primary-orange)' }}>Username</th>
                <th style={{ padding: '20px', color: 'var(--primary-orange)' }}>Access Status</th>
                <th style={{ padding: '20px', color: 'var(--primary-orange)' }}>Model Access</th>
                <th style={{ padding: '20px', color: 'var(--primary-orange)' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '20px', fontWeight: 'bold' }}>#{user.id}</td>
                  <td style={{ padding: '20px' }}>{user.username}</td>
                  <td style={{ padding: '20px' }}>
                    <span style={{ 
                      padding: '8px 16px', 
                      borderRadius: '20px', 
                      background: user.access === 'Granted' ? 'var(--secondary-green)' : 'var(--accent-red)',
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: '0.9rem'
                    }}>
                      {user.access}
                    </span>
                  </td>
                  <td style={{ padding: '20px' }}>{user.models}</td>
                  <td style={{ padding: '20px' }}>
                    <button style={{ 
                      padding: '8px 16px', 
                      background: 'none', 
                      border: '2px solid var(--primary-orange)', 
                      color: 'var(--primary-orange)',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: 'bold'
                    }}>
                      Edit Access
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
