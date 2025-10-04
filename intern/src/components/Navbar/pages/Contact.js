import React from 'react'; 
import './css/Contact.css';

const Contact = () => {
  return (
    <div>
      <p className="intro-text">How would you like to contact Salesforce?</p>

      <div className="contact-container">
        <h2>Give us a call.</h2>
        <p className="phone">
          <a href="tel:18004207332">1800-420-7332</a>
        </p>

        <ul className="contact-links">
          <li><a href="#">Get billing and tech support</a></li>
          <li><a href="#">Find your local office</a></li>
          <li><a href="#">Manage billing, licenses, and renewals in Your Account</a></li>
        </ul>

        <div className="email-section">
          <p><strong>Email us at:</strong></p>
          <p>Sales: <a href="mailto:IN_Sales@salesforce.com">IN_Sales@salesforce.com</a></p>
          <p>HR: <a href="mailto:essupportapac@salesforce.com">essupportapac@salesforce.com</a></p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
