import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './css/Login.css';

export default function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5555/loginRoutes/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });            

            const data = await res.json();
            if (res.ok) {
                alert("Login successful!");
                navigate('/');
            } else {
                setError(data.message);
            }
        } catch (err) {
            setError('Something went wrong.');
        }
    };

    return (
        <div>
            <div className="logo-container">
                <img src="sales.png" alt="Logo" className="logo" />
            </div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username</label>
                <input type="text" id="username" name="username" onChange={handleChange} />
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" onChange={handleChange} />
                <button type="submit">Login</button>
                <div className="remember-me">
                    <input type="checkbox" id="remember" />
                    <label htmlFor="remember">Remember me</label>
                </div>
                <p id="error-message">{error}</p>
                <div className="links">
                    <a href="#">Forgot Your Password?</a>
                </div>
            </form>
            <div className="signup">
                <p>Not a customer?</p>
                <button className="signup-btn" onClick={() => navigate('/signup')}>
                    Try for Free
                </button>
            </div>
        </div>
    );
}
