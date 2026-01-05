import React from 'react';
import HeroSection from './HeroSection';
import EquipmentGrid from './EquipmentGrid';
import ReviewCarousel from './ReviewCarousel';
import Gallery from './Gallery';
import ContactUs from './ContactUs';

function App() {
  return (
    <div className="App">
      <HeroSection />
      <div style={{ padding: '20px' }}>
        <h2 style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>Equipment</h2>
        <EquipmentGrid />
        <div id="reviews-section">
          <h2 style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>What Our Customers Say</h2>
          <ReviewCarousel />
        </div>
      </div>
      <Gallery />
      <ContactUs />
    </div>
  );
}

export default App;