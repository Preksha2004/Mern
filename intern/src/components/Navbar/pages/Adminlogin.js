import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./css/Adminlogin.css";
const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    const correctUsername = 'salesforce';
    const correctPassword = '1a2b3c';
    if (username === correctUsername && password === correctPassword) {
      localStorage.setItem("isAdmin", "true"); 
      alert('Login successful!');
      navigate('/add'); 
    }
     else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="login-container">
      <h2>Admin Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <label>
          Username:
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"  required
          />
        </label>

        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>
        <button onClick={() => {
  localStorage.removeItem("isAdmin");
  window.location.reload();
}}>
  Logout
</button>

      </form>
    </div>
  );
};

export default AdminLogin;
