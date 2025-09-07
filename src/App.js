// import logo from './logo.svg';

import React from 'react';
import { BrowserRouter as Router, Route, Switch, Routes } from 'react-router-dom';

import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import About from './pages/About/About';

import './App.css';
import Navbar from './components/Navbar/Navbar';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1 id="App-name" class="App-name">Bookstore</h1>
        <Navbar />
      </header>
      
      <div className="App-body">
        
        {/* <Router> */}
            <switch>
                <Routes>
                    <Route path="/" Component={Home}>Home</Route>
                    <Route path="/Cart" Component={Cart}>Cart</Route>
                    <Route path="/About" Component={About}>About</Route>
                </Routes>
            </switch>
        {/* </Router> */}
        
      </div>
    </div>
  );
}

export default App;


        /* <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        */