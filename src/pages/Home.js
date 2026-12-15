import React from 'react';

const Home = () => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 99999,
      backgroundColor: '#000000',
      color: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '24px',
    }}>
      <h1 style={{ fontSize: '4rem', fontWeight: '700', margin: '0 0 8px 0' }}>
        404
      </h1>
      <p style={{ fontSize: '1.1rem', color: '#aaaaaa', margin: 0 }}>
        404 — Page Not Found
      </p>
    </div>
  );
};

export default Home;