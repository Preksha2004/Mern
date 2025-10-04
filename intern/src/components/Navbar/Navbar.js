import React, { useState } from 'react'
import './Navbar.css'
import {Link} from 'react-router-dom'

export default function Navbar({isAdmin}) {
    const[isMenuOpen,setIsMenuOpen]=useState(false);
    const toggleMenu=()=>{
        setIsMenuOpen(!isMenuOpen)
    }
  return (
    <nav className="navbar">
        <div className='navbar-logo'>website</div>
        <div className='menu' onClick={toggleMenu}>
            <div className='menu-icon'></div>
            <div className='menu-icon'></div>
            <div className='menu-icon'></div>
        </div>
        <ul className={isMenuOpen ? 'navbar-links active':'navbar-links'}>
        <li> <Link to='/' onClick={toggleMenu}>Home</Link> </li>
        <li> <Link to='/about' onClick={toggleMenu}>About</Link></li>
        <li> <Link to='/contact' onClick={toggleMenu}>Contact</Link></li>
        <li> {isAdmin&& <li> <Link to='/add' onClick={toggleMenu}>Products</Link></li>} </li>
        <li> <Link to='/service' onClick={toggleMenu}>Services</Link></li>
        <div className='drop-down'>
         <li>Login</li>
  <div className='dropdown-content'>
    <Link to='/login' onClick={toggleMenu}>Customer Login</Link>
    <Link to='/adminlogin' onClick={toggleMenu}>Admin Login</Link>
  </div>
</div>
        </ul>
    </nav>
  );
}
