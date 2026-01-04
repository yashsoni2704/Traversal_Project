import './App.css';
import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './comp/header';
import Footer from './comp/footer';
import Home from './pagex/home';
import About from './pagex/about';
import Contact from './pagex/contact';
import Services from './pagex/services';
import Register from './pagex/register';
import Login from './pagex/login';
import ForgetPassword from './pagex/forgetpassword';
import Destination from './pagex/destination';

function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route exact path='/' element={<Home />} />
          <Route exact path='/about' element={<About />} />
          <Route exact path='/contact' element={<Contact />} />
          <Route exact path='/services' element={<Services />} />
          <Route exact path='/register' element={<Register />} />
          <Route exact path='/login' element={<Login />} />
          <Route exact path='/forgetpassword' element={<ForgetPassword />} />
          <Route exact path='/destination' element={<Destination />} />
        </Routes>
        <Footer />
      </Router> 
    </>
  );
}

export default App;