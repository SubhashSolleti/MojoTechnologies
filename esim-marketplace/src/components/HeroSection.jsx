import React from 'react';
import bgShape from '../assets/Subtract.svg';
import personImg from '../assets/Person.svg';
import cardData from '../assets/image 39.svg';
import cardPricing from '../assets/image 63.svg';
import cardGb from '../assets/image 74.svg';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title animate-slideUp">
            Stay Connected<br/>Anywhere You Travel
          </h1>
          
          <div className="hero-bullets animate-slideUp-delay-1">
            <div className="bullet-item">
              <span className="bullet-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5Z" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3 9H21" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <p>Affordable mobile data for international travel.</p>
            </div>
            <div className="bullet-item">
              <span className="bullet-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.86" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M22 4L12 14.01L9 11.01" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <p>Instant activation in 150+ countries.</p>
            </div>
          </div>

          <div className="hero-search-area animate-slideUp-delay-2">
            <h3 className="search-label">Where do you need mobile data?</h3>
            <div className="search-box">
              <div className="search-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 21L16.65 16.65" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <input type="text" placeholder="Search destination" className="main-search-input" />
            </div>
            
            <div className="flags-row">
              <span className="flag-item">🇺🇸</span>
              <span className="flag-item">🇯🇵</span>
              <span className="flag-item">🇪🇸</span>
              <span className="flag-item">🇫🇷</span>
              <span className="flag-item">🇦🇪</span>
              <span className="flag-item">🇹🇭</span>
              <span className="flag-item">🇮🇹</span>
            </div>
          </div>

          <button className="primary-btn animate-slideUp-delay-3">
            <span>Explore All Destinations</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="btn-arrow">
              <path d="M5 12H19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 5L19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Right Image/Assets */}
        <div className="hero-assets animate-fadeIn-slow">
          <div className="image-wrapper">
            <img src={bgShape} alt="Background pattern" className="background-shape animate-slideUp" />
            
            <img src={personImg} alt="Woman using phone" className="main-person-img" />
            
            {/* Floating UI Cards */}
            <div className="floating-card card-japan-data">
                <img src={cardData} alt="Japan Data Card" />
            </div>
            <div className="floating-card card-japan-pricing">
                <img src={cardPricing} alt="Data Pricing Card" />
            </div>
            <div className="floating-card card-gb">
                <img src={cardGb} alt="GB Card" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
