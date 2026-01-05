import React, { useState, useEffect } from 'react';
import './HeroSection.css';

const images = [
  "https://images.unsplash.com/photo-1536782376847-5c9d14d97cc0?fm=jpg&q=60&w=3000",
  "https://images.unsplash.com/photo-1526779259212-939e64788e3c?fm=jpg&q=60&w=3000",
  "https://plus.unsplash.com/premium_photo-1681422570054-9ae5b8b03e46?fm=jpg&q=60&w=3000",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgPyDMyDP4M__9F8su4hei0WeLlfF16cGmgg&s"
];

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const scrollToReviews = () => {
    const section = document.getElementById('reviews-section');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="hero-container">
      {images.map((img, index) => (
        <div
          key={index}
          className={`hero-bg ${index === currentImage ? 'active' : ''}`}
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${img})` }}
        />
      ))}
      
      <div className="hero-content">
        <h1 className="hero-title">Ram's Audio Visual Services</h1>
        <p className="hero-subtitle">Rapidly Growing Audio-Video Solutions Provider for Corporate and Social Events Across India</p>
        <p className="hero-tagline">RAMS PROJECTOR RENTALS WITH SCREEN LAPTOP SOUND SPEAKERS</p>
        
        <div className="hero-btns">
          <a href="tel:+919700033342" className="btn btn-primary">Contact Us</a>
          <button onClick={scrollToReviews} className="btn btn-outline">Enquiry</button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;