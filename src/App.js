import logo from './logo.svg';
import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/home';
import Cart from './components/cart';


function App() {
  return (
    <>
    <Router>
      <nav className='navbar'>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path = '/cart' element={<Cart/>}/>
      </Routes>
    </Router>
    </>
  );
}

export default App;
