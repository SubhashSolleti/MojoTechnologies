import React from 'react';
import './Loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader-content">
        <img src="/src/assets/logo.svg" alt="Mojo Logo" className="loading-logo" />
      </div>
    </div>
  );
};

export default Loader;
