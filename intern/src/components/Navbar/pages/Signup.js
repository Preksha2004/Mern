import React from 'react'
import './css/Signup.css'
export default function Signup() {
  return (
    <div className="signup-container">
    <h2 align="center">Signup</h2>
    <form>
    <div class="input-group">
            <input type="text" placeholder="First name" required/>
            <input type="text" placeholder="Last name" required/>
    </div>
        <div class="input-group">
            <input type="email" placeholder="Email" required/>
            <select required>
                <option value="">Job Title</option>
                <option value="developer">Developer</option>
                <option value="designer">Designer</option>
                <option value="manager">Manager</option>
            </select>
        </div>
        <div class="input-group">
            <input type="text" placeholder="Company" required/>
            <select required>
                <option value="">Employees</option>
                <option value="1-10">1-10</option>
                <option value="11-50">11-50</option>
                <option value="51-200">51-200</option>
            </select>
        </div>
        <div class="input-group">
            <input type="tel" placeholder="Phone" required/>
            <select required>
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
            </select>
        </div>
        <div class="checkbox-group">
            <input type="checkbox" id="agree" required/>
            <label for="agree">I agree to the <a href="#">Main Services Agreement</a>.</label>
        </div>
        <button type="submit">START MY FREE TRAIL</button>
    </form>
    <p className="login-link">Already have an account? <a href="/login">Login</a></p>
</div>
  )
}
