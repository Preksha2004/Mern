import React, {useEffect,useState} from 'react';
import './css/Card.css';
import { useNavigate } from 'react-router-dom';

export default function Card() {
  const[cards,setCards]=useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5555/cards')  
      .then(response => response.json())  
      .then(data => setCards(data.data)) 
      .catch(error => console.error('Error fetching cards:', error));
  }, []);
  return (
    <div>
      <h2 className="card-heading">Learn what Salesforce products can do for you.</h2>
      <div className="card-container">
        {cards.map((card, index) => (
          <div className="card" key={index}>
            <img src={card.imgSrc} alt={card.alt} width="100" />
            <div className="card-content">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <button className="btn" onClick={() => navigate(card.link)}>
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="button-container">
        <button className="view-products-btn">View all our products</button>
      </div>
      <div className="image-container">
        <img src="/images/nature.png" className="nature-image" width="100" alt="Nature" />
      </div>
    </div>
  );
} 