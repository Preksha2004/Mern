import React from 'react';
import './css/About.css';

export default function About() {
  return (
    <div className="about-container">
      <h1>We’re Salesforce, the #1 AI CRM.</h1>
      <h4>
        Since we opened our doors in 1999, we’ve had a singular focus — helping our customers 
        improve their customer relationships. We’ve been leaders in AI for over 10 years, 
        fueling productivity for our customers so they can deliver exceptional experiences 
        to their own. It’s no surprise, then, that over 150,000 companies worldwide now trust 
        Salesforce to drive growth.
      </h4>
      <div className="image">
        <img src="/images/about.png" className="about" alt="About Salesforce" />
      </div>
    </div>
  );
}
