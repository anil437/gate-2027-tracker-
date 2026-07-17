import React from 'react';

const VirtualCalculator = () => {
  const openCalculator = () => {
    // Opens the actual official TCS iON GATE Scientific Calculator in a dedicated popup window
    window.open(
      'https://www.tcsion.com/OnlineAssessment/ScientificCalculator/Calculator.html',
      'GATE Official Virtual Calculator',
      'width=820,height=620,status=no,toolbar=no,menubar=no,location=no,scrollbars=yes'
    );
  };

  return (
    <div style={{ 
      width: '100%', 
      maxWidth: '320px', 
      margin: '0 auto',
      background: '#1e293b',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid #3b82f6',
      padding: '1.5rem',
      textAlign: 'center',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🧮</div>
      
      <h3 style={{ color: '#f8fafc', fontSize: '1.1rem', margin: '0 0 0.5rem 0', fontWeight: '600' }}>
        Official GATE Calculator
      </h3>
      
      <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '0 0 1.25rem 0', lineHeight: '1.4' }}>
        Practice directly with the verified TCS iON exam engine containing all scientific functions.
      </p>

      {/* Official Link Launch Button */}
      <button 
        onClick={openCalculator}
        style={{ 
          width: '100%',
          background: '#2563eb', 
          color: 'white', 
          padding: '0.75rem 1rem', 
          fontWeight: 'bold', 
          fontSize: '0.9rem',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          transition: 'background 0.2s',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px'
        }}
        onMouseOver={(e) => e.target.style.background = '#1d4ed8'}
        onMouseOut={(e) => e.target.style.background = '#2563eb'}
      >
        <span>Launch Official Layout</span>
        <span>↗</span>
      </button>

      <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: '#64748b' }}>
        Verified TCS iON Platform Target
      </div>
    </div>
  );
};

export default VirtualCalculator;