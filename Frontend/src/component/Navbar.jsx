import React from 'react'
import './Navbar.css';

const Navbar = () => {
  return (
    <div class="topnav">
        <a class="active" href="#home">Home</a>
        <a href="#">Expense</a>
        <a href="#">Income</a>
        <a href="#">About</a>
    </div>
  )
}

export default Navbar