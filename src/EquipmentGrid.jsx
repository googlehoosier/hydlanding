import React from 'react';
import './EquipmentGrid.css';
import { equipment } from './equipData';

const EquipmentCard = ({ item }) => {
  const renderStars = (rating) => {
    return [1, 2, 3, 4, 5].map((star) => {
      const fill = Math.max(0, Math.min(100, (rating - (star - 1)) * 100));
      return (
        <span key={star} className="star-wrapper">
          <span className="star-base">★</span>
          <span className="star-fill" style={{ width: `${fill}%` }}>★</span>
        </span>
      );
    });
  };

  return (
    <div className="equip-card">
      <div className="image-part">
        <span className="badge-box">{item.badge}</span>
        <img src={item.image} alt={item.name} />
      </div>
      <div className="desc-part">
        <h3 className="equip-name">{item.name}</h3>
        <p className="equip-model">{item.model}</p>
        <div className="rent-info">Rent for <strong>1 day</strong></div>
        <div className="price">₹{item.price}</div>
        <div className="extra-info pink-text">
          <span className="icon">🎟️</span> Additional day at ₹{item.extraPrice} only
        </div>
        <div className="booking-info green-text">
          <span className="arrow">↗</span> {item.bookedCount} booked this month
        </div>
        <div className="rating-row">
          {renderStars(item.rating)}
          <span className="rating-num">({item.rating})</span>
        </div>
      </div>
    </div>
  );
};

export default function EquipmentGrid() {
  return (
    <div className="equip-grid-container">
      {equipment.map(item => <EquipmentCard key={item.id} item={item} />)}
    </div>
  );
}