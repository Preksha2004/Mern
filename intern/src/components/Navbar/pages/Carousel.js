import React from 'react';
import './css/Carousel.css';

export default function Carousel() {
  return (
    <div>
      <h2 className="carousel-heading">How can we help grow your business?</h2>

      <div className="carousel-container">
        <div className="carousel">
          <div className="carousel-item">
            <img src="/images/deal.png" alt="Image 1" />
            <p>Build Your Future</p>
          </div>
          <div className="carousel-item">
            <img src="/images/scale.png" alt="Image 2" />
            <p>Scale Your Business</p>
          </div>
          <div className="carousel-item">
            <img src="/images/close.png" alt="Image 3" />
            <p>Close Deals Faster</p>
          </div>
          <div className="carousel-item">
            <img src="/images/sell.png" alt="Image 4" />
            <p>Sell with Confidence</p>
          </div>
          <div className="carousel-item">
            <img src="/images/build.png" alt="Image 5" />
            <p>Build Your Future</p>
          </div>
          <div className="carousel-item">
            <img src="/images/scale.png" alt="Image 6" />
            <p>Scale Your Business</p>
          </div>
        </div>
      </div>
    </div>
  );
}
