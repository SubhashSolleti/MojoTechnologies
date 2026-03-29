import React, { useMemo } from 'react';
import logoImg from '../assets/logo.svg';
import './Loader.css';

const Loader = () => {
  // 5 rows, 10 columns grid for the reveal
  const rows = 5;
  const cols = 10;
  const blocks = Array.from({ length: rows * cols });

  // Generate random delays for a chaotic/digital grid reveal
  const delays = useMemo(() => {
    return blocks.map(() => Math.random() * 0.8);
  }, [blocks.length]);

  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="logo-wrapper">
          <img src={logoImg} alt="Mojo Logo" className="loading-logo" />
          
          <div className="reveal-grid">
            {blocks.map((_, i) => (
              <div 
                key={i} 
                className="grid-block"
                style={{ animationDelay: `${delays[i]}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;
